import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { disponiAlbero, riquadro, sovrapposti, larghezzaTesto, inquadra, tipoParola, type NodoPosto } from '../src/lib/radiale';
import { coloreRamo, coloreParola, contrasto, SFONDI } from '../src/lib/tinte';
import type { NodoMappa } from '../src/lib/mappe';
import generale from '../src/data/mappe/generale.json';

const dir = 'src/data/mappe';
const mappe = [...readdirSync(dir).filter((f) => f.endsWith('.json') && f !== 'generale.json').map((f) => `${dir}/${f}`),
  ...readdirSync(`${dir}/en`).map((f) => `${dir}/en/${f}`)].map((p) => [p, JSON.parse(readFileSync(p, 'utf8')).data as NodoMappa] as const);
const conFigli = (n: NodoMappa, s = new Set<string>()) => { if (n.children?.length) { s.add(n.id); n.children.forEach((c) => conFigli(c, s)); } return s; };
const TELEFONO = 328;

describe('telefono: albero verticale leggibile a zoom 1', () => {
  it.each(mappe)('%s entra nel telefono, chiusa e tutta aperta', (_, radice) => {
    for (const aperti of [new Set<string>(), conFigli(radice)]) {
      const n = disponiAlbero(radice, aperti, TELEFONO);
      expect(riquadro(n).w).toBeLessThanOrEqual(TELEFONO);
      expect(sovrapposti(n)).toBe(false);
    }
  });
});

describe('larghezza delle etichette', () => {
  it('Cinzel del primo livello è più larga di 0,55 em', () => expect(larghezzaTesto('abcdefghij', 17, true)).toBeGreaterThanOrEqual(10 * 17 * 0.66));
  it('emoji e ＋ contano un em intero', () => {
    expect(larghezzaTesto('🔢', 14)).toBeGreaterThanOrEqual(14);
    expect(larghezzaTesto('＋', 14)).toBeGreaterThanOrEqual(14);
  });
});

describe('inquadra dopo un tocco', () => {
  it('sposta la vista per mostrare il ramo, senza cambiare zoom se ci sta', () => {
    const v = inquadra({ x: 0, y: 0, w: 300, h: 300 }, { x: 500, y: 520, w: 100, h: 100 });
    expect(v.w).toBe(300);
    expect(v.x).toBeLessThanOrEqual(500); expect(v.x + v.w).toBeGreaterThanOrEqual(600);
    expect(v.y).toBeLessThanOrEqual(520); expect(v.y + v.h).toBeGreaterThanOrEqual(620);
  });
  it('non si muove se il ramo è già visibile', () => {
    expect(inquadra({ x: 0, y: 0, w: 300, h: 300 }, { x: 50, y: 50, w: 100, h: 100 })).toEqual({ x: 0, y: 0, w: 300, h: 300 });
  });
});

describe('tipo di parola', () => {
  const n = (figli: string[], link?: string) => ({ figli, link } as NodoPosto);
  it('foglia senza link è solo testo, non un pulsante', () => expect(tipoParola(n([]))).toBe('testo'));
  it('foglia con link è un link', () => expect(tipoParola(n([], '/x/'))).toBe('link'));
  it('nodo con figli è un pulsante', () => expect(tipoParola(n(['a'], '/x/'))).toBe('bottone'));
});

describe('contrasto dei rami', () => {
  const tinte = Array.from({ length: 72 }, (_, i) => i * 5);
  for (const tema of ['chiaro', 'scuro'] as const) {
    it(`rami ≥3:1 e parole ≥4,5:1 su ogni superficie (${tema})`, () => {
      for (const h of tinte) {
        for (const liv of [1, 2, 3]) for (const s of SFONDI[tema]) expect(contrasto(coloreRamo(h, liv, tema), s), `${h} liv${liv}`).toBeGreaterThanOrEqual(3);
        for (const s of SFONDI[tema]) expect(contrasto(coloreParola(h, tema), s), `${h}`).toBeGreaterThanOrEqual(4.5);
      }
    });
  }
});

describe('contenuti del grafo', () => {
  it('un sistema lineare si scrive come matrice, non è una matrice', () => {
    const testi = JSON.stringify(generale);
    expect(testi).not.toMatch(/è una matrice che agisce|is a matrix acting/);
  });
});
