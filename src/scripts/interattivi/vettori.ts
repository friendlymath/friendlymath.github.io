/** Somma di vettori con la regola del parallelogramma e moltiplicazione per un numero. */
import { linguaPagina } from '../../lib/lingua';
const T = (it: string, en: string) => (linguaPagina() === 'en' ? en : it);
export function monta(area: HTMLElement) {
  const en = linguaPagina() === 'en';
  const f = (n: number) => (Math.round(n * 100) / 100).toString().replace('.', en ? '.' : ',').replace('-', '−');
  let u = [3, 1], v = [1, 2], k = 1;
  area.innerHTML = `<div class="vt">
    <p class="vt-m" aria-live="polite"></p>
    <svg viewBox="-6 -6 12 12" role="img" aria-label="${T('Due vettori e la loro somma, costruita con il parallelogramma', 'Two vectors and their sum, built with the parallelogram')}"></svg>
    <p class="vt-aiuto">${T('Trascina le punte di u (verde) e v (rosso). Il cursore moltiplica u per un numero k.', 'Drag the tips of u (green) and v (red). The slider multiplies u by a number k.')}</p>
    <label class="vt-k"><b>k</b> <input type="range" min="-2" max="2" step="0.5" value="1"> <span></span></label>
    <p class="vt-esito" aria-live="polite"></p></div>`;
  const st = document.createElement('style');
  st.textContent = `.vt{text-align:center}.vt svg{width:100%;max-width:420px;touch-action:none;background:color-mix(in srgb,currentColor 4%,transparent);border-radius:12px}
  .vt-m{font-family:ui-monospace,monospace;font-weight:900;font-size:1.05rem}.vt-aiuto{font-size:.9rem;opacity:.8}.vt-k{display:flex;gap:.5rem;align-items:center;max-width:420px;margin:0 auto}
  .vt-k input{flex:1}.vt-esito{font-weight:800}.vt circle{cursor:grab}`;
  area.appendChild(st);
  const svg = area.querySelector('svg')!;
  const cur = area.querySelector<HTMLInputElement>('.vt-k input')!;
  const disegna = () => {
    const ku = [k * u[0], k * u[1]], s = [ku[0] + v[0], ku[1] + v[1]];
    let g = '';
    for (let i = -6; i <= 6; i++) g += `<line x1="${i}" y1="-6" x2="${i}" y2="6" stroke="currentColor" stroke-width="${i ? 0.01 : 0.03}" opacity=".35"/><line x1="-6" y1="${i}" x2="6" y2="${i}" stroke="currentColor" stroke-width="${i ? 0.01 : 0.03}" opacity=".35"/>`;
    g += `<polygon points="0,0 ${ku[0]},${-ku[1]} ${s[0]},${-s[1]} ${v[0]},${-v[1]}" fill="#e0a100" opacity=".18"/>`;
    g += `<line x1="${ku[0]}" y1="${-ku[1]}" x2="${s[0]}" y2="${-s[1]}" stroke="#c62828" stroke-width=".05" stroke-dasharray=".2 .12"/>`;
    g += `<line x1="${v[0]}" y1="${-v[1]}" x2="${s[0]}" y2="${-s[1]}" stroke="#2e7d32" stroke-width=".05" stroke-dasharray=".2 .12"/>`;
    const fr = (p: number[], c: string, w: number) => `<line x1="0" y1="0" x2="${p[0]}" y2="${-p[1]}" stroke="${c}" stroke-width="${w}"/>`;
    g += fr(s, '#6a3fb5', 0.11) + fr(ku, '#2e7d32', 0.09) + fr(v, '#c62828', 0.09);
    g += `<circle cx="${s[0]}" cy="${-s[1]}" r=".16" fill="#6a3fb5"/><circle data-d="u" cx="${u[0]}" cy="${-u[1]}" r=".3" fill="#2e7d32" opacity="${k === 1 ? 1 : 0.5}"/><circle data-d="v" cx="${v[0]}" cy="${-v[1]}" r=".3" fill="#c62828"/>`;
    svg.innerHTML = g;
    area.querySelector('.vt-k span')!.textContent = f(k);
    area.querySelector('.vt-m')!.textContent = `${f(k)}·(${f(u[0])}; ${f(u[1])}) + (${f(v[0])}; ${f(v[1])}) = (${f(s[0])}; ${f(s[1])})`;
    const mod = Math.hypot(s[0], s[1]);
    area.querySelector('.vt-esito')!.textContent = T(`Lunghezza della somma (viola): ${f(mod)}.`, `Length of the sum (purple): ${f(mod)}.`)
      + (k < 0 ? T(' Con k negativo u cambia verso.', ' With negative k, u points the other way.') : k === 0 ? T(' Con k = 0 resta il solo v.', ' With k = 0 only v is left.') : '');
  };
  cur.addEventListener('input', () => { k = +cur.value; disegna(); });
  let presa: string | null = null;
  const punto = (e: PointerEvent) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const q = p.matrixTransform(svg.getScreenCTM()!.inverse()); return [Math.max(-5, Math.min(5, Math.round(q.x * 2) / 2)), Math.max(-5, Math.min(5, Math.round(-q.y * 2) / 2))]; };
  svg.addEventListener('pointerdown', (e) => { const t = (e.target as Element).getAttribute('data-d'); if (t) { presa = t; svg.setPointerCapture(e.pointerId); } });
  svg.addEventListener('pointermove', (e) => { if (!presa) return; const p = punto(e); if (presa === 'u') u = p; else v = p; disegna(); });
  svg.addEventListener('pointerup', () => (presa = null));
  disegna();
}
