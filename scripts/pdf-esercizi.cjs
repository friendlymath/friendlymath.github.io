/**
 * Genera i PDF dell'Eserciziario dalle pagine /esercizi/<slug>/ del sito già costruito.
 * Uso: npm run build && npm run pdf   (serve `astro preview` sulla porta 4321)
 * I PDF finiscono in public/pdf/esercizi e public/en/pdf/esercizi; poi ricostruisci il sito.
 */
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');

const BASE = process.env.BASE || 'http://localhost:4321';
const schede = [];
(function cerca(dir, pre = '') {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    if (f.isDirectory()) cerca(path.join(dir, f.name), `${pre}${f.name}/`);
    else if (f.name.endsWith('.ts')) schede.push(pre + f.name.replace(/\.ts$/, ''));
  }
})('src/data/esercizi');

(async () => {
  const b = await chromium.launch();
  for (const lg of ['it', 'en']) {
    const ctx = await b.newContext({ locale: lg === 'en' ? 'en-GB' : 'it-IT' });
    const p = await ctx.newPage();
    const dir = lg === 'en' ? 'public/en/pdf/esercizi' : 'public/pdf/esercizi';
    fs.mkdirSync(dir, { recursive: true });
    for (const s of schede) {
      await p.goto(`${BASE}${lg === 'en' ? '/en' : ''}/esercizi/${s}/`, { waitUntil: 'networkidle' });
      await p.emulateMedia({ media: 'print' });
      const file = path.join(dir, `${s.replace('/', '--')}.pdf`);
      await p.pdf({ path: file, format: 'A4', printBackground: false, margin: { top: '16mm', bottom: '16mm', left: '16mm', right: '16mm' } });
      console.log(file);
    }
    await ctx.close();
  }
  await b.close();
})();
