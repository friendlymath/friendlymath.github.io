import { describe, it, expect } from 'vitest';
import { MACROARGOMENTI, macroL } from '../src/lib/mondo';

/** Luminanza relativa WCAG e rapporto di contrasto. */
const lum = (hex: string) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const contrasto = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

describe('identità dei macroargomenti', () => {
  it('ogni macroargomento ha colore e icona distinti', () => {
    const m = MACROARGOMENTI as readonly { colore?: string; icona?: string }[];
    const colori = m.map((x) => x.colore ?? '');
    const icone = m.map((x) => x.icona ?? '');
    colori.forEach((c) => expect(c).toMatch(/^#[0-9a-f]{6}$/));
    expect(new Set(colori).size).toBe(8);
    icone.forEach((i) => expect(i.length).toBeGreaterThan(0));
    expect(new Set(icone).size).toBe(8);
  });
  it('i colori si leggono su pergamena e su scuro', () => {
    for (const x of MACROARGOMENTI as readonly { colore?: string }[]) {
      expect(contrasto(x.colore ?? '#000000', '#f4ead5'), x.colore).toBeGreaterThanOrEqual(3);
      expect(contrasto(x.colore ?? '#000000', '#1e1a16'), x.colore).toBeGreaterThanOrEqual(3);
    }
  });
  it('macroL porta colore e icona anche in inglese', () => {
    expect((macroL('algebra', 'en') as { colore?: string }).colore).toBeDefined();
  });
});

import { existsSync, readFileSync } from 'node:fs';
import { SLUG_MACRO } from '../src/lib/mondo';
import type { NodoMappa } from '../src/lib/mappe';

const leggi = (slug: string, en = false) => {
  const f = `src/data/mappe/${en ? 'en/' : ''}${slug}.json`;
  return existsSync(f) ? (JSON.parse(readFileSync(f, 'utf8')).data as NodoMappa) : undefined;
};
const visita = (n: NodoMappa, f: (n: NodoMappa, p: number) => void, p = 0) => { f(n, p); n.children?.forEach((c) => visita(c, f, p + 1)); };
const forma = (n: NodoMappa): unknown => [n.id, (n.children ?? []).map(forma)];
const profondita = (n: NodoMappa): number => (n.children?.length ? 1 + Math.max(...n.children.map(profondita)) : 0);
const esiste = (link: string) => {
  const m = link.match(/^\/(?:en\/)?(libro|storia)\/(.+?)\/$/);
  if (!m) return false;
  const lingua = link.startsWith('/en/') ? 'en' : 'it';
  return m[1] === 'libro' ? existsSync(`src/content/lezioni/${lingua}/${m[2]}.mdx`) : existsSync(`src/content/storia/${lingua}/${m[2]}.mdx`);
};

describe.each(SLUG_MACRO)('mappa %s', (slug) => {
  const it_ = leggi(slug), en = leggi(slug, true);
  it('ogni macroargomento ha la mappa IT ed EN', () => { expect(it_).toBeDefined(); expect(en).toBeDefined(); });
  it('IT ed EN hanno la stessa struttura', () => expect(forma(en!)).toEqual(forma(it_!)));
  it('ogni mappa rispetta la struttura', () => {
    expect(it_!.children!.length).toBeGreaterThanOrEqual(5);
    expect(it_!.children!.length).toBeLessThanOrEqual(8);
    expect(profondita(it_!)).toBeGreaterThanOrEqual(2);
    expect(profondita(it_!)).toBeLessThanOrEqual(4);
  });
  it('i link esistono', () => {
    const coppie: [string | undefined, string | undefined][] = [];
    const ids = new Map<string, string | undefined>();
    visita(en!, (n) => ids.set(n.id, n.link));
    visita(it_!, (n) => coppie.push([n.link, ids.get(n.id)]));
    for (const [a, b] of coppie) {
      if (!a) { expect(b).toBeUndefined(); continue; }
      expect(esiste(a), a).toBe(true);
      expect(b).toBe(`/en${a}`);
      expect(esiste(b!), b).toBe(true);
    }
  });
  it('ogni lezione del macroargomento compare nella mappa', () => {
    const link = new Set<string>();
    visita(it_!, (n) => n.link && link.add(n.link));
    const dir = `src/content/lezioni/it/${slug}`;
    if (!existsSync(dir)) return;
    for (const f of require('node:fs').readdirSync(dir) as string[]) {
      if (f.startsWith('guardiano')) continue;
      expect(link.has(`/libro/${slug}/${f.replace('.mdx', '')}/`), f).toBe(true);
    }
  });
});
