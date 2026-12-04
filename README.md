# Legacy: The Resilience Timeline

A browser-based resilience game. Your mission is to help someone recover from hardship and grow their ability to bounce back through support, learning, recovery, and preparation. Community, nature, extreme weather, and food-system resilience deepen that mission. Each playthrough follows one fictional person through one lifetime; **history provides a changing setting, not the goal of the game.**

## Play

Open `index.html` in a browser, or serve the project root locally:

```sh
python3 -m http.server 3000
```

Then visit [http://localhost:3000](http://localhost:3000). No installation, build step, backend, external API, or runtime AI is required. The included illustration is a locally bundled, AI-generated decorative landscape—not a depiction of a real place. If web fonts are unavailable offline, the page falls back to system fonts.

Choose a random life or create a character and choose a setting, name, starting age, identity, occupation, resources, strength, health, and support circle. Identity does not impose an automatic penalty. Use **1–3** to choose during an event, **N** to continue after its outcome, and **Escape** to close dialogs. The game is untimed and responsive on mobile.

## The resilience mission and mechanics

The core objective is to build a person's capacity to bounce back from challenges. Resilience is the ability to recover and adapt, not to avoid every setback or endure alone. Players can ask for help, rest, learn from difficulties, and care for others. The story also shows how preparation strengthens communities facing extreme weather, how ecosystems recover when people protect them, and how resilient food systems support access to safe, nutritious food. It foregrounds the Sustainable Development Goals (SDGs) 2, 3, 4, 5, 10, 11, 13, and 16; event tags may also identify other relevant goals.

Each run has eight unique chapters and three choices per event. Six required mission events—preparation, personal setback, ecosystem, weather, food, and reflection—are joined by two randomly selected optional events from the larger, context-adapted deck of 18 templates. Earlier choices can set flags, mitigate later shocks, or schedule delayed effects. After a choice, one optional recovery action per chapter lets the character rest, ask for support, learn, or help their community, each with its own trade-offs.

The game tracks resilience, health, relationships, education, safety, resources, and community. During play, the resilience meter shows how the character's capacity changes from its starting value. The ending report also compares where the character began and ended, alongside deliberate recovery steps. A person's resilience may go down after hardship; that is not a moral failure. Legacy reflects contributions and recovery—not a measure of human worth:

```text
score = min(100, round(sum of legacy contributions × 0.65
                       + recovery actions × 2
                       + buffered challenges × 3))
```

Legacy categories are **Care and connection**, **Knowledge shared**, **Community strengthened**, **Nature protected**, and **Courage and change**. Wealth and lifespan are not scored. A character may complete the timeline, retire early, or die if health reaches zero; death is not treated as moral failure. The ending explains its reflection, and the displayed count of practical support acts is illustrative narrative bookkeeping—not a historically measured number of people.

Progress autosaves in one browser-local save slot when storage is available; it does not sync to the cloud. Replacing an unfinished life requires confirmation; starting again after an ending replaces the completed save directly. Export a completed journal first if you want to keep it. The journal and its Markdown export include immediate, arriving delayed, and recovery consequences. Restricted browsers may prevent saving, but the game remains playable and journal export remains available.

## Historical scope and sources

Twelve starting settings span antiquity to contemporary life across Africa, Asia, Europe, and the Americas. Names such as “England” and “Mali (modern-day)” are geographic labels, not claims that modern borders or identities map neatly onto the past. A linked source gives broad starting context, not evidence for the fictional character or an event. This is not a biography, a full historical simulation, or a simulation of the legal and cultural differences among all communities. The procedural generator is built into the game; it is not AI, and there is no historical-character mode.

| Starting setting and context | Source |
| --- | --- |
| Alexandria, Ptolemaic Egypt — port, trade, and agriculture | [Egypt in the Ptolemaic Period — The Metropolitan Museum of Art](https://www.metmuseum.org/essays/egypt-in-the-ptolemaic-period) |
| Rome, Roman Empire — imperial capital and varied urban lives | [Roman Empire — Encyclopaedia Britannica](https://www.britannica.com/place/Roman-Empire) |
| Kyoto, Japan — Heian-period imperial capital and court culture | [Heian period — Encyclopaedia Britannica](https://www.britannica.com/event/Heian-period) |
| Timbuktu, Mali Empire — Saharan trade and Islamic culture | [Timbuktu — Encyclopaedia Britannica](https://www.britannica.com/place/Timbuktu-Mali) |
| Florence, Italy — Renaissance commerce, patronage, and civic life | [Florence: History — Encyclopaedia Britannica](https://www.britannica.com/place/Florence/History) |
| Paris, France — Enlightenment-era intellectual life | [Enlightenment — Encyclopaedia Britannica](https://www.britannica.com/event/Enlightenment-European-history) |
| Manchester, England — cotton industry and the first industrial city | [The world's first industrial city — Science and Industry Museum](https://www.scienceandindustrymuseum.org.uk/objects-and-stories/worlds-first-industrial-city) |
| Calcutta, British India — colonial-era Bengal port city | [History of Kolkata — Encyclopaedia Britannica](https://www.britannica.com/place/Kolkata/History) |
| Montgomery, Alabama — segregation and civil rights organizing | [Modern Civil Rights Movement in Alabama — Encyclopedia of Alabama](https://encyclopediaofalabama.org/article/modern-civil-rights-movement-in-alabama/) |
| Lagos, Nigeria — independence-era port and commercial center | [Lagos — Encyclopaedia Britannica](https://www.britannica.com/place/Lagos-Nigeria) |
| Coastal Bangladesh — delta geography, history, and agriculture | [Bangladesh — Encyclopaedia Britannica](https://www.britannica.com/place/Bangladesh) |
| São Paulo, Brazil — metropolitan growth, migration, and industry | [São Paulo — Encyclopaedia Britannica](https://www.britannica.com/place/Sao-Paulo-Brazil) |

## Project structure and development

```text
index.html                 semantic app shell; classic deferred scripts
styles.css                 responsive visual design
js/settings.js             twelve researched setting pools
js/events.js               procedural event templates and choices
js/engine.js               seeded rules, stats, flags, delayed effects, endings
js/app.js                  interface, local saves, journal, keyboard controls
assets/                    local landscape illustration and favicon
research/settings/*.json   source records for settings
scripts/                    build and settings compiler
tests/                     Node built-in engine/content tests
```

Node.js **18 or newer** is optional and only needed for tests or building:

```sh
npm test       # run the test suite
npm run build  # copy the static game to dist/
```

To add a setting, add a sourced JSON record under `research/settings/` and run `node scripts/compile-settings.js`. To add an event, follow the three-choice template convention in `js/events.js`; use the engine’s stat vocabulary: `resilience`, `health`, `relationships`, `education`, `safety`, `resources`, and `community`. The engine reserves `foundation`, `setback`, `ecosystem`, `weather`, `food`, and `reflection` as required event IDs.

## GitHub Pages

No backend or build is needed for static hosting. In the repository, open **Settings → Pages**, select branch **`main`** and folder **`/(root)`**, then save. Pages availability for a private repository depends on the GitHub plan. If your plan requires a public repository, you must choose to change its visibility yourself; that change is not automatic. This README does not imply that Pages is already published or live.
