/** Colori dei rami delle mappe: una tinta per ramo, luminosità scelta per tema finché il contrasto WCAG basta. */
export type Tema = 'chiaro' | 'scuro';
/** Superfici su cui si disegna la mappa (normale e «alta leggibilità»). */
export const SFONDI: Record<Tema, string[]> = { chiaro: ['#f8eed5', '#fffaf0'], scuro: ['#261d16', '#26231e'] };

const hex = (h: number, s: number, l: number) => {
  const a = (s / 100) * Math.min(l / 100, 1 - l / 100);
  const f = (n: number) => { const k = (n + h / 30) % 12; const c = l / 100 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); return Math.round(c * 255).toString(16).padStart(2, '0'); };
  return `#${f(0)}${f(8)}${f(4)}`;
};
const lum = (c: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrasto = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

function regola(h: number, l: number, tema: Tema, minimo: number): string {
  const passo = tema === 'chiaro' ? -1 : 1;
  for (; l > 0 && l < 100; l += passo) {
    const c = hex(h, 58, l);
    if (SFONDI[tema].every((s) => contrasto(c, s) >= minimo)) return c;
  }
  return tema === 'chiaro' ? '#000000' : '#ffffff';
}
/** Ramo: ≥3:1 sulla superficie (elemento grafico). I figli partono più chiari, come in Buzan. */
export const coloreRamo = (h: number, livello: number, tema: Tema) =>
  regola(h, tema === 'chiaro' ? 42 + (livello - 1) * 9 : 58 + (livello - 1) * 6, tema, 3);
/** Parola del primo livello: ≥4,5:1 (testo normale). */
export const coloreParola = (h: number, tema: Tema) => regola(h, tema === 'chiaro' ? 34 : 68, tema, 4.5);
