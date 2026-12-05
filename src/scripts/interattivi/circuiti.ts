/** Interruttori in serie (e) e in parallelo (o) che accendono una lampadina. */
import { linguaPagina } from '../../lib/lingua';
const T = (it: string, en: string) => (linguaPagina() === 'en' ? en : it);
export function monta(area: HTMLElement) {
  let a = false, b = false;
  area.innerHTML = `<div class="cir">
    <div class="cir-in">
      <button type="button" class="btn" data-s="a" aria-pressed="false"></button>
      <button type="button" class="btn" data-s="b" aria-pressed="false"></button>
    </div>
    <div class="cir-grid">
      <figure><svg viewBox="0 0 220 120" data-serie role="img" aria-label="${T('Circuito in serie', 'Series circuit')}"></svg><figcaption>${T('In serie: A e B', 'In series: A and B')} → <b data-rs></b></figcaption></figure>
      <figure><svg viewBox="0 0 220 120" data-par role="img" aria-label="${T('Circuito in parallelo', 'Parallel circuit')}"></svg><figcaption>${T('In parallelo: A o B', 'In parallel: A or B')} → <b data-rp></b></figcaption></figure>
    </div></div>`;
  const st = document.createElement('style');
  st.textContent = `.cir-in{display:flex;gap:.8rem;justify-content:center;flex-wrap:wrap}.cir-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(14rem,1fr));gap:1rem;margin-top:.8rem}
  .cir figure{margin:0;text-align:center}.cir svg{width:100%;max-width:260px;display:block;margin:0 auto}.cir figcaption{font-weight:700}`;
  area.appendChild(st);
  const lampada = (x: number, y: number, on: boolean) =>
    `<circle cx="${x}" cy="${y}" r="13" fill="${on ? '#ffd54a' : '#d8d2c4'}" stroke="var(--testo)" stroke-width="2"/>${on ? `<circle cx="${x}" cy="${y}" r="22" fill="#ffd54a" opacity=".3"/>` : ''}`;
  const interr = (x1: number, y: number, chiuso: boolean, nome: string) =>
    `<circle cx="${x1}" cy="${y}" r="3" fill="var(--testo)"/><circle cx="${x1 + 30}" cy="${y}" r="3" fill="var(--testo)"/>
     <line x1="${x1}" y1="${y}" x2="${chiuso ? x1 + 30 : x1 + 24}" y2="${chiuso ? y : y - 16}" stroke="var(--testo)" stroke-width="3" stroke-linecap="round"/>
     <text x="${x1 + 15}" y="${y + 18}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--testo)">${nome}</text>`;
  const filo = (on: boolean) => `stroke="${on ? '#e0a100' : 'var(--testo)'}" stroke-width="2.5" fill="none"`;
  const disegna = () => {
    const s = a && b, p = a || b;
    area.querySelector('[data-serie]')!.innerHTML = `
      <path d="M20 40 H40 M70 40 H100 M130 40 H170 V80 H20 V40" ${filo(s)}/>
      <rect x="12" y="52" width="16" height="22" rx="3" fill="var(--testo)"/>
      ${interr(40, 40, a, 'A')}${interr(100, 40, b, 'B')}${lampada(170, 60, s)}`;
    area.querySelector('[data-par]')!.innerHTML = `
      <path d="M20 30 H60 M90 30 H140 M20 30 V60 M40 30 V70 H60 M90 70 H140 V30 M140 50 H170 V95 H20 V60" ${filo(p)}/>
      <rect x="12" y="62" width="16" height="22" rx="3" fill="var(--testo)"/>
      ${interr(60, 30, a, 'A')}${interr(60, 70, b, 'B')}${lampada(170, 72, p)}`;
    area.querySelector('[data-rs]')!.textContent = s ? T('accesa', 'on') : T('spenta', 'off');
    area.querySelector('[data-rp]')!.textContent = p ? T('accesa', 'on') : T('spenta', 'off');
    area.querySelectorAll<HTMLButtonElement>('[data-s]').forEach((bt) => {
      const v = bt.dataset.s === 'a' ? a : b, n = bt.dataset.s!.toUpperCase();
      bt.setAttribute('aria-pressed', String(v));
      bt.textContent = `${n}: ${v ? T('chiuso (1)', 'closed (1)') : T('aperto (0)', 'open (0)')}`;
    });
  };
  area.querySelectorAll<HTMLButtonElement>('[data-s]').forEach((bt) => bt.addEventListener('click', () => {
    if (bt.dataset.s === 'a') a = !a; else b = !b; disegna();
  }));
  disegna();
}
