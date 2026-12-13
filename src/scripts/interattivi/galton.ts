/** Distribuzione binomiale B(n, p) a barre, con la curva normale di de Moivre sovrapposta. */
import { linguaPagina } from '../../lib/lingua';
const T = (it: string, en: string) => (linguaPagina() === 'en' ? en : it);
const num = (x: number, d = 2) => x.toLocaleString(linguaPagina() === 'en' ? 'en-GB' : 'it-IT', { maximumFractionDigits: d });

/** P(X = k) per k = 0..n, calcolata con il rapporto tra termini consecutivi. */
export function binomiale(n: number, p: number): number[] {
  if (p <= 0) return Array.from({ length: n + 1 }, (_, k) => (k === 0 ? 1 : 0));
  if (p >= 1) return Array.from({ length: n + 1 }, (_, k) => (k === n ? 1 : 0));
  const out = [Math.pow(1 - p, n)];
  for (let k = 1; k <= n; k++) out.push(out[k - 1] * ((n - k + 1) / k) * (p / (1 - p)));
  return out;
}

/** Densità della normale di media mu e deviazione standard sigma. */
export function normale(x: number, mu: number, sigma: number): number {
  return Math.exp(-((x - mu) ** 2) / (2 * sigma * sigma)) / (sigma * Math.sqrt(2 * Math.PI));
}

export function monta(area: HTMLElement) {
  let n = 10, p = 0.5;
  area.innerHTML = `<div class="gal">
    <div class="cursori">
      <label>n = <b data-v="n"></b><input type="range" min="1" max="60" step="1" value="10" data-k="n" aria-label="${T('Numero di prove', 'Number of trials')}"></label>
      <label>p = <b data-v="p"></b><input type="range" min="0.05" max="0.95" step="0.05" value="0.5" data-k="p" aria-label="${T('Probabilità di successo', 'Probability of success')}"></label>
      <label class="gal-curva"><input type="checkbox" data-curva checked> ${T('mostra la curva normale', 'show the normal curve')}</label>
    </div>
    <svg viewBox="0 0 440 230" data-svg role="img" aria-label="${T('Istogramma della distribuzione binomiale', 'Bar chart of the binomial distribution')}"></svg>
    <p class="gal-esito" aria-live="polite" data-esito></p></div>`;
  const st = document.createElement('style');
  st.textContent = `.gal .cursori{display:grid;gap:.3rem}.gal label{display:flex;gap:.6rem;align-items:center;font-weight:700}.gal input[type=range]{flex:1}.gal svg{display:block;width:100%;background:var(--superficie-2);border-radius:12px;margin:.5rem 0}.gal-esito{text-align:center;font-weight:800}`;
  area.appendChild(st);
  const svg = area.querySelector('[data-svg]')!;
  const curva = area.querySelector<HTMLInputElement>('[data-curva]')!;
  const disegna = () => {
    const pr = binomiale(n, p), mu = n * p, sd = Math.sqrt(n * p * (1 - p));
    const max = Math.max(...pr, sd > 0 ? normale(mu, mu, sd) : 0);
    const L = 20, W = 400, B = 200, H = 175, w = W / (n + 1);
    let s = `<line x1="${L}" x2="${L + W}" y1="${B}" y2="${B}" stroke="var(--testo)" stroke-width="1"/>`;
    pr.forEach((q, k) => {
      const h = (q / max) * H;
      s += `<rect x="${(L + k * w + w * 0.1).toFixed(1)}" y="${(B - h).toFixed(1)}" width="${(w * 0.8).toFixed(1)}" height="${h.toFixed(1)}" rx="2" fill="var(--fiducia)"><title>P(X = ${k}) = ${num(q, 4)}</title></rect>`;
      if (n <= 20 || k % 5 === 0) s += `<text x="${(L + k * w + w / 2).toFixed(1)}" y="${B + 16}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--testo)">${k}</text>`;
    });
    if (curva.checked && sd > 0) {
      let pts = '';
      for (let x = -0.5; x <= n + 0.5; x += (n + 1) / 200) pts += `${(L + (x + 0.5) * w).toFixed(1)},${(B - (normale(x, mu, sd) / max) * H).toFixed(1)} `;
      s += `<polyline points="${pts}" fill="none" stroke="var(--magia)" stroke-width="3"/>`;
    }
    svg.innerHTML = s;
    area.querySelector('[data-v="n"]')!.textContent = String(n);
    area.querySelector('[data-v="p"]')!.textContent = num(p);
    area.querySelector('[data-esito]')!.textContent = T(`Media np = ${num(mu)} · deviazione standard √(np(1 − p)) = ${num(sd)}`, `Mean np = ${num(mu)} · standard deviation √(np(1 − p)) = ${num(sd)}`);
  };
  area.querySelectorAll<HTMLInputElement>('[data-k]').forEach((inp) => inp.addEventListener('input', () => {
    if (inp.dataset.k === 'n') n = Number(inp.value); else p = Number(inp.value);
    disegna();
  }));
  curva.addEventListener('change', disegna);
  disegna();
}
