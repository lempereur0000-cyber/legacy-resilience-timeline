'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const E = require('../js/engine.js');
const events = require('../js/events.js');
const worlds = require('../js/settings.js');

function create(seed = 12, extra = {}) { return E.newLife(worlds, events, { seed, ...extra }); }
function finish(state, choice = 0, recovery = 'support') {
  for (let step = 0; step < 8 && !state.ending; step++) {
    E.enterEvent(state, events);
    E.choose(state, events, choice);
    if (recovery) E.recover(state, recovery);
    E.next(state, events);
  }
  return state;
}
test('world pool spans eras, countries and continents and includes source links', () => {
  assert.equal(worlds.length, 12);
  assert.ok(new Set(worlds.map(w => w.country)).size >= 10);
  assert.ok(new Set(worlds.map(w => w.era)).size >= 9);
  assert.ok(worlds.some(w => w.year < 0));
  assert.ok(worlds.some(w => w.year >= 2000));
  worlds.forEach(w => {
    assert.match(w.source.url, /^https:\/\//);
    assert.ok(w.context.length > 80);
    assert.ok(w.givenNames.length >= 6 && w.familyNames.length >= 3 && w.occupations.length >= 3);
  });
});
test('event templates have meaningful choices and a consistent stat vocabulary', () => {
  assert.equal(events.length, 18);
  assert.equal(new Set(events.map(e => e.id)).size, events.length);
  events.forEach(event => {
    assert.equal(event.choices.length, 3, event.id);
    Object.keys(event.shock || {}).forEach(key => assert.ok(E.STAT_KEYS.includes(key), key));
    event.choices.forEach(choice => {
      assert.ok(choice.title && choice.description && choice.outcome);
      Object.entries(choice.effects).forEach(([key, value]) => {
        assert.ok(E.STAT_KEYS.includes(key), key);
        assert.ok(Number.isFinite(value));
      });
      assert.ok(Object.values(choice.effects).some(n => n < 0), `${event.id}: cost required`);
      assert.ok(Object.values(choice.effects).some(n => n > 0), `${event.id}: benefit required`);
    });
  });
});
test('same seed yields the same fictional life; differing seeds vary worlds and lives', () => {
  assert.deepEqual(create(456), create(456));
  const generated = Array.from({ length: 160 }, (_, i) => create((i + 1) * 71391));
  assert.ok(new Set(generated.map(s => s.world.id)).size >= 10);
  assert.ok(new Set(generated.map(s => s.character.name)).size > 40);
  assert.ok(new Set(generated.map(s => s.deck.join(','))).size > 20);
});
test('custom character fields are honored; identity never imposes an automatic penalty', () => {
  const one = create(66, { worldId: 'florence', name: 'Alex <Test>', age: 30, trait: 'curious', identity: 'Woman', occupation: 'Apprentice' });
  const two = create(66, { worldId: 'florence', name: 'Alex <Test>', age: 30, trait: 'curious', identity: 'Man', occupation: 'Apprentice' });
  assert.equal(one.character.name, 'Alex <Test>');
  assert.equal(one.character.age, 30);
  assert.equal(one.world.id, 'florence');
  assert.deepEqual(one.stats, two.stats);
  assert.equal(one.character.occupation, 'Apprentice');
});
test('each life has eight unique chapters, including all mission challenges', () => {
  const state = create();
  assert.equal(state.deck.length, 8);
  assert.equal(new Set(state.deck).size, 8);
  for (const id of ['foundation', 'setback', 'ecosystem', 'weather', 'food', 'reflection']) assert.ok(state.deck.includes(id));
  assert.ok(state.years.every((year, i) => i === 0 || year >= state.years[i - 1]));
  assert.ok(state.years[7] - state.years[0] <= 28);
});
test('entering an event twice does not apply its shock twice', () => {
  const state = create(); state.index = 1;
  E.enterEvent(state, events);
  const stats = { ...state.stats };
  E.enterEvent(state, events);
  assert.deepEqual(state.stats, stats);
});
test('choices resolve once; recovery is optional and limited to once per chapter', () => {
  const state = create(); E.enterEvent(state, events);
  assert.equal(E.recover(state, 'rest'), false);
  assert.ok(E.choose(state, events, 0));
  assert.equal(E.choose(state, events, 1), null);
  assert.equal(E.recover(state, 'support'), true);
  assert.equal(E.recover(state, 'rest'), false);
  assert.ok(state.journal[0].recovery);
  assert.equal(state.recovered, 1);
});
test('preparation and ecosystem repair have tangible later benefits', () => {
  const plain = create(88); const prepared = create(88);
  plain.index = plain.deck.indexOf('weather'); prepared.index = prepared.deck.indexOf('weather');
  prepared.flags.push('prepared');
  E.enterEvent(plain, events); E.enterEvent(prepared, events);
  assert.ok(prepared.stats.resources >= plain.stats.resources);
  assert.ok(prepared.stats.safety >= plain.stats.safety);
  assert.equal(prepared.shocksBuffered, 1);
  assert.ok(prepared.lastShock.mitigation.length > 0);
  const food = create(99); food.index = food.deck.indexOf('food'); food.flags.push('ecorestored');
  E.enterEvent(food, events);
  assert.equal(food.shocksBuffered, 1);
});
test('delayed consequences apply exactly when due and are recorded', () => {
  const state = create();
  state.pending.push({ due: 1, effects: { education: 10 }, text: '{name} benefits from earlier learning.' });
  E.enterEvent(state, events);
  assert.equal(state.pending.length, 1);
  E.choose(state, events, 0); E.next(state, events);
  assert.ok(state.lastShock.delayed.some(d => d.text.includes(state.character.name)));
  assert.ok(!state.pending.some(p => p.due === 1));
});
test('all rendered narrative tokens resolve in each world', () => {
  worlds.forEach(world => {
    const state = create(129, { worldId: world.id });
    events.forEach(event => {
      for (const text of [event.scene, event.context, ...event.choices.flatMap(c => [c.description, c.outcome, c.delayed?.text || ''])]) {
        assert.doesNotMatch(E.interpolate(text, state), /\{\w+\}/, `${world.id} ${event.id}`);
      }
    });
  });
});
test('random paths never create invalid stats and complete or end with an explained legacy', () => {
  for (let seed = 1; seed <= 150; seed++) {
    const state = finish(create(seed * 4213), seed % 3, seed % 2 ? 'rest' : 'support');
    assert.ok(state.ending && state.ending.title && state.ending.explanation);
    assert.ok(state.ending.score >= 0 && state.ending.score <= 100);
    E.STAT_KEYS.forEach(key => assert.ok(state.stats[key] >= 0 && state.stats[key] <= 100));
    assert.ok(E.validSave(JSON.parse(JSON.stringify(state)), worlds, events));
  }
});
test('legacy endings vary, and neither wealth nor longevity determines legacy', () => {
  const endingNames = new Set();
  for (let seed = 1; seed <= 80; seed++) endingNames.add(finish(create(seed * 11801), seed % 3, ['rest', 'share', 'learn', 'support'][seed % 4]).ending.title);
  assert.ok(endingNames.size >= 3);
  const state = create(); state.legacy.care = 15;
  const before = E.score(state); state.stats.resources = 100; state.character.age = 95;
  assert.equal(E.score(state), before);
  E.endLife(state, 'death');
  assert.equal(state.ending.reason, 'death');
  assert.match(state.ending.note, /not a failed life/);
});
test('retirement closes a life and rejects future decisions', () => {
  const state = create(); E.enterEvent(state, events); E.endLife(state, 'retired');
  assert.equal(E.next(state, events), false);
  assert.equal(E.choose(state, events, 0), null);
  assert.equal(state.ending.reason, 'retired');
});
test('save validation rejects malformed states', () => {
  assert.equal(E.validSave(null, worlds, events), false);
  assert.equal(E.validSave({ version: 1 }, worlds, events), false);
  const state = create(); state.stats.health = 200;
  assert.equal(E.validSave(state, worlds, events), false);
});
test('static HTML references existing app assets; no runtime framework required', () => {
  const root = path.resolve(__dirname, '..');
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  for (const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
    if (/^(https?:|data:)/.test(match[1])) continue;
    assert.ok(fs.existsSync(path.join(root, match[1])), match[1]);
  }
  assert.match(html, /lang="en"/);
  assert.ok(!html.includes('react') && !html.includes('godot'));
  const app = fs.readFileSync(path.join(root, 'js/app.js'), 'utf8');
  assert.match(app, /YOUR MISSION: HELP SOMEONE BOUNCE BACK/);
  assert.match(app, /THE RESILIENCE JOURNEY/);
  assert.match(app, /Resilience journey\\n\\nStarted:/);
});

test('a supported fragile-health life can reach a health-related ending through ordinary actions', () => {
  const state = create(5, { health: 'fragile' });
  for (let step = 0; step < 8 && !state.ending; step++) {
    E.enterEvent(state, events);
    if (state.ending) break;
    const event = E.activeEvent(state, events);
    const index = event.choices.reduce((best, choice, i) => (choice.effects.health || 0) < (event.choices[best].effects.health || 0) ? i : best, 0);
    E.choose(state, events, index);
    E.recover(state, 'share');
    E.next(state, events);
  }
  assert.equal(state.ending.reason, 'death');
  assert.equal(state.stats.health, 0);
  assert.match(state.ending.note, /not a failed life/);
  const rested = finish(create(5, { health: 'fragile' }), 0, 'rest');
  assert.equal(rested.ending.reason, 'completed');
  assert.ok(rested.stats.health > 0);
});
test('the actual food-storage delayed benefit arrives in reflection and stays in the journal', () => {
  const state = create(18);
  state.index = state.deck.indexOf('food');
  E.enterEvent(state, events); E.choose(state, events, 0);
  assert.equal(state.pending[0].due, 7);
  E.next(state, events);
  assert.ok(state.lastShock.delayed.some(d => d.text.includes('Better storage')));
  E.choose(state, events, 0);
  assert.ok(state.journal.at(-1).shock.delayed.some(d => d.text.includes('Better storage')));
  assert.ok(!state.pending.some(p => p.text.includes('Better storage')));
});

test('the ending shows how much resilience changed from the beginning of the life', () => {
  const state = create(42);
  const start = state.baseline.resilience;
  state.stats.resilience = start + 11;
  state.recovered = 3;
  E.endLife(state, 'retired');
  assert.deepEqual(state.ending.resilienceJourney, { start, finish: start + 11, change: 11, recoverySteps: 3 });
  const harmed = create(43);
  const harmedStart = harmed.baseline.resilience;
  harmed.stats.resilience = harmedStart - 8;
  E.endLife(harmed, 'death');
  assert.equal(harmed.ending.resilienceJourney.change, -8);
});
