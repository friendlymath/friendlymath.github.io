# Mappe alla Buzan e mappa generale — Piano di implementazione

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** sostituire le mappe jsMind con mappe radiali in stile Buzan per gli 8 macroargomenti e trasformare `/mappe/` nel grafo delle dipendenze della matematica.

**Architecture:**
- Funzioni pure in TS calcolano la disposizione: `src/lib/radiale.ts` per le mappe radiali, `src/lib/grafo.ts` per il grafo.
- Uno script client disegna l'SVG e gestisce interazione, trascinamento e zoom: `src/scripts/mappa-radiale.ts`, `src/scripts/grafo-generale.ts`.
- I dati restano in JSON: `src/data/mappe/**`.

**Tech Stack:** Astro 7, TypeScript, SVG scritto a mano, Vitest. Nessuna dipendenza nuova; jsMind viene rimosso.

**Spec:** `docs/superpowers/specs/2026-12-07-mappe-buzan-design.md`

## Global Constraints
- **JSON:** resta il formato `node_tree` di jsMind (`id`, `topic`, `link`, `expanded`, `direction`, `children`). Si aggiunge solo il campo facoltativo `icona`.
- **Lingue:** IT ed EN con gli stessi `id` e la stessa struttura. Le pagine EN stanno sotto `/en/`, gli slug restano in italiano.
- **Leggibilità:** testo minimo di 12 px a zoom 1. Zoom minimo dopo «Apri tutto»: 0,5.
- **Struttura delle mappe:** da 5 a 8 rami principali, da 2 a 4 livelli di profondità.
- **Mappa generale:** al massimo 20 nodi, livelli interi da 0 a 4. Ogni nodo ha uno `slug` di macroargomento e ogni arco ha `perche` in IT ed EN.
- **Accessibilità:**
  - senza JavaScript compare l'elenco annidato oppure l'SVG statico con l'elenco delle motivazioni;
  - nodi raggiungibili con Tab, con focus visibile;
  - rispetto di `prefers-reduced-motion`;
  - contrasto adeguato in tema chiaro e scuro.
- **Contenuti:** testi originali; i link puntano solo a pagine esistenti.

## Review Focus
1. **Telefono a 360 px:** la mappa appena aperta deve mostrare il centro e il primo livello leggibili, senza scorrimento orizzontale della pagina. → Test e2e nel Task 7.
2. **Rami lunghi:** etichette di più di 25 caratteri non devono sovrapporsi ai rami vicini. → Test `nessuna sovrapposizione con etichette lunghe` nel Task 2.
3. **Tema scuro:** i colori dei rami devono restare leggibili su sfondo scuro. → Verifica con screenshot nel Task 7.
4. **Tastiera:** con Tab si raggiungono i nodi e Invio apre o chiude un ramo, oppure apre il link. → Test e2e nel Task 7.
5. **Grafo:** un tocco su un nodo senza archi in uscita (strutture avanzate) mostra comunque il pannello. → Test e2e nel Task 7.

---

### Task 1: Identità dei macroargomenti

**Files:**
- Modifica: `src/lib/mondo.ts`
- Test: `tests/mappe.test.ts` (nuovo)

**Interfaces:**
- Produces:
  - `MACROARGOMENTI[i].colore: string` (esadecimale `#rrggbb`) e `MACROARGOMENTI[i].icona: string` (emoji), inclusi in `macroL`.

- [ ] **Step 1:** scrivi il test `ogni macroargomento ha colore e icona distinti`. Controlla:
  - 8 colori distinti che rispettano `/^#[0-9a-f]{6}$/`;
  - 8 icone distinte e non vuote.
- [ ] **Step 2:** `npx vitest run tests/mappe.test.ts`: deve **fallire**.
- [ ] **Step 3:** aggiungi `colore` e `icona` ai valori di `MACROARGOMENTI` in `src/lib/mondo.ts`. I colori devono avere un contrasto di almeno 3:1 sia su `#f4ead5` (pergamena) sia su `#1e1a16` (scuro). Icone: 🔢 📐 🧮 📈 🎲 🧠 🧊 🌌.
- [ ] **Step 4:** il test deve **passare**. Fai il commit.

### Task 2: Disposizione radiale (funzione pura)

**Files:**
- Crea: `src/lib/radiale.ts`
- Test: `tests/radiale.test.ts`

**Interfaces:**
- Consumes: `NodoMappa` da `src/lib/mappe.ts` (aggiungi `icona?: string` al tipo).
- Produces:
```ts
export type NodoPosto = { id: string; testo: string; icona?: string; link?: string; livello: number; ramo: number;
  x: number; y: number; angolo: number; padre?: string; figli: string[]; aperto: boolean };
export function disponi(radice: NodoMappa, aperti: Set<string>, opz?: { raggio0?: number; passo?: number; font?: (livello: number) => number }): NodoPosto[];
export function ramoPath(da: NodoPosto, a: NodoPosto, spessore: [number, number]): string; // path SVG chiuso a goccia (curva di Bézier con due bordi)
export function riquadro(nodi: NodoPosto[]): { x: number; y: number; w: number; h: number };
export const fontPer: (livello: number) => number; // 22, 17, 14, 12 (livelli 0–3+)
```

- [ ] **Step 1:** scrivi i test.
  - **`i rami principali coprono 360°`:** con 6 figli, gli angoli dei rami di livello 1 sono distinti e la loro differenza minima è di almeno 40°.
  - **`i nodi chiusi nascondono i figli`:** il risultato contiene solo i nodi visibili.
  - **`nessuna sovrapposizione`:** prendi `src/data/mappe/numeri.json` con tutti i nodi aperti e stima i rettangoli delle etichette con `testo.length * font * 0.55` × `font * 1.3`. Nessuna coppia si interseca.
  - **`nessuna sovrapposizione con etichette lunghe`:** stessa verifica su un albero sintetico di 8 rami × 4 figli con etichette di 30 caratteri.
  - **`ramoPath`:** restituisce una stringa che inizia con `M` e termina con `Z`.
- [ ] **Step 2:** i test devono **fallire**.
- [ ] **Step 3:** implementa le funzioni in `src/lib/radiale.ts`.
  - Assegna a ogni ramo principale un settore angolare proporzionale al numero di foglie visibili.
  - I figli si distribuiscono dentro il settore del padre.
  - Il raggio di ogni livello è `raggio0 + livello*passo`, poi va aumentato finché la verifica di sovrapposizione (riusata dai test ed esportata come `sovrapposti(nodi): boolean`) non risulta falsa.
- [ ] **Step 4:** i test devono **passare**. Fai il commit.

### Task 3: Renderer radiale e pagina della mappa

**Files:**
- Crea: `src/scripts/mappa-radiale.ts`
- Modifica: `src/viste/MappaPagina.astro` (sostituisci jsMind), `package.json` (rimuovi `jsmind`)

**Interfaces:**
- Consumes: `disponi`, `ramoPath`, `riquadro`, `fontPer` (Task 2); `macroL(slug, l).colore` (Task 1).
- Produces: `export function montaMappa(svg: SVGSVGElement, dati: Mappa, opz: { coloreCentro: string; iconaCentro: string; lingua: 'it' | 'en' }): { apriTutto(): void; chiudiTutto(): void; centra(): void }`

- [ ] **Step 1:** implementa `montaMappa`.
  - **Centro:** un cerchio con raggio 60 px, colorato con il colore del macroargomento, con icona e nome.
  - **Rami:** sono `<path>` creati da `ramoPath`, con spessore `[14, 6]` al livello 1, poi `[6, 3]`, poi `[3, 1.5]`.
  - **Colori:** ogni ramo principale prende una tinta propria da una palette di 8 tinte armoniche costruite attorno al colore del macroargomento. I figli usano la stessa tinta, schiarita del 15% per livello.
  - **Etichette:**
    - sono `<text>` posizionati lungo la direzione del ramo e ruotati in modo da restare leggibili (mai capovolti);
    - prima del testo va l'icona, se presente; dopo, `🔗` se il nodo ha un link e `＋` se ha figli chiusi.
  - **Interazione:**
    - ogni nodo è un `<g tabindex="0" role="button">` con `aria-label`;
    - clic o Invio apre o chiude il ramo, oppure segue `link` se il nodo non ha figli;
    - un nodo con figli e link ha un piccolo bottone 🔗 separato.
  - **Trascinamento e zoom:** con i Pointer Events e la `wheel` aggiorni il `viewBox`. Lo zoom è limitato tra 0,5 e 3.
  - **Animazioni:** transizione di 250 ms su `transform` e `opacity`, disattivata con `prefers-reduced-motion`.
- [ ] **Step 2:** in `MappaPagina.astro` sostituisci il `<div id="mappa">` con `<svg class="tela" data-mappa=... >`.
  - Pulsanti: «Apri tutto», «Chiudi tutto», «Centra», «Scarica JSON».
  - Mantieni il `<noscript>` con l'elenco annidato.
  - Rimuovi gli import di jsMind e lo stile `jm*`.
- [ ] **Step 3:** `npm uninstall jsmind` e `npx astro build`: il build deve completarsi senza errori.
- [ ] **Step 4:** verifica a mano con Playwright su `/mappe/numeri/`, a 1280 px e a 360 px: la mappa si vede e il clic apre un ramo. Fai il commit.

### Task 4: Contenuti delle 8 mappe (IT + EN)

**Files:**
- Crea:
  - `src/data/mappe/{algebra,funzioni-analisi,probabilita-statistica,logica-insiemi,algebra-lineare,strutture-avanzate}.json`
  - le stesse in `src/data/mappe/en/`
- Modifica: `src/data/mappe/numeri.json`, `src/data/mappe/geometria.json` e le versioni EN
- Test: `tests/mappe.test.ts`

- [ ] **Step 1:** scrivi i test in `tests/mappe.test.ts`.
  - **`ogni macroargomento ha la mappa IT ed EN`.**
  - **`IT ed EN hanno la stessa struttura`:** stessi `id` nello stesso ordine, visita in profondità.
  - **`ogni mappa rispetta la struttura`:** da 5 a 8 figli della radice e profondità da 2 a 4.
  - **`i link esistono`:**
    - un link `/libro/<m>/<s>/` deve avere il file `src/content/lezioni/it/<m>/<s>.mdx`;
    - un link `/storia/<s>/` deve avere un file in `src/content/storia/it/<s>.*`;
    - nella versione EN il link deve iniziare con `/en/` e corrispondere a quello IT.
- [ ] **Step 2:** i test devono **fallire**.
- [ ] **Step 3:** scrivi i JSON.
  - **Riferimento:** gli argomenti di `src/data/programma.ts` e le lezioni esistenti. Ogni lezione esistente del macroargomento deve comparire come nodo con il suo link.
  - **Icone:** aggiungi `icona` ai rami principali.
  - **Numeri:** va portata ad almeno 5 rami principali.
  - **Strutture avanzate:** i link puntano alle pagine `storia/` esistenti (per esempio `hamilton-quaternioni`).
- [ ] **Step 4:** i test devono **passare**. Fai il commit.

### Task 5: Grafo generale (dati e disposizione)

**Files:**
- Crea: `src/data/mappe/generale.json`, `src/lib/grafo.ts`
- Test: `tests/grafo.test.ts`

**Interfaces:**
- Produces:
```ts
export type NodoGrafo = { id: string; slug: string; livello: 0|1|2|3|4; nome: { it: string; en: string }; ponte?: boolean };
export type Arco = { da: string; a: string; perche: { it: string; en: string } };
export const GRAFO: { nodi: NodoGrafo[]; archi: Arco[] };
export function disponiGrafo(larghezza: number): Record<string, { x: number; y: number }>; // livello 0 in basso
export function prerequisiti(id: string): Set<string>; export function sblocca(id: string): Set<string>; // chiusure transitive
```

- [ ] **Step 1:** scrivi i test.
  - **`al massimo 20 nodi e gli 8 macroargomenti presenti`.**
  - **`ogni slug è un macroargomento`.**
  - **`niente cicli`.**
  - **`gli archi salgono`:** `livello(da) <= livello(a)`, e se i livelli sono uguali il nodo di partenza è un ponte o le due estremità sono diverse.
  - **`ogni arco ha perche IT ed EN non vuoti`.**
  - **`prerequisiti('algebra-lineare') contiene 'logica-insiemi'`.**
  - **`disponiGrafo`:** due nodi dello stesso livello distano almeno 120 px quando la larghezza è 900.
- [ ] **Step 2:** i test devono **fallire**.
- [ ] **Step 3:** implementa e scrivi `generale.json` con i livelli della spec.
  - **Ponti:**
    - Numeri reali (numeri, livello 1);
    - Equazioni (algebra, livello 2);
    - Vettori (algebra-lineare, livello 3);
    - Limiti (funzioni-analisi, livello 3);
    - Insiemi numerici (logica-insiemi, livello 0).
  - **Ordinamento orizzontale:** dentro ogni livello, ordina i nodi con la media della posizione dei loro prerequisiti (euristica baricentrica, 4 passate).
- [ ] **Step 4:** i test devono **passare**. Fai il commit.

### Task 6: Pagina /mappe/ con il grafo

**Files:**
- Crea: `src/scripts/grafo-generale.ts`
- Modifica: `src/viste/MappeIndice.astro`

**Interfaces:**
- Consumes: `GRAFO`, `disponiGrafo`, `prerequisiti`, `sblocca` (Task 5); `macroL` (Task 1).

- [ ] **Step 1:** nel markup Astro, renderizza l'SVG statico lato server.
  - **Nodi:** cerchi colorati con icona e nome, nella posizione data da `disponiGrafo(900)`.
  - **Archi:** curve con la freccia (`marker`), del colore del nodo di partenza.
  - **Livelli:** una fascia etichettata per ciascuno: «Fondamenti», «Numeri», «Costruzioni», «Strumenti», «Strutture».
  - **Sotto il grafo:** l'elenco sempre visibile «X serve per Y: perché…».
  - **Schede:** mantieni sotto le schede dei macroargomenti, ora tutte attive.
- [ ] **Step 2:** in `grafo-generale.ts`, gestisci la selezione.
  - **Primo tocco o focus:** seleziona il nodo. Prerequisiti e sbocchi restano evidenziati, il resto scende all'opacità 0,25. Si apre il pannello con le motivazioni degli archi collegati e il pulsante «Apri la mappa».
  - **Secondo tocco o Invio:** apre la mappa.
  - **Con il mouse:** il passaggio evidenzia e il clic apre direttamente la mappa.
  - **Esc:** deseleziona.
- [ ] **Step 3:** su schermi stretti (meno di 600 px) l'SVG usa `disponiGrafo(560)` con `viewBox` scalato. Se serve, può scorrere in orizzontale dentro il proprio contenitore, ma la pagina non deve scorrere.
- [ ] **Step 4:** `npx astro build`: OK. Fai il commit.

### Task 7: Verifica e pubblicazione

**Files:**
- Test: `scratchpad/e2e-mappe.cjs` (Playwright, non entra nel repository)

- [ ] **Step 1:** esegui lo script e2e con `astro preview`.
  - **Telefono (360×740):**
    - `/mappe/numeri/` non ha scorrimento orizzontale della pagina (`document.documentElement.scrollWidth <= 360`);
    - nessun testo SVG ha meno di 12 px a zoom 1;
    - Tab porta il focus su un nodo e Invio apre il ramo (cresce il numero di nodi visibili).
  - **`/mappe/`:** un tocco su `strutture-avanzate` mostra il pannello; un secondo tocco apre `/mappe/strutture-avanzate/`.
  - **`/en/mappe/algebra/`:** si apre e mostra le etichette in inglese.
  - **Screenshot:** tema chiaro e tema scuro per una mappa e per il grafo.
- [ ] **Step 2:** `npx vitest run`: tutto verde. `npx astro build`: nessun errore.
- [ ] **Step 3:** fai il commit e il push su `claude/amazing-archimedes-18qzsw` e su `main`.
