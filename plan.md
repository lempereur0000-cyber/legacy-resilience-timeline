# Legacy: The Resilience Timeline

## Product
Build the user's resilience mission as a plain HTML/CSS/JavaScript narrative browser game. The user's latest direction replaces the closed three-story proposal: lives, characters, eras and countries must vary. Provide twelve researched settings spanning antiquity to contemporary life across Africa, Asia, Europe and the Americas. Random and custom character creation. Each run has one fictional person's plausible lifetime, not one person living for millennia. Eight sampled events from a larger context-adapted challenge deck; choices have immediate trade-offs and delayed effects. Preparation reduces later shocks; recovery draws on relationships, learning, rest and community. Resilience is a changing resource, never a measure of human worth. Include ecosystem recovery, weather preparation and safe nutritious accessible food. Finish, retire or pass away with an explained legacy report; save/resume locally. No AI claims or nonfunctional real-person mode. Larger all-history and generational campaigns remain expansion paths.

## Implementation
No backend, build dependencies, external API keys or runtime AI. Classic deferred scripts permit opening index.html directly. settings.js provides verified setting data; events.js provides procedural event templates; engine.js is a pure, seeded game engine with testable exports; app.js owns DOM rendering and accessible interactions. Local storage is guarded for restricted browsers. Characters and story scenes are fictional; each starting setting has a clickable context source. Static hosting supports GitHub Pages. GitHub repository is private by default through project transfer confirmation.

## Structure
- index.html: semantic application shell and metadata.
- styles.css: responsive editorial layout and era palettes.
- js/settings.js: researched era/country pools.
- js/events.js: challenge and recovery content.
- js/engine.js: seeded generation, stats, flags, delayed consequences, endings.
- js/app.js: screen rendering, forms, journal, saves and shortcuts.
- assets/: original landscape illustration and local favicon.
- tests/: Node built-in tests for engine and content invariants.
- README.md: play/setup, resilience mission, mechanics, content limits, sources and GitHub Pages.
- research/settings/: per-world evidence records.

## Design
Alternatives: a parchment expedition journal (0.06), a monochrome archival newspaper (0.04), a botanical field notebook (0.03). Chosen: parchment expedition journal.

**Movement:** contemporary editorial design informed by historical field journals. **Principles:** warm tactile paper, generous breathing room, legible storytelling and measured copper accents. **Color:** ivory and ink maintain contrast; burnt sienna signals agency; sage communicates recovery. **Layout:** a wide illustrated invitation followed by a left-aligned editorial game workspace, persistent character sidebar, and a horizontal life timeline. **Signature:** small uppercase folio labels, hairline rules and diamond timeline markers. **Interaction:** decisions preview trade-offs, then resolve with transparent results before continuing; preparation and recovery are as visible as bravery. **Animation:** short 180ms fades, subtle progress transitions, respect reduced motion, no forced timers. **Typography:** Georgia display serif with system sans body and monospaced compact dates. **Brand:** a historical narrative game about the ways ordinary lives build resilience; thoughtful, human, hopeful. **Voice:** 'Every life leaves a mark.' and 'You cannot choose the world you inherit. You can choose what you leave behind.' **Wordmark:** custom serif LEGACY with an abstract branching-path emblem. **Signature color:** clay #a95e3a.
