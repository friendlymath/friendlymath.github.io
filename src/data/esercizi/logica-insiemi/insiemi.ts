// Scheda generata da una sorgente bilingue: testi originali.
import { bilingue } from '../../../lib/esercizi-bilingue';
export default bilingue({
 "esercizi": [
  {
   "t": [
    "Elenca $\\{x \\in \\mathbb{N} : x < 5\\}$.",
    "List $\\{x \\in \\mathbb{N} : x < 5\\}$."
   ],
   "r": "$\\{0, 1, 2, 3, 4\\}$",
   "i": [
    "Dalla **proprietà caratteristica** all’elenco. Qui $0 \\in \\mathbb{N}$ (convenzione italiana diffusa).",
    "From the **set-builder** form to a list. Here $0 \\in \\mathbb{N}$ (a common convention)."
   ]
  },
  {
   "t": [
    "Scrivi con una proprietà: $\\{2, 4, 6, 8\\}$.",
    "Write with a property: $\\{2, 4, 6, 8\\}$."
   ],
   "r": [
    "$\\{x : x$ pari, $0 < x < 10\\}$",
    "$\\{x : x$ even, $0 < x < 10\\}$"
   ],
   "i": [
    "Una proprietà descrive senza elencare.",
    "A property describes without listing."
   ]
  },
  {
   "t": [
    "$\\{1, 2, 2, 3\\}$ quanti elementi ha?",
    "How many elements does $\\{1, 2, 2, 3\\}$ have?"
   ],
   "r": "3",
   "i": [
    "Tranello: in un insieme gli elementi **non si ripetono** e l’ordine non conta.",
    "Trap: sets have **no repeats** and order doesn’t matter."
   ]
  },
  {
   "t": [
    "$\\{1, 2\\} = \\{2, 1\\}$?",
    "Is $\\{1, 2\\} = \\{2, 1\\}$?"
   ],
   "r": [
    "Sì",
    "Yes"
   ],
   "i": [
    "Due insiemi sono uguali se hanno gli stessi elementi.",
    "Two sets are equal if they have the same elements."
   ]
  },
  {
   "t": [
    "$A = \\{1, 2, 3, 4\\}$, $B = \\{3, 4, 5\\}$. Calcola $A \\cup B$.",
    "$A = \\{1, 2, 3, 4\\}$, $B = \\{3, 4, 5\\}$. Find $A \\cup B$."
   ],
   "r": "$\\{1, 2, 3, 4, 5\\}$",
   "i": [
    "**Unione**: elementi che stanno in almeno uno dei due.",
    "**Union**: elements in at least one of them."
   ]
  },
  {
   "t": [
    "$A = \\{1, 2, 3, 4\\}$, $B = \\{3, 4, 5\\}$. Calcola $A \\cap B$.",
    "$A = \\{1, 2, 3, 4\\}$, $B = \\{3, 4, 5\\}$. Find $A \\cap B$."
   ],
   "r": "$\\{3, 4\\}$",
   "i": [
    "**Intersezione**: elementi comuni.",
    "**Intersection**: common elements."
   ]
  },
  {
   "t": [
    "$A = \\{1, 2, 3, 4\\}$, $B = \\{3, 4, 5\\}$. Calcola $A \\setminus B$.",
    "$A = \\{1, 2, 3, 4\\}$, $B = \\{3, 4, 5\\}$. Find $A \\setminus B$."
   ],
   "r": "$\\{1, 2\\}$",
   "i": [
    "**Differenza**: in $A$ ma non in $B$.",
    "**Difference**: in $A$ but not in $B$."
   ]
  },
  {
   "t": [
    "$A = \\{1, 2, 3, 4\\}$, $B = \\{3, 4, 5\\}$. Calcola $B \\setminus A$.",
    "$A = \\{1, 2, 3, 4\\}$, $B = \\{3, 4, 5\\}$. Find $B \\setminus A$."
   ],
   "r": "$\\{5\\}$",
   "i": [
    "Tranello: la differenza **non** è commutativa.",
    "Trap: difference is **not** commutative."
   ]
  },
  {
   "t": [
    "$A = \\{1, 2, 3, 4\\}$, $B = \\{3, 4, 5\\}$. Calcola $|A \\cup B|$ con la formula.",
    "$A = \\{1, 2, 3, 4\\}$, $B = \\{3, 4, 5\\}$. Compute $|A \\cup B|$ with the formula."
   ],
   "r": "5",
   "i": [
    "**Inclusione-esclusione**: $|A \\cup B| = |A| + |B| - |A \\cap B| = 4 + 3 - 2$.",
    "**Inclusion-exclusion**: $|A \\cup B| = |A| + |B| - |A \\cap B| = 4 + 3 - 2$."
   ]
  },
  {
   "t": [
    "$\\varnothing$ e $\\{\\varnothing\\}$ sono uguali?",
    "Are $\\varnothing$ and $\\{\\varnothing\\}$ equal?"
   ],
   "r": [
    "No: il secondo ha un elemento",
    "No: the second has one element"
   ],
   "i": [
    "Una scatola vuota dentro una scatola non è una scatola vuota.",
    "An empty box inside a box isn’t an empty box."
   ]
  },
  {
   "t": [
    "$3 \\in \\{1, 2, 3\\}$ o $3 \\subseteq \\{1, 2, 3\\}$?",
    "$3 \\in \\{1, 2, 3\\}$ or $3 \\subseteq \\{1, 2, 3\\}$?"
   ],
   "r": [
    "$3 \\in$; invece $\\{3\\} \\subseteq$",
    "$3 \\in$; whereas $\\{3\\} \\subseteq$"
   ],
   "i": [
    "Tranello: $\\in$ lega **elemento** e insieme; $\\subseteq$ lega **insieme** e insieme.",
    "Trap: $\\in$ links an **element** and a set; $\\subseteq$ links **two sets**."
   ]
  },
  {
   "t": [
    "$\\varnothing \\subseteq A$ per ogni $A$?",
    "Is $\\varnothing \\subseteq A$ for every $A$?"
   ],
   "r": [
    "Sì",
    "Yes"
   ],
   "i": [
    "Non c’è alcun elemento di $\\varnothing$ che stia fuori da $A$ (verità vacua).",
    "No element of $\\varnothing$ lies outside $A$ (vacuous truth)."
   ]
  },
  {
   "t": [
    "Sottoinsiemi di $\\{a, b\\}$.",
    "Subsets of $\\{a, b\\}$."
   ],
   "r": "$\\varnothing, \\{a\\}, \\{b\\}, \\{a, b\\}$",
   "i": [
    "$2^n$ sottoinsiemi; l’**insieme delle parti** li raccoglie tutti.",
    "$2^n$ subsets; the **power set** collects them all."
   ]
  },
  {
   "t": [
    "Quanti elementi ha l’insieme delle parti di un insieme di 4 elementi?",
    "How many elements does the power set of a 4-element set have?"
   ],
   "r": "16",
   "s": "$2^4$",
   "i": [
    "Ogni elemento: dentro o fuori.",
    "Each element: in or out."
   ]
  },
  {
   "t": [
    "Universo $U = \\{1, \\ldots, 10\\}$, $A$ = pari. Complementare di $A$?",
    "Universe $U = \\{1, \\ldots, 10\\}$, $A$ = evens. Complement of $A$?"
   ],
   "r": "$\\{1, 3, 5, 7, 9\\}$",
   "i": [
    "Il **complementare** dipende dall’universo scelto.",
    "The **complement** depends on the chosen universe."
   ]
  },
  {
   "t": [
    "De Morgan: $\\overline{A \\cup B}$ = ?",
    "De Morgan: $\\overline{A \\cup B}$ = ?"
   ],
   "r": "$\\overline A \\cap \\overline B$",
   "i": [
    "Stessa struttura delle leggi di De Morgan in logica.",
    "Same structure as De Morgan’s laws in logic."
   ]
  },
  {
   "t": [
    "Prodotto cartesiano $\\{1, 2\\} \\times \\{a, b\\}$.",
    "Cartesian product $\\{1, 2\\} \\times \\{a, b\\}$."
   ],
   "r": "$\\{(1, a), (1, b), (2, a), (2, b)\\}$",
   "i": [
    "Coppie **ordinate**: $|A \\times B| = |A| \\cdot |B|$.",
    "**Ordered** pairs: $|A \\times B| = |A| \\cdot |B|$."
   ]
  },
  {
   "t": [
    "$\\{1, 2\\} \\times \\{a\\}$ e $\\{a\\} \\times \\{1, 2\\}$ sono uguali?",
    "Are $\\{1, 2\\} \\times \\{a\\}$ and $\\{a\\} \\times \\{1, 2\\}$ equal?"
   ],
   "r": [
    "No",
    "No"
   ],
   "i": [
    "Tranello: $(1, a) \\neq (a, 1)$.",
    "Trap: $(1, a) \\neq (a, 1)$."
   ]
  },
  {
   "t": [
    "30 studenti: 18 calcio, 12 nuoto, 5 entrambi. Quanti nessuno dei due?",
    "30 students: 18 football, 12 swimming, 5 both. How many neither?"
   ],
   "r": "5",
   "s": "$30 - (18 + 12 - 5)$",
   "i": [
    "Inclusione-esclusione, poi complementare.",
    "Inclusion-exclusion, then the complement."
   ]
  },
  {
   "t": [
    "Stessi dati: quanti **solo** calcio?",
    "Same data: how many **only** football?"
   ],
   "r": "13",
   "s": "$18 - 5$",
   "i": [
    "«Solo» = differenza.",
    "“Only” = difference."
   ]
  },
  {
   "t": [
    "$A \\subseteq B$. Quanto vale $A \\cap B$? E $A \\cup B$?",
    "$A \\subseteq B$. What are $A \\cap B$ and $A \\cup B$?"
   ],
   "r": [
    "$A$ e $B$",
    "$A$ and $B$"
   ],
   "i": [
    "Disegna $A$ dentro $B$.",
    "Draw $A$ inside $B$."
   ]
  },
  {
   "t": [
    "$A \\cap B = \\varnothing$: come si chiamano $A$ e $B$?",
    "$A \\cap B = \\varnothing$: what are $A$ and $B$ called?"
   ],
   "r": [
    "Disgiunti",
    "Disjoint"
   ],
   "i": [
    "Nessun elemento in comune.",
    "No common element."
   ]
  },
  {
   "t": [
    "$\\mathbb{N} \\subseteq \\mathbb{Z} \\subseteq \\mathbb{Q} \\subseteq \\mathbb{R}$. Dove sta $-\\frac12$? E $\\sqrt2$?",
    "$\\mathbb{N} \\subseteq \\mathbb{Z} \\subseteq \\mathbb{Q} \\subseteq \\mathbb{R}$. Where is $-\\frac12$? And $\\sqrt2$?"
   ],
   "r": [
    "$-\\frac12 \\in \\mathbb{Q}$; $\\sqrt2 \\in \\mathbb{R} \\setminus \\mathbb{Q}$",
    "$-\\frac12 \\in \\mathbb{Q}$; $\\sqrt2 \\in \\mathbb{R} \\setminus \\mathbb{Q}$"
   ],
   "i": [
    "Gli insiemi numerici sono annidati.",
    "Number sets are nested."
   ]
  },
  {
   "t": [
    "$[1, 5] \\cap (3, 8)$.",
    "$[1, 5] \\cap (3, 8)$."
   ],
   "r": "$(3, 5]$",
   "i": [
    "Gli intervalli sono insiemi: disegna sulla retta.",
    "Intervals are sets: draw them on the line."
   ]
  },
  {
   "t": [
    "$(-\\infty, 2) \\cup [2, +\\infty)$.",
    "$(-\\infty, 2) \\cup [2, +\\infty)$."
   ],
   "r": "$\\mathbb{R}$",
   "i": [
    "Il 2 è incluso nel secondo: nessun buco.",
    "2 is in the second: no gap."
   ]
  },
  {
   "t": [
    "Trova l’errore: «$|A \\cup B| = |A| + |B|$ sempre».",
    "Find the mistake: “$|A \\cup B| = |A| + |B|$ always”."
   ],
   "r": [
    "Solo se disgiunti",
    "Only if disjoint"
   ],
   "i": [
    "Altrimenti l’intersezione è contata due volte.",
    "Otherwise the intersection is counted twice."
   ]
  },
  {
   "t": [
    "Tre insiemi: formula per $|A \\cup B \\cup C|$.",
    "Three sets: formula for $|A \\cup B \\cup C|$."
   ],
   "r": "$|A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|$",
   "i": [
    "Si aggiunge, si toglie, si riaggiunge.",
    "Add, subtract, add back."
   ]
  },
  {
   "t": [
    "Da 1 a 100, quanti numeri sono divisibili per 2 o per 3?",
    "From 1 to 100, how many are divisible by 2 or 3?"
   ],
   "r": "67",
   "s": "$50 + 33 - 16$",
   "i": [
    "Multipli di 6 contati due volte.",
    "Multiples of 6 counted twice."
   ]
  },
  {
   "t": [
    "Esiste «l’insieme di tutti gli insiemi che non contengono se stessi»?",
    "Does “the set of all sets that don’t contain themselves” exist?"
   ],
   "r": [
    "No: paradosso di Russell",
    "No: Russell’s paradox"
   ],
   "i": [
    "Se contenesse se stesso non dovrebbe, e viceversa. Per questo la teoria degli insiemi ha regole precise.",
    "If it contained itself it shouldn’t, and vice versa. That’s why set theory has precise rules."
   ]
  },
  {
   "t": [
    "$A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C)$?",
    "$A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C)$?"
   ],
   "r": [
    "Sì (distributiva)",
    "Yes (distributive)"
   ],
   "i": [
    "Unione e intersezione si distribuiscono l’una sull’altra.",
    "Union and intersection distribute over each other."
   ]
  }
 ],
 "problemi": [
  {
   "t": [
    "In un sondaggio su 100 persone: 60 leggono, 45 fanno sport, 20 entrambe. Quante né leggono né fanno sport?",
    "In a survey of 100 people: 60 read, 45 do sport, 20 both. How many do neither?"
   ],
   "r": "15",
   "i": [
    "Disegna Venn partendo dall’intersezione.",
    "Draw Venn starting from the intersection."
   ],
   "l": 1
  },
  {
   "t": [
    "Una gelateria ha 6 gusti. Quante coppette con almeno un gusto (senza ripetizioni, ordine irrilevante)?",
    "An ice-cream shop has 6 flavours. How many cups with at least one flavour (no repeats, order irrelevant)?"
   ],
   "r": "63",
   "s": "$2^6 - 1$",
   "i": [
    "Sottoinsiemi non vuoti.",
    "Non-empty subsets."
   ],
   "l": 2
  },
  {
   "t": [
    "Classe di 25: 12 inglese, 10 tedesco, 8 francese; 4 ing+ted, 3 ing+fr, 2 ted+fr, 1 tutte e tre. Quanti nessuna lingua?",
    "Class of 25: 12 English, 10 German, 8 French; 4 Eng+Ger, 3 Eng+Fr, 2 Ger+Fr, 1 all three. How many none?"
   ],
   "r": "3",
   "s": "$25 - (30 - 9 + 1)$",
   "i": [
    "Inclusione-esclusione a tre.",
    "Three-set inclusion-exclusion."
   ],
   "l": 3
  }
 ],
 "formulario": [
  {
   "f": "$A \\cup B$ · $A \\cap B$ · $A \\setminus B$ · $\\overline A$",
   "d": [
    "Operazioni.",
    "Operations."
   ]
  },
  {
   "f": "$|A \\cup B| = |A| + |B| - |A \\cap B|$",
   "d": [
    "Inclusione-esclusione.",
    "Inclusion-exclusion."
   ]
  },
  {
   "f": "$\\overline{A \\cup B} = \\overline A \\cap \\overline B$ · $\\overline{A \\cap B} = \\overline A \\cup \\overline B$",
   "d": [
    "De Morgan.",
    "De Morgan."
   ]
  },
  {
   "f": "$|\\mathcal{P}(A)| = 2^{|A|}$ · $|A \\times B| = |A||B|$",
   "d": [
    "Parti e prodotto.",
    "Power set and product."
   ]
  }
 ],
 "casi": [
  {
   "titolo": [
    "Venn a tre insiemi",
    "Three-set Venn"
   ],
   "testo": [
    "Usa i dati del problema delle lingue (25 alunni) e trova quanti studiano **solo** inglese.",
    "Use the languages data (25 pupils) and find how many study **only** English."
   ],
   "passi": [
    {
     "p": [
      "Centro: 1 studia tutte e tre.",
      "Centre: 1 studies all three."
     ],
     "perche": [
      "Si parte sempre dal centro.",
      "Always start from the centre."
     ]
    },
    {
     "p": [
      "Solo ing+ted: $4 - 1 = 3$; solo ing+fr: $3 - 1 = 2$.",
      "Only Eng+Ger: $4 - 1 = 3$; only Eng+Fr: $3 - 1 = 2$."
     ],
     "perche": [
      "Tolgo chi è già nel centro.",
      "Remove those already in the centre."
     ]
    },
    {
     "p": [
      "Solo inglese: $12 - 3 - 2 - 1 = 6$.",
      "Only English: $12 - 3 - 2 - 1 = 6$."
     ]
    }
   ],
   "risultato": "6"
  }
 ],
 "dimostrazioni": [
  {
   "titolo": [
    "Una legge di De Morgan per gli insiemi",
    "A De Morgan law for sets"
   ],
   "enunciato": [
    "$\\overline{A \\cup B} = \\overline A \\cap \\overline B$.",
    "$\\overline{A \\cup B} = \\overline A \\cap \\overline B$."
   ],
   "tipo": [
    "doppia inclusione",
    "double inclusion"
   ],
   "passi": [
    [
     "$x \\in \\overline{A \\cup B}$ significa $x \\notin A \\cup B$, cioè $x$ non sta in $A$ né in $B$.",
     "$x \\in \\overline{A \\cup B}$ means $x \\notin A \\cup B$: $x$ is in neither $A$ nor $B$."
    ],
    [
     "Quindi $x \\in \\overline A$ e $x \\in \\overline B$: $x \\in \\overline A \\cap \\overline B$.",
     "So $x \\in \\overline A$ and $x \\in \\overline B$: $x \\in \\overline A \\cap \\overline B$."
    ],
    [
     "Ogni passaggio si può invertire: vale anche l’inclusione opposta.",
     "Each step reverses: the opposite inclusion holds too."
    ],
    [
     "Due insiemi inclusi l’uno nell’altro sono uguali.",
     "Two sets each contained in the other are equal."
    ]
   ]
  }
 ]
});
