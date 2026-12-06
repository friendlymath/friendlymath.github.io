/** Retta delle soluzioni di a·x + b > c: cursori per x e per il coefficiente a (anche negativo). */
import { linguaPagina } from '../../lib/lingua';
const T = (it: string, en: string) => (linguaPagina() === 'en' ? en : it);
export function monta(area: HTMLElement) {
  const en = linguaPagina() === 'en';
  const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/0+$/, '')).replace('.', en ? '.' : ',').replace('-', '−');
  area.innerHTML = `<div class="dq">
    <p class="dq-eq" aria-live="polite"></p>
    <svg viewBox="0 0 400 70" role="img" aria-label="${T('Retta dei numeri da −10 a 10', 'Number line from −10 to 10')}"></svg>
    <div class="dq-c">
      <label>${T('coefficiente', 'coefficient')} a <b data-a></b><input type="range" min="-3" max="3" step="1" value="2" data-r="a"></label>
      <label>x <b data-x></b><input type="range" min="-10" max="10" step="0.5" value="1" data-r="x"></label>
    </div><p class="dq-esito" aria-live="polite"></p></div>`;
  const st = document.createElement('style');
  st.textContent = `.dq{text-align:center}.dq-eq{font-size:1.4rem;font-weight:900;margin:.2rem 0}.dq svg{width:100%;max-width:560px}
  .dq-c{display:grid;grid-template-columns:repeat(auto-fit,minmax(12rem,1fr));gap:.6rem;max-width:560px;margin:0 auto}.dq-c label{display:grid;gap:.2rem;font-weight:800}
  .dq-esito{font-weight:800;font-size:1.1rem}.dq .si{color:var(--successo,#2e7d32)}.dq .no{color:var(--pericolo,#c62828)}`;
  area.appendChild(st);
  const B = 2, C = 6; // a·x + 2 > 6
  const svg = area.querySelector('svg')!;
  const X = (v: number) => 20 + ((v + 10) / 20) * 360;
  const disegna = () => {
    let a = +(area.querySelector<HTMLInputElement>('[data-r="a"]')!.value);
    if (a === 0) a = 1;
    const x = +(area.querySelector<HTMLInputElement>('[data-r="x"]')!.value);
    area.querySelector('[data-a]')!.textContent = fmt(a);
    area.querySelector('[data-x]')!.textContent = fmt(x);
    const s = (C - B) / a; // confine
    const verso = a > 0 ? '>' : '<';
    area.querySelector('.dq-eq')!.textContent = `${a === 1 ? '' : a === -1 ? '−' : fmt(a)}x + ${B} > ${C}  ⇒  x ${verso} ${fmt(s)}`;
    const vero = a * x + B > C;
    const esito = area.querySelector('.dq-esito')!;
    esito.innerHTML = `${fmt(a)} · ${fmt(x)} + ${B} = ${fmt(a * x + B)} ${vero ? '>' : '≤'} ${C}: <span class="${vero ? 'si' : 'no'}">${vero ? T('vera ✔', 'true ✔') : T('falsa ✘', 'false ✘')}</span>`;
    const xs = Math.max(-10, Math.min(10, s));
    const da = a > 0 ? X(xs) : X(-10), a2 = a > 0 ? X(10) : X(xs);
    let tacche = '';
    for (let v = -10; v <= 10; v += 2) tacche += `<line x1="${X(v)}" y1="32" x2="${X(v)}" y2="40" stroke="currentColor"/><text x="${X(v)}" y="56" font-size="11" text-anchor="middle" fill="currentColor">${fmt(v)}</text>`;
    svg.innerHTML = `<line x1="20" y1="36" x2="380" y2="36" stroke="currentColor" stroke-width="2"/>${tacche}
      <rect x="${Math.min(da, a2)}" y="30" width="${Math.abs(a2 - da)}" height="12" rx="6" fill="var(--successo,#2e7d32)" opacity=".45"/>
      <circle cx="${X(xs)}" cy="36" r="6" fill="var(--superficie,#fff)" stroke="var(--successo,#2e7d32)" stroke-width="3"/>
      <circle cx="${X(x)}" cy="18" r="7" fill="${vero ? 'var(--successo,#2e7d32)' : 'var(--pericolo,#c62828)'}"/><text x="${X(x)}" y="10" font-size="11" text-anchor="middle" fill="currentColor">x</text>`;
  };
  area.querySelectorAll('input').forEach((i) => i.addEventListener('input', disegna));
  disegna();
}
