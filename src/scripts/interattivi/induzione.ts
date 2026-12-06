/** Il principio di induzione come una fila di domino: servono la base (cade il primo) e il passo (ognuno spinge il successivo). */
import { linguaPagina } from '../../lib/lingua';
import { movimentoRidotto } from '../../lib/studio';
const T = (it: string, en: string) => (linguaPagina() === 'en' ? en : it);
export function monta(area: HTMLElement) {
  const N = 12;
  area.innerHTML = `<div class="ind">
    <div class="ind-c">
      <label><input type="checkbox" data-k="base" checked> ${T('Base: il primo domino cade', 'Base: the first domino falls')} (n = 1)</label>
      <label><input type="checkbox" data-k="passo" checked> ${T('Passo: se cade il domino n, cade anche n + 1', 'Step: if domino n falls, so does n + 1')}</label>
      <label>${T('passo rotto dopo il domino', 'step broken after domino')} <select data-k="buco"><option value="0">${T('nessuno', 'none')}</option>${Array.from({ length: N - 1 }, (_, i) => `<option value="${i + 1}">${i + 1}</option>`).join('')}</select></label>
    </div>
    <button type="button" class="btn" data-via>▶ ${T('Spingi', 'Push')}</button>
    <svg viewBox="0 0 ${N * 40 + 20} 110" role="img" aria-label="${T('Una fila di tessere del domino', 'A row of dominoes')}"></svg>
    <p class="ind-esito" aria-live="polite"></p></div>`;
  const st = document.createElement('style');
  st.textContent = `.ind{text-align:center}.ind-c{display:grid;gap:.3rem;justify-content:center;text-align:left;font-weight:700}.ind svg{width:100%;max-width:620px;margin-top:.5rem}
  .ind rect{transition:transform .25s ease-in;transform-box:fill-box;transform-origin:100% 100%}.ind rect.giu{transform:rotate(72deg)}.ind-esito{font-weight:800;min-height:2.6em}`;
  area.appendChild(st);
  const svg = area.querySelector('svg')!;
  const prepara = () => {
    svg.innerHTML = Array.from({ length: N }, (_, i) => `<rect x="${20 + i * 40}" y="20" width="12" height="62" rx="2" fill="${i % 2 ? '#e0a100' : '#2e7d32'}"/><text x="${26 + i * 40}" y="102" font-size="12" text-anchor="middle" fill="currentColor">${i + 1}</text>`).join('') + `<line x1="0" y1="82" x2="${N * 40 + 20}" y2="82" stroke="currentColor"/>`;
    area.querySelector('.ind-esito')!.textContent = '';
  };
  area.querySelector('[data-via]')!.addEventListener('click', () => {
    prepara();
    const base = area.querySelector<HTMLInputElement>('[data-k="base"]')!.checked;
    const passo = area.querySelector<HTMLInputElement>('[data-k="passo"]')!.checked;
    const buco = +area.querySelector<HTMLSelectElement>('[data-k="buco"]')!.value;
    const rs = [...svg.querySelectorAll('rect')];
    let cadono = 0;
    if (base) { cadono = 1; if (passo) cadono = buco ? buco : N; }
    const dt = movimentoRidotto() ? 0 : 180;
    requestAnimationFrame(() => rs.slice(0, cadono).forEach((r, i) => setTimeout(() => r.classList.add('giu'), i * dt)));
    setTimeout(() => {
      area.querySelector('.ind-esito')!.textContent = !base
        ? T('Senza la base non cade niente: il passo da solo non basta.', 'Without the base nothing falls: the step alone isn’t enough.')
        : !passo ? T('Cade solo il primo: senza il passo la catena si ferma subito.', 'Only the first falls: without the step the chain stops at once.')
          : buco ? T(`Il passo non vale da ${buco} a ${buco + 1}: la proprietà è dimostrata solo fino a ${buco}.`, `The step fails from ${buco} to ${buco + 1}: the property is only proved up to ${buco}.`)
            : T('Base + passo: cadono tutti. E con infiniti domino cadrebbero tutti lo stesso: la proprietà vale per ogni n.', 'Base + step: they all fall. With infinitely many dominoes they would all fall too: the property holds for every n.');
    }, cadono * dt + 300);
  });
  prepara();
}
