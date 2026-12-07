import { disponi, disponiAlbero, inquadra, tipoParola, ramoPath, riquadro, fontPer, etichetta, testoVisibile, RAGGIO_CENTRO, type NodoPosto } from '../lib/radiale';
import { coloreRamo, coloreParola } from '../lib/tinte';
import type { Mappa, NodoMappa } from '../lib/mappe';
import { movimentoRidotto } from '../lib/studio';

/** Disegno SVG di una mappa mentale alla Buzan: rami a goccia colorati, parole sui rami, trascinamento e zoom. */
const NS = 'http://www.w3.org/2000/svg';
const el = <K extends keyof SVGElementTagNameMap>(tag: K, attr: Record<string, string | number> = {}) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attr)) e.setAttribute(k, String(v));
  return e;
};
const ZOOM_MIN = 0.5, ZOOM_MAX = 3;

/** Tinte dei rami principali: ruotano attorno al colore del macroargomento. */
function tinte(base: string, n: number): number[] {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(base.slice(i, i + 2), 16) / 255);
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  let h = 0;
  if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  const h0 = (h * 60 + 360) % 360;
  return Array.from({ length: n }, (_, i) => (h0 + (i * 360) / Math.max(n, 1)) % 360);
}
/** Colori per tema come variabili CSS: il foglio di stile sceglie chiaro o scuro. */
const colore = (tinta: number, livello: number) => `--cc:${coloreRamo(tinta, livello, 'chiaro')};--cs:${coloreRamo(tinta, livello, 'scuro')}`;
const coloreTesto = (tinta: number) => `--pc:${coloreParola(tinta, 'chiaro')};--ps:${coloreParola(tinta, 'scuro')}`;
/** Sotto questa larghezza (px) la mappa diventa un albero verticale, leggibile a zoom 1. */
const STRETTO = 600;
const spessore = (livello: number): [number, number] => (livello === 1 ? [14, 6] : livello === 2 ? [6, 3] : [3, 1.5]);

export function montaMappa(svg: SVGSVGElement, dati: Mappa, opz: { coloreCentro: string; iconaCentro: string; lingua: 'it' | 'en' }) {
  const radice = dati.data;
  const aperti = new Set<string>((radice.children ?? []).filter((c) => c.expanded).map((c) => c.id));
  const tutti: string[] = [];
  (function raccogli(n: NodoMappa) { if (n.children?.length) { tutti.push(n.id); n.children.forEach(raccogli); } })(radice);
  const palette = tinte(opz.coloreCentro, radice.children?.length ?? 1);
  const lento = !movimentoRidotto();
  let vb = { x: -400, y: -300, w: 800, h: 600 };
  let nodi: NodoPosto[] = [];
  const albero = (svg.clientWidth || 800) < STRETTO;
  svg.classList.toggle('albero', albero);
  const visti = new Set<string>();

  const scala = () => svg.clientWidth / vb.w;
  const applica = () => svg.setAttribute('viewBox', `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
  function adatta(box: { x: number; y: number; w: number; h: number }, zoomMax = 1) {
    const W = svg.clientWidth || 800, H = svg.clientHeight || 600;
    if (albero) {
      /* telefono: zoom 1, si parte dall'alto e si scorre in verticale */
      const z = Math.min(1, W / (box.w + 20));
      vb = { x: box.x - (W / z - box.w) / 2, y: box.y - 10, w: W / z, h: H / z };
      applica();
      return;
    }
    const z = Math.max(ZOOM_MIN, Math.min(zoomMax, W / (box.w + 40), H / (box.h + 40)));
    const cx = box.x + box.w / 2, cy = box.y + box.h / 2;
    vb = { x: cx - W / z / 2, y: cy - H / z / 2, w: W / z, h: H / z };
    applica();
  }

  function disegna() {
    nodi = albero ? disponiAlbero(radice, aperti, svg.clientWidth) : disponi(radice, aperti);
    const per = new Map(nodi.map((n) => [n.id, n]));
    svg.replaceChildren();
    const rami = el('g', { class: 'rami' }), parole = el('g', { class: 'parole' });
    svg.append(rami, parole);
    for (const n of nodi) {
      if (n.livello === 0) continue;
      const nuovo = !visti.has(n.id) && visti.size > 0 && lento;
      const tinta = palette[n.ramo] ?? 0;
      const p = el('path', { d: ramoPath(per.get(n.padre!)!, n, spessore(n.livello)), style: colore(tinta, n.livello), class: nuovo ? 'nuovo' : '' });
      rami.append(p);
      parole.append(parola(n, tinta, nuovo));
    }
    const centro = el('g', { class: 'centro' });
    centro.append(
      el('circle', { r: RAGGIO_CENTRO, fill: opz.coloreCentro }),
      Object.assign(el('text', { y: -8, 'text-anchor': 'middle', 'font-size': 30 }), { textContent: opz.iconaCentro }),
    );
    const parole0 = radice.topic.replace(/^\S+\s/, '').split(' ');
    const meta = Math.ceil(parole0.length / 2);
    [parole0.slice(0, meta).join(' '), parole0.slice(meta).join(' ')].filter(Boolean).forEach((riga, i, tutte) => {
      const t = el('text', { y: 20 + i * 14 - (tutte.length - 1) * 2, 'text-anchor': 'middle', 'font-size': 12, class: 'nome-centro' });
      t.textContent = riga;
      centro.append(t);
    });
    svg.append(centro);
    nodi.forEach((n) => visti.add(n.id));
  }

  function parola(n: NodoPosto, tinta: number, nuovo: boolean) {
    const r = etichetta(n);
    const cos = Math.cos((n.angolo * Math.PI) / 180);
    const [anchor, x] = Math.abs(cos) < 0.25 ? ['middle', n.x] : cos > 0 ? ['start', n.x + 8] : ['end', n.x - 8];
    const f = fontPer(n.livello);
    const riga = f * 1.3;
    const y = r.y + riga * 0.78;
    const entrambi = n.figli.length > 0 && !!n.link;
    const tipo = tipoParola(n);
    const g = el('g', { class: `parola liv${Math.min(n.livello, 3)}${nuovo ? ' nuovo' : ''}` });
    const t = el('text', { x, y, 'text-anchor': anchor, 'font-size': f, fill: 'currentColor' });
    if (n.livello === 1) t.setAttribute('style', coloreTesto(tinta));
    const pulisci = (s: string) => (entrambi ? s.replace(' 🔗', '') : s);
    const righe = (n.righe ?? [testoVisibile(n)]).map(pulisci);
    if (righe.length === 1) t.textContent = righe[0];
    else righe.forEach((testo, i) => { const sp = el('tspan', { x, dy: i ? riga : 0 }); sp.textContent = testo; t.append(sp); });
    const etic = n.testo + (n.figli.length ? (n.aperto ? (opz.lingua === 'en' ? ', open' : ', aperto') : (opz.lingua === 'en' ? ', closed' : ', chiuso')) : '');
    if (tipo === 'link') {
      const a = el('a', { href: n.link!, 'aria-label': n.testo });
      a.append(t);
      g.append(a);
    } else if (tipo === 'testo') {
      g.append(t);
    } else {
      Object.assign(g, { tabIndex: 0 });
      g.setAttribute('role', 'button');
      g.setAttribute('aria-expanded', String(n.aperto));
      g.setAttribute('aria-label', etic);
      g.append(t);
      const cambia = () => {
        aperti.has(n.id) ? aperti.delete(n.id) : aperti.add(n.id);
        disegna();
        const ramo = nodi.filter((m) => m.id === n.id || m.padre === n.id);
        vb = inquadra(vb, riquadro(ramo));
        applica();
        (svg.querySelector(`[data-id="${CSS.escape(n.id)}"]`) as SVGGElement | null)?.focus({ preventScroll: true });
      };
      g.addEventListener('click', cambia);
      g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cambia(); } });
    }
    g.setAttribute('data-id', n.id);
    if (entrambi) {
      const a = el('a', { href: n.link!, 'aria-label': `${n.testo}: ${opz.lingua === 'en' ? 'open the lesson' : 'apri la lezione'}`, class: 'vai' });
      const l = el('text', { y: y + (righe.length - 1) * riga, 'font-size': f, 'text-anchor': anchor === 'end' ? 'end' : 'start' });
      l.textContent = '🔗';
      a.append(l);
      const wrap = el('g');
      wrap.append(g, a);
      requestAnimationFrame(() => {
        const ultima = [...t.querySelectorAll('tspan')].at(-1);
        const w = ultima ? ultima.getComputedTextLength() : t.getComputedTextLength();
        const fine = anchor === 'start' ? x + w + 6 : anchor === 'end' ? x - w - 6 : x + w / 2 + 6;
        l.setAttribute('x', String(fine));
      });
      return wrap;
    }
    return g;
  }

  /* trascinamento e zoom */
  const tocchi = new Map<number, { x: number; y: number }>();
  let distanza = 0;
  const zoomA = (fattore: number, px: number, py: number) => {
    const z = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, scala() * fattore));
    const k = scala() / z;
    const rect = svg.getBoundingClientRect();
    const ux = vb.x + ((px - rect.left) / rect.width) * vb.w, uy = vb.y + ((py - rect.top) / rect.height) * vb.h;
    vb = { x: ux - (ux - vb.x) * k, y: uy - (uy - vb.y) * k, w: vb.w * k, h: vb.h * k };
    applica();
  };
  svg.addEventListener('pointerdown', (e) => {
    if ((e.target as Element).closest('[role=button], a')) return;
    svg.setPointerCapture(e.pointerId);
    tocchi.set(e.pointerId, { x: e.clientX, y: e.clientY });
  });
  svg.addEventListener('pointermove', (e) => {
    const prima = tocchi.get(e.pointerId);
    if (!prima) return;
    if (tocchi.size === 2) {
      tocchi.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const [a, b] = [...tocchi.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (distanza) zoomA(d / distanza, (a.x + b.x) / 2, (a.y + b.y) / 2);
      distanza = d;
      return;
    }
    const k = vb.w / svg.clientWidth;
    vb.x -= (e.clientX - prima.x) * k;
    vb.y -= (e.clientY - prima.y) * k;
    tocchi.set(e.pointerId, { x: e.clientX, y: e.clientY });
    applica();
  });
  const fine = (e: PointerEvent) => { tocchi.delete(e.pointerId); distanza = 0; };
  svg.addEventListener('pointerup', fine);
  svg.addEventListener('pointercancel', fine);
  svg.addEventListener('wheel', (e) => { e.preventDefault(); zoomA(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX, e.clientY); }, { passive: false });

  const primoLivello = () => riquadro(albero ? nodi : nodi.filter((n) => n.livello <= 1));
  disegna();
  adatta(primoLivello());
  return {
    apriTutto() { tutti.forEach((id) => aperti.add(id)); disegna(); adatta(riquadro(nodi)); },
    chiudiTutto() { aperti.clear(); disegna(); adatta(primoLivello()); },
    centra() { adatta(riquadro(nodi)); },
  };
}
