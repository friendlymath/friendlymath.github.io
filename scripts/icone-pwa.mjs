// Genera le icone PNG dell'app (PWA) dal motivo del favicon, con Chromium di Playwright.
// Uso: node scripts/icone-pwa.mjs  → public/icone/*.png (da rifare solo se cambia il disegno).
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright'); // Playwright preinstallato globalmente
import { writeFileSync } from 'node:fs';

const motivo = (s) => `<g transform="translate(${(512 - 40 * s) / 2} ${(512 - 40 * s) / 2}) scale(${s})">
  <circle cx="20" cy="20" r="18" fill="#ffc93c" stroke="#8a5a3c" stroke-width="1"/>
  <path d="M12 21h16M20 13v16" stroke="#1f4e9c" stroke-width="4" stroke-linecap="round"/>
  <circle cx="31" cy="9" r="4" fill="#f07a2c" stroke="#8a5a3c" stroke-width=".8"/></g>`;
const pergamena = `<defs><radialGradient id="p" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#f8eed5"/><stop offset="1" stop-color="#e0cc9c"/></radialGradient></defs>`;
const SVG = {
  // "any": tessera arrotondata color pergamena con bordo d'oro, angoli trasparenti
  any: `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${pergamena}
    <rect x="16" y="16" width="480" height="480" rx="96" fill="url(#p)" stroke="#c9a24a" stroke-width="16"/>${motivo(9.5)}</svg>`,
  // "maskable": tutto il quadrato pieno; il motivo sta dentro la zona sicura (cerchio di raggio 40%)
  maskable: `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${pergamena}
    <rect width="512" height="512" fill="url(#p)"/>${motivo(7)}</svg>`,
  // iOS arrotonda da sé: quadrato pieno, niente trasparenza
  apple: `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${pergamena}
    <rect width="512" height="512" fill="url(#p)"/>${motivo(9)}</svg>`,
};
const USCITE = [['icona-192.png', 'any', 192], ['icona-512.png', 'any', 512], ['icona-maskable-192.png', 'maskable', 192],
  ['icona-maskable-512.png', 'maskable', 512], ['apple-touch-icon.png', 'apple', 180]];

const browser = await chromium.launch();
for (const [nome, tipo, lato] of USCITE) {
  const pagina = await browser.newPage({ viewport: { width: lato, height: lato }, deviceScaleFactor: 1 });
  await pagina.setContent(`<html><body style="margin:0;background:transparent">${SVG[tipo].replace('width="512" height="512"', `width="${lato}" height="${lato}"`)}</body></html>`);
  writeFileSync(`public/icone/${nome}`, await pagina.screenshot({ omitBackground: true, clip: { x: 0, y: 0, width: lato, height: lato } }));
  await pagina.close();
}
await browser.close();
console.log('Icone scritte in public/icone/');
