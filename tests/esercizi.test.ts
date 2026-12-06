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
      expect(sc.it.esercizi.length).toBeGreaterThanOrEqual(10);
      expect(sc.it.problemi.length).toBeGreaterThanOrEqual(2);
      expect(sc.en.esercizi.length).toBe(sc.it.esercizi.length);
      expect(sc.en.problemi.length).toBe(sc.it.problemi.length);
      for (const v of [...sc.it.esercizi, ...sc.it.problemi, ...sc.en.esercizi, ...sc.en.problemi]) {
        expect(v.t.length).toBeGreaterThan(5);
        expect(v.r.length).toBeGreaterThan(0);
        expect((v.t.match(/\$/g) || []).length % 2).toBe(0);
      }
    });
  }
});
