/** Il determinante come area: le colonne della matrice trasformano il quadrato unitario in un parallelogramma. */
import { linguaPagina } from '../../lib/lingua';
const T = (it: string, en: string) => (linguaPagina() === 'en' ? en : it);
export function monta(area: HTMLElement) {
  const en = linguaPagina() === 'en';
  const f = (n: number) => (Math.round(n * 100) / 100).toString().replace('.', en ? '.' : ',').replace('-', '−');
  let v = [2, 0.5], w = [0.5, 1.5];
  area.innerHTML = `<div class="dt">
    <p class="dt-m" aria-live="polite"></p>
    <svg viewBox="-5 -5 10 10" role="img" aria-label="${T('Parallelogramma formato dalle due colonne della matrice', 'Parallelogram made by the two columns of the matrix')}"></svg>
    <p class="dt-aiuto">${T('Trascina le punte delle frecce, oppure usa i cursori.', 'Drag the arrow tips, or use the sliders.')}</p>
    <div class="dt-c">
      <label><span style="color:#2e7d32">a</span> <input type="range" min="-4" max="4" step="0.5" data-k="0"></label>
      <label><span style="color:#2e7d32">c</span> <input type="range" min="-4" max="4" step="0.5" data-k="1"></label>
      <label><span style="color:#c62828">b</span> <input type="range" min="-4" max="4" step="0.5" data-k="2"></label>
      <label><span style="color:#c62828">d</span> <input type="range" min="-4" max="4" step="0.5" data-k="3"></label>
    </div><p class="dt-esito" aria-live="polite"></p></div>`;
  const st = document.createElement('style');
  st.textContent = `.dt{text-align:center}.dt svg{width:100%;max-width:420px;touch-action:none;background:color-mix(in srgb,currentColor 4%,transparent);border-radius:12px}
  .dt-m{font-family:ui-monospace,monospace;font-weight:900;font-size:1.15rem}.dt-aiuto{font-size:.9rem;opacity:.8}
  .dt-c{display:grid;grid-template-columns:repeat(2,minmax(8rem,1fr));gap:.4rem;max-width:420px;margin:0 auto}.dt-c label{display:flex;gap:.4rem;align-items:center;font-weight:800}
  .dt-c input{flex:1}.dt-esito{font-weight:800}.dt circle{cursor:grab}`;
  area.appendChild(st);
  const svg = area.querySelector('svg')!;
  const ins = [...area.querySelectorAll<HTMLInputElement>('input')];
  const disegna = () => {
    ins[0].value = String(v[0]); ins[1].value = String(v[1]); ins[2].value = String(w[0]); ins[3].value = String(w[1]);
    const det = v[0] * w[1] - w[0] * v[1];
    let g = '';
    for (let k = -5; k <= 5; k++) g += `<line x1="${k}" y1="-5" x2="${k}" y2="5" stroke="currentColor" stroke-width="${k ? 0.01 : 0.03}" opacity=".35"/><line x1="-5" y1="${k}" x2="5" y2="${k}" stroke="currentColor" stroke-width="${k ? 0.01 : 0.03}" opacity=".35"/>`;
    g += `<rect x="0" y="-1" width="1" height="1" fill="none" stroke="currentColor" stroke-width=".04" stroke-dasharray=".12 .08"/>`;
    const col = Math.abs(det) < 1e-9 ? '#888' : det > 0 ? '#e0a100' : '#7b1fa2';
    g += `<polygon points="0,0 ${v[0]},${-v[1]} ${v[0] + w[0]},${-v[1] - w[1]} ${w[0]},${-w[1]}" fill="${col}" opacity=".45" stroke="${col}" stroke-width=".04"/>`;
    const fr = (p: number[], c: string, id: string) => `<line x1="0" y1="0" x2="${p[0]}" y2="${-p[1]}" stroke="${c}" stroke-width=".09"/><circle data-d="${id}" cx="${p[0]}" cy="${-p[1]}" r=".28" fill="${c}"/>`;
    g += fr(v, '#2e7d32', 'v') + fr(w, '#c62828', 'w');
    svg.innerHTML = g;
    area.querySelector('.dt-m')!.textContent = `det [ ${f(v[0])}  ${f(w[0])} ; ${f(v[1])}  ${f(w[1])} ] = ${f(v[0])}·${f(w[1])} − ${f(w[0])}·${f(v[1])} = ${f(det)}`;
    area.querySelector('.dt-esito')!.textContent = Math.abs(det) < 1e-9
      ? T('Determinante 0: le frecce sono allineate, il piano si schiaccia su una retta. Area zero.', 'Determinant 0: the arrows are lined up, the plane is squashed onto a line. Zero area.')
      : det > 0
        ? T(`Ogni area viene moltiplicata per ${f(det)}.`, `Every area is multiplied by ${f(det)}.`)
        : T(`Le aree si moltiplicano per ${f(-det)}, ma il piano si ribalta (segno meno).`, `Areas are multiplied by ${f(-det)}, but the plane is flipped over (minus sign).`);
  };
  ins.forEach((i) => i.addEventListener('input', () => { const k = +i.dataset.k!; const x = +i.value; if (k === 0) v[0] = x; if (k === 1) v[1] = x; if (k === 2) w[0] = x; if (k === 3) w[1] = x; disegna(); }));
  let presa: string | null = null;
  const punto = (e: PointerEvent) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const q = p.matrixTransform(svg.getScreenCTM()!.inverse()); return [Math.max(-4, Math.min(4, Math.round(q.x * 2) / 2)), Math.max(-4, Math.min(4, Math.round(-q.y * 2) / 2))]; };
  svg.addEventListener('pointerdown', (e) => { const t = (e.target as Element).getAttribute('data-d'); if (t) { presa = t; svg.setPointerCapture(e.pointerId); } });
  svg.addEventListener('pointermove', (e) => { if (!presa) return; const p = punto(e); if (presa === 'v') v = p; else w = p; disegna(); });
  svg.addEventListener('pointerup', () => (presa = null));
  disegna();
}
