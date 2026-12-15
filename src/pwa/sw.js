/* FriendlyMath — service worker dell'app installabile.
 * Modello: a fine build src/pwa/integrazione.mjs sostituisce il segnaposto qui sotto con versione ed elenco dei file da salvare subito.
 * Lavora solo con file di questo stesso sito: le richieste verso altri domini non vengono toccate (e il sito non ne fa).
 * Tutto ciò che salva resta nella cache del browser, sul dispositivo: non sono cookie e nessuno li riceve.
 */
const PIANO = self.__FM_PIANO__;
const BASE = 'fm-base-' + PIANO.versione; // struttura base: cambia a ogni versione del sito
const PAGINE = 'fm-pagine'; // pagine aperte o scaricate
const RISORSE = 'fm-risorse'; // JS, CSS, font, immagini, PDF aperti
const REV = 'x-fm-rev';

const conLimite = async (elenco, n, lavoro) => {
  const coda = [...elenco];
  await Promise.all(Array.from({ length: n }, async () => { while (coda.length) await lavoro(coda.shift()); }));
};

/** Copia "pulita" (senza il segno di redirect) con l'impronta del contenuto. */
const conRevisione = async (r, rev) => {
  const h = new Headers(r.headers);
  h.set(REV, rev);
  return new Response(await r.blob(), { status: r.status, statusText: r.statusText, headers: h });
};

self.addEventListener('install', (evento) => {
  evento.waitUntil((async () => {
    const cache = await caches.open(BASE);
    const vecchie = await Promise.all((await caches.keys()).filter((k) => k.startsWith('fm-base-') && k !== BASE).map((k) => caches.open(k)));
    await conLimite(PIANO.precache, 6, async ([url, rev]) => {
      // file identico già salvato con la versione precedente: si riusa senza riscaricarlo
      for (const c of vecchie) {
        const r = await c.match(url);
        if (r && r.headers.get(REV) === rev) return cache.put(url, r);
      }
      const r = await fetch(url, { cache: 'no-cache' });
      if (r.status !== 200) throw new Error(`precache ${url}: ${r.status}`);
      await cache.put(url, await conRevisione(r, rev));
    });
    // Prima installazione: subito attivo. Aggiornamenti: aspetta che la pagina chieda "Aggiorna".
    if (!self.registration.active) await self.skipWaiting();
  })());
});

self.addEventListener('activate', (evento) => {
  evento.waitUntil((async () => {
    const nuovi = new Set(PIANO.precache.map(([u]) => u));
    const risorse = await caches.open(RISORSE);
    for (const k of await caches.keys()) {
      if (!k.startsWith('fm-base-') || k === BASE) continue;
      // le pagine salvate con la versione precedente usano ancora i suoi JS e CSS: li teniamo, così restano leggibili offline
      const vecchia = await caches.open(k);
      for (const req of await vecchia.keys()) {
        const p = new URL(req.url).pathname;
        if (p.startsWith('/_astro/') && !nuovi.has(p) && !(await risorse.match(req))) await risorse.put(req, await vecchia.match(req));
      }
      await caches.delete(k);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('message', (evento) => {
  if (evento.data && evento.data.tipo === 'attiva') self.skipWaiting();
  if (evento.data && evento.data.tipo === 'versione' && evento.ports[0]) evento.ports[0].postMessage(PIANO.versione);
});

const attesa = (ms) => new Promise((ok) => setTimeout(ok, ms));
const chiavePagina = (url) => url.origin + url.pathname;

async function cercaPagina(url) {
  const chiavi = [chiavePagina(url)];
  if (!url.pathname.endsWith('/') && !/\.[a-z0-9]+$/i.test(url.pathname)) chiavi.push(chiavePagina(url) + '/');
  for (const nome of [BASE, PAGINE]) {
    const c = await caches.open(nome);
    for (const k of chiavi) { const r = await c.match(k); if (r) return r; }
  }
  return undefined;
}

async function salvaPagina(url, r) {
  if (r.status === 200 && r.type === 'basic' && !r.redirected) await (await caches.open(PAGINE)).put(chiavePagina(url), r);
}

/** Pagine: prima la rete (contenuti sempre freschi), poi la copia salvata, poi la pagina offline. */
async function pagina(evento) {
  const url = new URL(evento.request.url);
  const salvata = await cercaPagina(url);
  const rete = fetch(evento.request);
  try {
    // con una copia in mano non si aspetta una rete lentissima più di 4 secondi
    const r = salvata ? await Promise.race([rete, attesa(4000)]) : await rete;
    if (r) {
      evento.waitUntil(salvaPagina(url, r.clone()).catch(() => {}));
      return r;
    }
    evento.waitUntil(rete.then((x) => salvaPagina(url, x)).catch(() => {}));
    return salvata;
  } catch {
    if (salvata) return salvata;
    const offline = url.pathname === '/en' || url.pathname.startsWith('/en/') ? '/en/offline/' : '/offline/';
    return (await caches.match(offline)) || new Response('Offline', { status: 503, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  }
}

/** File con l'impronta nel nome (/_astro/): non cambiano mai, quindi prima la cache. */
async function immutabile(req) {
  const salvato = await caches.match(req);
  if (salvato) return salvato;
  const r = await fetch(req);
  if (r.status === 200) await (await caches.open(RISORSE)).put(req, r.clone());
  return r;
}

/** Altri file (immagini, icone, PDF): subito la copia salvata, e intanto la si aggiorna. */
async function aggiornaDopo(evento) {
  const req = evento.request;
  const salvato = await caches.match(req, { ignoreSearch: true });
  const rete = fetch(req).then(async (r) => {
    if (r.status === 200 && r.type === 'basic') await (await caches.open(RISORSE)).put(req, r.clone());
    return r;
  });
  if (salvato) { evento.waitUntil(rete.catch(() => {})); return salvato; }
  return rete;
}

self.addEventListener('fetch', (evento) => {
  const req = evento.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // altri domini: mai toccati
  if (url.pathname === '/sw.js' || url.pathname === '/offline-elenco.json') return;
  if (req.mode === 'navigate') return evento.respondWith(pagina(evento));
  if (url.pathname.startsWith('/_astro/')) return evento.respondWith(immutabile(req));
  evento.respondWith(aggiornaDopo(evento));
});
