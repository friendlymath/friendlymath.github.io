/** Autovettori: una freccia gira, la matrice la trasforma; quando la trasformata resta sulla stessa retta, è un autovettore. */
import { linguaPagina } from '../../lib/lingua';
import { movimentoRidotto } from '../../lib/studio';
const T = (it: string, en: string) => (linguaPagina() === 'en' ? en : it);
export function monta(area: HTMLElement) {
  const en = linguaPagina() === 'en';
  const f = (n: number) => (Math.round(n * 100) / 100).toString().replace('.', en ? '.' : ',').replace('-', '−');
  const preset: [string, number[]][] = [
    [T('Stiramento', 'Stretch'), [3, 1, 0, 2]],
    [T('Simmetrica', 'Symmetric'), [2, 1, 1, 2]],
    [T('Riflessione', 'Reflection'), [1, 0, 0, -1]],
    [T('Rotazione', 'Rotation'), [0, -1, 1, 0]],
  ];
  let M = preset[0][1], ang = 0.3, gira = !movimentoRidotto(), raf = 0;
  area.innerHTML = `<div class="av"><div class="av-p" role="group">${preset.map(([n], i) => `<button type="button" class="btn vuoto" data-i="${i}">${n}</button>`).join('')}</div>
    <p class="av-m"></p>
    <svg viewBox="-6 -6 12 12" role="img" aria-label="${T('Un vettore e il suo trasformato', 'A vector and its image')}"></svg>
    <div class="av-c"><label>${T('direzione', 'direction')} <input type="range" min="0" max="360" step="1" data-r></label>
    <button type="button" class="btn vuoto" data-g></button></div>
    <p class="av-esito" aria-live="polite"></p></div>`;
  const st = document.createElement('style');
  st.textContent = `.av{text-align:center}.av-p{display:flex;flex-wrap:wrap;gap:.35rem;justify-content:center}.av-p .btn,.av-c .btn{padding:.35em .8em;font-size:.9rem}
  .av svg{width:100%;max-width:400px;background:color-mix(in srgb,currentColor 4%,transparent);border-radius:12px}.av-m{font-family:ui-monospace,monospace;font-weight:900}
  .av-c{display:flex;gap:.6rem;justify-content:center;align-items:center;flex-wrap:wrap}.av-c label{display:flex;gap:.4rem;font-weight:800}.av-esito{font-weight:800;min-height:3em}`;
  area.appendChild(st);
  const svg = area.querySelector('svg')!, rng = area.querySelector<HTMLInputElement>('[data-r]')!, bt = area.querySelector<HTMLButtonElement>('[data-g]')!;
  const autovalori = () => { const [a, b, c, d] = M; const tr = a + d, de = a * d - b * c, D = tr * tr - 4 * de; return D < 0 ? [] : [(tr + Math.sqrt(D)) / 2, (tr - Math.sqrt(D)) / 2]; };
  const disegna = () => {
    const [a, b, c, d] = M;
    const vx = Math.cos(ang) * 2, vy = Math.sin(ang) * 2;
    const ax = a * vx + b * vy, ay = c * vx + d * vy;
    const cross = vx * ay - vy * ax, lam = (ax * vx + ay * vy) / 4;
    const sulla = Math.abs(cross) < 0.25;
    let g = '';
    for (let k = -6; k <= 6; k++) g += `<line x1="${k}" y1="-6" x2="${k}" y2="6" stroke="currentColor" stroke-width=".01" opacity=".3"/><line x1="-6" y1="${k}" x2="6" y2="${k}" stroke="currentColor" stroke-width=".01" opacity=".3"/>`;
    g += `<line x1="${-vx * 3}" y1="${vy * 3}" x2="${vx * 3}" y2="${-vy * 3}" stroke="${sulla ? '#e0a100' : 'currentColor'}" stroke-width="${sulla ? 0.08 : 0.03}" stroke-dasharray=".2 .15" opacity="${sulla ? 1 : 0.4}"/>`;
    g += `<line x1="0" y1="0" x2="${ax}" y2="${-ay}" stroke="#c62828" stroke-width=".12"/><circle cx="${ax}" cy="${-ay}" r=".2" fill="#c62828"/>`;
    g += `<line x1="0" y1="0" x2="${vx}" y2="${-vy}" stroke="#2e7d32" stroke-width=".12"/><circle cx="${vx}" cy="${-vy}" r=".2" fill="#2e7d32"/>`;
    g += `<text x="${vx * 1.15}" y="${-vy * 1.15}" font-size=".55" fill="#2e7d32" text-anchor="middle">v</text><text x="${ax * 1.08 + 0.3}" y="${-ay * 1.08}" font-size=".55" fill="#c62828">Av</text>`;
    svg.innerHTML = g;
    rng.value = String(Math.round(((ang * 180) / Math.PI) % 360));
    area.querySelector('.av-m')!.textContent = `A = [ ${f(a)}  ${f(b)} ; ${f(c)}  ${f(d)} ]`;
    const l = autovalori();
    area.querySelector('.av-esito')!.textContent = sulla
      ? T(`Av sta sulla stessa retta di v: è un autovettore, con autovalore λ ≈ ${f(lam)}${lam < 0 ? ' (verso ribaltato)' : ''}.`, `Av lies on the same line as v: it's an eigenvector, with eigenvalue λ ≈ ${f(lam)}${lam < 0 ? ' (direction flipped)' : ''}.`)
      : l.length ? T(`Av esce dalla retta di v. Autovalori di questa matrice: ${l.map(f).join(' e ')}.`, `Av leaves v's line. This matrix's eigenvalues: ${l.map(f).join(' and ')}.`)
        : T('Una rotazione sposta ogni freccia: nessuna direzione reale resta ferma, quindi niente autovettori reali.', 'A rotation moves every arrow: no real direction stays put, so no real eigenvectors.');
    bt.textContent = gira ? T('⏸ ferma', '⏸ pause') : T('▶ fai girare', '▶ spin');
  };
  const passo = () => { if (gira) { ang += 0.006; disegna(); } raf = requestAnimationFrame(passo); };
  rng.addEventListener('input', () => { gira = false; ang = (+rng.value * Math.PI) / 180; disegna(); });
  bt.addEventListener('click', () => { gira = !gira; disegna(); });
  area.querySelectorAll<HTMLButtonElement>('[data-i]').forEach((b) => b.addEventListener('click', () => { M = preset[+b.dataset.i!][1]; disegna(); }));
  disegna(); cancelAnimationFrame(raf); raf = requestAnimationFrame(passo);
}
