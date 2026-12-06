/** Scala delle potenze di 10: un cursore da 10⁻⁹ a 10¹², il numero per esteso e un oggetto di quella misura. */
import { linguaPagina } from '../../lib/lingua';
const T = (it: string, en: string) => (linguaPagina() === 'en' ? en : it);
// misure indicative in metri (ordini di grandezza, arrotondati)
const OGGETTI: Record<number, [string, string]> = {
  [-9]: ['una molecola piccola', 'a small molecule'], [-8]: ['un virus', 'a virus'], [-7]: ['un virus grande', 'a large virus'],
  [-6]: ['un batterio', 'a bacterium'], [-5]: ['lo spessore di un capello (circa)', 'the thickness of a hair (roughly)'], [-4]: ['un granello di polvere', 'a speck of dust'],
  [-3]: ['un granello di sabbia', 'a grain of sand'], [-2]: ['una formica', 'an ant'], [-1]: ['una matita (circa)', 'a pencil (roughly)'],
  [0]: ['un bambino piccolo', 'a small child'], [1]: ['un autobus', 'a bus'], [2]: ['un campo da calcio', 'a football pitch'],
  [3]: ['una passeggiata di 1 km', 'a 1 km walk'], [4]: ['una città piccola', 'a small town'], [5]: ['una regione', 'a region'],
  [6]: ['una nazione grande', 'a large country'], [7]: ['il diametro della Terra', 'the Earth’s diameter'], [8]: ['la distanza Terra–Luna', 'the Earth–Moon distance'],
  [9]: ['il diametro del Sole', 'the Sun’s diameter'], [10]: ['un’orbita vicina al Sole', 'an orbit close to the Sun'], [11]: ['la distanza Terra–Sole', 'the Earth–Sun distance'],
  [12]: ['l’orbita di Saturno', 'Saturn’s orbit'],
};
export function monta(area: HTMLElement) {
  const en = linguaPagina() === 'en';
  area.innerHTML = `<div class="nt">
    <label class="nt-l">${T('Esponente', 'Exponent')} <b data-n></b><input type="range" min="-9" max="12" value="3" step="1" aria-label="${T('Esponente della potenza di 10', 'Exponent of the power of 10')}"></label>
    <p class="nt-pot" aria-live="polite"></p><p class="nt-esteso"></p><p class="nt-ogg"></p></div>`;
  const st = document.createElement('style');
  st.textContent = `.nt{text-align:center}.nt-l{display:grid;gap:.4rem;font-weight:800;max-width:28rem;margin:0 auto}.nt-l input{width:100%}
  .nt-pot{font-size:2rem;font-weight:900;margin:.6rem 0 .2rem}.nt-esteso{font-family:ui-monospace,Menlo,monospace;word-break:break-all;font-size:1rem;margin:.2rem 0}
  .nt-ogg{font-size:1.1rem}`;
  area.appendChild(st);
  const r = area.querySelector('input')!;
  const sup = (n: number) => String(n).replace('-', '⁻').replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]);
  const esteso = (n: number) => {
    const sep = en ? ',' : ' ', dec = en ? '.' : ',';
    if (n >= 0) return ('1' + '0'.repeat(n)).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
    return '0' + dec + '0'.repeat(-n - 1) + '1';
  };
  const disegna = () => {
    const n = +r.value;
    area.querySelector('[data-n]')!.textContent = String(n);
    area.querySelector('.nt-pot')!.textContent = `10${sup(n)} m`;
    area.querySelector('.nt-esteso')!.textContent = `= ${esteso(n)} m`;
    const o = OGGETTI[n];
    area.querySelector('.nt-ogg')!.textContent = o ? `≈ ${en ? o[1] : o[0]}` : '';
  };
  r.addEventListener('input', disegna);
  disegna();
}
