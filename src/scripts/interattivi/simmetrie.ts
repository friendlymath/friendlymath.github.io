/** Le sei simmetrie del triangolo equilatero: ruota di 120° e rifletti, e scopri che le posizioni possibili sono solo sei. */
import { linguaPagina } from '../../lib/lingua';
import { movimentoRidotto } from '../../lib/studio';
const T = (it: string, en: string) => (linguaPagina() === 'en' ? en : it);

// Una simmetria è (f, a): prima eventualmente rifletti (f = 1) sull'asse verticale, poi ruota di a gradi in verso antiorario.
type Sim = { f: number; a: number };
const mod = (x: number) => ((x % 360) + 360) % 360;
const chiave = (s: Sim) => `${s.f}:${mod(s.a)}`;

export function nomeSimmetria(s: Sim): string {
  const a = mod(s.a);
  if (!s.f) return a === 0 ? T('identità (nessun movimento)', 'identity (no movement)') : T(`rotazione di ${a}°`, `rotation by ${a}°`);
  const asse = a === 0 ? T('il vertice in alto', 'the top vertex') : a === 120 ? T('il vertice in basso a destra', 'the bottom-right vertex') : T('il vertice in basso a sinistra', 'the bottom-left vertex');
  return T(`riflessione sull’asse per ${asse}`, `reflection in the axis through ${asse}`);
}

/** r = ruota di 120° dopo la simmetria corrente; s = rifletti sull'asse verticale (fisso nello spazio) dopo la simmetria corrente. */
export function applica(cur: Sim, mossa: 'r' | 's'): Sim {
  return mossa === 'r' ? { f: cur.f, a: cur.a + 120 } : { f: 1 - cur.f, a: -cur.a };
}

export function monta(area: HTMLElement) {
  const COL = ['#e0a100', '#2e7d32', '#c62828'];
  const P = [90, 210, 330].map((g) => [Math.cos((g * Math.PI) / 180) * 3, -Math.sin((g * Math.PI) / 180) * 3]);
  let cur: Sim = { f: 0, a: 0 };
  let mosse = '';
  const viste = new Set<string>([chiave(cur)]);
  area.innerHTML = `<div class="sm">
    <div class="sm-b" role="group">
      <button type="button" class="btn vuoto" data-m="r">${T('r: ruota di 120°', 'r: rotate 120°')}</button>
      <button type="button" class="btn vuoto" data-m="s">${T('s: rifletti', 's: reflect')}</button>
      <button type="button" class="btn vuoto" data-m="0">${T('ricomincia', 'reset')}</button>
    </div>
    <svg viewBox="-4.2 -4.2 8.4 8.4" role="img" aria-label="${T('Un triangolo equilatero con i tre angoli colorati e l’asse di riflessione verticale', 'An equilateral triangle with three coloured corners and the vertical reflection axis')}">
      <line x1="0" y1="-4" x2="0" y2="4" stroke="currentColor" stroke-dasharray=".2 .15" stroke-width=".04" opacity=".5"/>
      <polygon points="${P.map((p) => p.join(',')).join(' ')}" fill="none" stroke="currentColor" stroke-width=".05" opacity=".35"/>
      <g class="sm-g">${P.map((p, i) => {
        const [q, r] = [P[(i + 1) % 3], P[(i + 2) % 3]];
        const m1 = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], m2 = [(p[0] + r[0]) / 2, (p[1] + r[1]) / 2];
        return `<polygon points="${p.join(',')} ${m1.join(',')} 0,0 ${m2.join(',')}" fill="${COL[i]}" fill-opacity=".8" stroke="var(--sfondo, #fff)" stroke-width=".05"/>`;
      }).join('')}</g>
    </svg>
    <p class="sm-mosse" aria-live="polite"></p>
    <p class="sm-nome"></p>
    <div class="sm-viste" aria-label="${T('Simmetrie scoperte', 'Symmetries found')}"></div></div>`;
  const st = document.createElement('style');
  st.textContent = `.sm{text-align:center}.sm-b{display:flex;flex-wrap:wrap;gap:.35rem;justify-content:center}.sm-b .btn{padding:.35em .8em;font-size:.9rem}
  .sm svg{width:100%;max-width:340px;background:color-mix(in srgb,currentColor 4%,transparent);border-radius:12px}
  .sm-g{transition:transform .7s ease-in-out;transform-origin:0 0}
  .sm-mosse{font-family:ui-monospace,monospace;font-weight:800;min-height:1.4em;overflow-wrap:anywhere}.sm-nome{min-height:1.4em}
  .sm-viste{display:flex;flex-wrap:wrap;gap:.3rem;justify-content:center}.sm-viste span{border:1px solid currentColor;border-radius:999px;padding:.1em .6em;font-size:.82rem;opacity:.35}
  .sm-viste span.si{opacity:1;font-weight:700}`;
  area.appendChild(st);
  const g = area.querySelector<SVGGElement>('.sm-g')!;
  if (movimentoRidotto()) g.style.transition = 'none';
  const out = area.querySelector('.sm-mosse')!, nome = area.querySelector('.sm-nome')!, viste6 = area.querySelector('.sm-viste')!;
  const TUTTE: Sim[] = [0, 120, 240].flatMap((a) => [{ f: 0, a }, { f: 1, a }]);
  const disegna = () => {
    // In SVG l'asse y punta in basso: una rotazione antioraria di a gradi è rotate(-a).
    g.style.transform = `rotate(${-cur.a}deg) scaleX(${cur.f ? -1 : 1})`;
    out.textContent = mosse ? `${T('mosse', 'moves')}: ${mosse.split('').join(' ')}  (${mosse.length})` : T('Premi r o s quante volte vuoi.', 'Press r or s as many times as you like.');
    nome.textContent = `${T('Risultato', 'Result')}: ${nomeSimmetria(cur)}`;
    viste6.innerHTML = TUTTE.map((s) => `<span class="${viste.has(chiave(s)) ? 'si' : ''}">${nomeSimmetria(s).replace(/ \(.*\)/, '')}</span>`).join('')
      + `<p style="width:100%;margin:.4rem 0 0">${T(`Scoperte: ${viste.size} su 6`, `Found: ${viste.size} of 6`)}${viste.size === 6 ? T(' · Qualunque sequenza di mosse finisce in una di queste sei.', ' · Any sequence of moves ends up as one of these six.') : ''}</p>`;
  };
  area.querySelectorAll<HTMLButtonElement>('[data-m]').forEach((b) => b.addEventListener('click', () => {
    const m = b.dataset.m!;
    if (m === '0') { cur = { f: 0, a: 0 }; mosse = ''; viste.clear(); viste.add(chiave(cur)); }
    else { cur = applica(cur, m as 'r' | 's'); mosse += m; viste.add(chiave(cur)); }
    disegna();
  }));
  disegna();
}
