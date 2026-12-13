import { describe, it, expect } from 'vitest';
import { trasforma, componi } from '../src/scripts/interattivi/isometrie';

describe('isometrie del piano', () => {
  it('trasla di un vettore', () => {
    expect(trasforma([1, 2], { tipo: 'traslazione', dx: 3, dy: -1 })).toEqual([4, 1]);
  });
  it('ruota di 90° attorno all’origine in senso antiorario', () => {
    expect(trasforma([2, 1], { tipo: 'rotazione' })).toEqual([-1, 2]);
  });
  it('riflette sull’asse x e sull’asse y', () => {
    expect(trasforma([2, 3], { tipo: 'simmetria-x' })).toEqual([2, -3]);
    expect(trasforma([2, 3], { tipo: 'simmetria-y' })).toEqual([-2, 3]);
  });
  it('quattro rotazioni di 90° riportano al punto di partenza', () => {
    const r = { tipo: 'rotazione' } as const;
    expect(componi([3, -2], [r, r, r, r])).toEqual([3, -2]);
  });
  it('due simmetrie su assi perpendicolari fanno una rotazione di 180°', () => {
    expect(componi([2, 5], [{ tipo: 'simmetria-x' }, { tipo: 'simmetria-y' }])).toEqual([-2, -5]);
  });
});
