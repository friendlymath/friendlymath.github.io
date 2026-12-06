import type { Lingua } from './lingua';

/**
 * Eserciziario del Libro: per ogni lezione una scheda di esercizi e problemi con soluzioni,
 * anche in PDF. Il Cammino resta leggero (solo la Sfida): queste schede compaiono solo nel Libro.
 * Testi originali; i *tipi* di esercizio sono ricavati dall'indice dei libri di testo, mai il testo.
 */
export type Voce = {
  /** testo dell'esercizio (mini-markdown: $formula$ e **grassetto**) */
  t: string;
  /** risposta finale */
  r: string;
  /** svolgimento breve, facoltativo */
  s?: string;
};
export type SchedaLingua = { esercizi: Voce[]; problemi: Voce[] };
export type Scheda = { it: SchedaLingua; en: SchedaLingua };

const moduli = import.meta.glob<{ default: Scheda }>('../data/esercizi/**/*.ts', { eager: true });

/** slug lezione (es. "numeri/percentuali") → scheda */
export const SCHEDE: Record<string, Scheda> = Object.fromEntries(
  Object.entries(moduli).map(([percorso, m]) => [percorso.replace('../data/esercizi/', '').replace(/\.ts$/, ''), m.default]),
);

export const schedaDi = (slug: string, l: Lingua): SchedaLingua | undefined => SCHEDE[slug]?.[l];
export const pdfDi = (slug: string, l: Lingua) => `${l === 'en' ? '/en' : ''}/pdf/esercizi/${slug.replace('/', '--')}.pdf`;
