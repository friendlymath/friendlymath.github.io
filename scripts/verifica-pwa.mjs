// Verifica dell'app installabile nel sito compilato. Prima: npx astro build && npx astro preview
// Uso: node scripts/verifica-pwa.mjs [http://localhost:4321]
// Controlla: nessun errore JS, nessuna richiesta verso altri domini, ancore valide, registrazione del service worker,
// funzionamento offline, avviso di nuova versione, "Scarica tutto".
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright'); // Playwright preinstallato globalmente

const SITO = process.argv[2] || 'http://localhost:4321';
const origine = new URL(SITO).origin;
const problemi = [];
const ok = (cond, msg) => { console.log(`${cond ? '✓' : '✗'} ${msg}`); if (!cond) problemi.push(msg); };

const browser = await chromium.launch();
const contesto = await browser.newContext({ locale: 'it-IT', serviceWorkers: 'allow' });
// la lingua scelta = quella della pagina, così il reindirizzamento automatico di lingua non interferisce
await contesto.addInitScript(() => { try { localStorage.setItem('friendlymath:lingua', location.pathname.startsWith('/en') ? 'en' : 'it'); } catch {} });
const errori = [], esterne = [];
contesto.on('request', (r) => { const u = new URL(r.url()); if (/^https?:$/.test(u.protocol) && u.origin !== origine) esterne.push(r.url()); });
contesto.on('weberror', (e) => errori.push(e.error().message));
const p = await contesto.newPage();
p.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errori.push(m.text()); });

// 1. Pagine toccate: errori JS e ancore
const PAGINE = ['/', '/en/', '/app/', '/en/app/', '/offline/', '/en/offline/', '/privacy/', '/en/privacy/', '/mappa-del-sito/', '/en/mappa-del-sito/'];
for (const u of PAGINE) {
  const r = await p.goto(SITO + u, { waitUntil: 'load' });
  ok(r?.status() === 200 && new URL(p.url()).pathname === u, `${u} si apre`);
  const rotte = await p.evaluate(async () => {
    const fuori = [];
    const ids = (doc) => new Set([...doc.querySelectorAll('[id]')].map((e) => e.id));
    const qui = ids(document);
    const altre = new Map();
    for (const a of document.querySelectorAll('a[href*="#"]')) {
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !url.hash || url.hash === '#') continue;
      const id = decodeURIComponent(url.hash.slice(1));
      if (url.pathname === location.pathname) { if (!qui.has(id)) fuori.push(a.getAttribute('href')); continue; }
      if (!altre.has(url.pathname)) altre.set(url.pathname, fetch(url.pathname).then((r) => r.text()).then((t) => ids(new DOMParser().parseFromString(t, 'text/html'))));
      if (!(await altre.get(url.pathname)).has(id)) fuori.push(a.getAttribute('href'));
    }
    return fuori;
  });
  ok(rotte.length === 0, `${u}: ancore valide${rotte.length ? ' — rotte: ' + rotte.join(', ') : ''}`);
}

// 2. Manifest e icone
await p.goto(SITO + '/');
const man = await p.evaluate(async () => { const l = document.querySelector('link[rel=manifest]'); return (await fetch(l.href)).json(); });
ok(man.display === 'standalone' && man.start_url === '/' && man.icons.length >= 4, 'manifest IT valido');
for (const i of man.icons) ok((await p.request.get(SITO + i.src)).ok(), `icona ${i.src} raggiungibile`);
ok((await p.request.get(SITO + '/icone/apple-touch-icon.png')).ok(), 'apple-touch-icon raggiungibile');

// 3. Registrazione del service worker e struttura base salvata
const stato = await p.evaluate(async () => {
  const reg = await navigator.serviceWorker.ready;
  for (let i = 0; i < 100 && !navigator.serviceWorker.controller; i++) await new Promise((r) => setTimeout(r, 100));
  const base = (await caches.keys()).find((k) => k.startsWith('fm-base-'));
  return { scope: reg.scope, attivo: !!reg.active, controlla: !!navigator.serviceWorker.controller, base, n: base ? (await (await caches.open(base)).keys()).length : 0 };
});
ok(stato.attivo && stato.scope === origine + '/', `service worker registrato e attivo (scope ${stato.scope})`);
ok(stato.controlla, 'il service worker controlla la pagina già alla prima visita');
const piano = JSON.parse(readFileSync('dist/sw.js', 'utf8').match(/const PIANO = (\{.*?\});/s)[1]);
ok(stato.n === piano.precache.length, `struttura base salvata: ${stato.n}/${piano.precache.length} file`);

// 4. Offline: pagine visitate, struttura base, pagina di riserva
const LEZIONE = '/libro/numeri/radicali/';
await p.goto(SITO + LEZIONE, { waitUntil: 'load' });
await p.waitForTimeout(500);
await contesto.setOffline(true);
for (const [u, atteso] of [['/', 'FriendlyMath'], [LEZIONE, 'Radicali'], ['/libro/', 'Libro'], ['/en/app/', 'The FriendlyMath app']]) {
  await p.goto(SITO + u, { waitUntil: 'load' });
  ok((await p.title()).toLowerCase().includes(atteso.toLowerCase()), `offline: ${u} si apre ("${await p.title()}")`);
}
await p.goto(SITO + '/storia/', { waitUntil: 'load' });
ok((await p.title()).startsWith('Sei offline'), 'offline: pagina mai aperta → pagina di riserva in italiano');
ok(await p.locator('[data-salvate] a').count() >= 3, 'la pagina offline elenca le pagine salvate');
await p.goto(SITO + '/en/storia/', { waitUntil: 'load' });
ok((await p.title()).startsWith('You are offline'), 'offline: pagina inglese mai aperta → pagina di riserva in inglese');
const css = await p.evaluate(() => getComputedStyle(document.body).backgroundColor);
ok(css !== 'rgba(0, 0, 0, 0)', `offline: lo stile viene dalla cache (${css})`);
await contesto.setOffline(false);

// 5. Nuova versione: cambia sw.js, la pagina mostra l'avviso, "Aggiorna" ricarica con il nuovo service worker
const originale = readFileSync('dist/sw.js', 'utf8');
try {
  writeFileSync('dist/sw.js', originale + '\n// prova di aggiornamento\n');
  await p.goto(SITO + '/', { waitUntil: 'load' });
  await p.evaluate(async () => (await navigator.serviceWorker.getRegistration()).update());
  await p.locator('[data-nuova-versione]').waitFor({ state: 'visible', timeout: 15000 });
  ok(true, 'avviso "Nuova versione disponibile" mostrato');
  await Promise.all([p.waitForEvent('load', { timeout: 15000 }), p.click('[data-aggiorna]')]);
  const attesa = await p.evaluate(async () => !!(await navigator.serviceWorker.getRegistration()).waiting);
  ok(!attesa, 'dopo "Aggiorna" la nuova versione è attiva e la pagina si è ricaricata');
} catch (e) { ok(false, 'aggiornamento: ' + e.message); } finally { writeFileSync('dist/sw.js', originale); }

// 6. Scarica tutto (italiano) e poi offline una pagina mai aperta
await p.goto(SITO + '/app/', { waitUntil: 'load' });
await p.locator('[data-avvia-scarica]:not([disabled])').waitFor({ timeout: 10000 });
ok(/MB/.test(await p.locator('[data-peso]').textContent()), `peso mostrato: ${await p.locator('[data-peso]').textContent()}`);
const t0 = Date.now();
await p.click('[data-avvia-scarica]');
await p.locator('[data-esito]', { hasText: /Fatto|mancano|non riuscito/ }).waitFor({ timeout: 300000 });
ok((await p.locator('[data-esito]').textContent()).includes('Fatto'), `scarica tutto: ${await p.locator('[data-esito]').textContent()} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
await contesto.setOffline(true);
await p.goto(SITO + '/storia/', { waitUntil: 'load' });
ok(!(await p.title()).startsWith('Sei offline'), `dopo "Scarica tutto", offline si apre anche /storia/ ("${await p.title()}")`);
await contesto.setOffline(false);

ok(errori.length === 0, `nessun errore JS${errori.length ? ': ' + [...new Set(errori)].slice(0, 5).join(' | ') : ''}`);
ok(esterne.length === 0, `nessuna richiesta verso altri domini${esterne.length ? ': ' + esterne.slice(0, 5).join(', ') : ''}`);
await browser.close();
console.log(problemi.length ? `\n${problemi.length} problemi` : '\nTutto a posto.');
process.exit(problemi.length ? 1 : 0);
