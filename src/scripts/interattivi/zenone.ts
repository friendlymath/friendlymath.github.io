/** Achille e la tartaruga: ogni tocco aggiunge una tappa di Zenone; la somma converge a 1000/9 m. */
import { linguaPagina } from '../../lib/lingua';
const T = (it: string, en: string) => (linguaPagina() === 'en' ? en : it);
const LOC = () => (linguaPagina() === 'en' ? 'en-GB' : 'it-IT');
export function monta(area: HTMLElement) {
  let n = 0;
  area.innerHTML = `<div class="zen">
    <svg viewBox="0 0 320 90" role="img" aria-label="${T('Pista: Achille insegue la tartaruga', 'Track: Achilles chases the tortoise')}" data-svg></svg>
    <div class="zen-bt"><button type="button" class="btn" data-passo>${T('Una tappa in più', 'One more stage')}</button><button type="button" class="btn" data-zero>${T('Ricomincia', 'Restart')}</button></div>
    <p class="zen-esito" aria-live="polite" data-esito></p></div>`;
  const st = document.createElement('style');
  st.textContent = `.zen svg{width:100%;display:block}.zen-bt{display:flex;gap:.6rem;justify-content:center;flex-wrap:wrap;margin:.6rem 0}.zen-esito{text-align:center;font-weight:700}`;
  area.appendChild(st);
  const fmt = (x: number, d = 3) => x.toLocaleString(LOC(), { maximumFractionDigits: d });
  const disegna = () => {
    // posizione di Achille dopo n tappe: 100 + 10 + 1 + … (n termini)
    let pos = 0, tappa = 100;
    for (let i = 0; i < n; i++) { pos += tappa; tappa /= 10; }
    const tart = 100 + pos / 10;
    const X = (m: number) => 10 + (m / 125) * 300;
    let tacche = '';
    let p = 0, t = 100;
    for (let i = 0; i < Math.min(n, 6); i++) { p += t; t /= 10; tacche += `<line x1="${X(p)}" y1="52" x2="${X(p)}" y2="62" stroke="var(--gioco,#e07a2f)" stroke-width="2"/>`; }
    area.querySelector('[data-svg]')!.innerHTML = `
      <line x1="10" y1="60" x2="310" y2="60" stroke="var(--testo)" stroke-width="2"/>${tacche}
      <line x1="${X(1000 / 9)}" y1="20" x2="${X(1000 / 9)}" y2="70" stroke="var(--successo,#2e7d32)" stroke-dasharray="4 3" stroke-width="2"/>
      <text x="${X(1000 / 9)}" y="84" text-anchor="middle" font-size="11" fill="var(--testo)">111,1 m</text>
      <text x="${X(pos)}" y="45" text-anchor="middle" font-size="22">🏃</text>
      <text x="${X(tart)}" y="45" text-anchor="middle" font-size="20">🐢</text>`;
    const termini = [100, 10, 1, 0.1, 0.01, 0.001].slice(0, Math.min(n, 6)).map((x) => fmt(x)).join(' + ') + (n > 6 ? ' + …' : '');
    area.querySelector('[data-esito]')!.textContent = n === 0
      ? T('Achille parte da 0, la tartaruga da 100 m. Tocca «Una tappa in più».', 'Achilles starts at 0, the tortoise at 100 m. Tap “One more stage”.')
      : `${T('Tappe', 'Stages')}: ${n} · ${termini} = ${fmt(pos)} m · ${T('distacco', 'gap')}: ${fmt(tart - pos, 6)} m`;
  };
  area.querySelector('[data-passo]')!.addEventListener('click', () => { n = Math.min(n + 1, 15); disegna(); });
  area.querySelector('[data-zero]')!.addEventListener('click', () => { n = 0; disegna(); });
  disegna();
}
