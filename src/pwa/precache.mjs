/**
 * App installabile (PWA): quali file il service worker salva subito e quali si possono scaricare tutti insieme.
 * Funzioni pure, usate dall'integrazione di build (src/pwa/integrazione.mjs) e dai test.
 */
import { createHash } from 'node:crypto';

/** Pagine salvate all'installazione, in entrambe le lingue: la struttura base del sito. */
export const PAGINE_BASE = ['/', '/libro/', '/palestra/', '/mappe/', '/cammino/', '/eroe/', '/zaino/', '/app/', '/offline/'];

/** Da percorso di file in dist ("libro/x/index.html") a URL ("/libro/x/"). */
export const urlDi = (file) => '/' + file.replace(/\\/g, '/').replace(/(^|\/)index\.html$/, '$1');

const FONT_BASE = /^_astro\/(KaTeX_|[a-z0-9-]+-latin(-ext)?-wght)[^/]*\.woff2$/;
/** I moduli molto pesanti (es. la libreria dei grafici, ~1 MB) si salvano solo quando una pagina li usa. */
export const MAX_BYTE_SUBITO = 200 * 1024;
const ESCLUSI = /^(sw\.js|offline-elenco\.json|404\.html)$/;

/**
 * @param {{ file: string, byte: number, hash: string }[]} file tutti i file di dist (percorsi relativi, separatore /)
 * @returns {{ precache: [string, string][], pacchetti: Record<'it'|'en', { url: string[], byte: number }>, versione: string }}
 */
export function pianoOffline(file) {
  const perUrl = new Map(file.map((f) => [f.file.endsWith('.html') ? urlDi(f.file) : '/' + f.file, f]));
  const base = PAGINE_BASE.flatMap((p) => [p, `/en${p}`]);
  const risorse = file.filter((f) => (/^_astro\/[^/]+\.(css|js)$/.test(f.file) && f.byte <= MAX_BYTE_SUBITO) || FONT_BASE.test(f.file)).map((f) => '/' + f.file);
  const statici = ['/manifest.webmanifest', '/en/manifest.webmanifest', '/favicon.svg', '/icone/icona-192.png', '/icone/apple-touch-icon.png'];
  const precache = [...base, ...risorse, ...statici].map((u) => {
    const f = perUrl.get(u);
    if (!f) throw new Error(`PWA: manca in dist il file per ${u}`);
    return /** @type {[string, string]} */ ([u, f.hash]);
  });
  // "Scarica tutto": ogni pagina della lingua + tutte le risorse condivise (JS, CSS, font, ritratti). I PDF restano fuori (si salvano quando li apri).
  const comuni = file.filter((f) => /^(_astro|ritratti|icone)\//.test(f.file));
  const pacchetto = (en) => {
    const pagine = file.filter((f) => f.file.endsWith('.html') && !ESCLUSI.test(f.file) && f.file.startsWith('en/') === en);
    const tutti = [...pagine, ...comuni];
    return { url: tutti.map((f) => (f.file.endsWith('.html') ? urlDi(f.file) : '/' + f.file)), byte: tutti.reduce((s, f) => s + f.byte, 0) };
  };
  const versione = createHash('sha256').update(file.filter((f) => !ESCLUSI.test(f.file)).map((f) => f.file + f.hash).join('\n')).digest('hex').slice(0, 12);
  return { precache, pacchetti: { it: pacchetto(false), en: pacchetto(true) }, versione };
}
