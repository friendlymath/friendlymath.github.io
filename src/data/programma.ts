/**
 * Il programma di matematica anno per anno.
 *
 * Fonti della struttura (consultate il 2026-11-22):
 * - Indicazioni nazionali per il curricolo del primo ciclo (DM 254/2012; nuove Indicazioni DM 221/2025, in vigore dall'11/02/2026):
 *   obiettivi al termine della 3ª e della 5ª primaria e della 3ª secondaria di primo grado.
 * - Indicazioni nazionali per i licei (DM 211/2010), liceo scientifico: primo biennio, secondo biennio, quinto anno.
 * - Indice dell'opera Bergamini, Trifone, Barozzi, «Matematica.verde», Zanichelli (volumetti A–P del primo biennio).
 * - Programmazioni pubblicate dalle scuole (curricoli verticali e programmazioni di dipartimento) per la ripartizione per classe,
 *   che le Indicazioni non fissano anno per anno.
 * La ripartizione è quindi una distribuzione tipica: ogni scuola può anticipare o posticipare alcuni argomenti.
 */

export type Argomento = { titolo: string; macro: string; lezione?: string };
export type Anno = { id: string; ciclo: string; classe: string; grado: number; nota?: string; argomenti: Argomento[] };

const a = (titolo: string, macro: string, lezione?: string): Argomento => ({ titolo, macro, lezione });

export const PROGRAMMA: Anno[] = [
  // ——— Scuola primaria ———
  { id: 'primaria-1', ciclo: 'Scuola primaria', classe: '1ª elementare', grado: 1, argomenti: [
    a('Contare in avanti e all’indietro', 'numeri', 'numeri/contare-confrontare'), a('I numeri fino a 20', 'numeri', 'numeri/contare-confrontare'), a('Maggiore, minore, uguale', 'numeri', 'numeri/contare-confrontare'),
    a('Addizioni e sottrazioni entro il 20', 'numeri', 'numeri/addizioni-sottrazioni'), a('Sopra, sotto, destra, sinistra: orientarsi nello spazio', 'geometria', 'geometria/orientarsi-forme'),
    a('Riconoscere forme e figure', 'geometria', 'geometria/orientarsi-forme'), a('Classificare e mettere in ordine', 'logica-insiemi', 'logica-insiemi/classificare-sequenze'), a('Ritmi e sequenze', 'logica-insiemi', 'logica-insiemi/classificare-sequenze'),
  ] },
  { id: 'primaria-2', ciclo: 'Scuola primaria', classe: '2ª elementare', grado: 1, argomenti: [
    a('I numeri fino a 100', 'numeri', 'numeri/contare-confrontare'), a('Unità e decine: il valore posizionale', 'numeri', 'numeri/valore-posizionale'),
    a('Addizioni e sottrazioni con il cambio', 'numeri', 'numeri/guardiano-villaggio'), a('La moltiplicazione come addizione ripetuta', 'numeri', 'numeri/tabelline'),
    a('Prime tabelline', 'numeri', 'numeri/tabelline'), a('Linee aperte, chiuse, rette e curve', 'geometria', 'geometria/enti-geometrici'), a('La simmetria', 'geometria', 'geometria/trasformazioni'),
    a('Tabelle e grafici semplici', 'probabilita-statistica', 'probabilita-statistica/tabelle-grafici'), a('Certo, possibile, impossibile', 'probabilita-statistica', 'probabilita-statistica/probabilita-classica'),
  ] },
  { id: 'primaria-3', ciclo: 'Scuola primaria', classe: '3ª elementare', grado: 1, argomenti: [
    a('Le migliaia', 'numeri', 'numeri/valore-posizionale'), a('Le quattro operazioni in colonna', 'numeri', 'numeri/guardiano-villaggio'),
    a('Tutte le tabelline', 'numeri', 'numeri/tabelline'), a('La divisione con il resto', 'numeri', 'numeri/divisione-con-resto'), a('Prime frazioni', 'numeri', 'numeri/frazioni-equivalenti'),
    a('Numeri decimali e euro', 'numeri', 'numeri/numeri-decimali'), a('Figure piane e solidi', 'geometria', 'geometria/solidi'), a('Il perimetro', 'geometria', 'geometria/aree-poligoni'),
    a('Misure: metro, litro, chilogrammo', 'geometria', 'geometria/misure'), a('Istogrammi e ideogrammi', 'probabilita-statistica', 'probabilita-statistica/tabelle-grafici'),
  ] },
  { id: 'primaria-4', ciclo: 'Scuola primaria', classe: '4ª elementare', grado: 1, argomenti: [
    a('I grandi numeri', 'numeri', 'numeri/valore-posizionale'), a('Proprietà delle operazioni', 'numeri', 'numeri/operazioni-espressioni'), a('Multipli e divisori', 'numeri', 'numeri/numeri-primi'),
    a('Frazioni proprie, improprie, apparenti', 'numeri', 'numeri/frazioni'), a('Frazioni equivalenti', 'numeri', 'numeri/frazioni-equivalenti'), a('La frazione di un numero', 'numeri', 'numeri/frazioni'),
    a('Numeri decimali', 'numeri', 'numeri/numeri-decimali'), a('Equivalenze tra misure', 'geometria', 'geometria/misure'), a('Poligoni e angoli', 'geometria', 'geometria/enti-geometrici'),
    a('Traslazioni, rotazioni, simmetrie', 'geometria', 'geometria/trasformazioni'), a('Moda e media', 'probabilita-statistica', 'probabilita-statistica/media-moda-mediana'),
  ] },
  { id: 'primaria-5', ciclo: 'Scuola primaria', classe: '5ª elementare', grado: 1, argomenti: [
    a('Oltre il milione', 'numeri', 'numeri/numeri-altri-popoli'), a('Le potenze', 'numeri', 'numeri/potenze'), a('I numeri negativi', 'numeri', 'numeri/numeri-relativi'),
    a('Le percentuali', 'numeri', 'numeri/percentuali'), a('Divisioni con i decimali', 'numeri', 'numeri/numeri-decimali'), a('Le aree dei poligoni', 'geometria', 'geometria/aree-poligoni'),
    a('Circonferenza e cerchio', 'geometria', 'geometria/cerchio-e-pi'), a('Il piano cartesiano', 'geometria', 'funzioni-analisi/retta-piano-cartesiano'), a('Media, moda e mediana', 'probabilita-statistica', 'probabilita-statistica/media-moda-mediana'),
    a('Prime probabilità', 'probabilita-statistica', 'probabilita-statistica/probabilita-classica'), a('Numeri di altri popoli e tempi', 'numeri', 'numeri/numeri-altri-popoli'),
  ] },
  // ——— Scuola secondaria di primo grado ———
  { id: 'medie-1', ciclo: 'Scuola media', classe: '1ª media', grado: 2, argomenti: [
    a('Insiemi', 'logica-insiemi', 'logica-insiemi/insiemi'), a('Il sistema di numerazione decimale', 'numeri', 'numeri/valore-posizionale'), a('Le quattro operazioni e le espressioni', 'numeri', 'numeri/operazioni-espressioni'),
    a('Le potenze e le loro proprietà', 'numeri', 'numeri/potenze'), a('La notazione scientifica', 'numeri', 'numeri/notazione-scientifica'), a('Criteri di divisibilità', 'numeri', 'numeri/numeri-primi'), a('Numeri primi e scomposizione', 'numeri', 'numeri/numeri-primi'),
    a('MCD e mcm', 'numeri', 'numeri/mcd-mcm'), a('Le frazioni e le loro operazioni', 'numeri', 'numeri/operazioni-frazioni'),
    a('Punti, rette, piani, segmenti, angoli', 'geometria', 'geometria/enti-geometrici'), a('Triangoli e quadrilateri', 'geometria', 'geometria/triangoli-congruenza'), a('Indagini statistiche', 'probabilita-statistica', 'probabilita-statistica/tabelle-grafici'),
  ] },
  { id: 'medie-2', ciclo: 'Scuola media', classe: '2ª media', grado: 2, argomenti: [
    a('Dalle frazioni ai numeri decimali', 'numeri', 'numeri/numeri-decimali'), a('La radice quadrata', 'numeri', 'numeri/radice-quadrata'), a('Rapporti e proporzioni', 'numeri', 'numeri/proporzioni'),
    a('Proporzionalità diretta e inversa', 'funzioni-analisi', 'numeri/proporzioni'), a('Percentuali, sconti e interessi', 'numeri', 'numeri/percentuali'),
    a('Le aree dei poligoni', 'geometria', 'geometria/aree-poligoni'), a('Il teorema di Pitagora', 'geometria', 'geometria/teorema-di-pitagora'),
    a('Similitudine e teorema di Talete', 'geometria', 'geometria/talete-similitudine'), a('Le trasformazioni geometriche', 'geometria', 'geometria/trasformazioni'),
  ] },
  { id: 'medie-3', ciclo: 'Scuola media', classe: '3ª media', grado: 2, argomenti: [
    a('I numeri relativi', 'numeri', 'numeri/numeri-relativi'), a('Il calcolo letterale: monomi e polinomi', 'algebra', 'algebra/monomi-polinomi'), a('Equazioni di primo grado', 'algebra', 'algebra/equazioni-primo-grado'),
    a('Funzioni e piano cartesiano: y = ax e y = a/x', 'funzioni-analisi', 'funzioni-analisi/funzioni'), a('Circonferenza e cerchio: lunghezza e area', 'geometria', 'geometria/cerchio-e-pi'),
    a('Solidi: superfici e volumi', 'geometria', 'geometria/solidi'), a('Probabilità', 'probabilita-statistica', 'probabilita-statistica/probabilita-classica'),
    a('Media, moda, mediana', 'probabilita-statistica', 'probabilita-statistica/media-moda-mediana'),
  ] },
  // ——— Scuola secondaria di secondo grado (riferimento: liceo scientifico) ———
  { id: 'superiori-1', ciclo: 'Scuola superiore', classe: '1ª superiore', grado: 3, nota: 'Riferimento: liceo scientifico. Altri indirizzi trattano gli stessi temi con meno approfondimento.', argomenti: [
    a('Insiemi e logica', 'logica-insiemi', 'logica-insiemi/connettivi'), a('Prodotto cartesiano e relazioni', 'logica-insiemi', 'logica-insiemi/relazioni'), a('Come si costruisce una dimostrazione', 'logica-insiemi', 'logica-insiemi/come-si-dimostra'), a('Numeri naturali, interi, razionali', 'numeri', 'numeri/insiemi-numerici'), a('Monomi e polinomi', 'algebra', 'algebra/monomi-polinomi'),
    a('Prodotti notevoli', 'algebra', 'algebra/prodotti-notevoli'), a('Scomposizione in fattori', 'algebra', 'algebra/scomposizione'), a('Frazioni algebriche', 'algebra', 'algebra/frazioni-algebriche'),
    a('Equazioni di primo grado', 'algebra', 'algebra/equazioni-primo-grado'), a('Disequazioni di primo grado', 'algebra', 'algebra/disequazioni-primo-grado'),
    a('Geometria euclidea: triangoli e congruenza', 'geometria', 'geometria/triangoli-congruenza'), a('Rette parallele e perpendicolari', 'geometria', 'geometria/enti-geometrici'), a('Statistica descrittiva', 'probabilita-statistica', 'probabilita-statistica/tabelle-grafici'),
  ] },
  { id: 'superiori-2', ciclo: 'Scuola superiore', classe: '2ª superiore', grado: 3, argomenti: [
    a('Sistemi lineari', 'algebra', 'algebra/sistemi-lineari'), a('La retta nel piano cartesiano', 'funzioni-analisi', 'funzioni-analisi/retta-piano-cartesiano'), a('I radicali', 'numeri', 'numeri/radicali'),
    a('Equazioni di secondo grado', 'algebra', 'algebra/equazioni-secondo-grado'), a('Disequazioni di secondo grado', 'algebra', 'algebra/disequazioni-secondo-grado'), a('La parabola', 'funzioni-analisi', 'funzioni-analisi/parabola'),
    a('Circonferenza e poligoni inscritti', 'geometria', 'geometria/circonferenza-poligoni'), a('Equivalenza, teoremi di Pitagora ed Euclide', 'geometria', 'geometria/teorema-di-pitagora'),
    a('Similitudine e Talete', 'geometria', 'geometria/talete-similitudine'), a('Probabilità classica', 'probabilita-statistica', 'probabilita-statistica/probabilita-classica'),
  ] },
  { id: 'superiori-3', ciclo: 'Scuola superiore', classe: '3ª superiore', grado: 4, argomenti: [
    a('Equazioni e disequazioni con modulo e irrazionali', 'algebra', 'algebra/modulo-irrazionali'), a('Le funzioni e le loro proprietà', 'funzioni-analisi', 'funzioni-analisi/funzioni'),
    a('Geometria analitica: retta e parabola', 'funzioni-analisi', 'funzioni-analisi/parabola'), a('Circonferenza, ellisse, iperbole', 'geometria', 'geometria/coniche'),
    a('Successioni e progressioni', 'funzioni-analisi', 'funzioni-analisi/successioni'), a('Statistica: correlazione e regressione', 'probabilita-statistica', 'probabilita-statistica/correlazione-regressione'),
  ] },
  { id: 'superiori-4', ciclo: 'Scuola superiore', classe: '4ª superiore', grado: 4, argomenti: [
    a('Esponenziali e logaritmi', 'funzioni-analisi', 'funzioni-analisi/esponenziali-logaritmi'), a('Goniometria', 'geometria', 'geometria/trigonometria'), a('Trigonometria', 'geometria', 'geometria/trigonometria'),
    a('Numeri complessi', 'strutture-avanzate', 'strutture-avanzate/numeri-complessi'), a('Geometria nello spazio', 'geometria', 'geometria/solidi'), a('Calcolo combinatorio', 'probabilita-statistica', 'probabilita-statistica/calcolo-combinatorio'),
    a('Probabilità condizionata e formula di Bayes', 'probabilita-statistica', 'probabilita-statistica/probabilita-condizionata'),
  ] },
  { id: 'superiori-5', ciclo: 'Scuola superiore', classe: '5ª superiore', grado: 4, argomenti: [
    a('Limiti e continuità', 'funzioni-analisi', 'funzioni-analisi/limiti'), a('Derivate', 'funzioni-analisi', 'funzioni-analisi/derivata'), a('Studio di funzione', 'funzioni-analisi', 'funzioni-analisi/studio-di-funzione'),
    a('Integrali', 'funzioni-analisi', 'funzioni-analisi/integrali'), a('Equazioni differenziali', 'funzioni-analisi', 'funzioni-analisi/equazioni-differenziali'), a('Distribuzioni di probabilità', 'probabilita-statistica', 'probabilita-statistica/variabili-aleatorie'),
    a('Geometria analitica nello spazio', 'geometria', 'geometria/geometria-analitica-spazio'),
  ] },
  // ——— Università e oltre ———
  { id: 'universita', ciclo: 'Università', classe: 'Primi anni', grado: 5, nota: 'Corsi tipici di Analisi, Algebra lineare e Probabilità nelle lauree scientifiche e di ingegneria.', argomenti: [
    a('Successioni e serie', 'funzioni-analisi', 'funzioni-analisi/successioni'), a('Limiti, derivate e integrali (rigore)', 'funzioni-analisi', 'funzioni-analisi/analisi-rigorosa'), a('Vettori e spazi vettoriali', 'algebra-lineare', 'algebra-lineare/vettori'),
    a('Matrici, determinanti e sistemi lineari', 'algebra-lineare', 'algebra-lineare/determinante'), a('Autovalori e autovettori', 'algebra-lineare', 'algebra-lineare/autovettori'), a('Funzioni di più variabili', 'funzioni-analisi', 'funzioni-analisi/funzioni-piu-variabili'),
    a('Probabilità e variabili aleatorie', 'probabilita-statistica', 'probabilita-statistica/variabili-aleatorie'),
  ] },
  { id: 'avanzato', ciclo: 'Matematica avanzata', classe: 'Oltre', grado: 6, argomenti: [
    a('Numeri complessi e piano di Gauss', 'strutture-avanzate', 'strutture-avanzate/numeri-complessi'), a('Quaternioni e rotazioni nello spazio', 'strutture-avanzate', 'strutture-avanzate/quaternioni'),
    a('Gruppi e simmetrie', 'strutture-avanzate', 'strutture-avanzate/gruppi-simmetrie'), a('Topologia: la forma senza misure', 'strutture-avanzate', 'strutture-avanzate/topologia'), a('Teoria dei numeri', 'numeri', 'numeri/aritmetica-modulare'),
  ] },
];

export const FONTI_PROGRAMMA = [
  { titolo: 'Indicazioni nazionali per il curricolo della scuola dell’infanzia e del primo ciclo d’istruzione (2012)', url: 'https://www.mim.gov.it/documents/20182/51310/DM+254_2012.pdf', editore: 'Ministero dell’Istruzione e del Merito' },
  { titolo: 'Nuove Indicazioni nazionali per il curricolo, primo ciclo (2025)', url: 'https://www.mim.gov.it/documents/20182/10554370/curricolo_web.pdf/', editore: 'Ministero dell’Istruzione e del Merito' },
  { titolo: 'Indicazioni curricolari e normativa (licei: DM 211/2010)', url: 'https://umi.dm.unibo.it/indicazioni-nazionali-prima-del-2026/', editore: 'Unione Matematica Italiana' },
  { titolo: 'Matematica nei licei: le Indicazioni nazionali in sintesi', url: 'https://www.zanichelli.it/assets/download/media-pds-sup-materie_matematica_licei-pdf', editore: 'Zanichelli' },
  { titolo: 'Bergamini, Trifone, Barozzi – Matematica.verde, primo biennio: indice dei volumetti', url: 'https://online.scuola.zanichelli.it/bergaminiverde/bergaminiverde-primo-biennio/i-tuoi-contenuti/', editore: 'Zanichelli' },
];
