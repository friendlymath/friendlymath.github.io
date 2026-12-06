import type { Scheda, SchedaLingua, Voce } from './esercizi';

/* ——— Schede bilingui: ogni testo è una stringa comune (solo formule) oppure [italiano, inglese] ——— */
type B = string | [string, string];
const di = (b: B, k: 0 | 1) => (typeof b === 'string' ? b : b[k]);
const opz = (b: B | undefined, k: 0 | 1) => (b === undefined ? undefined : di(b, k));
export type VoceB = { t: B; r: B; s?: B; i?: B; l?: 1 | 2 | 3 };
export type SchedaB = {
  esercizi: VoceB[];
  problemi: VoceB[];
  formulario?: { f: B; d: B }[];
  casi?: { titolo: B; testo: B; passi: { p: B; perche?: B }[]; risultato: B }[];
  dimostrazioni?: { titolo: B; enunciato: B; tipo: B; passi: B[] }[];
};
/** costruisce la scheda italiana e quella inglese dalla stessa sorgente: restano allineate per costruzione */
export function bilingue(d: SchedaB): Scheda {
  const lingua = (k: 0 | 1): SchedaLingua => {
    const voce = (v: VoceB): Voce => {
      const o: Voce = { t: di(v.t, k), r: di(v.r, k) };
      const s = opz(v.s, k), i = opz(v.i, k);
      if (s) o.s = s;
      if (i) o.i = i;
      if (v.l) o.l = v.l;
      return o;
    };
    return {
      esercizi: d.esercizi.map(voce),
      problemi: d.problemi.map(voce),
      formulario: d.formulario?.map((f) => ({ f: di(f.f, k), d: di(f.d, k) })),
      casi: d.casi?.map((c) => ({ titolo: di(c.titolo, k), testo: di(c.testo, k), risultato: di(c.risultato, k),
        passi: c.passi.map((p) => ({ p: di(p.p, k), perche: opz(p.perche, k) })) })),
      dimostrazioni: d.dimostrazioni?.map((x) => ({ titolo: di(x.titolo, k), enunciato: di(x.enunciato, k), tipo: di(x.tipo, k), passi: x.passi.map((p) => di(p, k)) })),
    };
  };
  return { it: lingua(0), en: lingua(1) };
}
