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
  /** suggerimento «i»: la teoria del passaggio chiave (perché si può fare quel passaggio) */
  i?: string;
  /** livello di difficoltà 1–3; se manca si ricava dalla posizione nella scheda */
  l?: 1 | 2 | 3;
};
/** voce del formulario all'inizio dell'argomento: formula (mini-markdown) e a che cosa serve */
export type Formula = { f: string; d: string };
/** caso studio svolto: ogni passaggio con la sua giustificazione */
export type Caso = { titolo: string; testo: string; passi: { p: string; perche?: string }[]; risultato: string };
/** dimostrazione: enunciato, tipo (diretta, per assurdo, per induzione, …) e passi */
export type Dimostrazione = { titolo: string; enunciato: string; tipo: string; passi: string[] };
export type SchedaLingua = {
  esercizi: Voce[];
  problemi: Voce[];
  formulario?: Formula[];
  casi?: Caso[];
  dimostrazioni?: Dimostrazione[];
};
export type Scheda = { it: SchedaLingua; en: SchedaLingua };

const moduli = import.meta.glob<{ default: Scheda }>('../data/esercizi/**/*.ts', { eager: true });

/** slug lezione (es. "numeri/percentuali") → scheda */
export const SCHEDE: Record<string, Scheda> = Object.fromEntries(
  Object.entries(moduli).map(([percorso, m]) => [percorso.replace('../data/esercizi/', '').replace(/\.ts$/, ''), m.default]),
);

export const schedaDi = (slug: string, l: Lingua): SchedaLingua | undefined => SCHEDE[slug]?.[l];
export const pdfDi = (slug: string, l: Lingua) => `${l === 'en' ? '/en' : ''}/pdf/esercizi/${slug.replace('/', '--')}.pdf`;

/** livello di una voce: quello dichiarato, oppure terzi della lista (facile, medio, difficile) */
export const livelloDi = (v: Voce, indice: number, totale: number): 1 | 2 | 3 =>
  v.l ?? (indice < totale / 3 ? 1 : indice < (2 * totale) / 3 ? 2 : 3);

