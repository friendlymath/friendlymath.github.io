/** Gli stessi dati in tre grafici: istogramma, aerogramma (torta) e linea. */
import { linguaPagina } from '../../lib/lingua';
const T = (it: string, en: string) => (linguaPagina() === 'en' ? en : it);
export function monta(area: HTMLElement) {
  const nomi = linguaPagina() === 'en' ? ['Walk', 'Bike', 'Bus', 'Car'] : ['A piedi', 'Bici', 'Bus', 'Auto'];
  const val = [8, 4, 10, 6];
  const colori = ['#2e7d32', '#1565c0', '#e0a100', '#c62828'];
  area.innerHTML = `<div class="gr">
    <div class="gr-tab" role="group" aria-label="${T('Tipo di grafico', 'Chart type')}">
      <button type="button" data-t="barre" aria-pressed="true">${T('Istogramma', 'Bar chart')}</button>
      <button type="button" data-t="torta" aria-pressed="false">${T('Aerogramma', 'Pie chart')}</button>
      <button type="button" data-t="linea" aria-pressed="false">${T('Linea', 'Line')}</button>
    </div>
    <svg viewBox="0 0 320 220" role="img" aria-label="${T('Grafico dei mezzi usati per andare a scuola', 'Chart of how pupils get to school')}"></svg>
    <div class="gr-c">${nomi.map((n, i) => `<label><span style="color:${colori[i]}">■</span> ${n} <b data-v="${i}"></b><input type="range" min="0" max="15" value="${val[i]}" data-i="${i}"></label>`).join('')}</div>
    <p class="gr-nota" aria-live="polite"></p></div>`;
  const st = document.createElement('style');
  st.textContent = `.gr{text-align:center}.gr svg{width:100%;max-width:420px}.gr-tab{display:flex;gap:.4rem;justify-content:center;flex-wrap:wrap}
  .gr-tab button{font:inherit;font-weight:800;padding:.35rem .8rem;border-radius:999px;border:2px solid currentColor;background:none;color:inherit;cursor:pointer}
  .gr-tab button[aria-pressed="true"]{background:var(--accento,#e0a100);color:#000;border-color:var(--accento,#e0a100)}
  .gr-c{display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:.5rem;max-width:560px;margin:0 auto}.gr-c label{display:grid;gap:.15rem;font-weight:700}
  .gr-nota{font-weight:700}`;
  area.appendChild(st);
  const svg = area.querySelector('svg')!;
  let tipo = 'barre';
  const disegna = () => {
    const tot = val.reduce((a, b) => a + b, 0) || 1;
    val.forEach((v, i) => (area.querySelector(`[data-v="${i}"]`)!.textContent = String(v)));
    let g = '';
    if (tipo === 'barre' || tipo === 'linea') {
      const X0 = 40, Y0 = 190, W = 260, H = 160, max = 15, passo = W / val.length;
      for (let y = 0; y <= max; y += 5) g += `<line x1="${X0}" y1="${Y0 - (y / max) * H}" x2="${X0 + W}" y2="${Y0 - (y / max) * H}" stroke="currentColor" opacity=".15"/><text x="${X0 - 6}" y="${Y0 - (y / max) * H + 4}" font-size="10" text-anchor="end" fill="currentColor">${y}</text>`;
      g += `<line x1="${X0}" y1="${Y0}" x2="${X0 + W}" y2="${Y0}" stroke="currentColor"/>`;
      const pts: string[] = [];
      val.forEach((v, i) => {
        const cx = X0 + passo * (i + 0.5), h = (v / max) * H;
        if (tipo === 'barre') g += `<rect x="${cx - passo * 0.32}" y="${Y0 - h}" width="${passo * 0.64}" height="${h}" fill="${colori[i]}" rx="3"/>`;
        pts.push(`${cx},${Y0 - h}`);
        g += `<text x="${cx}" y="${Y0 + 14}" font-size="10" text-anchor="middle" fill="currentColor">${nomi[i]}</text>`;
      });
      if (tipo === 'linea') g += `<polyline points="${pts.join(' ')}" fill="none" stroke="currentColor" stroke-width="2"/>` + pts.map((p, i) => `<circle cx="${p.split(',')[0]}" cy="${p.split(',')[1]}" r="5" fill="${colori[i]}"/>`).join('');
    } else {
      let ang = -Math.PI / 2;
      const cx = 160, cy = 110, r = 90;
      val.forEach((v, i) => {
        if (!v) return;
        const a = (v / tot) * 2 * Math.PI;
        const x1 = cx + r * Math.cos(ang), y1 = cy + r * Math.sin(ang);
        const x2 = cx + r * Math.cos(ang + a), y2 = cy + r * Math.sin(ang + a);
        g += v === tot ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${colori[i]}"/>` : `<path d="M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${a > Math.PI ? 1 : 0} 1 ${x2},${y2} Z" fill="${colori[i]}" stroke="var(--superficie,#fff)" stroke-width="2"/>`;
        const m = ang + a / 2;
        g += `<text x="${cx + r * 0.62 * Math.cos(m)}" y="${cy + r * 0.62 * Math.sin(m) + 4}" font-size="11" font-weight="700" text-anchor="middle" fill="#fff">${Math.round((v / tot) * 100)}%</text>`;
        ang += a;
      });
    }
    svg.innerHTML = g;
    area.querySelector('.gr-nota')!.textContent =
      tipo === 'barre' ? T('Istogramma: confronta bene le quantità.', 'Bar chart: good for comparing amounts.')
      : tipo === 'torta' ? T('Aerogramma: mostra le parti di un tutto. Ogni settore è proporzionale alla frequenza (360° · f / totale).', 'Pie chart: shows the parts of a whole. Each slice is proportional to the frequency (360° · f / total).')
      : T('Linea: adatta ai dati che cambiano nel tempo. Qui le categorie non hanno un ordine: unirle con una linea è fuorviante!', 'Line: suited to data that change over time. Here the categories have no order: joining them with a line is misleading!');
  };
  area.querySelectorAll<HTMLInputElement>('input').forEach((inp) => inp.addEventListener('input', () => { val[+inp.dataset.i!] = +inp.value; disegna(); }));
  area.querySelectorAll<HTMLButtonElement>('.gr-tab button').forEach((b) => b.addEventListener('click', () => {
    tipo = b.dataset.t!;
    area.querySelectorAll('.gr-tab button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    disegna();
  }));
  disegna();
}
