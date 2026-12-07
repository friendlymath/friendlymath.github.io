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
