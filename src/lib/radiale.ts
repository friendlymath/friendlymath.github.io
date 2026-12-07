import type { NodoMappa } from './mappe';

/** Disposizione radiale di una mappa mentale alla Buzan: funzioni pure, usate dal disegno SVG e dai test. */
export type NodoPosto = {
  id: string; testo: string; icona?: string; link?: string; livello: number; ramo: number;
  x: number; y: number; angolo: number; padre?: string; figli: string[]; aperto: boolean;
  /** Disposizione ad albero verticale (telefono): il primo livello usa il carattere del testo, non Cinzel. */
  albero?: boolean;
  /** Etichetta spezzata su più righe (solo albero, se non entra in larghezza). */
  righe?: string[];
};
type Rett = { x: number; y: number; w: number; h: number };

export const RAGGIO_CENTRO = 60;
export const fontPer = (livello: number) => [22, 17, 14, 12][Math.min(livello, 3)];

/** Testo come appare: icona davanti, 🔗 se porta a una pagina, ＋ se ha figli chiusi. */
export const testoVisibile = (n: NodoPosto) => `${n.icona ? `${n.icona} ` : ''}${n.testo}${n.link ? ' 🔗' : ''}${n.figli.length && !n.aperto ? ' ＋' : ''}`;

/** Larghezza stimata di un testo: emoji e segni a tutta larghezza valgono 1 em; Cinzel (titoli) è più larga di Alegreya.
 * Fattori misurati nel browser con getComputedTextLength: Cinzel grassetto ≤0,66 em, Alegreya grassetto ≤0,55 em. */
export function larghezzaTesto(s: string, f: number, titoli = false): number {
  let em = 0;
  for (const ch of s) {
    if (ch === '\uFE0F' || ch === '\u200D') continue;
    em += /\p{Extended_Pictographic}|[\uFF00-\uFFEF\u2190-\u2BFF]/u.test(ch) ? 1 : titoli ? 0.68 : 0.56;
  }
  return em * f;
}

/** Come si comporta una parola: link (foglia con lezione), pulsante (apre/chiude figli) o semplice testo. */
export const tipoParola = (n: Pick<NodoPosto, 'figli' | 'link'>): 'link' | 'bottone' | 'testo' =>
  n.figli.length ? 'bottone' : n.link ? 'link' : 'testo';

/** Riquadro stimato dell'etichetta: orizzontale, ancorata verso l'esterno del ramo. */
export function etichetta(n: NodoPosto): Rett {
  if (n.livello === 0) return { x: -RAGGIO_CENTRO, y: -RAGGIO_CENTRO, w: 2 * RAGGIO_CENTRO, h: 2 * RAGGIO_CENTRO };
  const f = fontPer(n.livello);
  const titoli = n.livello === 1 && !n.albero;
  const righe = n.righe ?? [testoVisibile(n)];
  const w = Math.max(...righe.map((r) => larghezzaTesto(r, f, titoli))) + 8;
  const h = f * 1.3 * righe.length;
  const c = Math.cos((n.angolo * Math.PI) / 180);
  const x = Math.abs(c) < 0.25 ? n.x - w / 2 : c > 0 ? n.x + 4 : n.x - w - 4;
  return { x, y: n.y - h, w, h };
}

const tocca = (a: Rett, b: Rett) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
export function sovrapposti(nodi: NodoPosto[]): boolean {
  const r = nodi.map(etichetta);
  for (let i = 0; i < r.length; i++) for (let j = i + 1; j < r.length; j++) if (tocca(r[i], r[j])) return true;
  return false;
}

export function riquadro(nodi: NodoPosto[]): Rett {
  const r = nodi.map(etichetta);
  const x0 = Math.min(...r.map((q) => q.x)), y0 = Math.min(...r.map((q) => q.y));
  const x1 = Math.max(...r.map((q) => q.x + q.w)), y1 = Math.max(...r.map((q) => q.y + q.h));
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

/** Visibili: la radice e i suoi figli sempre; i figli di un nodo solo se il nodo è aperto.
 * Ogni figlio sta oltre l'etichetta del padre: il raggio cresce ramo per ramo, non per livello. */
function piazza(radice: NodoMappa, aperti: Set<string>, r0: number, passo: number): NodoPosto[] {
  const foglie = (n: NodoMappa, liv: number): number =>
    (liv === 0 || aperti.has(n.id)) && n.children?.length ? n.children.reduce((s, c) => s + foglie(c, liv + 1), 0) : 1;
  const out: NodoPosto[] = [];
  const visita = (n: NodoMappa, liv: number, a0: number, a1: number, ramo: number, r: number, padre?: string) => {
    const ang = liv === 0 ? 0 : (a0 + a1) / 2;
    const aperto = liv === 0 || aperti.has(n.id);
    const nodo: NodoPosto = {
      id: n.id, testo: n.topic, icona: n.icona, link: n.link, livello: liv, ramo, padre, aperto,
      x: r * Math.cos((ang * Math.PI) / 180), y: r * Math.sin((ang * Math.PI) / 180), angolo: ang,
      figli: (n.children ?? []).map((c) => c.id),
    };
    out.push(nodo);
    if (!aperto || !n.children?.length) return;
    const e = etichetta(nodo);
    const rad = (ang * Math.PI) / 180;
    const sporge = liv === 0 ? 0 : Math.abs(Math.cos(rad)) * e.w + Math.abs(Math.sin(rad)) * e.h;
    const rFigli = liv === 0 ? r0 : r + passo + sporge;
    const tot = foglie(n, liv);
    let a = a0;
    n.children.forEach((c, i) => {
      const quota = ((a1 - a0) * foglie(c, liv + 1)) / tot;
      visita(c, liv + 1, a, a + quota, liv === 0 ? i : ramo, rFigli, n.id);
      a += quota;
    });
  };
  visita(radice, 0, -60, 300, -1, 0);
  return out;
}

/** Raggi crescenti finché nessuna etichetta si sovrappone a un'altra. */
export function disponi(radice: NodoMappa, aperti: Set<string>, opz: { raggio0?: number; passo?: number } = {}): NodoPosto[] {
  let r0 = opz.raggio0 ?? 130, passo = opz.passo ?? 40;
  let nodi: NodoPosto[] = [];
  for (let giro = 0; giro < 120; giro++) {
    nodi = piazza(radice, aperti, r0, passo);
    if (!sovrapposti(nodi)) return nodi;
    r0 *= 1.06; passo *= 1.06;
  }
  return nodi;
}

/** Ramo a goccia: due bordi curvi che si stringono da `spessore[0]` (alla base) a `spessore[1]` (in punta). */
export function ramoPath(da: NodoPosto, a: NodoPosto, spessore: [number, number]): string {
  const dx = a.x - da.x, dy = a.y - da.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len, ny = dx / len;
  const curva = len * 0.18;
  const cx = da.x + dx * 0.5 + nx * curva, cy = da.y + dy * 0.5 + ny * curva;
  const [w0, w1] = spessore.map((w) => w / 2);
  const p = (x: number, y: number) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  return `M ${p(da.x + nx * w0, da.y + ny * w0)} Q ${p(cx + nx * (w0 + w1) / 2, cy + ny * (w0 + w1) / 2)} ${p(a.x + nx * w1, a.y + ny * w1)} `
    + `L ${p(a.x - nx * w1, a.y - ny * w1)} Q ${p(cx - nx * (w0 + w1) / 2, cy - ny * (w0 + w1) / 2)} ${p(da.x - nx * w0, da.y - ny * w0)} Z`;
}

export const RIENTRO = 20;
/** Telefono: albero verticale. Il centro in alto, poi una riga per parola, rientrata per livello.
 * Tutto si legge a zoom 1 scorrendo solo in verticale. */
/** Spezza un testo in righe che non superano `max` (a capo tra le parole). */
export function aCapo(testo: string, f: number, max: number): string[] {
  const righe: string[] = [];
  for (const parola of testo.split(' ')) {
    const ultima = righe.at(-1);
    if (ultima !== undefined && larghezzaTesto(`${ultima} ${parola}`, f) <= max) righe[righe.length - 1] = `${ultima} ${parola}`;
    else righe.push(parola);
  }
  return righe;
}

export function disponiAlbero(radice: NodoMappa, aperti: Set<string>, larghezza: number): NodoPosto[] {
  const out: NodoPosto[] = [];
  let y = RAGGIO_CENTRO + 16;
  const x0 = 10 - RAGGIO_CENTRO;
  const visita = (n: NodoMappa, liv: number, ramo: number, padre?: string) => {
    const aperto = liv === 0 || aperti.has(n.id);
    const nodo: NodoPosto = { id: n.id, testo: n.topic, icona: n.icona, link: n.link, livello: liv, ramo, padre, aperto, x: 0, y: 0, angolo: 0,
      figli: (n.children ?? []).map((c) => c.id), albero: true };
    if (liv > 0) {
      nodo.x = x0 + (liv - 1) * RIENTRO;
      const f = fontPer(liv), max = larghezza - RAGGIO_CENTRO - nodo.x - 12;
      const t = testoVisibile(nodo);
      if (larghezzaTesto(t, f) > max) nodo.righe = aCapo(t, f, max);
      y += f * 1.3 * (nodo.righe?.length ?? 1) + 12;
      nodo.y = y;
    }
    out.push(nodo);
    if (aperto) n.children?.forEach((c, i) => visita(c, liv + 1, liv === 0 ? i : ramo, n.id));
  };
  visita(radice, 0, -1);
  return out;
}

type Vista = { x: number; y: number; w: number; h: number };
/** Sposta la vista il minimo necessario perché il riquadro sia visibile (zoom invariato). */
export function inquadra(v: Vista, box: Vista, m = 20): Vista {
  const asse = (a: number, lato: number, b: number, bl: number) =>
    bl + 2 * m > lato ? b - m : Math.min(Math.max(a, b + bl + m - lato), b - m);
  return { x: asse(v.x, v.w, box.x, box.w), y: asse(v.y, v.h, box.y, box.h), w: v.w, h: v.h };
}
