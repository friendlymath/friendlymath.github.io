import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

// Privacy: nessuna risorsa caricata da altri domini prima del consenso (il sito non chiede consenso: quindi mai).
// Sono ammessi solo i link <a href> che l'utente clicca.
const ESTENSIONI = /\.(astro|ts|css|mjs|js|mdx|md|html)$/;
const file = (dir: string): string[] =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? file(p) : ESTENSIONI.test(n) ? [p] : [];
  });

export const VIETATI: [string, RegExp][] = [
  ['iframe', /<iframe\b/i],
  ['script esterno', /<script\b[^>]*\bsrc\s*=\s*["']?(https?:)?\/\//i],
  ['link esterno (css, font, preload)', /<link\b[^>]*\bhref\s*=\s*["']?(https?:)?\/\//i],
  ['immagine/media esterni', /<(img|video|audio|source|embed|object)\b[^>]*\b(src|data|srcset)\s*=\s*["']?(https?:)?\/\//i],
  ['url() esterno in CSS', /url\(\s*["']?(https?:)?\/\//i],
  ['@import esterno', /@import\s+(url\()?\s*["']?(https?:)?\/\//i],
  ['fetch esterno', /fetch\(\s*["'`](https?:)?\/\//i],
];

describe('nessuna richiesta verso altri domini', () => {
  const tutti = [...file('src'), ...file('public').filter((p) => p.endsWith('.html'))];
  it('i controlli riconoscono le risorse esterne', () => {
    const casi = ['<iframe src="x">', '<script src="https://cdn.x/y.js">', '<link rel="stylesheet" href="https://fonts.googleapis.com/css">',
      '<img src="//x.com/a.png">', "background: url('https://x.com/a.png')", '@import url(https://x.com/a.css);', 'fetch("https://api.x.com")'];
    for (const c of casi) expect(VIETATI.some(([, r]) => r.test(c)), c).toBe(true);
    expect(VIETATI.some(([, r]) => r.test('<a href="https://www.youtube.com/watch?v=1">video</a>'))).toBe(false);
  });
  it.each(tutti)('%s', (p) => {
    const testo = readFileSync(p, 'utf8');
    for (const [nome, r] of VIETATI) expect(r.test(testo), `${nome} in ${p}`).toBe(false);
  });
});
