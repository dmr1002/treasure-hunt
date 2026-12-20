# Architecture

A static site with no build step. `index.html` loads plain classic scripts in order. Every script adds to one global namespace, `window.TH`. It works from GitHub Pages, from `file://`, and as a multi-file claude.ai artifact, because all paths are relative.

```
index.html            markup only; text tagged with data-i18n*
css/app.css           all styles (design layer + printed notes)
js/vendor/qrcode.js   QR library (global `qrcode`)
js/core.js            TH.util (seeded rng, hs, pick, shuffle, esc), TH.registry(), TH.config
js/i18n.js            TH.i18n: language packs, t(key, vars), apply() for the page
js/data/he/           Hebrew content: strings, letters, banks, place parser, themes, stories
js/themes.js          TH.themes / TH.stories registries (+ forState, paletteFor)
js/puzzles/kit.js     TH.puzzles registry + shared puzzle HTML helpers (TH.pz)
js/puzzles/<id>.js    one file per puzzle type (35)
js/engine.js          TH.levels, TH.place, TH.engine.plan / hunt / build
js/render/notes.js    TH.renderers + the 'notes' renderer (notes, prologue, certificate, solutions)
js/render/paint.js    canvases (mirror, shadow, maze) and font fitting after mount
js/store.js           TH.store: form state + migrations, saved hunts
js/nikud.js           Dicta nikud (online only)
js/ui.js              form <-> state, live preview, swap, chips (TH.app)
js/export.js          print + PDF (html2canvas + jsPDF from TH.config.libs)
js/pwa.js             service worker registration, install/share, claude.ai capabilities
js/boot.js            starts the app
sw.js                 offline cache (list every new file in APP, bump CACHE)
```

## Pipeline

`state + seed -> TH.engine.hunt() -> model -> renderer -> HTML -> TH.render.paint()`

* `plan()` picks one puzzle type for each place. It uses the level, the `fits()` checks, a seeded score, the family no-repeat rule and the swap counter. When "replace puzzle" is pressed, it takes the next candidate.
* `hunt()` returns a plain data model. Each note has place, type, level, `puzzleHtml`, story bits (chapter, scene, intro, tease), `piece` (meta-puzzle letters) and kid. It also has the final note, theme, story, names and kids. The model has no page layout in it.
* `TH.engine.build(st, seed)` = `hunt()` + the 'notes' renderer. This is what the app shows and prints.

**Determinism.** The same state and seed always give the same hunt, and saved hunts depend on that. Do not change `hs`, `rngFrom`, the seed strings in `plan` and `hunt`, or the order in which puzzles are registered. `tests/golden.test.js` checks this.

## Add a puzzle type

1. Create `js/puzzles/<id>.js`:
   ```js
   (function(TH){
   const {pick}=TH.util, {AB}=TH.data.he, {encAns}=TH.pz;
   TH.puzzles.register({
     id:'myType', name:'שם בעברית', levels:[2,3,4], family:'cipher',
     intro:'one story line',
     fits:(p,lv,ctx)=>TH.pz.measure(p).en<=8,              // p = parsed place {text, kw, pre, post, emo, ew}
     make:(p,lv,r,ctx)=>({html:`…${encAns(p)}`, extra:'for the solutions page'}),
     // optional: solution(note), tip, hardRead, noNikud, special, needsClaude, penalty, lang
   });
   })(window.TH);
   ```
2. Add `<script src="js/puzzles/<id>.js">` **after the last puzzle** in `index.html`. Registration order feeds the seeded picker, so a type inserted in the middle changes existing hunts.
3. Add the file to `APP` in `sw.js` and bump `CACHE`.

The type checkbox, the swap button, family no-repeat, the solutions row and the nikud exclusion all come from the registry. Use only `r` (the seeded rng) for randomness.

## Add a theme or story

Add a `TH.themes.register({id, label, chip, deco, who, pw, intro, end, palette?, hero?})` call to `js/data/he/themes.js`. `hero` is the story used when story = "auto". Its fields are `{title, open, oath, ch[], sc[], hd[], end}`, and `{מי}` in `open` becomes the team name. The chip, the `<select>` option, the print palette and the hero story all follow from that call. Page colours are optional: add a `:root[data-kid-theme=<id>]` rule in `css/app.css`.

Stories for the story select work the same way, with `TH.stories.register(...)` in `js/data/he/stories.js`.

## Add a language (e.g. English)

1. Create `js/data/en/strings.js` with `TH.i18n.add('en',{dir:'ltr',name:'English',strings:{…}})`. Copy every key from the Hebrew file; a missing key falls back to Hebrew.
2. Add `letters.js`, `banks.js` and `place.js` (`parsePlace`) under `js/data/en/`, then themes and stories registered with `lang:'en'`.
3. Puzzles are language-specific. Register English variants with `lang:'en'`. They can reuse an existing `id`, so swaps and type settings carry over. `TH.puzzles.available()` only returns puzzles for the current language. The puzzle helpers in `kit.js` currently use `TH.data.he`; route them through the current language when the second language lands.
4. Call `TH.i18n.setLang('en')` before `ui.js` runs (for example from a saved setting or `?lang=en`). `apply()` sets `<html lang dir>`.

## Add a renderer

```js
TH.renderers.register({id:'map', render(model){ return html }, paint(root, model){ /* optional, after mount */ }});
const model = await TH.engine.hunt(st, st.seed);
const html  = TH.renderers.get('map').render(model);
```
A renderer only reads the model, so it cannot change the hunt.

## Where the planned features plug in

* **Treasure-map page.** Add a renderer `js/render/map.js` that draws the route from `model.notes[].place` (the `emo` and `text` fields) as an SVG page. It can be appended after the notes pages, behind an option in the form.
* **Outdoor area on Google Maps.** Store the area in the state, for example `st.area = {center, polygon}`. The saved-hunt snapshot will carry it automatically. Add an `outdoor` place parser or extra place fields such as `lat` and `lng` in `TH.place`. A renderer can then show markers or a static map, and an outdoor puzzle family (compass, steps, landmarks) can register with `fits()` that checks `p.lat`. Load the Maps script on demand, the way `export.js` loads the PDF libraries, and add its host to `sw.js` if it should be cached.
* **Age-relative difficulty.** `TH.levels.forAge(age, st)` is the only mapping from age and slider to level.

## Storage

`TH.store` keeps the form state in `localStorage['matmon-app-v1']`. Stored states go through the ordered `MIGRATIONS` list. A migration with an `id` runs once per browser.

Saved hunts are in `localStorage['matmon-hunts']` as `{v, items[]}`:
`hunts.snapshot(st,{title}) / save(snap) / list() / get(id) / remove(id) / stateOf(rec)`.
A record stores the full state, the seed, the swaps, the app version and the language. To regenerate the same hunt, use `TH.engine.build(TH.store.hunts.stateOf(rec), rec.seed)`. There is no UI for saved hunts yet.

## Tests

These need puppeteer-core, html2canvas and jspdf on `NODE_PATH`, plus Chrome.

```
NODE_PATH=…/node_modules node tests/golden.test.js record --ref <commit> --out DIR   # old output
NODE_PATH=…/node_modules node tests/golden.test.js compare --out DIR                 # must be 0 diffs
NODE_PATH=…/node_modules node tests/ui.test.js compare --out DIR                     # UI checks + DOM snapshots
```
