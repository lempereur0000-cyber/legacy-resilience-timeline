/* global LEGACY_WORLDS, LEGACY_EVENTS, LEGACY_ENGINE */
(function () {
  'use strict';
  const E = window.LEGACY_ENGINE;
  const worlds = typeof LEGACY_WORLDS !== 'undefined' ? LEGACY_WORLDS : [];
  const events = typeof LEGACY_EVENTS !== 'undefined' ? LEGACY_EVENTS : [];
  const main = document.getElementById('main');
  const modal = document.getElementById('modal');
  const modalContent = document.getElementById('modal-content');
  const toastElement = document.getElementById('toast');
  const SAVE_KEY = 'legacy-life-v1';
  // The managed illustration is replaced with a bundled asset for the GitHub export.
  const HERO_IMAGE = 'assets/legacy-landscape.webp';
  let state = null;
  let screen = 'home';
  let toastTimer;
  let creationWorld = 'random';
  let pendingAction = null;
  const labels = { resilience: 'Resilience', health: 'Health', relationships: 'Relationships', education: 'Education', safety: 'Safety', resources: 'Resources', community: 'Community' };
  const paths = {
    arrow: '<path d="M4 9h10m-4-4 4 4-4 4"/>',
    back: '<path d="M14 9H4m4-4L4 9l4 4"/>',
    health: '<path d="M15.7 3.8a4 4 0 0 0-5.7 0L9 4.9 7.9 3.8a4 4 0 0 0-5.7 5.6L9 16l6.7-6.6a4 4 0 0 0 0-5.6Z"/>',
    relationships: '<circle cx="6" cy="5" r="2.5"/><path d="M1 15v-2a5 5 0 0 1 10 0v2M12 3a3 3 0 0 1 0 6m2 2c2 0 3 2 3 4"/>',
    education: '<path d="M9 4C6 2 2 3 1 4v11c2-1 5-2 8 0 3-2 6-1 8 0V4c-2-1-5-2-8 0Zm0 0v11"/>',
    safety: '<path d="M9 1 16 4v5c0 4-4 6-7 8-3-2-7-4-7-8V4l7-3Z"/><path d="m6 8 2 2 4-4"/>',
    resources: '<path d="M2 6h14v10H2zM4 6V3h10v3M2 10h14"/><path d="M7 9h4v3H7z"/>',
    community: '<path d="m1 9 8-7 8 7M4 7v9h10V7M7 16v-5h4v5"/>',
    resilience: '<path d="M15 7a6 6 0 1 0 0 6M15 2v5h-5"/>',
    leaf: '<path d="M15 2C7 1 1 7 4 12c4 7 12 1 11-10Z"/><path d="m2 17 10-10"/>',
    journal: '<path d="M3 2h12v14H3zM6 6h6M6 9h6M6 12h4"/>',
    star: '<path d="m9 1 2.2 5.2L17 9l-5.8 2.3L9 17l-2.2-5.7L1 9l5.8-2.8L9 1Z"/>'
  };
  const icon = name => `<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.star}</svg>`;
  const esc = text => String(text ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const url = text => /^https:\/\//i.test(String(text)) ? esc(text) : '#';
  const year = value => esc(E.yearLabel(value));
  const renderText = text => esc(E.interpolate(text, state));
  function toast(message) {
    toastElement.textContent = message;
    toastElement.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastElement.classList.remove('show'), 3400);
  }
  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const saved = JSON.parse(raw);
      return E.validSave(saved, worlds, events) ? saved : null;
    } catch (_) { return null; }
  }
  function save(notify = false) {
    if (!state) return false;
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
      if (notify) toast('Your life is saved on this browser.');
      return true;
    } catch (_) {
      if (notify) toast('This browser cannot save locally. You can still play and export your journal.');
      return false;
    }
  }
  function focusMain() {
    main.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  function closeModal() { modal.close(); pendingAction = null; }
  function openModal(title, description, body) {
    modalContent.innerHTML = `<div class="modal-inner"><div class="modal-header"><div><h2 id="modal-title">${esc(title)}</h2>${description ? `<p>${esc(description)}</p>` : ''}</div><button class="modal-close" data-action="close-modal" aria-label="Close dialog">×</button></div>${body}</div>`;
    if (!modal.open) modal.showModal();
  }
  function changesHTML(effects) {
    const entries = Object.entries(effects || {}).filter(([, value]) => value !== 0);
    return `<div class="effects">${entries.length ? entries.map(([key, value]) => `<span class="effect ${value > 0 ? 'plus' : 'minus'}">${value > 0 ? '+' : '−'}${Math.abs(value)} ${esc(labels[key] || key)}</span>`).join('') : '<span class="effect neutral">No immediate stat change</span>'}</div>`;
  }
  function worldCard(world) {
    return `<button class="world-card" data-action="choose-world" data-world="${esc(world.id)}" style="--world-accent:${esc(world.accent)}"><span class="world-era">${esc(world.era)}</span><h3>${esc(world.label)}</h3><span class="world-meta">${year(world.year)} · ${esc(world.region)}</span><span class="card-arrow">${icon('arrow')}</span></button>`;
  }
  function home() {
    screen = 'home';
    document.documentElement.style.setProperty('--accent', '#a95e3a');
    document.documentElement.style.setProperty('--paper', '#f6f2e9');
    const saved = state || loadSave();
    const featuredIds = ['florence', 'timbuktu', 'montgomery', 'bangladesh'];
    const featured = featuredIds.map(id => worlds.find(w => w.id === id)).filter(Boolean);
    main.innerHTML = `<section class="hero fade-in"><div class="hero-copy"><div class="eyebrow">YOUR MISSION: HELP SOMEONE BOUNCE BACK</div><h1>Help a life<br>bounce <em>back.</em></h1><p class="hero-description">Build someone’s resilience so they can recover and grow stronger through life’s challenges. Prepare together, care for nature, and protect food that is safe and nourishing.</p><div class="button-row"><button class="primary" data-action="random">Begin a random life ${icon('arrow')}</button><button class="secondary" data-action="create">Create your character</button></div>${saved ? `<button class="text-button" data-action="resume">${saved.ending ? 'View' : 'Continue'} ${esc(saved.character.name)}’s story ${icon('arrow')}</button>` : '<p class="hero-footnote">One ordinary life.<span>·</span>Extraordinary possibilities.<span>·</span>No two journeys alike.</p>'}</div><aside class="hero-quote"><div class="quote-mark" aria-hidden="true">“</div><p>A hard day can be a beginning—not the end of the story.</p><small>THE HEART OF YOUR STORY</small></aside><div class="hero-landscape"><img src="${HERO_IMAGE}" alt="An imagined historical landscape of towns, farms, a river and people working together" onerror="this.style.display='none'"><span class="landscape-caption">ACROSS ERAS. ACROSS BORDERS. THROUGH A SINGLE LIFE.</span></div></section><div class="world-ribbon"><div class="ribbon-stat"><strong>${worlds.length}</strong><span>WORLDS TO INHERIT</span></div><div class="ribbon-stat"><strong>8</strong><span>DEFINING MOMENTS</span></div><div class="ribbon-stat"><strong>∞</strong><span>WAYS TO BOUNCE BACK</span></div></div><section class="world-section"><div class="section-heading"><div><h2>A different world. A different you.</h2><p>Where will your story begin?</p></div><button class="text-button" data-action="worlds">Explore all ${worlds.length} settings ${icon('arrow')}</button></div><div class="world-cards">${featured.map(worldCard).join('')}</div><div class="mission-note">${icon('leaf')}<div><h3>Build resilience through recovery.</h3><p>Help one person recover from challenges by finding support, learning, and adapting. Prepare together for extreme weather. Restore nature. Protect safe, nutritious food. Resilience is people and ecosystems bouncing back—not avoiding every hardship.</p></div></div></section>`;
  }
  function worldsDialog(region = 'All') {
    const regions = ['All', 'Africa', 'Asia', 'Europe', 'Americas'];
    const filtered = worlds.filter(w => region === 'All' || (region === 'Americas' ? /America/i.test(w.region) : w.region.includes(region)));
    openModal('A world of possible lives.', 'Choose a beginning, or let chance choose one for you.', `<div class="world-filter" aria-label="Filter settings by continent">${regions.map(r => `<button data-action="filter-worlds" data-region="${r}" class="${r === region ? 'active' : ''}" aria-pressed="${r === region}">${r}</button>`).join('')}</div><div class="modal-worlds">${filtered.map(worldCard).join('')}</div><p class="intro-legend" style="margin-top:20px">These are researched starting settings, not fixed stories. Characters and life events are fictional and vary with each run. Region labels describe geography; people in an era do not all share the same experiences.</p><button class="primary" data-action="random">Let chance choose ${icon('arrow')}</button>`);
  }
  function howDialog() {
    openModal('A life, one choice at a time.', 'A thoughtful, untimed game about resilience—not a test with one right answer.', `<div class="how-step"><span>01</span><div><h3>Inherit a world</h3><p>Generate a fictional life in a random era and country, or create your own character. Background, strengths, occupation and starting resources change the experience.</p></div></div><div class="how-step"><span>02</span><div><h3>Face eight defining moments</h3><p>Read the fictional scene and its context. Every decision has trade-offs. Earlier preparation, supportive relationships and ecosystem restoration can reduce later losses. The timeline covers a single plausible lifetime.</p></div></div><div class="how-step"><span>03</span><div><h3>Make room for recovery</h3><p>After a choice, you may rest, ask for help, learn or support your community. One recovery action is available each chapter, with a small cost. Resilience can fall and rise; low resilience never means personal failure.</p></div></div><div class="how-step"><span>04</span><div><h3>Discover what you leave behind</h3><p>Finish the timeline or retire when you wish. Your legacy reflects care, knowledge, community, nature and courage—not wealth or lifespan. Health reaching zero ends a life without declaring it a failure.</p></div></div><div class="content-warning">Content includes non-graphic illness, grief, inequality, displacement and environmental disruption. This is an educational fiction, not medical advice or a complete historical simulation. Keyboard: 1–3 for choices, N to continue; Escape closes dialogs. Progress autosaves on this browser when local storage is available.</div>`);
  }
  function creation(worldId = 'random') {
    screen = 'create'; creationWorld = worldId;
    document.documentElement.style.setProperty('--accent', '#a95e3a');
    document.documentElement.style.setProperty('--paper', '#f6f2e9');
    main.innerHTML = `<section class="screen-container fade-in"><div class="screen-top"><button class="back-link" data-action="home">${icon('back')} Back to the beginning</button><span class="chapter-count">YOUR STORY STARTS HERE</span></div><div class="creation-header"><div class="eyebrow">THE LIFE YOU WILL LIVE</div><h1>Before the first chapter.</h1><p>Give your character a beginning. Leave the name blank to generate one appropriate to the setting. Your identity is yours; it never imposes an automatic penalty.</p></div><div class="creation-layout"><form id="character-form" class="character-form"><div class="form-grid"><div class="form-field full"><label for="world">Historical setting</label><select id="world" name="world"><option value="random">A random era and country</option>${worlds.map(w => `<option value="${esc(w.id)}" ${w.id === worldId ? 'selected' : ''}>${esc(w.label)} · ${year(w.year)} · ${esc(w.era)}</option>`).join('')}</select></div><div class="form-field full"><label for="name">Character name</label><input id="name" name="name" maxlength="48" placeholder="Let the world give you a name" autocomplete="off"></div><div class="form-field"><label for="age">Starting age</label><input id="age" name="age" type="number" min="16" max="60" value="22" required></div><div class="form-field"><label for="identity">Gender / identity</label><input id="identity" name="identity" maxlength="40" placeholder="Your choice" value="Not specified" autocomplete="off"></div><div class="form-field"><label for="occupation">Occupation</label><select id="occupation" name="occupation"><option value="random">Let chance decide</option></select></div><div class="form-field"><label for="background">Resource background</label><select id="background" name="background"><option value="stable">A modest, stable start</option><option value="limited">Limited resources</option><option value="comfortable">Relative material comfort</option></select></div><div class="form-field"><label for="trait">Starting strength</label><select id="trait" name="trait"><option value="adaptive">Adaptive · Finding another way</option><option value="curious">Curious · Learning from experience</option><option value="caring">Caring · Supporting others</option><option value="courageous">Courageous · Acting on conviction</option></select></div><div class="form-field"><label for="health">Starting health</label><select id="health" name="health"><option value="typical">Generally well</option><option value="fragile">Living with health challenges</option><option value="strong">Strong health</option></select></div><div class="form-field full"><label for="family">Family / support circle</label><select id="family" name="family"><option value="a close-knit household">A close-knit household</option><option value="an extended family">An extended family</option><option value="friends who have become family">Friends who have become family</option><option value="a small household finding its footing">A household finding its footing</option></select><small>People in the same historical setting have different lives. These choices describe your fictional character, not everyone in that place.</small></div></div><div class="button-row"><button type="submit" class="primary">Begin this life ${icon('arrow')}</button><button type="button" class="text-button" data-action="random">Or surprise me</button></div></form><aside class="creation-aside" id="world-preview"></aside></div></section>`;
    updateWorldPreview(worldId);
  }
  function updateWorldPreview(id) {
    creationWorld = id;
    const world = worlds.find(w => w.id === id);
    const preview = document.getElementById('world-preview');
    const occupations = document.getElementById('occupation');
    if (!preview || !occupations) return;
    occupations.innerHTML = `<option value="random">Let chance decide</option>${world ? world.occupations.map(role => `<option>${esc(role)}</option>`).join('') : ''}`;
    preview.innerHTML = world ? `<div class="eyebrow">YOUR STARTING WORLD</div><h2>${esc(world.label)}</h2><p>${year(world.year)} · ${esc(world.era)}</p><p class="context-small">${esc(world.context)}</p><a class="source-link" href="${url(world.source.url)}" target="_blank" rel="noopener noreferrer">Read the historical context ↗</a><p class="intro-legend" style="margin-top:24px">The setting is grounded in history. Your character, choices and later events are imagined—not reconstructed biographies.</p>` : `<div class="eyebrow">LET HISTORY SURPRISE YOU</div><h2>Any era.<br>Any beginning.</h2><p>From ancient Alexandria to contemporary Brazil, your life can begin in ${worlds.length} different worlds.</p><p class="context-small">A new name, occupation, support circle and set of circumstances await. Every run is a different combination of choices and challenges.</p><div class="mission-note" style="padding:15px;margin-top:20px"><p>A lifetime unfolds within one era. Start another life to explore a different part of history.</p></div>`;
  }
  function freshSeed() {
    if (window.crypto?.getRandomValues) return window.crypto.getRandomValues(new Uint32Array(1))[0];
    return (Date.now() + Math.floor(Math.random() * 100000)) >>> 0;
  }
  function begin(options = {}) {
    state = E.newLife(worlds, events, { ...options, seed: freshSeed() });
    E.enterEvent(state, events); save(); game(); focusMain();
  }
  function confirmNewLife(callback) {
    const existing = state || loadSave();
    if (!existing || existing.ending) { callback(); return; }
    openModal('Begin another life?', '', `<p class="confirm-body">${esc(existing.character.name)}’s current life will be replaced in the browser’s save slot. You can export the journal first, or continue the current story.</p><div class="button-row"><button class="primary" data-action="confirm-new">Begin another life ${icon('arrow')}</button><button class="secondary" data-action="close-modal">Keep this life</button><button class="text-button" data-action="export-journal">Export current journal</button></div>`);
    pendingAction = callback;
  }
  function profileHTML() {
    const c = state.character;
    const initials = c.name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('');
    const flagLabels = { prepared: 'Prepared', network: 'Support network', ecorestored: 'Ecosystem restored', foodsecure: 'Food security', mentor: 'Learning ties', rested: 'Rested', organized: 'Organized', culture: 'Culture preserved' };
    return `<aside class="profile" aria-label="Character profile"><div class="profile-intro"><div class="profile-portrait" aria-hidden="true">${esc(initials)}</div><div class="portrait-label">FICTIONAL CHARACTER</div><h2>${esc(c.name)}</h2><p class="profile-subtitle">Age ${c.age} · ${esc(c.identity)}<br>${esc(c.occupation)}</p><span class="profile-tag">${esc(c.trait)}</span></div><div class="resilience-main"><div class="meter-heading"><span class="stat-name">${icon('resilience')} Resilience</span></div><div class="resilience-value">${state.stats.resilience}<small>/ 100</small></div>${meter('resilience', state.stats.resilience)}<small class="resilience-change">${state.stats.resilience >= state.baseline.resilience ? '+' : ''}${state.stats.resilience - state.baseline.resilience} since this life began</small><div class="flag-list">${state.flags.slice(0, 4).map(flag => `<span>${esc(flagLabels[flag] || flag)}</span>`).join('')}</div></div><div class="profile-stats">${E.STAT_KEYS.filter(k => k !== 'resilience').map(key => `<div class="stat-row"><div class="meter-heading"><span class="stat-name">${icon(key)} ${labels[key]}</span><span class="stat-number">${state.stats[key]}</span></div>${meter(key, state.stats[key])}</div>`).join('')}</div><div class="legacy-mini"><div class="meter-heading"><span class="stat-name">${icon('star')} Legacy</span><strong>${E.score(state)}</strong></div><small>What you give, not just what you gain.</small></div><div class="profile-detail"><strong>Your strength</strong><br>${esc(c.strength)}<br><br><strong>A starting challenge</strong><br>${esc(c.challenge)}</div></aside>`;
  }
  function meter(key, value) {
    return `<div class="meter-track ${key}" role="meter" aria-label="${esc(labels[key] || key)}" aria-valuenow="${value}" aria-valuemin="0" aria-valuemax="100"><div class="meter-fill" style="width:${value}%"></div></div>`;
  }
  function timelineHTML() {
    return `<div class="timeline" aria-label="Life timeline">${state.years.map((y, i) => `<div class="timeline-step ${i < state.index || (i === state.index && state.phase === 'outcome') ? 'done' : ''} ${i === state.index ? 'active' : ''}" ${i === state.index ? 'aria-current="step"' : ''}><span class="timeline-dot"><span class="timeline-number">${i < state.index ? '·' : i + 1}</span></span><span>${year(y).replace(' CE', '')}</span><span class="sr-only">Chapter ${i + 1}</span></div>`).join('')}</div>`;
  }
  function contextHTML(event) {
    return `<details class="context-panel" open><summary>Context: resilience and your starting world</summary><p>${renderText(event.context)}</p><div class="context-label">${esc(state.world.era)} · ${year(state.world.year)} — STARTING SETTING</div><p>${esc(state.world.context)}</p><a class="source-link" href="${url(state.world.source.url)}" target="_blank" rel="noopener noreferrer">${esc(state.world.source.title)} ↗</a><p>This source explains the starting world, not the fictional event or your character’s biography. Later life chapters are imagined possibilities.</p></details>`;
  }
  function eventHTML() {
    const event = E.activeEvent(state, events);
    const shock = state.lastShock || { changes: {}, mitigation: [], delayed: [] };
    return `<div class="fade-in"><div class="chapter-meta"><span class="chapter-count">CHAPTER ${String(state.index + 1).padStart(2, '0')} OF 08 · <span class="event-kind">${esc(event.kind)}</span></span><div class="tags">${event.tags.map(tag => `<span class="tag">${esc(tag)}</span>`).join('')}</div></div><h1 class="event-title">${esc(event.title)}</h1><p class="event-scene">${renderText(event.scene)}</p>${contextHTML(event)}${Object.keys(shock.changes).length ? `<div class="shock-panel"><span class="small-label">THE CHALLENGE ARRIVES</span>${changesHTML(shock.changes)}${shock.mitigation.map(note => `<p>${esc(note)}</p>`).join('')}</div>` : ''}${shock.delayed.map(item => `<div class="delayed-note"><strong>AN EARLIER CHOICE RETURNS</strong>${esc(item.text)}${changesHTML(item.changes)}</div>`).join('')}<div class="choices-label"><span>WHAT WILL YOU DO?</span><span>PRESS 1, 2 OR 3 TO CHOOSE</span></div><div class="choices">${event.choices.map((choice, i) => `<button class="choice" data-action="choice" data-index="${i}"><span class="choice-number" aria-hidden="true">${i + 1}</span><span class="choice-copy"><span class="choice-title">${esc(choice.title)}</span><span class="choice-description">${renderText(choice.description)}</span>${changesHTML(choice.effects)}</span><span class="choice-arrow">${icon('arrow')}</span></button>`).join('')}</div><p class="event-footnote">Fictional scene · Every choice has a cost. Safety, care, adaptation and courage can all be forms of resilience.</p></div>`;
  }
  function outcomeHTML() {
    const last = state.last;
    return `<div class="fade-in"><div class="eyebrow">A DECISION. A RIPPLE. A NEW CHAPTER.</div><h1 class="event-title">A choice becomes a chapter.</h1><div class="outcome-quote"><div class="outcome-choice">YOU CHOSE: ${esc(last.choice)}</div><p class="display">${esc(last.text)}</p></div><div class="outcome-changes"><span class="small-label">IMMEDIATE CONSEQUENCES</span>${changesHTML(last.changes)}</div>${last.promised ? `<div class="delayed-note"><strong>A POSSIBILITY YOU HAVE SET IN MOTION</strong>${esc(last.promised)}<br><small>Applies in a later chapter if your life continues far enough.</small></div>` : ''}<section class="recovery-section"><h3>There is room to recover.</h3><p>You may take one recovery action before moving on, or continue without one. Resilience grows through support and adaptation, not just endurance.</p>${state.recoveryUsed ? `<div class="recovery-result"><strong>${esc(last.recovery.title)}</strong><br>${esc(last.recovery.text)}${changesHTML(last.recovery.changes)}</div>` : `<div class="recovery-grid">${Object.entries(E.RECOVERY).map(([id, action]) => `<button class="recovery-card" data-action="recover" data-recovery="${id}"><strong>${esc(action.title)}</strong><small>${esc(action.description)}</small></button>`).join('')}</div>`}</section><div class="outcome-bottom"><small>Your progress is saved automatically when this browser allows it.</small><button class="primary" data-action="next">${state.index === 7 ? 'Discover your legacy' : 'Continue your story'} ${icon('arrow')}</button></div></div>`;
  }
  function game() {
    if (!state) { home(); return; }
    screen = 'game';
    const papers = { ancient: '#f3eedf', medieval: '#f0efe4', renaissance: '#f6f0e5', industrial: '#f0ede7', modern: '#f2f2ec' };
    document.documentElement.style.setProperty('--accent', state.world.accent || '#a95e3a');
    document.documentElement.style.setProperty('--paper', papers[state.world.theme] || '#f6f2e9');
    if (state.ending) { ending(); return; }
    E.enterEvent(state, events);
    if (state.ending) { save(); ending(); return; }
    main.innerHTML = `<section class="life-workspace"><div class="life-topbar"><div class="life-location">${esc(state.world.label)}<small>${esc(state.world.era)} · ${year(state.years[state.index])}</small></div><div class="life-actions"><button data-action="save">Save life</button><button data-action="journal">${icon('journal')} Journal</button><button data-action="retire">Retire</button></div></div><div class="life-grid">${profileHTML()}<section class="life-stage" aria-label="Current chapter">${timelineHTML()}${state.phase === 'outcome' ? outcomeHTML() : eventHTML()}</section></div></section>`;
  }
  function ending() {
    screen = 'ending';
    const result = state.ending;
    const legacyLabels = { care: 'Care and connection', knowledge: 'Knowledge shared', community: 'Community strengthened', nature: 'Nature protected', courage: 'Courage and change' };
    const reason = { retired: 'YOU CHOSE TO CLOSE THIS CHAPTER', completed: 'YOUR TIMELINE IS COMPLETE', death: 'A LIFE ENDS. ITS IMPACT CONTINUES.' }[result.reason];
    const journey = result.resilienceJourney || E.resilienceJourney(state);
    const changeText = journey.change > 0 ? `+${journey.change}` : String(journey.change);
    const journeyText = journey.change > 0 ? `This person finished with ${journey.change} more resilience points than they began with.` : journey.change < 0 ? `This person finished ${Math.abs(journey.change)} resilience points below their starting level. Hardship can leave a mark; this is not a personal failure.` : 'This person finished at the same resilience level they began with. Their resilience was tested, supported, and sustained.';
    main.innerHTML = `<section class="ending fade-in"><div class="eyebrow">${reason}</div><h1>${esc(result.title)}.</h1><p class="ending-name">The legacy of ${esc(state.character.name)}</p><p class="ending-description">${esc(result.explanation)}</p><p class="intro-legend">${esc(state.world.label)} · ${year(state.world.year)}–${year(state.years[state.index])} · ${state.journal.length} of 8 moments lived</p><section class="resilience-report"><div><span>THE RESILIENCE JOURNEY</span><strong>${journey.start} <small>→</small> ${journey.finish}</strong><b>${changeText} points</b></div><p>${esc(journeyText)} Recovery came through ${journey.recoverySteps} deliberate steps, including support, rest, learning, or community care. Resilience changes over time; it is not a score of anyone’s worth.</p></section><div class="ending-summary"><div><strong>${result.score}<small style="font:11px var(--sans)"> /100</small></strong><span>Legacy reflection</span></div><div><strong>${state.people}</strong><span>Acts of practical support</span></div><div><strong>${state.recovered}</strong><span>Steps toward recovery</span></div></div><div class="legacy-bars">${E.LEGACY_KEYS.map(key => `<div><div class="meter-heading"><span>${legacyLabels[key]}</span><strong>${state.legacy[key]} points</strong></div><div class="meter-track"><div class="meter-fill" style="width:${Math.min(100, state.legacy[key] * 2)}%"></div></div></div>`).join('')}</div><p class="ending-note">${esc(result.note)}</p><p class="intro-legend">${state.shocksBuffered} later challenges buffered by preparation or restoration. ${state.recoveredAmount} resilience points regained through intentional recovery. Some choices may leave effects beyond the end of this timeline.</p><div class="button-row"><button class="primary" data-action="random">Live another life ${icon('arrow')}</button><button class="secondary" data-action="journal">Read your journal</button><button class="text-button" data-action="export-journal">Export your legacy</button></div><button class="text-button" data-action="create" style="margin-top:15px">Create a custom life instead</button></section>`;
  }
  function journalDialog() {
    if (!state) state = loadSave();
    const entries = state?.journal || [];
    const body = state ? `<p class="intro-legend">${esc(state.biography)}</p>${entries.length ? entries.map(entry => `<article class="journal-entry"><small>${year(entry.year)} · AGE ${entry.age}</small><h3>${esc(entry.title)}</h3>${Object.keys(entry.shock?.changes || {}).length ? `<p><strong>Challenge effects</strong></p>${changesHTML(entry.shock.changes)}` : ''}${(entry.shock?.mitigation || []).map(note => `<p>${esc(note)}</p>`).join('')}${(entry.shock?.delayed || []).map(item => `<p><strong>An earlier choice returned</strong><br>${esc(item.text)}</p>${changesHTML(item.changes)}`).join('')}<strong>${esc(entry.choice)}</strong><p>${esc(entry.text)}</p>${changesHTML(entry.changes)}${entry.recovery ? `<p><strong>Recovery: ${esc(entry.recovery.title)}</strong><br>${esc(entry.recovery.text)}</p>${changesHTML(entry.recovery.changes)}` : ''}</article>`).join('') : '<div class="empty-journal">The first pages are still unwritten. Each decision will leave a record here.</div>'}<button class="secondary" data-action="export-journal" style="margin-top:20px">Export this journal</button>` : '<div class="empty-journal">Begin a life to create your journal. Your choices, their consequences and your recovery actions will appear here.</div>';
    openModal('The pages of your life.', state ? `${state.character.name} · ${state.world.label}` : 'Every decision leaves a trace.', body);
  }
  function exportJournal() {
    const life = state || loadSave();
    if (!life) { toast('Begin a life first to create your journal.'); return; }
    let text = `# Legacy: The Resilience Timeline\n\n## ${life.character.name}\n\n${life.biography}\n\n## Resilience journey\n\nStarted: ${life.baseline.resilience}/100. Ended: ${life.stats.resilience}/100. Change: ${life.stats.resilience - life.baseline.resilience}. Recovery steps: ${life.recovered}.\n\n`;
    const effectText = effects => Object.entries(effects || {}).filter(([, n]) => n).map(([key, n]) => `${labels[key] || key} ${n > 0 ? '+' : ''}${n}`).join(' · ');
    life.journal.forEach(entry => {
      text += `### ${E.yearLabel(entry.year)} — ${entry.title}\n\n`;
      if (Object.keys(entry.shock?.changes || {}).length) text += `**Challenge effects:** ${effectText(entry.shock.changes)}\n\n`;
      (entry.shock?.mitigation || []).forEach(note => { text += `${note}\n\n`; });
      (entry.shock?.delayed || []).forEach(item => { text += `**An earlier choice returned:** ${item.text}\n\n${effectText(item.changes)}\n\n`; });
      text += `**Choice:** ${entry.choice}\n\n${entry.text}\n\n**Immediate consequences:** ${effectText(entry.changes)}\n\n`;
      if (entry.recovery) text += `**Recovery:** ${entry.recovery.title}. ${entry.recovery.text}\n\n${effectText(entry.recovery.changes)}\n\n`;
    });
    if (life.ending) text += `## ${life.ending.title}\n\n${life.ending.explanation}\n\nLegacy reflection: ${life.ending.score}/100.\n\n${life.ending.note}\n\n`;
    text += `## Starting-world context\n\n${life.world.context}\n\nSource: ${life.world.source.title}\n${life.world.source.url}\n\nCharacters and scenes are fictional. This game is not a judgment of human worth.\n`;
    const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement('a'); anchor.href = objectUrl;
    anchor.download = `legacy-${life.character.name.replace(/[^a-z0-9]/gi, '-').slice(0, 40)}.md`;
    document.body.appendChild(anchor); anchor.click(); anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    toast('Your journal has been exported.');
  }
  function act(action, element) {
    switch (action) {
      case 'home': if (modal.open) closeModal(); home(); focusMain(); break;
      case 'how': howDialog(); break;
      case 'worlds': worldsDialog(); break;
      case 'filter-worlds': worldsDialog(element.dataset.region); break;
      case 'close-modal': closeModal(); break;
      case 'choose-world': { const id = element.dataset.world; closeModal(); creation(id); focusMain(); break; }
      case 'create': if (modal.open) closeModal(); creation(); focusMain(); break;
      case 'random': if (modal.open) closeModal(); confirmNewLife(() => begin()); break;
      case 'confirm-new': { const callback = pendingAction; closeModal(); if (callback) callback(); break; }
      case 'resume': state = state || loadSave(); if (state) { game(); focusMain(); } else toast('No saved life is available in this browser.'); break;
      case 'choice': if (state && E.choose(state, events, Number(element.dataset.index))) { save(); game(); focusMain(); } break;
      case 'recover': if (state && E.recover(state, element.dataset.recovery)) { save(); game(); } break;
      case 'next': if (state && E.next(state, events)) { save(); game(); focusMain(); } break;
      case 'save': save(true); break;
      case 'journal': journalDialog(); break;
      case 'export-journal': exportJournal(); break;
      case 'retire': openModal('What will you leave behind?', '', '<p class="confirm-body">You can retire now and reflect on the choices you have made. Your existing journal stays available. This life cannot continue after retirement.</p><div class="button-row"><button class="primary" data-action="confirm-retire">Retire and view my legacy</button><button class="secondary" data-action="close-modal">Keep living this story</button></div>'); break;
      case 'confirm-retire': closeModal(); E.endLife(state, 'retired'); save(); ending(); focusMain(); break;
      default: break;
    }
  }
  document.addEventListener('click', event => {
    const target = event.target.closest('[data-action]');
    if (target) act(target.dataset.action, target);
  });
  document.addEventListener('change', event => {
    if (event.target.id === 'world') updateWorldPreview(event.target.value);
  });
  document.addEventListener('submit', event => {
    if (event.target.id !== 'character-form') return;
    event.preventDefault();
    const data = new FormData(event.target);
    const options = Object.fromEntries(data.entries());
    options.worldId = options.world === 'random' ? undefined : options.world;
    if (options.occupation === 'random') delete options.occupation;
    confirmNewLife(() => begin(options));
  });
  document.addEventListener('keydown', event => {
    if (modal.open || event.altKey || event.ctrlKey || event.metaKey || /INPUT|SELECT|TEXTAREA/.test(event.target.tagName)) return;
    if (screen === 'game' && state?.phase === 'event' && /^[1-3]$/.test(event.key)) {
      event.preventDefault();
      act('choice', { dataset: { index: Number(event.key) - 1 } });
    }
    if (screen === 'game' && state?.phase === 'outcome' && event.key.toLowerCase() === 'n') {
      event.preventDefault(); act('next', { dataset: {} });
    }
  });
  modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
  modal.addEventListener('cancel', () => { pendingAction = null; });
  if (!E || !worlds.length || !events.length) {
    main.innerHTML = '<section class="screen-container"><h1>Preparing your possible lives.</h1><p>The game files are still being assembled. Reload in a moment. If running locally, check that all files in the js folder are present.</p></section>';
    return;
  }
  home();
})();
