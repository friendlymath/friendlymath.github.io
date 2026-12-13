/** I sette ponti di Königsberg come grafo: prova a passare su ogni ponte una volta sola. */
import { linguaPagina } from '../../lib/lingua';
const T = (it: string, en: string) => (linguaPagina() === 'en' ? en : it);

type Ponte = { a: number; b: number; curva: number };
// 0 = isola, 1 = riva nord, 2 = riva sud, 3 = terra a est
const NODI: [number, number][] = [[-1.2, 0], [0, -3], [0, 3], [3.2, 0]];
const SETTE: Ponte[] = [
  { a: 0, b: 1, curva: -0.7 }, { a: 0, b: 1, curva: 0.7 },
  { a: 0, b: 2, curva: -0.7 }, { a: 0, b: 2, curva: 0.7 },
  { a: 0, b: 3, curva: 0 }, { a: 1, b: 3, curva: 0.3 }, { a: 2, b: 3, curva: -0.3 },
];
const OTTAVO: Ponte = { a: 1, b: 2, curva: -3.6 };

/** gradi dei nodi: quanti ponti toccano ciascuna terra */
export function gradi(ponti: { a: number; b: number }[]): number[] {
  const g = [0, 0, 0, 0];
  for (const p of ponti) { g[p.a]++; g[p.b]++; }
  return g;
}

export function monta(area: HTMLElement) {
  const NOMI = [T('Isola', 'Island'), T('Nord', 'North'), T('Sud', 'South'), T('Est', 'East')];
  let ponti = SETTE.slice(), usati: boolean[] = [], dove = -1, cammino: number[] = [];
  area.innerHTML = `<div class="kg">
    <div class="kg-b" role="group">
      <button type="button" class="btn vuoto" data-k="0">${T('ricomincia', 'reset')}</button>
      <button type="button" class="btn vuoto" data-k="8">${T('aggiungi un ottavo ponte', 'add an eighth bridge')}</button>
    </div>
    <svg viewBox="-5 -4.6 10 9.2" role="img" aria-label="${T('Quattro terre collegate da ponti: tocca una terra per partire, poi i ponti per attraversarli', 'Four land masses joined by bridges: tap a land mass to start, then the bridges to cross them')}"></svg>
    <p class="kg-esito" aria-live="polite"></p></div>`;
  const st = document.createElement('style');
  st.textContent = `.kg{text-align:center}.kg-b{display:flex;flex-wrap:wrap;gap:.35rem;justify-content:center}.kg-b .btn{padding:.35em .8em;font-size:.9rem}
  .kg svg{width:100%;max-width:420px;background:color-mix(in srgb,#1e88e5 10%,transparent);border-radius:12px;touch-action:manipulation}
  .kg .pt{cursor:pointer}.kg .nd{cursor:pointer}.kg-esito{min-height:2.8em;font-weight:700}`;
  area.appendChild(st);
  const svg = area.querySelector('svg')!, esito = area.querySelector('.kg-esito')!;
  const bottone8 = area.querySelector<HTMLButtonElement>('[data-k="8"]')!;
  const via = (p: Ponte) => {
    const [x1, y1] = NODI[p.a], [x2, y2] = NODI[p.b];
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy);
    const cx = mx - (dy / l) * p.curva, cy = my + (dx / l) * p.curva;
    return `M${x1},${y1} Q${cx},${cy} ${x2},${y2}`;
  };
  const disegna = () => {
    const g = gradi(ponti);
    svg.innerHTML = ponti.map((p, i) => {
      const attivo = dove >= 0 && !usati[i] && (p.a === dove || p.b === dove);
      return `<path d="${via(p)}" fill="none" stroke="transparent" stroke-width=".7" class="pt" data-p="${i}"/>
        <path d="${via(p)}" fill="none" stroke="${usati[i] ? '#2e7d32' : 'currentColor'}" stroke-width="${attivo ? 0.2 : 0.12}" stroke-dasharray="${usati[i] ? '' : '.25 .12'}" opacity="${usati[i] ? 1 : attivo ? 0.9 : 0.55}" pointer-events="none"/>`;
    }).join('') + NODI.map(([x, y], i) => `<g class="nd" data-n="${i}"><circle cx="${x}" cy="${y}" r=".62" fill="${i === dove ? '#e0a100' : '#8d6e63'}" stroke="currentColor" stroke-width=".05"/>
      <text x="${x}" y="${y + 0.14}" text-anchor="middle" font-size=".42" fill="#fff" font-weight="700" pointer-events="none">${g[i]}</text>
      <text x="${x}" y="${y + (y > 0 ? 1.05 : -0.92)}" text-anchor="middle" font-size=".38" fill="currentColor" pointer-events="none">${NOMI[i]}</text></g>`).join('');
    const n = usati.filter(Boolean).length, dispari = g.filter((d) => d % 2).length;
    if (dove < 0) esito.textContent = T('Tocca una terra per partire. Il numero su ogni terra è quanti ponti la toccano.', 'Tap a land mass to start. The number on each one is how many bridges touch it.');
    else if (n === ponti.length) esito.textContent = T(`Ce l’hai fatta: ${n} ponti, ciascuno una volta sola!`, `You did it: ${n} bridges, each crossed exactly once!`);
    else {
      const bloccato = !ponti.some((p, i) => !usati[i] && (p.a === dove || p.b === dove));
      esito.textContent = `${T('Ponti attraversati', 'Bridges crossed')}: ${n}/${ponti.length}. ` + (bloccato
        ? T(`Bloccato! Terre con un numero dispari di ponti: ${dispari}. Con più di 2, il giro è impossibile.`, `Stuck! Land masses with an odd number of bridges: ${dispari}. With more than 2, the walk is impossible.`)
        : T('Tocca un ponte che parte dalla terra gialla.', 'Tap a bridge leaving the yellow land mass.'));
    }
  };
  svg.addEventListener('click', (ev) => {
    const el = ev.target as Element;
    const nodo = el.closest('[data-n]'), ponte = el.closest('[data-p]');
    if (nodo && dove < 0) { dove = Number(nodo.getAttribute('data-n')); cammino = [dove]; }
    else if (ponte && dove >= 0) {
      const i = Number(ponte.getAttribute('data-p')), p = ponti[i];
      if (!usati[i] && (p.a === dove || p.b === dove)) { usati[i] = true; dove = p.a === dove ? p.b : p.a; cammino.push(dove); }
    }
    disegna();
  });
  area.querySelectorAll<HTMLButtonElement>('[data-k]').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.k === '8') {
      ponti = ponti.length === 7 ? [...SETTE, OTTAVO] : SETTE.slice();
      bottone8.textContent = ponti.length === 8 ? T('torna a sette ponti', 'back to seven bridges') : T('aggiungi un ottavo ponte', 'add an eighth bridge');
    }
    usati = []; dove = -1; cammino = [];
    disegna();
  }));
  disegna();
}
