/** Disposizioni e combinazioni elencate una per una: k lettere scelte fra n, con o senza ordine. */
import { linguaPagina } from '../../lib/lingua';
const T = (it: string, en: string) => (linguaPagina() === 'en' ? en : it);
const fatt = (n: number): number => (n <= 1 ? 1 : n * fatt(n - 1));
export function monta(area: HTMLElement) {
  area.innerHTML = `<div class="cb">
    <div class="cb-c">
      <label>n (${T('oggetti', 'objects')}) <b data-n></b><input type="range" min="2" max="6" value="4" data-r="n"></label>
      <label>k (${T('posti', 'places')}) <b data-k></b><input type="range" min="1" max="6" value="2" data-r="k"></label>
      <label class="cb-o"><input type="checkbox" data-r="o" checked> ${T('l’ordine conta', 'order matters')}</label>
    </div>
    <p class="cb-f" aria-live="polite"></p>
    <div class="cb-l"></div></div>`;
  const st = document.createElement('style');
  st.textContent = `.cb{text-align:center}.cb-c{display:grid;grid-template-columns:repeat(auto-fit,minmax(10rem,1fr));gap:.6rem;max-width:560px;margin:0 auto;align-items:end}
  .cb-c label{display:grid;gap:.2rem;font-weight:800}.cb-o{display:flex!important;gap:.4rem;align-items:center;justify-content:center}
  .cb-f{font-size:1.2rem;font-weight:900}.cb-l{display:flex;flex-wrap:wrap;gap:.35rem;justify-content:center;max-height:16rem;overflow:auto}
  .cb-l span{font-family:ui-monospace,monospace;font-weight:800;padding:.15rem .45rem;border-radius:6px;background:color-mix(in srgb,var(--accento,#e0a100) 25%,transparent)}`;
  area.appendChild(st);
  const lettere = 'ABCDEF';
  const disegna = () => {
    const kIn = area.querySelector<HTMLInputElement>('[data-r="k"]')!;
    const n = +area.querySelector<HTMLInputElement>('[data-r="n"]')!.value;
    kIn.max = String(n);
    const k = Math.min(+kIn.value, n);
    const ordine = area.querySelector<HTMLInputElement>('[data-r="o"]')!.checked;
    area.querySelector('[data-n]')!.textContent = String(n);
    area.querySelector('[data-k]')!.textContent = String(k);
    const out: string[] = [];
    const scegli = (pref: string, da: number) => {
      if (pref.length === k) { out.push(pref); return; }
      for (let i = ordine ? 0 : da; i < n; i++) if (!pref.includes(lettere[i])) scegli(pref + lettere[i], i + 1);
    };
    scegli('', 0);
    const D = fatt(n) / fatt(n - k);
    const f = area.querySelector('.cb-f')!;
    f.textContent = ordine
      ? `${k === n ? T('Permutazioni', 'Permutations') + ` P(${n}) = ${n}!` : T('Disposizioni', 'Arrangements') + ` D(${n},${k}) = ${n}!/${n - k}!`} = ${D}`
      : `${T('Combinazioni', 'Combinations')} C(${n},${k}) = ${n}! / (${k}! · ${n - k}!) = ${D / fatt(k)}`;
    area.querySelector('.cb-l')!.innerHTML = out.map((s) => `<span>${s}</span>`).join('');
  };
  area.querySelectorAll('input').forEach((i) => i.addEventListener('input', disegna));
  disegna();
}
