/** Laboratorio dei connettivi: due interruttori V/F e il valore di non, e, o, se… allora. */
import { linguaPagina } from '../../lib/lingua';
const T = (it: string, en: string) => (linguaPagina() === 'en' ? en : it);
export function monta(area: HTMLElement) {
  let a = true, b = false;
  const V = T('V', 'T'), F = 'F';
  area.innerHTML = `<div class="con">
    <div class="con-in">
      <button type="button" class="btn con-p" data-p="a" aria-pressed="true">A = <b></b></button>
      <button type="button" class="btn con-p" data-p="b" aria-pressed="false">B = <b></b></button>
    </div>
    <ul class="con-out" aria-live="polite"></ul></div>`;
  const st = document.createElement('style');
  st.textContent = `.con-in{display:flex;gap:.8rem;justify-content:center;flex-wrap:wrap;margin-bottom:1rem}.con-p{min-width:7rem;font-size:1.1rem}
  .con-out{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(12rem,1fr));gap:.6rem}
  .con-out li{border:2px solid var(--bordo,#c9b89a);border-radius:12px;padding:.6rem .8rem;display:flex;justify-content:space-between;align-items:center;gap:.6rem;transition:background .2s}
  .con-out li.vera{background:color-mix(in srgb,var(--successo,#2e7d32) 22%,transparent);border-color:var(--successo,#2e7d32)}
  .con-out .val{font-weight:900;font-size:1.2rem;min-width:1.5rem;text-align:center}`;
  area.appendChild(st);
  const ul = area.querySelector('.con-out')!;
  const disegna = () => {
    const s = (x: boolean) => (x ? V : F);
    area.querySelectorAll<HTMLButtonElement>('[data-p]').forEach((bt) => {
      const v = bt.dataset.p === 'a' ? a : b;
      bt.setAttribute('aria-pressed', String(v)); bt.querySelector('b')!.textContent = s(v);
    });
    const righe: [string, boolean][] = [
      [T('non A', 'not A') + '  (¬A)', !a],
      [T('A e B', 'A and B') + '  (A ∧ B)', a && b],
      [T('A o B', 'A or B') + '  (A ∨ B)', a || b],
      [T('se A allora B', 'if A then B') + '  (A ⇒ B)', !a || b],
    ];
    ul.innerHTML = righe.map(([n, v]) => `<li class="${v ? 'vera' : ''}"><span>${n}</span><span class="val">${s(v)}</span></li>`).join('');
  };
  area.querySelectorAll<HTMLButtonElement>('[data-p]').forEach((bt) => bt.addEventListener('click', () => {
    if (bt.dataset.p === 'a') a = !a; else b = !b; disegna();
  }));
  disegna();
}
