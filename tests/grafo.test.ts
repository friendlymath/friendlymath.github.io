import { describe, it, expect } from 'vitest';
import { GRAFO, disponiGrafo, prerequisiti, sblocca } from '../src/lib/grafo';
import { SLUG_MACRO } from '../src/lib/mondo';

const per = new Map(GRAFO.nodi.map((n) => [n.id, n]));

describe('grafo generale della matematica', () => {
  it('al massimo 20 nodi e gli 8 macroargomenti presenti', () => {
    expect(GRAFO.nodi.length).toBeLessThanOrEqual(20);
    for (const s of SLUG_MACRO) expect(per.get(s)?.ponte, s).toBeFalsy();
  });
  it('ogni slug è un macroargomento', () => {
    for (const n of GRAFO.nodi) expect(SLUG_MACRO as readonly string[]).toContain(n.slug);
  });
  it('archi tra nodi esistenti e niente cicli', () => {
    for (const a of GRAFO.archi) { expect(per.has(a.da), a.da).toBe(true); expect(per.has(a.a), a.a).toBe(true); }
    for (const n of GRAFO.nodi) expect(prerequisiti(n.id).has(n.id), n.id).toBe(false);
  });
  it('gli archi salgono (alla pari solo se uno dei due è un ponte)', () => {
    for (const a of GRAFO.archi) {
      const [x, y] = [per.get(a.da)!, per.get(a.a)!];
      expect(x.livello, `${a.da}→${a.a}`).toBeLessThanOrEqual(y.livello);
      if (x.livello === y.livello) expect(!!(x.ponte || y.ponte), `${a.da}→${a.a}`).toBe(true);
    }
  });
  it('ogni arco ha perche IT ed EN non vuoti', () => {
    for (const a of GRAFO.archi) { expect(a.perche.it.length).toBeGreaterThan(10); expect(a.perche.en.length).toBeGreaterThan(10); }
  });
  it('ogni nodo è collegato', () => {
    for (const n of GRAFO.nodi) expect(GRAFO.archi.some((a) => a.da === n.id || a.a === n.id), n.id).toBe(true);
  });
  it('prerequisiti e sblocca sono chiusure transitive', () => {
    expect(prerequisiti('algebra-lineare').has('logica-insiemi')).toBe(true);
    expect(sblocca('logica-insiemi').has('strutture-avanzate')).toBe(true);
    expect(sblocca('strutture-avanzate').size).toBe(0);
  });
  it('disponiGrafo: livello 0 in basso, nodi dello stesso livello distanti', () => {
    const pos = disponiGrafo(900);
    expect(pos['logica-insiemi'].y).toBeGreaterThan(pos['strutture-avanzate'].y);
    for (let l = 0; l <= 4; l++) {
      const xs = GRAFO.nodi.filter((n) => n.livello === l).map((n) => pos[n.id].x).sort((a, b) => a - b);
      xs.forEach((x, i) => i && expect(x - xs[i - 1]).toBeGreaterThanOrEqual(120));
    }
  });
});
