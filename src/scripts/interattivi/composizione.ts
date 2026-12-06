/** Prodotto di matrici = trasformazioni una dopo l'altra. L'ordine conta: ruotare e poi stirare non è stirare e poi ruotare. */
import { linguaPagina } from '../../lib/lingua';
import { movimentoRidotto } from '../../lib/studio';
const T = (it: string, en: string) => (linguaPagina() === 'en' ? en : it);
type M = number[];
const per = (p: M, q: M): M => [p[0] * q[0] + p[1] * q[2], p[0] * q[1] + p[1] * q[3], p[2] * q[0] + p[3] * q[2], p[2] * q[1] + p[3] * q[3]];
export function monta(area: HTMLElement) {
  const R: M = [0, -1, 1, 0], S: M = [2, 0, 0, 1], I: M = [1, 0, 0, 1];
  // una bandierina a forma di F: asimmetrica, così si vede ogni ribaltamento
  const F = [[0, 0], [0, 3], [2, 3], [2, 2.4], [0.6, 2.4], [0.6, 1.8], [1.6, 1.8], [1.6, 1.2], [0.6, 1.2], [0.6, 0]];
  let cur: M = I, raf = 0;
  area.innerHTML = `<div class="cp">
    <p>${T('R = rotazione di 90° · S = stiramento orizzontale ×2', 'R = 90° rotation · S = horizontal stretch ×2')}</p>
    <div class="cp-b" role="group">
      <button type="button" class="btn vuoto" data-o="RS">${T('prima R, poi S', 'first R, then S')}</button>
      <button type="button" class="btn vuoto" data-o="SR">${T('prima S, poi R', 'first S, then R')}</button>
      <button type="button" class="btn vuoto" data-o="0">${T('ricomincia', 'reset')}</button>
    </div>
    <svg viewBox="-7 -7 14 14" role="img" aria-label="${T('Una figura a forma di F trasformata da due matrici', 'An F-shaped figure transformed by two matrices')}"></svg>
    <p class="cp-esito" aria-live="polite"></p></div>`;
  const st = document.createElement('style');
  st.textContent = `.cp{text-align:center}.cp-b{display:flex;flex-wrap:wrap;gap:.35rem;justify-content:center}.cp-b .btn{padding:.35em .8em;font-size:.9rem}
  .cp svg{width:100%;max-width:400px;background:color-mix(in srgb,currentColor 4%,transparent);border-radius:12px}.cp-esito{font-weight:800;font-family:ui-monospace,monospace;min-height:2.6em}`;
  area.appendChild(st);
  const svg = area.querySelector('svg')!, esito = area.querySelector('.cp-esito')!;
  const poly = (m: M, col: string, op: number) => `<polygon points="${F.map(([x, y]) => `${m[0] * x + m[1] * y},${-(m[2] * x + m[3] * y)}`).join(' ')}" fill="${col}" fill-opacity="${op}" stroke="${col}" stroke-width=".06"/>`;
  let fantasmi = '';
  const disegna = () => {
    let g = '';
    for (let k = -7; k <= 7; k++) g += `<line x1="${k}" y1="-7" x2="${k}" y2="7" stroke="currentColor" stroke-width="${k ? 0.01 : 0.04}" opacity=".3"/><line x1="-7" y1="${k}" x2="7" y2="${k}" stroke="currentColor" stroke-width="${k ? 0.01 : 0.04}" opacity=".3"/>`;
    svg.innerHTML = g + poly(I, 'currentColor', 0.08) + fantasmi + poly(cur, '#e0a100', 0.55);
  };
  const anima = (da: M, a: M, fine: () => void) => {
    const t0 = performance.now(), dur = movimentoRidotto() ? 1 : 900;
    const p = (ora: number) => { const s = Math.min(1, (ora - t0) / dur), e = s < 0.5 ? 2 * s * s : 1 - (-2 * s + 2) ** 2 / 2; cur = da.map((v, i) => v + (a[i] - v) * e); disegna(); if (s < 1) raf = requestAnimationFrame(p); else fine(); };
    raf = requestAnimationFrame(p);
  };
  area.querySelectorAll<HTMLButtonElement>('[data-o]').forEach((b) => b.addEventListener('click', () => {
    cancelAnimationFrame(raf);
    const o = b.dataset.o!;
    if (o === '0') { cur = I; fantasmi = ''; esito.textContent = ''; disegna(); return; }
    const [p1, p2] = o === 'RS' ? [R, S] : [S, R];
    const tot = per(p2, p1); // si applica prima p1: il prodotto è p2 · p1
    const col = o === 'RS' ? '#2e7d32' : '#c62828';
    cur = I; esito.textContent = '';
    anima(I, p1, () => anima(p1, tot, () => {
      fantasmi += poly(tot, col, 0.25);
      const nome = o === 'RS' ? 'S · R' : 'R · S';
      esito.textContent = `${nome} = [ ${tot[0]}  ${tot[1]} ; ${tot[2]}  ${tot[3]} ]  ${T('(si legge da destra: la prima applicata è quella vicina al vettore)', '(read from the right: the first one applied sits next to the vector)')}`;
      disegna();
    }));
  }));
  disegna();
}
