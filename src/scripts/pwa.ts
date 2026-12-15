/**
 * App installabile, lato pagina: registra il service worker, avvisa quando c'è una nuova versione,
 * conserva l'invito all'installazione del browser e gestisce "Scarica tutto per l'uso offline".
 * Tutto resta sul dispositivo (Cache Storage del browser): niente cookie, niente server.
 */
export const CACHE_PAGINE = 'fm-pagine';
export const CACHE_RISORSE = 'fm-risorse';
const CHIAVE_SCARICATO = 'friendlymath:offline';

/** Evento non standard (Chromium): l'invito a installare l'app. */
interface InvitoInstallazione extends Event { prompt(): Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>; }
let invito: InvitoInstallazione | null = null;

export const installata = () =>
  matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
export const puoInstallare = () => invito !== null;
/** iPhone e iPad (anche iPadOS che si presenta come Mac): lì si installa solo da Condividi → Aggiungi alla schermata Home. */
export const suIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

export async function installa(): Promise<boolean> {
  if (!invito) return false;
  await invito.prompt();
  const { outcome } = await invito.userChoice;
  invito = null;
  document.dispatchEvent(new CustomEvent('friendlymath:installabile', { detail: false }));
  return outcome === 'accepted';
}

export function avvia(): void {
  addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault(); // niente mini-barra automatica: si installa dal pulsante, quando lo si sceglie
    invito = e as InvitoInstallazione;
    document.dispatchEvent(new CustomEvent('friendlymath:installabile', { detail: true }));
  });
  addEventListener('appinstalled', () => { invito = null; document.dispatchEvent(new CustomEvent('friendlymath:installabile', { detail: false })); });

  if (!('serviceWorker' in navigator)) return;
  let aggiornando = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (aggiornando) location.reload(); });
  const avviso = document.querySelector<HTMLElement>('[data-nuova-versione]');
  const mostra = (sw: ServiceWorker) => {
    if (!avviso) return;
    avviso.hidden = false;
    avviso.querySelector('[data-aggiorna]')?.addEventListener('click', () => { aggiornando = true; sw.postMessage({ tipo: 'attiva' }); }, { once: true });
    avviso.querySelector('[data-chiudi]')?.addEventListener('click', () => (avviso.hidden = true), { once: true });
  };
  addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', { scope: '/' }).then((reg) => {
      if (reg.waiting && navigator.serviceWorker.controller) mostra(reg.waiting);
      reg.addEventListener('updatefound', () => {
        const nuovo = reg.installing;
        nuovo?.addEventListener('statechange', () => { if (nuovo.state === 'installed' && navigator.serviceWorker.controller) mostra(nuovo); });
      });
      // app lasciata aperta a lungo: ogni ora controlla se c'è una versione nuova
      setInterval(() => reg.update().catch(() => {}), 60 * 60 * 1000);
    }).catch(() => {});
  });
}

/* ---------- Scarica tutto per l'uso offline ---------- */

export interface Elenco { versione: string; it: { url: string[]; byte: number }; en: { url: string[]; byte: number } }
export const leggiElenco = async (): Promise<Elenco> => (await fetch('/offline-elenco.json', { cache: 'no-cache' })).json();

export const scaricatoInfo = (): { versione: string; lingua: string; data: string } | null => {
  try { return JSON.parse(localStorage.getItem(CHIAVE_SCARICATO) || 'null'); } catch { return null; }
};

/** Scarica le pagine di una lingua e le risorse comuni. Riprende da dove si era fermato: salta ciò che è già salvato nella stessa versione. */
export async function scaricaTutto(lingua: 'it' | 'en', avanzamento: (fatti: number, totale: number) => void, segnale?: AbortSignal): Promise<{ errori: number }> {
  const elenco = await leggiElenco();
  const voci = elenco[lingua].url;
  const stessaVersione = scaricatoInfo()?.versione === elenco.versione;
  const [pagine, risorse] = await Promise.all([caches.open(CACHE_PAGINE), caches.open(CACHE_RISORSE)]);
  let fatti = 0, errori = 0;
  const coda = [...voci];
  const lavora = async () => {
    while (coda.length && !segnale?.aborted) {
      const u = coda.shift()!;
      const pagina = u.endsWith('/');
      const cache = pagina ? pagine : risorse;
      try {
        // i file /_astro/ non cambiano mai; le pagine si riscaricano solo se la versione del sito è cambiata
        const gia = await cache.match(u);
        if (!gia || (pagina && !stessaVersione)) {
          const r = await fetch(u, { cache: 'no-cache', signal: segnale });
          if (r.status === 200 && !r.redirected) await cache.put(u, r); else errori++;
        }
      } catch { if (!segnale?.aborted) errori++; }
      avanzamento(++fatti, voci.length);
    }
  };
  await Promise.all(Array.from({ length: 4 }, lavora));
  if (!segnale?.aborted && errori === 0) {
    localStorage.setItem(CHIAVE_SCARICATO, JSON.stringify({ versione: elenco.versione, lingua, data: new Date().toISOString() }));
  }
  return { errori };
}

/** Spazio usato dal sito sul dispositivo (stima del browser, se disponibile). */
export async function spazioUsato(): Promise<number | null> {
  try { const s = await navigator.storage?.estimate?.(); return s?.usage ?? null; } catch { return null; }
}

/** Cancella tutte le copie offline (non tocca progressi e Pergamena, che stanno in localStorage). */
export async function svuota(): Promise<void> {
  for (const k of await caches.keys()) if (k.startsWith('fm-')) await caches.delete(k);
  localStorage.removeItem(CHIAVE_SCARICATO);
  const reg = await navigator.serviceWorker?.getRegistration();
  await reg?.unregister(); // alla prossima visita si reinstalla con la sola struttura base
}
