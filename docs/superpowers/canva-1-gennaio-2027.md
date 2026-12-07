# Grafiche Canva: lavoro del 1° gennaio 2027

Marco ha autorizzato (7/12/2026): «quando sarà il 1° gennaio vai in autonomia… consuma tutti i crediti che ci sono».
Piano Free: la quota di generazione immagini si rinnova il 1° gennaio. Si usano TUTTI i crediti, in ordine di priorità.

## Strumenti
- Canva MCP: `mcp__Canva__generate-image` (prompt, `aspectRatio`, `user_intent`), poi `mcp__Canva__get-generate-image-job` finché il job è finito; si scarica l'immagine dall'URL del risultato.
- Se il primo tentativo dà errore di quota: la quota non è ancora rinnovata. Riprova una volta più tardi (send_later +6 h); se fallisce ancora, scrivi a Marco e fermati.
- Ogni generazione dà più varianti: scegli la migliore guardandole (Read sull'immagine), non la prima.

## Stile (identico ai ritratti già fatti)
Prefisso di ogni prompt:
`immagini realistiche dei personaggi. Pittura fantasy: illustrazione dipinta, realistica ma calda, luci morbide, come la copertina di un libro fantasy.`
Per le classi aggiungi: `molto belle e pittoresche, adatte a un sito per ragazzi, tono ironico e simpatico, colori caldi`.
Riferimento visivo: `public/ritratti/classe-guerriero.png`, `public/ritratti/civetta.png`.
Niente testo nelle immagini, niente loghi, niente personaggi o stili di opere esistenti.

## Priorità e destinazione

1. **Ritratti delle 5 classi mancanti** (SQUARE_1_1) → `public/ritratti/classe-<id>.png`, PNG 200×200 (ridimensiona con Python/Pillow o sharp).
   I ritratti delle classi si attivano in `src/viste/Eroe.astro` SOLO quando esistono tutti e sei (`RITRATTI_CLASSI`): finché ne manca uno non si vedono.
   Versione femminile, coerente con la Guerriera già fatta:
   - `mago` — la Maga delle Formule, con una bacchetta (algebra: lettere e simboli luminosi nell'aria)
   - `esploratore` — l'Esploratrice delle Forme, con un compasso (geometria: mappe, triangoli, squadre)
   - `bardo` — la Barda dei Problemi, con un liuto (logica e problemi, racconta storie)
   - `veggente` — la Veggente del Caso, con un dado (probabilità: non prevede, calcola)
   - `scaltro` — la Scaltra dei Trucchi, con una chiave (calcolo mentale, scorciatoie oneste)
2. **Paesaggio della home** (LANDSCAPE / 16:9): il Regno di Numeria, un sentiero che attraversa villaggio, bosco, montagne, valle e città fino ai cieli, mentre una nebbia avanza da un lato. Destinazione: `public/arte/paesaggio.webp` (larghezza 1200, qualità ~80). Aggancio: in `src/components/arte/Paesaggio.astro` mostra l'immagine (con `alt` uguale all'attuale `aria-label`, IT ed EN) e tieni l'SVG come ripiego se il file manca (`existsSync`, come fa Eroe.astro).
3. **Sfondi delle 6 stanze** del palazzo della memoria (LANDSCAPE): `bottega`, `biblioteca`, `rifugio`, `mercato`, `fortezza`, `radura` (vedi `AMBIENTI` in `src/lib/loci.ts`). Stanze vuote e ordinate, con spazio libero dove stanno gli oggetti. Destinazione `public/arte/stanze/<ambiente>.webp`. Aggancio in `src/components/StanzaLoci.astro` come sfondo dietro gli oggetti, solo se il file esiste; controlla che gli oggetti restino leggibili (velatura se serve) in tema chiaro e scuro.
4. **Mappa del mondo** (LANDSCAPE): illustrazione del Regno vista dall'alto, regioni dal villaggio ai cieli. Usala solo come texture di sfondo leggera in `src/components/MappaGioco.astro` (la mappa resta l'SVG interattivo): `public/arte/mappa-mondo.webp`.
5. Crediti avanzati: varianti migliori per i ritratti più deboli, poi ritratti per gli altri personaggi che oggi usano un'icona (`narratore`, vedi `ICONE` in `src/components/arte/Ritratto.astro`).

## Prima di pubblicare
- Guarda ogni immagine scelta: mani, volti, niente scritte spurie, niente contenuti inadatti a ragazzi.
- `npx vitest run` verde, `npx astro build` senza errori, screenshot a 360 px e 1280 px in tema chiaro e scuro delle pagine toccate (home, eroe, una stanza, cammino).
- Peso: ogni webp < 250 KB, ogni ritratto PNG < 80 KB.
- Commit con il trailer di sessione, push su `claude/amazing-archimedes-18qzsw` e `main`.
- Aggiorna `src/viste/Fonti.astro` se elenca l'origine delle immagini (Canva).

## A fine lavoro
Messaggio a Marco in italiano: quante immagini generate, quali sono online, cosa è rimasto fuori per fine crediti, e cosa serve per completarlo.
Poi cancella questo file con un commit.
