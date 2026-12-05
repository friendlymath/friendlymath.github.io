/** Prova a decidere: frasi normali hanno un valore stabile, il mentitore rimbalza tra vero e falso. */
import { linguaPagina } from '../../lib/lingua';
const T = (it: string, en: string) => (linguaPagina() === 'en' ? en : it);
export function monta(area: HTMLElement) {
  const frasi = [
    { testo: T('«7 è un numero dispari.»', '“7 is an odd number.”'), vera: true },
    { testo: T('«Il Sole gira attorno alla Luna.»', '“The Sun goes round the Moon.”'), vera: false },
    { testo: T('«Questa frase è falsa.»', '“This sentence is false.”'), vera: null },
  ];
  let k = 0;
  area.innerHTML = `<div class="men">
    <div class="men-scelta">${frasi.map((f, i) => `<button type="button" class="btn" data-f="${i}">${f.testo}</button>`).join('')}</div>
    <p class="men-frase" data-frase></p>
    <div class="men-bt"><button type="button" class="btn" data-v="1">${T('È vera', 'It’s true')}</button><button type="button" class="btn" data-v="0">${T('È falsa', 'It’s false')}</button></div>
    <p class="men-esito" aria-live="polite" data-esito></p></div>`;
  const st = document.createElement('style');
  st.textContent = `.men-scelta,.men-bt{display:flex;gap:.5rem;justify-content:center;flex-wrap:wrap}.men-frase{text-align:center;font-size:1.25rem;font-weight:800;margin:.8rem 0}
  .men-esito{text-align:center;min-height:3em;margin-top:.6rem}.men .btn[aria-pressed="true"]{outline:3px solid var(--oro,#c9a227)}`;
  area.appendChild(st);
  const esito = area.querySelector<HTMLElement>('[data-esito]')!;
  const mostra = () => {
    area.querySelector('[data-frase]')!.textContent = frasi[k].testo;
    area.querySelectorAll<HTMLButtonElement>('[data-f]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.f) === k)));
    esito.textContent = '';
  };
  area.querySelectorAll<HTMLButtonElement>('[data-f]').forEach((b) => b.addEventListener('click', () => { k = Number(b.dataset.f); mostra(); }));
  area.querySelectorAll<HTMLButtonElement>('[data-v]').forEach((b) => b.addEventListener('click', () => {
    const dico = b.dataset.v === '1', f = frasi[k];
    if (f.vera === null) {
      esito.textContent = dico
        ? T('Se è vera, ha ragione lei: allora è falsa. 🔄 Contraddizione! Prova l’altra risposta…', 'If it’s true, it’s right about itself: so it’s false. 🔄 Contradiction! Try the other answer…')
        : T('Se è falsa, allora non è vero che è falsa: è vera. 🔄 Contraddizione! Né vera né falsa: è un paradosso.', 'If it’s false, then it isn’t true that it’s false: so it’s true. 🔄 Contradiction! Neither true nor false: it’s a paradox.');
    } else {
      esito.textContent = dico === f.vera
        ? T('✔ Giusto, e la risposta non cambia: è una proposizione normale.', '✔ Right, and the answer stays put: it’s an ordinary proposition.')
        : T('✘ Controlla di nuovo: questa frase ha un valore preciso.', '✘ Check again: this sentence has a definite value.');
    }
  }));
  mostra();
}
