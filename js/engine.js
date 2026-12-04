/* Pure game rules. No DOM or external services; exported for Node tests. */
(function (root) {
  'use strict';
  const STAT_KEYS = ['resilience', 'health', 'relationships', 'education', 'safety', 'resources', 'community'];
  const LEGACY_KEYS = ['care', 'knowledge', 'community', 'nature', 'courage'];
  const TRAITS = {
    adaptive: { resilience: 8, safety: 4 },
    curious: { education: 10, resilience: 3 },
    caring: { relationships: 8, community: 6 },
    courageous: { resilience: 6, community: 5 }
  };
  const FAMILIES = ['a close-knit household', 'an extended family', 'friends who have become family', 'a small household finding its footing'];
  function clamp(value, min = 0, max = 100) { return Math.max(min, Math.min(max, value)); }
  function random(seed) {
    let n = (Number(seed) >>> 0) || 123456789;
    return function () {
      n ^= n << 13; n ^= n >>> 17; n ^= n << 5;
      return (n >>> 0) / 4294967296;
    };
  }
  function pick(array, rng) { return array[Math.floor(rng() * array.length)]; }
  function shuffle(array, rng) {
    const result = array.slice();
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
  function yearLabel(year) { return year < 0 ? `${Math.abs(year)} BCE` : `${year} CE`; }
  function interpolate(text, state) {
    const tokens = { ...state.world, ...state.character };
    return String(text || '').replace(/\{(\w+)\}/g, (match, key) => String(tokens[key] ?? match));
  }
  function changeStats(state, effects) {
    const changes = {};
    STAT_KEYS.forEach(key => {
      const amount = Number(effects?.[key] || 0);
      if (amount) {
        const before = state.stats[key];
        state.stats[key] = clamp(before + amount);
        changes[key] = state.stats[key] - before;
      }
    });
    return changes;
  }
  function newLife(worlds, events, options = {}) {
    if (!worlds.length || !events.length) throw new Error('Worlds and events are required.');
    const seed = Number(options.seed ?? Date.now()) >>> 0;
    const rng = random(seed);
    const world = worlds.find(w => w.id === options.worldId) || pick(worlds, rng);
    const trait = options.trait || pick(Object.keys(TRAITS), rng);
    const background = options.background || pick(['limited', 'stable', 'comfortable'], rng);
    const name = String(options.name || `${pick(world.givenNames, rng)} ${pick(world.familyNames, rng)}`).trim().slice(0, 48);
    const age = clamp(Number(options.age) || (18 + Math.floor(rng() * 20)), 16, 60);
    const character = {
      name, age, startingAge: age,
      identity: String(options.identity || pick(['Woman', 'Man', 'Self-described'], rng)).slice(0, 40),
      occupation: options.occupation || pick(world.occupations, rng), trait, background,
      family: options.family || pick(FAMILIES, rng),
      strength: { adaptive: 'Finding another way', curious: 'Learning from experience', caring: 'Building supportive ties', courageous: 'Speaking with conviction' }[trait] || 'Making room for change',
      challenge: pick(['Asking for support does not come easily.', 'Resources are limited when plans go wrong.', 'Taking time to recover can feel difficult.', 'Trust needs time to grow.'], rng)
    };
    const stats = { resilience: 48, health: 74, relationships: 52, education: 43, safety: 65, resources: 48, community: 40 };
    STAT_KEYS.forEach(key => { stats[key] = clamp(stats[key] + Math.floor(rng() * 13) - 6); });
    if (background === 'limited') { stats.resources -= 15; stats.education -= 5; }
    if (background === 'comfortable') { stats.resources += 15; stats.education += 5; }
    Object.entries(TRAITS[trait] || TRAITS.adaptive).forEach(([key, n]) => { stats[key] = clamp(stats[key] + n); });
    const startingHealth = options.health || pick(['typical', 'typical', 'typical', 'fragile', 'strong'], rng);
    if (startingHealth === 'fragile') stats.health = 25;
    if (startingHealth === 'strong') stats.health = 86;
    character.healthCircumstance = startingHealth;
    const reserved = ['foundation', 'setback', 'ecosystem', 'weather', 'food', 'reflection'];
    reserved.forEach(id => { if (!events.some(e => e.id === id)) throw new Error(`Missing core event ${id}`); });
    const others = shuffle(events.filter(e => !reserved.includes(e.id)), rng).slice(0, 2);
    const deck = ['foundation', 'setback', ...others.map(e => e.id), 'ecosystem', 'weather', 'food', 'reflection'];
    const gaps = deck.map((_, i) => i === 0 ? 0 : (world.year >= 2000 ? (i === 3 ? 0 : 1) : 2 + Math.floor(rng() * 3)));
    const years = gaps.map((_, i) => world.year + gaps.slice(0, i + 1).reduce((a, b) => a + b, 0));
    return {
      version: 1, seed, world: JSON.parse(JSON.stringify(world)), character, stats,
      baseline: { ...stats }, legacy: Object.fromEntries(LEGACY_KEYS.map(key => [key, 0])),
      flags: [], pending: [], journal: [], people: 0, recovered: 0, recoveredAmount: 0, shocksBuffered: 0,
      deck, years, index: 0, phase: 'event', entered: false, last: null, recoveryUsed: false, ending: null,
      biography: `${name} is a ${character.occupation.toLowerCase()} in ${world.label}, beginning in ${yearLabel(world.year)}. They share life with ${character.family}. Their strength is ${character.strength.toLowerCase()}; ${character.challenge.charAt(0).toLowerCase()}${character.challenge.slice(1)}`
    };
  }
  function activeEvent(state, events) { return events.find(event => event.id === state.deck[state.index]); }
  function enterEvent(state, events) {
    if (state.ending || state.entered) return state;
    const delayed = [];
    state.pending = state.pending.filter(item => {
      if (item.due > state.index) return true;
      delayed.push({ text: interpolate(item.text, state), changes: changeStats(state, item.effects) });
      return false;
    });
    const event = activeEvent(state, events);
    if (!event) return endLife(state, 'completed');
    const shock = { ...(event.shock || {}) };
    const mitigation = [];
    if (event.id === 'weather' && state.flags.includes('prepared')) {
      Object.keys(shock).forEach(key => { if (shock[key] < 0) shock[key] = Math.ceil(shock[key] / 2); });
      mitigation.push('Your earlier preparation halves the weather-related losses.');
      state.shocksBuffered++;
    }
    if (event.id === 'food' && state.flags.includes('ecorestored')) {
      shock.resources = Math.min(0, (shock.resources || 0) + 6);
      mitigation.push('The ecosystem you restored helps protect this season’s food supply.');
      state.shocksBuffered++;
    }
    if (state.flags.includes('network') && (shock.resilience || 0) < 0) {
      shock.resilience = Math.ceil(shock.resilience * 0.7);
      mitigation.push('Your support network softens the emotional impact.');
    }
    const changes = changeStats(state, shock);
    state.lastShock = { changes, mitigation, delayed };
    state.entered = true;
    state.character.age = state.character.startingAge + (state.years[state.index] - state.world.year);
    if (state.stats.health <= 0) endLife(state, 'death');
    return state;
  }
  function choose(state, events, choiceIndex) {
    if (state.ending || state.phase !== 'event' || !state.entered) return null;
    const event = activeEvent(state, events);
    const choice = event?.choices[choiceIndex];
    if (!choice) return null;
    const changes = changeStats(state, choice.effects);
    (choice.flags || []).forEach(flag => { if (!state.flags.includes(flag)) state.flags.push(flag); });
    LEGACY_KEYS.forEach(key => { state.legacy[key] += Math.max(0, Number(choice.legacy?.[key] || 0)); });
    state.people += Math.max(0, Number(choice.people || 0));
    if (choice.delayed) state.pending.push({ ...choice.delayed, due: state.index + choice.delayed.after });
    state.last = {
      title: event.title, choice: choice.title, text: interpolate(choice.outcome, state), changes,
      year: state.years[state.index], age: state.character.age, recovery: null,
      shock: JSON.parse(JSON.stringify(state.lastShock)),
      promised: choice.delayed ? interpolate(choice.delayed.text, state) : null
    };
    state.journal.push(JSON.parse(JSON.stringify(state.last)));
    state.phase = 'outcome'; state.recoveryUsed = false;
    if (state.stats.health <= 0) endLife(state, 'death');
    return state.last;
  }
  const RECOVERY = {
    rest: { title: 'Take time to recover', description: 'Rest and care for yourself. Health +9 · Resilience +5 · Resources −5', effects: { health: 9, resilience: 5, resources: -5 }, text: 'You make space for rest. Recovery is part of resilience, not a retreat from it.' },
    support: { title: 'Ask for support', description: 'Lean on trusted people. Resilience +8 · Relationships +5 · Resources −3', effects: { resilience: 8, relationships: 5, resources: -3 }, text: 'You ask someone you trust for help. You do not have to bounce back alone.' },
    learn: { title: 'Learn and adapt', description: 'Reflect on what happened. Education +6 · Resilience +5 · Resources −4', effects: { education: 6, resilience: 5, resources: -4 }, text: 'You reflect on what worked and change your approach. Learning makes the next setback easier to navigate.' },
    share: { title: 'Care for your community', description: 'Offer practical help. Community +7 · Relationships +4 · Health −3', effects: { community: 7, relationships: 4, health: -3 }, text: 'You offer practical support while respecting your limits. Shared recovery strengthens the ties around you.' }
  };
  function recover(state, id) {
    const action = RECOVERY[id];
    if (!action || state.phase !== 'outcome' || state.recoveryUsed || state.ending) return false;
    const changes = changeStats(state, action.effects);
    state.recoveryUsed = true; state.recovered++; state.recoveredAmount += Math.max(0, changes.resilience || 0);
    if (id === 'share') { state.legacy.community += 3; state.people++; }
    if (id === 'support') state.legacy.care += 2;
    if (id === 'learn') state.legacy.knowledge += 2;
    state.last.recovery = { title: action.title, text: action.text, changes };
    state.journal[state.journal.length - 1].recovery = JSON.parse(JSON.stringify(state.last.recovery));
    if (state.stats.health <= 0) endLife(state, 'death');
    return true;
  }
  function next(state, events) {
    if (state.ending || state.phase !== 'outcome') return false;
    if (state.index >= state.deck.length - 1) { endLife(state, 'completed'); return true; }
    state.index++; state.phase = 'event'; state.entered = false; state.last = null; state.recoveryUsed = false;
    enterEvent(state, events); return true;
  }
  function score(state) {
    // Contributions and recovery are emphasized; lifespan and wealth are not scored.
    const contributions = LEGACY_KEYS.reduce((n, key) => n + state.legacy[key], 0);
    return Math.round(clamp(contributions * 0.65 + state.recovered * 2 + state.shocksBuffered * 3));
  }
  function resilienceJourney(state) {
    const start = Number(state.baseline?.resilience ?? state.stats.resilience);
    const finish = Number(state.stats.resilience);
    return { start, finish, change: finish - start, recoverySteps: state.recovered };
  }
  function endLife(state, reason = 'retired') {
    const dominant = LEGACY_KEYS.slice().sort((a, b) => state.legacy[b] - state.legacy[a])[0];
    const titles = { care: 'The Caregiver', knowledge: 'The Knowledge Keeper', community: 'The Community Builder', nature: 'The Protector', courage: 'The Quiet Reformer' };
    const explanations = {
      care: 'You made room for others and showed that care can be a powerful form of resilience.',
      knowledge: 'What you learned and shared gave people tools to face their own uncertain futures.',
      community: 'You strengthened the ties that help a community recover together, rather than alone.',
      nature: 'You invested in the living systems that shelter people and sustain future harvests.',
      courage: 'You found ways to act on your convictions while navigating real personal trade-offs.'
    };
    const title = state.journal.length < 1 ? 'A Story Still Unwritten' : state.legacy[dominant] < 7 ? 'The Survivor' : titles[dominant];
    state.ending = {
      reason, title, score: score(state), dominant,
      resilienceJourney: resilienceJourney(state),
      explanation: title === 'A Story Still Unwritten' ? 'Your life is more than a report. You can begin again and explore the choices ahead.' : title === 'The Survivor' ? 'You navigated difficult circumstances. Surviving, adapting and accepting help have value, even without a grand public achievement.' : explanations[dominant],
      note: 'This is a fictional game summary, not a judgment of a person’s worth. A short life is not a failed life; hardship is not a personal failure.'
    };
    state.phase = 'ending'; return state;
  }
  function validSave(state, worlds, events) {
    return !!(state && state.version === 1 && worlds.some(w => w.id === state.world?.id) &&
      typeof state.character?.name === 'string' && typeof state.world.context === 'string' &&
      state.stats && STAT_KEYS.every(key => Number.isFinite(state.stats[key]) && state.stats[key] >= 0 && state.stats[key] <= 100) &&
      state.legacy && LEGACY_KEYS.every(key => Number.isFinite(state.legacy[key])) &&
      Array.isArray(state.deck) && state.deck.length === 8 && state.deck.every(id => events.some(event => event.id === id)) &&
      Array.isArray(state.years) && state.years.length === 8 && state.years.every(Number.isFinite) &&
      Number.isInteger(state.index) && state.index >= 0 && state.index < state.deck.length &&
      ['event', 'outcome', 'ending'].includes(state.phase) && Array.isArray(state.flags) &&
      Array.isArray(state.journal) && Array.isArray(state.pending));
  }
  const api = { STAT_KEYS, LEGACY_KEYS, TRAITS, RECOVERY, clamp, random, shuffle, pick, yearLabel, interpolate, newLife, activeEvent, enterEvent, choose, recover, next, score, resilienceJourney, endLife, validSave };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.LEGACY_ENGINE = api;
})(typeof window !== 'undefined' ? window : globalThis);
