// Service worker. Bump CACHE whenever the file list changes.
// - the page and the app's own css/js: network first (a deploy updates them together), cache when offline
// - CDN libraries, icons, manifest: cache first
const CACHE='treasure-hunt-v32';
const APP=[
 './css/app.css',
 './js/vendor/qrcode.js',
 './js/core.js',
 './js/i18n.js',
 './js/data/he/strings.js',
 './js/data/he/letters.js',
 './js/data/he/banks.js',
 './js/data/he/place.js',
 './js/themes.js',
 './js/data/he/themes.js',
 './js/data/he/stories.js',
 './js/puzzles/kit.js',
 './js/puzzles/maze.js',
 './js/puzzles/picture.js',
 './js/puzzles/sound.js',
 './js/puzzles/count.js',
 './js/puzzles/shadow.js',
 './js/puzzles/move.js',
 './js/puzzles/rebus.js',
 './js/puzzles/size.js',
 './js/puzzles/arrows.js',
 './js/puzzles/riddles.js',
 './js/puzzles/trivia.js',
 './js/puzzles/symbol.js',
 './js/puzzles/mirror.js',
 './js/puzzles/math.js',
 './js/puzzles/impostor.js',
 './js/puzzles/acrostic.js',
 './js/puzzles/clock.js',
 './js/puzzles/coords.js',
 './js/puzzles/seq.js',
 './js/puzzles/lock.js',
 './js/puzzles/diff.js',
 './js/puzzles/anagram.js',
 './js/puzzles/weave.js',
 './js/puzzles/shift.js',
 './js/puzzles/cross.js',
 './js/puzzles/logic.js',
 './js/puzzles/phone.js',
 './js/puzzles/pigpen.js',
 './js/puzzles/wordsearch.js',
 './js/puzzles/morse.js',
 './js/puzzles/coins.js',
 './js/puzzles/atbash.js',
 './js/puzzles/skip.js',
 './js/puzzles/grid.js',
 './js/puzzles/keyboard.js',
 './js/puzzles/binary.js',
 './js/puzzles/longc.js',
 './js/puzzles/rhyme.js',
 './js/data/he/lessons.js',
 './js/puzzles/mathgrade.js',
 './js/puzzles/mathword.js',
 './js/puzzles/engword.js',
 './js/puzzles/engspell.js',
 './js/data/he/parasha.js',
 './js/data/he/quiz-science.js',
 './js/data/he/quiz-hebrew.js',
 './js/data/he/worlds.js',
 './js/data/he/heroes.js',
 './js/puzzles/parashaq.js',
 './js/engine.js',
 './js/render/notes.js',
 './js/render/paint.js',
 './js/store.js',
 './js/nikud.js',
 './js/ui.js','./js/feedback/config.js','./js/feedback/feedback.js',
 './js/export.js',
 './js/pwa.js',
 './js/boot.js'
];
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png',...APP,
 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',
 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(CORE.map(u=>c.add(new Request(u,{cache:'reload'}))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET')return;
 const url=new URL(req.url);
 const own=url.origin===location.origin;
 // the app page and its own scripts/styles: network first so updates arrive together, cache when offline
 if(req.mode==='navigate'||(own&&/\.(html|js|css)$/.test(url.pathname))){
  e.respondWith(fetch(req,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(req,c))}return r}).catch(()=>caches.match(req).then(r=>r||(req.mode==='navigate'?caches.match('./'):Response.error()))));return;
 }
 // libraries, fonts, icons: cache first
 e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(CACHE).then(x=>x.put(req,c))}return r})));
});
