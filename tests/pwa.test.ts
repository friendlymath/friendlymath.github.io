import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
// @ts-expect-error modulo JS senza tipi
import { pianoOffline, PAGINE_BASE, urlDi } from '../src/pwa/precache.mjs';

/** Larghezza e altezza di un PNG, lette dall'intestazione IHDR. */
const latoPng = (p: string) => {
  const b = readFileSync(p);
  expect(b.subarray(1, 4).toString('ascii'), `${p} non è un PNG`).toBe('PNG');
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
};

describe('manifest dell’app (IT ed EN)', () => {
  for (const [file, lang, start] of [['public/manifest.webmanifest', 'it', '/'], ['public/en/manifest.webmanifest', 'en', '/en/']]) {
    const m = JSON.parse(readFileSync(file, 'utf8'));
    it(`${file}: campi obbligatori`, () => {
      expect(m.lang).toBe(lang);
      expect(m.name).toMatch(/FriendlyMath/);
      expect(m.short_name.length).toBeLessThanOrEqual(12); // non viene tagliato sotto l'icona
      expect(m.start_url).toBe(start);
      expect(m.id).toBe(start);
      expect(m.scope).toBe('/');
      expect(m.start_url.startsWith(m.scope)).toBe(true);
      expect(m.display).toBe('standalone');
      expect(m.theme_color).toMatch(/^#[0-9a-f]{6}$/i);
      expect(m.background_color).toMatch(/^#[0-9a-f]{6}$/i);
    });
    it(`${file}: icone 192 e 512, normali e maskable, presenti e delle misure dichiarate`, () => {
      for (const purpose of ['any', 'maskable']) for (const lato of [192, 512]) {
        const i = m.icons.find((x: { purpose: string; sizes: string }) => x.purpose === purpose && x.sizes === `${lato}x${lato}`);
        expect(i, `${purpose} ${lato}`).toBeTruthy();
        expect(i.type).toBe('image/png');
        expect(latoPng(`public${i.src}`)).toEqual([lato, lato]);
      }
    });
    it(`${file}: scorciatoie verso pagine esistenti`, () => {
      for (const s of m.shortcuts) expect(existsSync(`src/pages${s.url.replace(/\/$/, '')}/index.astro`) || existsSync(`src/pages${s.url.replace(/\/$/, '')}.astro`), s.url).toBe(true);
    });
  }
  it('apple-touch-icon 180×180', () => expect(latoPng('public/icone/apple-touch-icon.png')).toEqual([180, 180]));
});

describe('ogni pagina collega manifest e meta per iOS', () => {
  const base = readFileSync('src/layouts/Base.astro', 'utf8');
  it('Base.astro', () => {
    expect(base).toMatch(/rel="manifest" href=\{l === 'en' \? '\/en\/manifest\.webmanifest' : '\/manifest\.webmanifest'\}/);
    expect(base).toContain('rel="apple-touch-icon" href="/icone/apple-touch-icon.png"');
    expect(base).toContain('name="theme-color"');
    expect(base).toContain('apple-mobile-web-app-title');
    expect(base).toContain('<AvvisoApp />');
  });
  it('il service worker viene registrato (solo nel sito pubblicato)', () => {
    expect(readFileSync('src/components/AvvisoApp.astro', 'utf8')).toMatch(/if \(import\.meta\.env\.PROD\) avvia\(\)/);
    expect(readFileSync('src/scripts/pwa.ts', 'utf8')).toContain("navigator.serviceWorker.register('/sw.js', { scope: '/' })");
  });
  it('pagine /app/ e /offline/ in entrambe le lingue', () => {
    for (const p of ['app', 'offline']) for (const d of ['src/pages', 'src/pages/en']) expect(existsSync(`${d}/${p}.astro`), `${d}/${p}.astro`).toBe(true);
  });
});

describe('service worker: solo questo sito', () => {
  const sw = readFileSync('src/pwa/sw.js', 'utf8');
  it('ha il segnaposto per il piano di build', () => expect(sw).toContain('self.__FM_PIANO__'));
  it('ignora le richieste verso altri domini', () => expect(sw).toContain('if (url.origin !== self.location.origin) return;'));
  it('non contiene indirizzi esterni', () => expect(sw).not.toMatch(/https?:\/\//));
  it('non usa importScripts (niente CDN)', () => expect(sw).not.toMatch(/importScripts\s*\(/));
});

describe('piano offline', () => {
  const f = (file: string, byte = 100, hash = 'h') => ({ file, byte, hash });
  const pagine = PAGINE_BASE.flatMap((p: string) => [p, `/en${p}`]).map((u: string) => f(`${u.slice(1)}index.html`));
  const statici = ['manifest.webmanifest', 'en/manifest.webmanifest', 'favicon.svg', 'icone/icona-192.png', 'icone/apple-touch-icon.png'].map((x) => f(x));
  const tutti = [...pagine, ...statici, f('_astro/a.1.js'), f('_astro/grafici.9.js', 1_000_000), f('_astro/b.2.css'), f('_astro/nunito-latin-wght-normal.x.woff2'), f('_astro/nunito-cyrillic-wght-normal.y.woff2'),
    f('libro/x/index.html', 1000), f('en/libro/x/index.html', 2000), f('pdf/a.pdf', 99999), f('ritratti/r.webp', 10), f('404.html'), f('sw.js')];
  const piano = pianoOffline(tutti);
  it('urlDi', () => { expect(urlDi('index.html')).toBe('/'); expect(urlDi('en/libro/x/index.html')).toBe('/en/libro/x/'); });
  it('salva subito struttura base IT/EN, JS, CSS e font latini, non le altre lezioni', () => {
    const u = piano.precache.map(([x]: [string]) => x);
    for (const p of ['/', '/en/', '/offline/', '/en/offline/', '/libro/', '/en/app/', '/_astro/a.1.js', '/_astro/b.2.css', '/_astro/nunito-latin-wght-normal.x.woff2']) expect(u).toContain(p);
    for (const p of ['/libro/x/', '/_astro/grafici.9.js', '/_astro/nunito-cyrillic-wght-normal.y.woff2', '/pdf/a.pdf']) expect(u).not.toContain(p);
  });
  it('“Scarica tutto” separa le lingue e lascia fuori PDF, 404 e sw.js', () => {
    expect(piano.pacchetti.it.url).toContain('/libro/x/');
    expect(piano.pacchetti.it.url).not.toContain('/en/libro/x/');
    expect(piano.pacchetti.en.url).toContain('/en/libro/x/');
    for (const p of ['it', 'en'] as const) {
      expect(piano.pacchetti[p].url).toContain('/ritratti/r.webp');
      for (const no of ['/pdf/a.pdf', '/404.html', '/sw.js']) expect(piano.pacchetti[p].url).not.toContain(no);
    }
  });
  it('la versione cambia quando cambia un file', () => {
    expect(pianoOffline(tutti).versione).toBe(piano.versione);
    expect(pianoOffline(tutti.map((x) => (x.file === 'libro/x/index.html' ? { ...x, hash: 'z' } : x))).versione).not.toBe(piano.versione);
  });
  it('si ferma se manca una pagina della struttura base', () => {
    expect(() => pianoOffline(tutti.filter((x) => x.file !== 'en/offline/index.html'))).toThrow(/en\/offline/);
  });
});

describe.skipIf(!existsSync('dist/sw.js'))('build: dist/sw.js e offline-elenco.json', () => {
  it('sw.js ha il piano al posto del segnaposto', () => {
    const sw = readFileSync('dist/sw.js', 'utf8');
    expect(sw).not.toContain('self.__FM_PIANO__');
    expect(sw).toMatch(/const PIANO = \{"versione":"[0-9a-f]{12}","precache":\[\["\/",/);
  });
  it('offline-elenco.json elenca le pagine delle due lingue', () => {
    const e = JSON.parse(readFileSync('dist/offline-elenco.json', 'utf8'));
    expect(e.it.url.length).toBeGreaterThan(200);
    expect(e.en.url.length).toBeGreaterThan(200);
    expect(e.it.url.every((u: string) => !u.startsWith('/en/'))).toBe(true);
  });
});
