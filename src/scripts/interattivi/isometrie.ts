/** Isometrie del piano su una bandierina: traslazioni, rotazione di 90° attorno all'origine, simmetrie sugli assi. */
import { linguaPagina } from '../../lib/lingua';
const T = (it: string, en: string) => (linguaPagina() === 'en' ? en : it);

export type Punto = [number, number];
export type Mossa =
  | { tipo: 'traslazione'; dx: number; dy: number }
  | { tipo: 'rotazione' }
  | { tipo: 'simmetria-x' }
  | { tipo: 'simmetria-y' };

const z = (v: number) => v + 0; // trasforma -0 in 0

/** Immagine di un punto secondo una mossa. La rotazione è di 90° in senso antiorario attorno all'origine. */
export function trasforma([x, y]: Punto, m: Mossa): Punto {
  switch (m.tipo) {
    case 'traslazione': return [z(x + m.dx), z(y + m.dy)];
    case 'rotazione': return [z(-y), z(x)];
    case 'simmetria-x': return [z(x), z(-y)];
    case 'simmetria-y': return [z(-x), z(y)];
  }
}

/** Applica le mosse in ordine. */
export function componi(p: Punto, mosse: readonly Mossa[]): Punto {
  return mosse.reduce<Punto>((q, m) => trasforma(q, m), p);
}

const BANDIERA: Punto[] = [[1, 1], [1.4, 1], [1.4, 3], [3.6, 3.5], [1.4, 4], [1, 4]];

export function monta(area: HTMLElement) {
  let mosse: Mossa[] = [];
  const pulsanti: [string, string, string, Mossa | null][] = [
    ['→', 'trasla a destra di 1', 'translate right by 1', { tipo: 'traslazione', dx: 1, dy: 0 }],
    ['←', 'trasla a sinistra di 1', 'translate left by 1', { tipo: 'traslazione', dx: -1, dy: 0 }],
    ['↑', 'trasla in su di 1', 'translate up by 1', { tipo: 'traslazione', dx: 0, dy: 1 }],
    ['↓', 'trasla in giù di 1', 'translate down by 1', { tipo: 'traslazione', dx: 0, dy: -1 }],
    ['⟲ 90°', 'ruota di 90° attorno a O', 'rotate 90° about O', { tipo: 'rotazione' }],
    [T('asse x', 'x-axis'), 'simmetria rispetto all’asse x', 'reflect in the x-axis', { tipo: 'simmetria-x' }],
    [T('asse y', 'y-axis'), 'simmetria rispetto all’asse y', 'reflect in the y-axis', { tipo: 'simmetria-y' }],
    ['↺', 'ricomincia', 'start again', null],
  ];
  area.innerHTML = `<div class="iso">
    <div class="iso-b" role="group" aria-label="${T('Trasformazioni', 'Transformations')}">
      ${pulsanti.map(([e, it, en], i) => `<button type="button" class="bottone" data-i="${i}" aria-label="${T(it, en)}" title="${T(it, en)}">${e}</button>`).join('')}
    </div>
    <svg viewBox="-8.5 -8.5 17 17" data-svg role="img" aria-label="${T('Piano cartesiano con la bandierina originale e la sua immagine', 'Cartesian plane with the original flag and its image')}"></svg>
    <p class="iso-esito" aria-live="polite" data-esito></p></div>`;
  const st = document.createElement('style');
  st.textContent = `.iso-b{display:flex;flex-wrap:wrap;gap:.35rem;justify-content:center}.iso svg{display:block;width:100%;max-width:420px;margin:.5rem auto;background:var(--superficie-2);border-radius:12px}.iso-esito{text-align:center;font-weight:700}`;
  area.appendChild(st);
  const svg = area.querySelector('[data-svg]')!;
  const poli = (pts: Punto[], stile: string) => `<polygon points="${pts.map(([x, y]) => `${x},${-y}`).join(' ')}" ${stile}/>`;
  const disegna = () => {
    let s = '';
    for (let k = -8; k <= 8; k++) s += `<line x1="${k}" x2="${k}" y1="-8" y2="8" stroke="var(--bordo)" stroke-width="0.03"/><line y1="${k}" y2="${k}" x1="-8" x2="8" stroke="var(--bordo)" stroke-width="0.03"/>`;
    s += `<line x1="-8" x2="8" y1="0" y2="0" stroke="var(--testo)" stroke-width="0.07"/><line y1="-8" y2="8" x1="0" x2="0" stroke="var(--testo)" stroke-width="0.07"/>`;
    s += `<text x="7.6" y="-0.3" font-size="0.7" fill="var(--testo)">x</text><text x="0.3" y="-7.6" font-size="0.7" fill="var(--testo)">y</text><text x="0.2" y="0.8" font-size="0.6" fill="var(--testo)">O</text>`;
    s += poli(BANDIERA, 'fill="var(--testo)" opacity="0.15" stroke="var(--testo)" stroke-width="0.05" stroke-dasharray="0.2 0.15"');
    const img = BANDIERA.map((p) => componi(p, mosse));
    s += poli(img, 'fill="var(--fiducia)" opacity="0.85" stroke="var(--testo)" stroke-width="0.06"');
    s += `<circle cx="${img[0][0]}" cy="${-img[0][1]}" r="0.22" fill="var(--magia)"/>`;
    svg.innerHTML = s;
    const [ax, ay] = img[0].map((v) => String(v).replace('-', '−'));
    area.querySelector('[data-esito]')!.textContent = T(
      `Mosse: ${mosse.length}. Il punto A(1, 1) è andato in (${ax}, ${ay}). Forma e misure non cambiano: è un’isometria.`,
      `Moves: ${mosse.length}. The point A(1, 1) has moved to (${ax}, ${ay}). Shape and size do not change: it is an isometry.`);
  };
  area.querySelectorAll<HTMLButtonElement>('[data-i]').forEach((b) => b.addEventListener('click', () => {
    const m = pulsanti[Number(b.dataset.i)][3];
    mosse = m ? [...mosse, m] : [];
    disegna();
  }));
  disegna();
}
