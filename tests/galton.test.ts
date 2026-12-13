import { describe, it, expect } from 'vitest';
import { binomiale, normale } from '../src/scripts/interattivi/galton';

describe('distribuzione binomiale', () => {
  it('somma a 1', () => {
    const p = binomiale(10, 0.3);
    expect(p).toHaveLength(11);
    expect(p.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 10);
  });
  it('dà i valori noti per n = 4, p = 1/2', () => {
    expect(binomiale(4, 0.5).map((x) => x * 16)).toEqual([1, 4, 6, 4, 1].map((x) => expect.closeTo(x, 10)));
  });
  it('gestisce p = 0 e p = 1', () => {
    expect(binomiale(3, 0)).toEqual([1, 0, 0, 0]);
    expect(binomiale(3, 1)).toEqual([0, 0, 0, 1]);
  });
});

describe('densità normale', () => {
  it('ha il massimo 1/(σ√(2π)) nella media', () => {
    expect(normale(5, 5, 2)).toBeCloseTo(1 / (2 * Math.sqrt(2 * Math.PI)), 12);
  });
  it('è simmetrica', () => {
    expect(normale(3, 5, 2)).toBeCloseTo(normale(7, 5, 2), 12);
  });
});
