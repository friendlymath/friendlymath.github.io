/**
 * Integrazione Astro: a fine build scrive dist/sw.js (dal modello src/pwa/sw.js) con l'elenco dei file da salvare subito,
 * e dist/offline-elenco.json con le pagine per il pulsante "Scarica tutto". Nessuna libreria esterna.
 */
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pianoOffline } from './precache.mjs';

const elenca = (dir) => readdirSync(dir).flatMap((n) => {
  const p = join(dir, n);
  return statSync(p).isDirectory() ? elenca(p) : [p];
});

export default function pwa() {
  return {
    name: 'friendlymath-pwa',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const radice = fileURLToPath(dir);
        const file = elenca(radice).map((p) => {
          const dati = readFileSync(p);
          return { file: relative(radice, p).split('\\').join('/'), byte: dati.length, hash: createHash('sha256').update(dati).digest('hex').slice(0, 16) };
        });
        const piano = pianoOffline(file);
        const modello = readFileSync(new URL('./sw.js', import.meta.url), 'utf8');
        const dati = JSON.stringify({ versione: piano.versione, precache: piano.precache });
        if (!modello.includes('self.__FM_PIANO__')) throw new Error('PWA: segnaposto mancante in src/pwa/sw.js');
        writeFileSync(join(radice, 'sw.js'), modello.replace('self.__FM_PIANO__', dati));
        writeFileSync(join(radice, 'offline-elenco.json'), JSON.stringify({ versione: piano.versione, ...piano.pacchetti }));
        const mb = (b) => (b / 1048576).toFixed(1);
        logger.info(`service worker ${piano.versione}: ${piano.precache.length} file subito; "scarica tutto" IT ${mb(piano.pacchetti.it.byte)} MB, EN ${mb(piano.pacchetti.en.byte)} MB`);
      },
    },
  };
}
