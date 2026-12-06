/** La macchina delle funzioni: scegli la regola e l'ingresso, vedi uscita e punto sul grafico. */
import { linguaPagina } from '../../lib/lingua';
const T = (it: string, en: string) => (linguaPagina() === 'en' ? en : it);
const REGOLE: { nome: string; f: (x: number) => number | null }[] = [
  { nome: 'f(x) = 2x + 1', f: (x) => 2 * x + 1 },
  { nome: 'f(x) = x²', f: (x) => x * x },
  { nome: 'f(x) = −x + 3', f: (x) => -x + 3 },
  { nome: 'f(x) = 6 / x', f: (x) => (x === 0 ? null : 6 / x) },
];
export function monta(area: HTMLElement) {
  const en = linguaPagina() === 'en';
  const fmt = (n: number) => (Math.round(n * 100) / 100).toString().replace('.', en ? '.' : ',').replace('-', '−');
  area.innerHTML = `<div class="fn">
    <div class="fn-c"><label>${T('Regola', 'Rule')} <select>${REGOLE.map((r, i) => `<option value="${i}">${r.nome}</option>`).join('')}</select></label>
    <label>x = <b data-x></b><input type="range" min="-4" max="4" step="1" value="2"></label></div>
    <p class="fn-out" aria-live="polite"></p>
    <svg viewBox="-5 -10.5 10 21" role="img" aria-label="${T('Grafico della funzione', 'Graph of the function')}"></svg></div>`;
  const st = document.createElement('style');
  st.textContent = `.fn{text-align:center}.fn-c{display:flex;flex-wrap:wrap;gap:1rem;justify-content:center;font-weight:800}.fn-c label{display:grid;gap:.2rem}
  .fn-out{font-size:1.3rem;font-weight:900;margin:.4rem 0}.fn svg{width:100%;max-width:300px;height:auto}`;
  area.appendChild(st);
  const sel = area.querySelector('select')!, r = area.querySelector('input')!, svg = area.querySelector('svg')!;
  const disegna = () => {
    const reg = REGOLE[+sel.value], x = +r.value, y = reg.f(x);
    area.querySelector('[data-x]')!.textContent = fmt(x);
    area.querySelector('.fn-out')!.textContent = y === null ? `x = 0: ${T('ingresso vietato (divisione per zero)', 'forbidden input (division by zero)')}` : `${fmt(x)} → ${reg.nome.replace('x', `(${fmt(x)})`).split('=')[1].trim()} = ${fmt(y)}`;
    let p = '', primo = true;
    for (let t = -5; t <= 5.001; t += 0.05) {
      const v = reg.f(Math.abs(t) < 1e-9 ? 0 : t);
      if (v === null || Math.abs(v) > 10) { primo = true; continue; }
      p += `${primo ? 'M' : 'L'}${t.toFixed(2)},${(-v).toFixed(2)} `; primo = false;
    }
    let griglia = '';
    for (let k = -4; k <= 4; k++) griglia += `<line x1="${k}" y1="-10" x2="${k}" y2="10" stroke="currentColor" stroke-width=".02" opacity=".3"/>`;
    for (let k = -10; k <= 10; k += 2) griglia += `<line x1="-5" y1="${k}" x2="5" y2="${k}" stroke="currentColor" stroke-width=".02" opacity=".3"/>`;
    svg.innerHTML = `${griglia}<line x1="-5" y1="0" x2="5" y2="0" stroke="currentColor" stroke-width=".06"/><line x1="0" y1="-10.5" x2="0" y2="10.5" stroke="currentColor" stroke-width=".06"/>
      <path d="${p}" fill="none" stroke="var(--magia,#6a3fb5)" stroke-width=".12"/>
      ${y !== null && Math.abs(y) <= 10 ? `<circle cx="${x}" cy="${-y}" r=".3" fill="var(--oro,#d4a017)" stroke="currentColor" stroke-width=".06"/>` : ''}`;
  };
  sel.addEventListener('change', disegna); r.addEventListener('input', disegna);
  disegna();
}
