/** Dalla secante alla tangente (derivata) e teorema di Lagrange: una tangente parallela alla secante. */
import { linguaPagina } from '../../lib/lingua';
const T = (it: string, en: string) => (linguaPagina() === 'en' ? en : it);
export function monta(area: HTMLElement) {
  const en = linguaPagina() === 'en';
  const f = (n: number) => (Math.round(n * 100) / 100).toString().replace('.', en ? '.' : ',').replace('-', '−');
  const fn = (x: number) => 0.25 * x * x * x - x + 1; // y = x³/4 − x + 1
  const df = (x: number) => 0.75 * x * x - 1;
  let modo: 'tangente' | 'lagrange' = 'tangente';
  area.innerHTML = `<div class="dv">
    <div class="dv-b" role="group"><button type="button" class="btn vuoto" data-m="tangente" aria-pressed="true">${T('secante → tangente', 'secant → tangent')}</button>
    <button type="button" class="btn vuoto" data-m="lagrange" aria-pressed="false">${T('teorema di Lagrange', 'mean value theorem')}</button></div>
    <p class="dv-f">y = x³/4 − x + 1</p>
    <svg viewBox="-4 -4.5 8 9" role="img" aria-label="${T('Grafico di una funzione con una retta secante e una tangente', 'Graph of a function with a secant and a tangent line')}"></svg>
    <div class="dv-c"></div><p class="dv-esito" aria-live="polite"></p></div>`;
  const st = document.createElement('style');
  st.textContent = `.dv{text-align:center}.dv-b{display:flex;gap:.35rem;justify-content:center;flex-wrap:wrap}.dv-b .btn{padding:.35em .8em;font-size:.9rem}.dv-b .btn[aria-pressed="true"]{background:var(--accento,#e0a100);color:#000}
  .dv svg{width:100%;max-width:440px;background:color-mix(in srgb,currentColor 4%,transparent);border-radius:12px}.dv-f{font-family:ui-monospace,monospace;font-weight:900}
  .dv-c{display:grid;gap:.4rem;max-width:440px;margin:0 auto}.dv-c label{display:flex;gap:.5rem;align-items:center;font-weight:800}.dv-c input{flex:1}.dv-esito{font-weight:800;min-height:3em}`;
  area.appendChild(st);
  const svg = area.querySelector('svg')!, ctr = area.querySelector('.dv-c')!;
  const stato = { p: -1, h: 2, a: -2, b: 2.5 };
  const comandi = () => {
    ctr.innerHTML = modo === 'tangente'
      ? `<label>P: x = <b data-v="p"></b><input type="range" min="-3" max="3" step="0.1" value="${stato.p}" data-k="p"></label>
         <label>h <b data-v="h"></b><input type="range" min="0.02" max="3" step="0.02" value="${stato.h}" data-k="h"></label>`
      : `<label>a <b data-v="a"></b><input type="range" min="-3.2" max="0" step="0.1" value="${stato.a}" data-k="a"></label>
         <label>b <b data-v="b"></b><input type="range" min="0.5" max="3.2" step="0.1" value="${stato.b}" data-k="b"></label>`;
    ctr.querySelectorAll<HTMLInputElement>('input').forEach((i) => i.addEventListener('input', () => { (stato as Record<string, number>)[i.dataset.k!] = +i.value; disegna(); }));
  };
  const retta = (x0: number, y0: number, m: number, col: string, w = 0.05, dash = '') => `<line x1="-4" y1="${-(y0 + m * (-4 - x0))}" x2="4" y2="${-(y0 + m * (4 - x0))}" stroke="${col}" stroke-width="${w}" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
  const pt = (x: number, col: string, et: string) => `<circle cx="${x}" cy="${-fn(x)}" r=".12" fill="${col}"/><text x="${x + 0.15}" y="${-fn(x) - 0.2}" font-size=".38" fill="${col}">${et}</text>`;
  const disegna = () => {
    let g = '';
    for (let k = -4; k <= 4; k++) g += `<line x1="${k}" y1="-4.5" x2="${k}" y2="4.5" stroke="currentColor" stroke-width="${k ? 0.01 : 0.03}" opacity=".3"/><line x1="-4" y1="${k}" x2="4" y2="${k}" stroke="currentColor" stroke-width="${k ? 0.01 : 0.03}" opacity=".3"/>`;
    const pts: string[] = []; for (let x = -4; x <= 4.001; x += 0.05) pts.push(`${x},${-fn(x)}`);
    g += `<polyline points="${pts.join(' ')}" fill="none" stroke="currentColor" stroke-width=".07"/>`;
    const esito = area.querySelector('.dv-esito')!;
    if (modo === 'tangente') {
      const { p, h } = stato, q = p + h, ms = (fn(q) - fn(p)) / h, mt = df(p);
      g += retta(p, fn(p), mt, '#2e7d32', 0.04, '.15 .1') + retta(p, fn(p), ms, '#c62828', 0.06) + pt(p, '#2e7d32', 'P') + pt(q, '#c62828', 'Q');
      area.querySelector('[data-v="p"]')!.textContent = f(p); area.querySelector('[data-v="h"]')!.textContent = f(h);
      esito.textContent = T(`pendenza secante = (f(P+h) − f(P)) / h = ${f(ms)} · pendenza tangente f′(P) = ${f(mt)}. Avvicina Q a P: la secante diventa la tangente.`, `secant slope = (f(P+h) − f(P)) / h = ${f(ms)} · tangent slope f′(P) = ${f(mt)}. Move Q closer to P: the secant becomes the tangent.`);
    } else {
      const { a, b } = stato, m = (fn(b) - fn(a)) / (b - a);
      // punti c in (a, b) con f'(c) = m: 0.75c² − 1 = m
      const c2 = (m + 1) / 0.75, cs = c2 < 0 ? [] : [Math.sqrt(c2), -Math.sqrt(c2)].filter((c) => c > a && c < b);
      g += retta(a, fn(a), m, '#c62828', 0.06) + pt(a, '#c62828', 'A') + pt(b, '#c62828', 'B');
      cs.forEach((c) => (g += retta(c, fn(c), m, '#2e7d32', 0.05, '.15 .1') + pt(c, '#2e7d32', 'c')));
      area.querySelector('[data-v="a"]')!.textContent = f(a); area.querySelector('[data-v="b"]')!.textContent = f(b);
      esito.textContent = T(`pendenza della secante AB = ${f(m)}. In ${cs.length === 1 ? 'un punto' : cs.length + ' punti'} c tra a e b la tangente ha la stessa pendenza: ${cs.map((c) => 'c ≈ ' + f(c)).join(', ')}.`, `slope of secant AB = ${f(m)}. At ${cs.length === 1 ? 'one point' : cs.length + ' points'} c between a and b the tangent has the same slope: ${cs.map((c) => 'c ≈ ' + f(c)).join(', ')}.`);
    }
    svg.innerHTML = g;
  };
  area.querySelectorAll<HTMLButtonElement>('[data-m]').forEach((b) => b.addEventListener('click', () => {
    modo = b.dataset.m as typeof modo; area.querySelectorAll('[data-m]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); comandi(); disegna();
  }));
  comandi(); disegna();
}
