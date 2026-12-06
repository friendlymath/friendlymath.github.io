import { describe, it, expect } from 'vitest';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

/** Ogni scheda dell'Eserciziario: lezione esistente in IT e EN, stesse voci nelle due lingue, abbastanza esercizi. */
import { SCHEDE } from '../src/lib/esercizi';
const schede: string[] = [];
(function cerca(dir: string, pre = '') {
  for (const f of readdirSync(dir, { withFileTypes: true })) {
    if (f.isDirectory()) cerca(join(dir, f.name), `${pre}${f.name}/`);
    else if (f.name.endsWith('.ts')) schede.push(pre + f.name.replace(/\.ts$/, ''));
  }
})('src/data/esercizi');

describe('Eserciziario', () => {
  it('ci sono schede', () => expect(schede.length).toBeGreaterThan(0));
  for (const s of schede) {
    it(`${s}: lezione esistente, IT ed EN allineati, almeno 10 esercizi e 2 problemi`, () => {
      expect(existsSync(`src/content/lezioni/it/${s}.mdx`)).toBe(true);
      expect(existsSync(`src/content/lezioni/en/${s}.mdx`)).toBe(true);
      const sc = SCHEDE[s];
      expect(sc).toBeDefined();
      expect(sc.it.esercizi.length).toBeGreaterThanOrEqual(30);
      expect(sc.it.problemi.length).toBeGreaterThanOrEqual(3);
      for (const k of ['formulario', 'casi', 'dimostrazioni'] as const) expect(sc.it[k]?.length ?? 0, k).toBeGreaterThan(0);
      expect(sc.it.esercizi.every((v) => (v.i ?? '').length > 0), 'suggerimento i').toBe(true);
      expect(sc.en.esercizi.length).toBe(sc.it.esercizi.length);
      expect(sc.en.problemi.length).toBe(sc.it.problemi.length);
      for (const k of ['formulario', 'casi', 'dimostrazioni'] as const) expect(sc.en[k]?.length ?? 0).toBe(sc.it[k]?.length ?? 0);
      const pari = (x?: string) => expect(((x ?? '').match(/\$/g) || []).length % 2, x).toBe(0);
      for (const lg of [sc.it, sc.en]) {
        for (const v of [...lg.esercizi, ...lg.problemi]) {
          expect(v.t.length).toBeGreaterThan(5);
          expect(v.r.length).toBeGreaterThan(0);
          [v.t, v.r, v.s, v.i].forEach(pari);
        }
        lg.formulario?.forEach((f) => { pari(f.f); pari(f.d); });
        lg.casi?.forEach((c) => { pari(c.testo); pari(c.risultato); c.passi.forEach((p) => { pari(p.p); pari(p.perche); }); expect(c.passi.length).toBeGreaterThan(1); });
        lg.dimostrazioni?.forEach((d) => { pari(d.enunciato); d.passi.forEach(pari); });
      }
    });
  }
});
