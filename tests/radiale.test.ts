import { describe, it, expect } from 'vitest';
import { disponi, ramoPath, riquadro, fontPer, sovrapposti, etichetta } from '../src/lib/radiale';
import type { NodoMappa } from '../src/lib/mappe';
import numeri from '../src/data/mappe/numeri.json';

const tutti = (n: NodoMappa, s = new Set<string>()) => { s.add(n.id); n.children?.forEach((c) => tutti(c, s)); return s; };
const radice6: NodoMappa = { id: 'root', topic: 'R', children: Array.from({ length: 6 }, (_, i) => ({ id: `r${i}`, topic: `Ramo ${i}`, children: [{ id: `f${i}`, topic: 'figlio' }] })) };

describe('disposizione radiale', () => {
  it('i rami principali coprono 360°', () => {
    const n = disponi(radice6, new Set());
    const angoli = n.filter((x) => x.livello === 1).map((x) => ((x.angolo % 360) + 360) % 360).sort((a, b) => a - b);
    expect(angoli).toHaveLength(6);
    const gap = angoli.map((a, i) => (i ? a - angoli[i - 1] : a + 360 - angoli[angoli.length - 1]));
    expect(Math.min(...gap)).toBeGreaterThanOrEqual(40);
  });
  it('i nodi chiusi nascondono i figli', () => {
    expect(disponi(radice6, new Set()).map((x) => x.id)).not.toContain('f0');
    expect(disponi(radice6, new Set(['r0'])).map((x) => x.id)).toContain('f0');
  });
  it('nessuna sovrapposizione', () => {
    const n = disponi((numeri as { data: NodoMappa }).data, tutti((numeri as { data: NodoMappa }).data));
    expect(sovrapposti(n)).toBe(false);
  });
  it('nessuna sovrapposizione con etichette lunghe', () => {
    const lungo = 'x'.repeat(30);
    const r: NodoMappa = { id: 'root', topic: 'Centro', children: Array.from({ length: 8 }, (_, i) => ({ id: `a${i}`, topic: lungo, children: Array.from({ length: 4 }, (_, j) => ({ id: `a${i}b${j}`, topic: lungo })) })) };
    expect(sovrapposti(disponi(r, tutti(r)))).toBe(false);
  });
  it('etichette e font coerenti', () => {
    expect([0, 1, 2, 3, 4].map(fontPer)).toEqual([22, 17, 14, 12, 12]);
    const n = disponi(radice6, new Set());
    const e = etichetta(n[1]);
    expect(e.w).toBeGreaterThan(0);
    const b = riquadro(n);
    expect(b.w).toBeGreaterThan(0);
    expect(b.x).toBeLessThanOrEqual(e.x);
  });
  it('ramoPath è un tracciato chiuso', () => {
    const n = disponi(radice6, new Set());
    const p = ramoPath(n[0], n[1], [14, 6]);
    expect(p.startsWith('M')).toBe(true);
    expect(p.trim().endsWith('Z')).toBe(true);
  });
});
