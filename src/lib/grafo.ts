import dati from '../data/mappe/generale.json';

/** Mappa generale della matematica: gli argomenti su livelli, dai fondamenti in basso alle strutture in alto. */
export type NodoGrafo = { id: string; slug: string; livello: 0 | 1 | 2 | 3 | 4; nome: { it: string; en: string }; ponte?: boolean };
export type Arco = { da: string; a: string; perche: { it: string; en: string } };
export const GRAFO = dati as { nodi: NodoGrafo[]; archi: Arco[] };
export const LIVELLI = 5;
export const MARGINE = 70, PASSO_Y = 120;

function chiusura(id: string, verso: 'su' | 'giu'): Set<string> {
  const out = new Set<string>();
  const coda = [id];
  while (coda.length) {
    const x = coda.pop()!;
    for (const a of GRAFO.archi) {
      const [da, a2] = verso === 'giu' ? [a.a, a.da] : [a.da, a.a];
      if (da === x && !out.has(a2)) { out.add(a2); coda.push(a2); }
    }
  }
  return out;
}
/** Tutto ciò che serve prima (chiusura transitiva verso il basso). */
export const prerequisiti = (id: string) => chiusura(id, 'giu');
/** Tutto ciò che diventa raggiungibile (chiusura transitiva verso l'alto). */
export const sblocca = (id: string) => chiusura(id, 'su');

/** Posizioni: y per livello (0 in basso); x con l'euristica baricentrica per ridurre gli incroci. */
export function disponiGrafo(larghezza: number): Record<string, { x: number; y: number }> {
  const altezza = 2 * MARGINE + (LIVELLI - 1) * PASSO_Y;
  const livelli = Array.from({ length: LIVELLI }, (_, l) => GRAFO.nodi.filter((n) => n.livello === l).map((n) => n.id));
  const pos: Record<string, { x: number; y: number }> = {};
  const piazza = () => livelli.forEach((ids, l) => ids.forEach((id, i) => {
    pos[id] = { x: (larghezza * (i + 1)) / (ids.length + 1), y: altezza - MARGINE - l * PASSO_Y };
  }));
  piazza();
  const media = (ids: string[]) => (ids.length ? ids.reduce((s, i) => s + pos[i].x, 0) / ids.length : Infinity);
  for (let giro = 0; giro < 4; giro++) {
    for (let l = 1; l < LIVELLI; l++) livelli[l].sort((p, q) => media(GRAFO.archi.filter((a) => a.a === p).map((a) => a.da)) - media(GRAFO.archi.filter((a) => a.a === q).map((a) => a.da)));
    piazza();
    livelli[0].sort((p, q) => media(GRAFO.archi.filter((a) => a.da === p).map((a) => a.a)) - media(GRAFO.archi.filter((a) => a.da === q).map((a) => a.a)));
    piazza();
  }
  return pos;
}
export const altezzaGrafo = () => 2 * MARGINE + (LIVELLI - 1) * PASSO_Y;
