/** Moltiplicare due numeri complessi: le lunghezze si moltiplicano, gli angoli si sommano. */
import { linguaPagina } from '../../lib/lingua';
const T = (it: string, en: string) => (linguaPagina() === 'en' ? en : it);
export function monta(area: HTMLElement) {
  const en = linguaPagina() === 'en';
  const f = (n: number) => (Math.round(n * 100) / 100).toString().replace('.', en ? '.' : ',').replace('-', '−');
  const c = (x: number, y: number) => `${f(x)} ${y < 0 ? '−' : '+'} ${f(Math.abs(y))}i`;
  const gradi = (x: number, y: number) => Math.round(((Math.atan2(y, x) * 180) / Math.PI + 360) % 360);
  let z = [2, 1], w = [0, 1];
  area.innerHTML = `<div class="cx">
    <p class="cx-m" aria-live="polite"></p>
    <svg viewBox="-6 -6 12 12" role="img" aria-label="${T('Piano di Gauss con due numeri complessi e il loro prodotto', 'Gauss plane with two complex numbers and their product')}"></svg>
    <p class="cx-aiuto">${T('Trascina z (blu) e w (arancio). Il prodotto z·w è viola. Prova w = i: il prodotto è z ruotato di 90°.', 'Drag z (blue) and w (orange). The product z·w is purple. Try w = i: the product is z turned by 90°.')}</p>
    <p class="cx-esito" aria-live="polite"></p></div>`;
  const st = document.createElement('style');
  st.textContent = `.cx{text-align:center}.cx svg{width:100%;max-width:420px;touch-action:none;background:color-mix(in srgb,currentColor 4%,transparent);border-radius:12px}
  .cx-m{font-family:ui-monospace,monospace;font-weight:900;font-size:1.05rem}.cx-aiuto{font-size:.9rem;opacity:.8}.cx-esito{font-weight:800}.cx circle{cursor:grab}.cx text{font:700 .5px sans-serif;fill:currentColor}`;
  area.appendChild(st);
  const svg = area.querySelector('svg')!;
  const disegna = () => {
    const p = [z[0] * w[0] - z[1] * w[1], z[0] * w[1] + z[1] * w[0]];
    let g = '';
    for (let i = -6; i <= 6; i++) g += `<line x1="${i}" y1="-6" x2="${i}" y2="6" stroke="currentColor" stroke-width="${i ? 0.01 : 0.04}" opacity=".35"/><line x1="-6" y1="${i}" x2="6" y2="${i}" stroke="currentColor" stroke-width="${i ? 0.01 : 0.04}" opacity=".35"/>`;
    g += `<circle cx="0" cy="0" r="1" fill="none" stroke="currentColor" stroke-width=".02" stroke-dasharray=".1 .1" opacity=".6"/>`;
    g += `<text x="5.4" y="-.2">Re</text><text x=".15" y="-5.5">Im</text>`;
    const fr = (q: number[], col: string, wd: number) => `<line x1="0" y1="0" x2="${q[0]}" y2="${-q[1]}" stroke="${col}" stroke-width="${wd}"/>`;
    g += fr(p, '#6a3fb5', 0.11) + fr(z, '#1f6fb5', 0.09) + fr(w, '#d9822b', 0.09);
    g += `<circle cx="${p[0]}" cy="${-p[1]}" r=".16" fill="#6a3fb5"/><circle data-d="z" cx="${z[0]}" cy="${-z[1]}" r=".3" fill="#1f6fb5"/><circle data-d="w" cx="${w[0]}" cy="${-w[1]}" r=".3" fill="#d9822b"/>`;
    svg.innerHTML = g;
    area.querySelector('.cx-m')!.textContent = `(${c(z[0], z[1])}) · (${c(w[0], w[1])}) = ${c(p[0], p[1])}`;
    const mz = Math.hypot(z[0], z[1]), mw = Math.hypot(w[0], w[1]);
    area.querySelector('.cx-esito')!.textContent = mz && mw
      ? T(`Lunghezze: ${f(mz)} × ${f(mw)} = ${f(mz * mw)}. Angoli: ${gradi(z[0], z[1])}° + ${gradi(w[0], w[1])}° = ${(gradi(z[0], z[1]) + gradi(w[0], w[1])) % 360}° (a meno di giri completi).`,
        `Lengths: ${f(mz)} × ${f(mw)} = ${f(mz * mw)}. Angles: ${gradi(z[0], z[1])}° + ${gradi(w[0], w[1])}° = ${(gradi(z[0], z[1]) + gradi(w[0], w[1])) % 360}° (up to full turns).`)
      : T('Se uno dei due è zero, il prodotto è zero.', 'If either is zero, the product is zero.');
  };
  let presa: string | null = null;
  const punto = (e: PointerEvent) => { const q = svg.createSVGPoint(); q.x = e.clientX; q.y = e.clientY; const r = q.matrixTransform(svg.getScreenCTM()!.inverse()); return [Math.max(-4, Math.min(4, Math.round(r.x * 2) / 2)), Math.max(-4, Math.min(4, Math.round(-r.y * 2) / 2))]; };
  svg.addEventListener('pointerdown', (e) => { const t = (e.target as Element).getAttribute('data-d'); if (t) { presa = t; svg.setPointerCapture(e.pointerId); } });
  svg.addEventListener('pointermove', (e) => { if (!presa) return; const q = punto(e); if (presa === 'z') z = q; else w = q; disegna(); });
  svg.addEventListener('pointerup', () => (presa = null));
  disegna();
}
