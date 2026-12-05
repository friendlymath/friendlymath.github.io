/** Diagramma di Venn: unione, intersezione e differenze evidenziate, con gli elementi. */
import { linguaPagina } from '../../lib/lingua';
const T = (it: string, en: string) => (linguaPagina() === 'en' ? en : it);
export function monta(area: HTMLElement) {
  const A = [1, 2, 3, 4, 6], B = [3, 6, 9, 12];
  const soloA = A.filter((x) => !B.includes(x)), soloB = B.filter((x) => !A.includes(x)), comune = A.filter((x) => B.includes(x));
  const ops = [
    { id: 'u', nome: 'A ∪ B', zone: ['a', 'c', 'b'], el: [...soloA, ...comune, ...soloB] },
    { id: 'i', nome: 'A ∩ B', zone: ['c'], el: comune },
    { id: 'da', nome: 'A \\ B', zone: ['a'], el: soloA },
    { id: 'db', nome: 'B \\ A', zone: ['b'], el: soloB },
  ];
  area.innerHTML = `<div class="ven">
    <p class="ven-def">A = ${T('divisori di 12 fino a 6', 'divisors of 12 up to 6')} = {${A.join(', ')}} · B = ${T('multipli di 3 fino a 12', 'multiples of 3 up to 12')} = {${B.join(', ')}}</p>
    <div class="ven-op">${ops.map((o) => `<button type="button" class="btn" data-op="${o.id}">${o.nome}</button>`).join('')}</div>
    <svg viewBox="0 0 300 180" role="img" aria-label="${T('Diagramma di Venn di A e B', 'Venn diagram of A and B')}">
      <defs><clipPath id="cv-a"><circle cx="115" cy="90" r="70"/></clipPath><clipPath id="cv-b"><circle cx="185" cy="90" r="70"/></clipPath></defs>
      <g data-zone>
        <circle cx="115" cy="90" r="70" data-z="a"/><circle cx="185" cy="90" r="70" data-z="b"/>
        <circle cx="185" cy="90" r="70" clip-path="url(#cv-a)" data-z="c"/>
      </g>
      <circle cx="115" cy="90" r="70" fill="none" stroke="var(--testo)" stroke-width="2"/><circle cx="185" cy="90" r="70" fill="none" stroke="var(--testo)" stroke-width="2"/>
      <text x="60" y="30" font-weight="900" fill="var(--testo)">A</text><text x="232" y="30" font-weight="900" fill="var(--testo)">B</text>
      <text x="85" y="95" text-anchor="middle" font-size="15" fill="var(--testo)">${soloA.join(' ')}</text>
      <text x="150" y="95" text-anchor="middle" font-size="15" font-weight="800" fill="var(--testo)">${comune.join(' ')}</text>
      <text x="215" y="95" text-anchor="middle" font-size="15" fill="var(--testo)">${soloB.join(' ')}</text>
    </svg>
    <p class="ven-esito" aria-live="polite" data-esito></p></div>`;
  const st = document.createElement('style');
  st.textContent = `.ven-def{text-align:center;font-size:.95rem;margin:.2rem 0 .6rem}.ven-op{display:flex;gap:.5rem;justify-content:center;flex-wrap:wrap}
  .ven svg{width:100%;max-width:380px;display:block;margin:.6rem auto}.ven [data-z]{fill:transparent;transition:fill .25s}
  .ven [data-z].acceso{fill:color-mix(in srgb,var(--gioco,#e07a2f) 45%,transparent)}.ven [data-z="c"]{fill:transparent}
  .ven-esito{text-align:center;font-weight:800;font-size:1.1rem}.ven .btn[aria-pressed="true"]{outline:3px solid var(--oro,#c9a227)}`;
  area.appendChild(st);
  const scegli = (id: string) => {
    const o = ops.find((x) => x.id === id)!;
    // la zona a e b disegnano i cerchi interi: per «solo A» si accende a e si copre l'intersezione
    area.querySelectorAll<SVGElement>('[data-z]').forEach((z) => z.classList.remove('acceso'));
    const acc = (z: string) => area.querySelector(`[data-z="${z}"]`)!.classList.add('acceso');
    if (id === 'u') { acc('a'); acc('b'); }
    if (id === 'i') acc('c');
    if (id === 'da') acc('a');
    if (id === 'db') acc('b');
    const cop = area.querySelector<SVGElement>('[data-z="c"]')!;
    cop.style.fill = id === 'da' || id === 'db' ? 'var(--carta, #fffaf0)' : '';
    area.querySelectorAll<HTMLButtonElement>('[data-op]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.op === id)));
    area.querySelector('[data-esito]')!.textContent = `${o.nome} = {${o.el.sort((x, y) => x - y).join(', ')}}`;
  };
  area.querySelectorAll<HTMLButtonElement>('[data-op]').forEach((b) => b.addEventListener('click', () => scegli(b.dataset.op!)));
  scegli('i');
}
