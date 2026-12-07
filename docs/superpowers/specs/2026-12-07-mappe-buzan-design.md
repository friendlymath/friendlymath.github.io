# Mappe mentali alla Buzan e mappa generale della matematica

## Intento
Rendere le mappe mentali di FriendlyMath **accattivanti e memorabili** e dare allo studente una **visione d'insieme** della matematica: come gli argomenti poggiano l'uno sull'altro, dai fondamenti logici agli argomenti più ampi, nello stesso modo in cui l'algebra costruisce le sue regole a partire dagli assiomi.

## Obiettivi
1. **Una mappa radiale per ognuno degli 8 macroargomenti**, in stile Buzan, in italiano e in inglese:
   - le 2 mappe esistenti, numeri e geometria, ridisegnate;
   - le 6 mappe nuove: algebra, funzioni e analisi, probabilità e statistica, logica e insiemi, algebra lineare, strutture avanzate.
2. **Una mappa generale** a grafo delle dipendenze:
   - livelli dal basso, i fondamenti, verso l'alto, gli argomenti più astratti;
   - frecce «serve per»;
   - ogni nodo porta alla mappa del suo macroargomento.
3. **Un'identità visiva coerente**: ogni macroargomento ha un colore e un'icona fissi, usati sia nelle mappe radiali sia nel grafo.

## Non obiettivi
- Mappe modificabili dall'utente (niente editor).
- Mappe per singola lezione.
- Esportazione in immagine o PDF: si mantiene solo «Scarica JSON».

## Anti-obiettivi (fallimento anche se «funziona»)
- **Mappe illeggibili sul telefono** (testi minuscoli, rami sovrapposti): sul telefono viene usato molto.
- **Una mappa generale che è solo un elenco di argomenti** e non mostra perché uno viene prima dell'altro.
- **Contenuti inventati**: le dipendenze e i rami devono essere matematicamente corretti, verificabili su un normale programma scolastico.
- **Rompere le pagine `/mappe/` esistenti, i loro link o la versione inglese.**

## Vincoli
- **Tecnologia:** sito statico Astro 7. Bilingue: le pagine EN stanno sotto `/en/`, gli slug restano in italiano. Test con Vitest.
- **Formato JSON:** quello attuale, `node_tree` di jsMind (`id`, `topic`, `link`, `expanded`, `direction`, `children`), già scaricabile dagli utenti. Va mantenuto compatibile; si possono aggiungere campi facoltativi.
- **Nessuna nuova dipendenza esterna** per il disegno: SVG scritto a mano.
- **Accessibilità:**
  - fallback senza JavaScript (elenco annidato, come oggi);
  - nodi raggiungibili da tastiera, con focus visibile;
  - rispetto di `prefers-reduced-motion`;
  - contrasto sufficiente in tema chiaro e scuro (il sito ha il cambio tema).
- **Testi originali**, coerenti con le lezioni del sito.

## Approcci considerati
- **A. jsMind ricolorato con CSS.** Costa poco, ma resta un organigramma con caselle e linee dritte. Scartato perché non è stile Buzan.
- **B. Renderer SVG proprio, radiale** — **scelto da Marco.** Massimo controllo sull'aspetto, nessuna dipendenza nuova, si integra con lo stile del sito.
- **C. markmap (d3).** Rami curvi già pronti, ma layout orizzontale, rami non affusolati e una dipendenza in più. Scartato.

Per la mappa generale Marco ha scelto il **grafo delle dipendenze** invece dell'albero, perché mostra la struttura logica e i legami trasversali.

## Il disegno: mappe dei macroargomenti (deciso)

**Regole Buzan applicate**
- Al centro c'è un'immagine: un cerchio grande con l'icona e il nome del macroargomento.
- I rami principali partono radialmente dal centro e sono distribuiti sui 360°:
  - curve di Bézier a forma di goccia, spesse alla base e sottili in punta;
  - un colore diverso per ogni ramo principale, ereditato dai figli con tonalità più chiare.
- La parola chiave è scritta **sopra il ramo**, non dentro una casella, e può avere un'icona emoji davanti.
- I sotto-rami sono più sottili e il testo più piccolo man mano che ci si allontana dal centro.

**Interazione**
- Tocco o clic su un ramo con figli: lo apre o lo chiude. Il ramo ha un indicatore «+».
- Nodo con `link`: porta alla lezione, segnalato con 🔗 come oggi.
- Trascinamento per spostare la mappa, rotella o pizzico per lo zoom.
- Pulsanti «Apri tutto», «Chiudi tutto», «Centra», «Scarica JSON».
- All'apertura sono visibili il centro e il primo livello, più i rami marcati `expanded: true`.

**Dati**
- I JSON restano in `src/data/mappe/<slug>.json` e `src/data/mappe/en/<slug>.json`.
- Campo facoltativo nuovo: `icona` (emoji) per qualsiasi nodo.
- Il colore del ramo si calcola dalla posizione del ramo principale, quindi non serve nel JSON.
- `direction` viene ignorato dal nuovo renderer: resta solo per compatibilità con jsMind.

## Il disegno: mappa generale (deciso)

**Pagina:** `/mappe/` diventa la pagina della mappa generale. Il grafo sta in alto; sotto restano le schede dei macroargomenti.

**Nodi:** gli 8 macroargomenti, più alcuni nodi «ponte» dove servono a spiegare la dipendenza (per esempio «Numeri reali», «Vettori», «Limiti»), con al massimo 20 nodi in totale.

**Livelli, dal basso verso l'alto (proposta):**

| Livello | Argomenti |
|---|---|
| 0 | Logica e insiemi |
| 1 | Numeri e aritmetica |
| 2 | Algebra, Geometria |
| 3 | Funzioni e analisi, Algebra lineare, Probabilità e statistica |
| 4 | Strutture avanzate |

**Archi e interazione**
- Gli archi «A serve per B» sono frecce curve colorate come il nodo di partenza.
- Al passaggio o al tocco su un nodo si evidenziano i suoi prerequisiti (sotto) e ciò che sblocca (sopra); il resto si attenua.
- Il clic su un nodo apre la sua mappa radiale.
- Ogni arco ha una motivazione breve, mostrata al passaggio o in una legenda. Esempio: «Algebra → Funzioni: una funzione si scrive come espressione algebrica».

**Fallback senza JS:** l'SVG statico è già visibile; le motivazioni compaiono in un elenco «X serve per Y perché…».

**Dati:** `src/data/mappe/generale.json` con nodi (`id`, `livello`, `slug` facoltativo) ed etichette IT ed EN, più archi (`da`, `a`, `perche` in IT ed EN).

## Identità visiva (decisa)
In `src/lib/mondo.ts`, o in un file accanto, ogni macroargomento riceve un `colore` e un'`icona`. I colori sono scelti per essere leggibili sia sulla pergamena chiara sia nel tema scuro.

## Contenuti
- Ogni mappa di macroargomento ha **5–8 rami principali** e **2–4 livelli** di profondità.
- I link puntano solo a lezioni che esistono: `/libro/<macro>/<slug>/`, con prefisso `/en` per l'inglese.
- Strutture avanzate non ha ancora lezioni: i suoi nodi possono puntare alle pagine `storia/` esistenti oppure non avere link.

## Test
Un test Vitest verifica:
- che ogni macroargomento abbia la mappa in IT e in EN;
- che IT ed EN abbiano gli stessi `id` nella stessa struttura;
- che ogni `link` punti a una pagina esistente;
- che il grafo generale non abbia cicli e che ogni arco vada da un livello minore a uno maggiore o uguale;
- che ogni arco abbia una motivazione in entrambe le lingue.

## Decisioni prese da Claude dopo la revisione del builder (da confermare leggendo)
1. **Telefono: si trascina e si zooma.** Una mappa aperta del tutto non deve stare intera in 360 px.
   - Testo minimo di 12 px a zoom 1 e nessuna sovrapposizione nello spazio della mappa.
   - All'apertura la vista mostra il centro e il primo livello.
   - «Apri tutto» allarga la vista per contenere la mappa, ma senza scendere sotto il 50% dello zoom.
2. **Nodi ponte.**
   - Ogni nodo ponte appartiene a un macroargomento e ne prende il colore e l'icona. Per esempio «Numeri reali» appartiene a numeri, «Vettori» ad algebra lineare, «Limiti» a funzioni e analisi.
   - Il campo `slug` è sempre presente: il clic porta alla mappa di quel macroargomento.
   - I livelli sono interi e condivisi con i macroargomenti.
   - La tabella dei livelli è la versione definitiva, salvo obiezioni di Marco in fase di lettura.
3. **Contenuti.**
   - Li scrive Claude, prendendo come riferimento il programma italiano già usato dal sito (`src/data/programma.ts`) e le lezioni esistenti.
   - L'inglese è una traduzione con gli stessi `id` e la stessa struttura, non un adattamento al programma inglese o americano.
   - Si pubblica direttamente, come per le schede di esercizi. Marco rilegge online e segnala correzioni.
   - Numeri va ristrutturata da 4 a 5–8 rami principali.
4. **Grafo su telefono e tastiera.**
   - Il primo tocco (o il focus da tastiera) seleziona il nodo: evidenzia prerequisiti e sbocchi e apre un pannello con le motivazioni degli archi collegati e il pulsante «Apri la mappa».
   - Il secondo tocco sullo stesso nodo, o Invio, apre la mappa.
   - Su computer il passaggio del mouse evidenzia e il clic apre direttamente la mappa.
   - Sotto il grafo c'è sempre l'elenco completo «X serve per Y perché…», visibile anche con JavaScript attivo.

## Lasciato al builder
- **Algoritmo di disposizione radiale.** Requisito: niente sovrapposizioni con mappe aperte del tutto su 360 px di larghezza; zoom iniziale adattato.
- **Struttura del codice del renderer.** Un modulo TS in `src/scripts/` più il markup in `MappaPagina.astro` è la via naturale.
- **Palette precisa e icone**, nel rispetto dei token CSS del sito.
- **Disposizione orizzontale dei nodi nel grafo** dentro ogni livello, purché le frecce si incrocino il meno possibile.
- **Rimozione di jsMind** da `package.json` se non serve più altrove.
