/** Talete e la piramide: bastone e piramide proiettano ombre proporzionali alle altezze. */
import { linguaPagina } from '../../lib/lingua';
const T = (it: string, en: string) => (linguaPagina() === 'en' ? en : it);
export function monta(area: HTMLElement) {
  const en = linguaPagina() === 'en';
  const fmt = (n: number, d = 2) => n.toFixed(d).replace(/\.?0+$/, '').replace('.', en ? '.' : ',');
  area.innerHTML = `<div class="tl">
    <svg viewBox="0 0 420 200" role="img" aria-label="${T('Piramide e bastone con le loro ombre', 'Pyramid and stick with their shadows')}"></svg>
    <div class="tl-c">
      <label>${T('altezza del Sole', 'sun elevation')} <b data-a></b><input type="range" min="25" max="70" step="1" value="45" data-r="a"></label>
      <label>${T('bastone', 'stick')} <b data-h></b><input type="range" min="1" max="3" step="0.5" value="2" data-r="h"></label>
    </div>
    <table class="tl-t"><tbody></tbody></table>
    <p class="tl-esito" aria-live="polite"></p></div>`;
  const st = document.createElement('style');
  st.textContent = `.tl{text-align:center}.tl svg{width:100%;max-width:600px}
  .tl-c{display:grid;grid-template-columns:repeat(auto-fit,minmax(12rem,1fr));gap:.6rem;max-width:560px;margin:0 auto}.tl-c label{display:grid;gap:.2rem;font-weight:800}
  .tl-t{margin:.6rem auto;border-collapse:collapse}.tl-t td{padding:.2rem .7rem;border-bottom:1px solid var(--bordo,#ddd)}.tl-t td:last-child{font-weight:800;text-align:right}
  .tl-esito{font-weight:800}`;
  area.appendChild(st);
  const H = 140; // altezza della piramide in metri (Giza: circa 140 oggi)
  const svg = area.querySelector('svg')!;
  const disegna = () => {
    const a = +(area.querySelector<HTMLInputElement>('[data-r="a"]')!.value);
    const h = +(area.querySelector<HTMLInputElement>('[data-r="h"]')!.value);
    area.querySelector('[data-a]')!.textContent = `${a}°`;
    area.querySelector('[data-h]')!.textContent = `${fmt(h)} m`;
    const t = Math.tan((a * Math.PI) / 180);
    const s = h / t, S = H / t;
    // disegno: scala piramide 1 m = 0.9 px, bastone ingrandito ×20 per vederlo
    const k = 0.9, base = 175, px = 40, mezza = 60;
    const cima = base - H * k, finOmbra = px + mezza + S * k;
    const bx = 330, kb = 18, cimaB = base - h * kb, finB = bx + s * kb;
    svg.innerHTML = `<line x1="0" y1="${base}" x2="420" y2="${base}" stroke="currentColor"/>
      <polygon points="${px - mezza},${base} ${px + mezza},${base} ${px},${cima}" fill="var(--accento,#e0a100)" opacity=".75"/>
      <polygon points="${px},${base} ${Math.min(finOmbra, 300)},${base} ${px},${cima}" fill="currentColor" opacity=".12"/>
      <line x1="${px}" y1="${cima}" x2="${Math.min(finOmbra, 300)}" y2="${base}" stroke="var(--accento,#e0a100)" stroke-dasharray="4 3"/>
      <line x1="${bx}" y1="${base}" x2="${bx}" y2="${cimaB}" stroke="currentColor" stroke-width="4"/>
      <line x1="${bx}" y1="${base}" x2="${Math.min(finB, 418)}" y2="${base}" stroke="currentColor" stroke-width="6" opacity=".35"/>
      <line x1="${bx}" y1="${cimaB}" x2="${Math.min(finB, 418)}" y2="${base}" stroke="var(--accento,#e0a100)" stroke-dasharray="4 3"/>
      <text x="${px}" y="195" font-size="11" text-anchor="middle" fill="currentColor">${T('piramide', 'pyramid')}</text>
      <text x="${bx}" y="195" font-size="11" text-anchor="middle" fill="currentColor">${T('bastone (ingrandito)', 'stick (enlarged)')}</text>`;
    const righe: [string, string][] = [
      [T('ombra del bastone', 'stick’s shadow'), `${fmt(s)} m`],
      [T('ombra della piramide (dal centro)', 'pyramid’s shadow (from the centre)'), `${fmt(S, 1)} m`],
      [T('rapporto altezza / ombra (bastone)', 'height / shadow ratio (stick)'), fmt(h / s, 3)],
    ];
    area.querySelector('.tl-t tbody')!.innerHTML = righe.map(([x, y]) => `<tr><td>${x}</td><td>${y}</td></tr>`).join('');
    area.querySelector('.tl-esito')!.textContent = T(
      `Altezza piramide = ${fmt(S, 1)} × ${fmt(h / s, 3)} = ${fmt(S * (h / s), 1)} m`,
      `Pyramid height = ${fmt(S, 1)} × ${fmt(h / s, 3)} = ${fmt(S * (h / s), 1)} m`,
    );
  };
  area.querySelectorAll('input').forEach((i) => i.addEventListener('input', disegna));
  disegna();
}
