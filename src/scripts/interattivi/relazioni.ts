/** Griglia del prodotto cartesiano A × B: clicca le coppie per costruire una relazione e scopri se è una funzione. */
import { linguaPagina } from '../../lib/lingua';
const T = (it: string, en: string) => (linguaPagina() === 'en' ? en : it);
export function monta(area: HTMLElement) {
  const A = linguaPagina() === 'en' ? ['Anna', 'Ben', 'Clara'] : ['Anna', 'Bruno', 'Carla'];
  const B = linguaPagina() === 'en' ? ['football', 'chess', 'music', 'swimming'] : ['calcio', 'scacchi', 'musica', 'nuoto'];
  const scelte = new Set<string>(['0-0', '1-2', '2-1']);
  area.innerHTML = `<div class="rl">
    <p>${T('Ogni casella è una coppia (persona, attività) di A × B. Clicca per dire chi pratica che cosa.', 'Each cell is a pair (person, activity) in A × B. Click to say who does what.')}</p>
    <table class="rl-g"><thead><tr><th></th>${B.map((b) => `<th scope="col">${b}</th>`).join('')}</tr></thead>
    <tbody>${A.map((a, i) => `<tr><th scope="row">${a}</th>${B.map((_, j) => `<td><button type="button" data-c="${i}-${j}" aria-label="(${a}, ${B[j]})"></button></td>`).join('')}</tr>`).join('')}</tbody></table>
    <p class="rl-n"></p><p class="rl-coppie"></p><p class="rl-esito" aria-live="polite"></p></div>`;
  const st = document.createElement('style');
  st.textContent = `.rl{text-align:center}.rl-g{margin:.4rem auto;border-collapse:collapse}.rl-g th{padding:.25rem .5rem;font-size:.9rem}
  .rl-g td{padding:.2rem}.rl-g button{width:2.4rem;height:2.4rem;border-radius:8px;border:2px solid currentColor;background:none;cursor:pointer;font-size:1.2rem;color:inherit}
  .rl-g button[aria-pressed="true"]{background:var(--accento,#e0a100);color:#000}.rl-g button[aria-pressed="true"]::after{content:"✔"}
  .rl-coppie{font-family:ui-monospace,monospace;font-size:.9rem}.rl-esito{font-weight:800}.rl .si{color:var(--successo,#2e7d32)}.rl .no{color:var(--pericolo,#c62828)}`;
  area.appendChild(st);
  const disegna = () => {
    area.querySelectorAll<HTMLButtonElement>('[data-c]').forEach((b) => b.setAttribute('aria-pressed', String(scelte.has(b.dataset.c!))));
    area.querySelector('.rl-n')!.textContent = T(`|A × B| = ${A.length} · ${B.length} = ${A.length * B.length} coppie possibili; la tua relazione ne contiene ${scelte.size}.`, `|A × B| = ${A.length} · ${B.length} = ${A.length * B.length} possible pairs; your relation contains ${scelte.size}.`);
    const coppie = [...scelte].sort().map((c) => { const [i, j] = c.split('-').map(Number); return `(${A[i]}, ${B[j]})`; });
    area.querySelector('.rl-coppie')!.textContent = `R = { ${coppie.join(', ')} }`;
    const conta = A.map((_, i) => [...scelte].filter((c) => c.startsWith(`${i}-`)).length);
    const funzione = conta.every((n) => n === 1);
    const motivo = funzione ? '' : conta.some((n) => n > 1)
      ? T(` ${A[conta.findIndex((n) => n > 1)]} ha più di un’attività.`, ` ${A[conta.findIndex((n) => n > 1)]} has more than one activity.`)
      : T(` ${A[conta.findIndex((n) => n === 0)]} non ha nessuna attività.`, ` ${A[conta.findIndex((n) => n === 0)]} has no activity.`);
    area.querySelector('.rl-esito')!.innerHTML = funzione
      ? `<span class="si">${T('È una funzione da A a B: ogni persona ha esattamente un’attività.', 'It is a function from A to B: each person has exactly one activity.')}</span>`
      : `<span class="no">${T('Non è una funzione.', 'Not a function.')}</span>${motivo}`;
  };
  area.querySelectorAll<HTMLButtonElement>('[data-c]').forEach((b) => b.addEventListener('click', () => {
    const c = b.dataset.c!;
    scelte.has(c) ? scelte.delete(c) : scelte.add(c);
    disegna();
  }));
  disegna();
}
