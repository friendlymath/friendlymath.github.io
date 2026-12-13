/** Il problema di Monty Hall: gioca a mano o simula mille partite e guarda le frequenze. */
import { linguaPagina } from '../../lib/lingua';
const T = (it: string, en: string) => (linguaPagina() === 'en' ? en : it);

/** una partita: restituisce true se si vince l'auto */
export function partita(cambia: boolean, caso: () => number = Math.random): boolean {
  const auto = Math.floor(caso() * 3), scelta = Math.floor(caso() * 3);
  // il conduttore apre una porta con la capra, diversa dalla scelta
  const libere = [0, 1, 2].filter((p) => p !== scelta && p !== auto);
  const aperta = libere[Math.floor(caso() * libere.length)];
  const finale = cambia ? [0, 1, 2].find((p) => p !== scelta && p !== aperta)! : scelta;
  return finale === auto;
}

export function monta(area: HTMLElement) {
  const conta = { resta: [0, 0], cambia: [0, 0] }; // [vinte, giocate]
  let auto = 0, scelta = -1, aperta = -1, fase = 0;
  area.innerHTML = `<div class="mh">
    <div class="mh-porte"></div>
    <p class="mh-msg" aria-live="polite"></p>
    <div class="mh-b"></div>
    <table class="mh-t"><thead><tr><th></th><th>${T('vinte', 'won')}</th><th>${T('giocate', 'played')}</th><th>%</th></tr></thead><tbody></tbody></table>
    <div class="mh-b"><button type="button" class="btn vuoto" data-sim="1">${T('simula 1000 partite per strategia', 'simulate 1000 games per strategy')}</button>
    <button type="button" class="btn vuoto" data-sim="0">${T('azzera', 'reset')}</button></div></div>`;
  const st = document.createElement('style');
  st.textContent = `.mh{text-align:center}.mh-porte{display:flex;gap:.6rem;justify-content:center;margin:.4rem 0}
  .mh-porte button{width:5.5rem;height:7.5rem;border-radius:10px 10px 4px 4px;border:3px solid #8d6e63;background:#c08552;color:#fff;font-size:1.6rem;font-weight:800;cursor:pointer}
  .mh-porte button.sc{outline:4px solid #e0a100;outline-offset:2px}.mh-porte button.ap{background:color-mix(in srgb,currentColor 6%,transparent);color:inherit;font-size:2.4rem}
  .mh-porte button:disabled{cursor:default}.mh-msg{min-height:2.6em;font-weight:700}.mh-b{display:flex;flex-wrap:wrap;gap:.35rem;justify-content:center;margin:.3rem 0}
  .mh-b .btn{padding:.35em .8em;font-size:.9rem}.mh-t{margin:.6rem auto!important;display:table;width:auto;border-collapse:collapse}.mh-t td,.mh-t th{padding:.2rem .7rem;border-bottom:1px solid color-mix(in srgb,currentColor 20%,transparent)}`;
  area.appendChild(st);
  const porte = area.querySelector('.mh-porte')!, msg = area.querySelector('.mh-msg')!, scelte = area.querySelectorAll('.mh-b')[0], corpo = area.querySelector('tbody')!;
  const tabella = () => {
    corpo.innerHTML = (['resta', 'cambia'] as const).map((k) => {
      const [v, g] = conta[k];
      return `<tr><th>${k === 'resta' ? T('resto', 'stick') : T('cambio', 'switch')}</th><td>${v}</td><td>${g}</td><td>${g ? Math.round((100 * v) / g) : '–'}</td></tr>`;
    }).join('');
  };
  const disegna = () => {
    porte.innerHTML = [0, 1, 2].map((p) => {
      const mostra = p === aperta || (fase === 2);
      const cont = mostra ? (p === auto ? '🚗' : '🐐') : String(p + 1);
      return `<button type="button" data-p="${p}" class="${p === scelta ? 'sc' : ''} ${mostra ? 'ap' : ''}" ${fase === 0 ? '' : 'disabled'} aria-label="${T('porta', 'door')} ${p + 1}">${cont}</button>`;
    }).join('');
    scelte.innerHTML = fase === 1
      ? `<button type="button" class="btn" data-c="0">${T('resto sulla mia porta', 'stick with my door')}</button><button type="button" class="btn" data-c="1">${T('cambio porta', 'switch door')}</button>`
      : fase === 2 ? `<button type="button" class="btn vuoto" data-c="n">${T('nuova partita', 'new game')}</button>` : '';
    if (fase === 0) msg.textContent = T('Dietro una porta c’è un’auto, dietro le altre due una capra. Scegli una porta.', 'Behind one door is a car, behind the other two a goat. Pick a door.');
    tabella();
  };
  const nuova = () => { auto = Math.floor(Math.random() * 3); scelta = -1; aperta = -1; fase = 0; disegna(); };
  area.addEventListener('click', (ev) => {
    const b = (ev.target as Element).closest('button');
    if (!b || !area.contains(b)) return;
    if (b.dataset.p !== undefined && fase === 0) {
      scelta = Number(b.dataset.p);
      const libere = [0, 1, 2].filter((p) => p !== scelta && p !== auto);
      aperta = libere[Math.floor(Math.random() * libere.length)];
      fase = 1; disegna();
      msg.textContent = T(`Il conduttore, che sa dov’è l’auto, apre la porta ${aperta + 1}: una capra. Resti o cambi?`, `The host, who knows where the car is, opens door ${aperta + 1}: a goat. Stick or switch?`);
    } else if (b.dataset.c === '0' || b.dataset.c === '1') {
      const cambia = b.dataset.c === '1';
      if (cambia) scelta = [0, 1, 2].find((p) => p !== scelta && p !== aperta)!;
      const vinto = scelta === auto, k = cambia ? 'cambia' : 'resta';
      conta[k][1]++; if (vinto) conta[k][0]++;
      fase = 2; disegna();
      msg.textContent = vinto ? T('Hai vinto l’auto! 🚗', 'You won the car! 🚗') : T('Una capra… 🐐', 'A goat… 🐐');
    } else if (b.dataset.c === 'n') nuova();
    else if (b.dataset.sim === '1') {
      for (let n = 0; n < 1000; n++) {
        if (partita(false)) conta.resta[0]++;
        if (partita(true)) conta.cambia[0]++;
      }
      conta.resta[1] += 1000; conta.cambia[1] += 1000; tabella();
    } else if (b.dataset.sim === '0') { conta.resta = [0, 0]; conta.cambia = [0, 0]; tabella(); }
  });
  nuova();
}
