// Scheda generata da una sorgente bilingue: testi originali.
import { bilingue } from '../../../lib/esercizi-bilingue';
export default bilingue({
 "esercizi": [
  {
   "t": [
    "$(1, 2) = (2, 1)$?",
    "Is $(1, 2) = (2, 1)$?"
   ],
   "r": [
    "No",
    "No"
   ],
   "i": [
    "Tranello: nella **coppia ordinata** l’ordine conta, a differenza di $\\{1, 2\\}$.",
    "Trap: in an **ordered pair** order matters, unlike $\\{1, 2\\}$."
   ]
  },
  {
   "t": [
    "$(x, 3) = (5, y)$: trova $x$ e $y$.",
    "$(x, 3) = (5, y)$: find $x$ and $y$."
   ],
   "r": "$x = 5$, $y = 3$",
   "i": [
    "Due coppie sono uguali se coincidono componente per componente.",
    "Two pairs are equal if they match component by component."
   ]
  },
  {
   "t": [
    "$|\\{a, b, c\\} \\times \\{1, 2\\}|$",
    "$|\\{a, b, c\\} \\times \\{1, 2\\}|$"
   ],
   "r": "6",
   "i": [
    "$|A \\times B| = |A| \\cdot |B|$.",
    "$|A \\times B| = |A| \\cdot |B|$."
   ]
  },
  {
   "t": [
    "Quante relazioni diverse esistono su un insieme di 3 elementi?",
    "How many different relations exist on a 3-element set?"
   ],
   "r": "512",
   "s": "$2^9$",
   "i": [
    "Una relazione è un **sottoinsieme** di $A \\times A$, che ha 9 coppie.",
    "A relation is a **subset** of $A \\times A$, which has 9 pairs."
   ]
  },
  {
   "t": [
    "Su $A = \\{1, 2, 3\\}$, elenca la relazione «$x < y$».",
    "On $A = \\{1, 2, 3\\}$, list the relation “$x < y$”."
   ],
   "r": "$\\{(1, 2), (1, 3), (2, 3)\\}$",
   "i": [
    "Una relazione è l’insieme delle coppie che la soddisfano.",
    "A relation is the set of pairs that satisfy it."
   ]
  },
  {
   "t": [
    "Su $A = \\{1, 2, 3\\}$, elenca «$x$ divide $y$».",
    "On $A = \\{1, 2, 3\\}$, list “$x$ divides $y$”."
   ],
   "r": "$\\{(1,1), (1,2), (1,3), (2,2), (3,3)\\}$",
   "i": [
    "Tranello: ogni numero divide se stesso, e 1 divide tutto.",
    "Trap: every number divides itself, and 1 divides everything."
   ]
  },
  {
   "t": [
    "Su $A = \\{1, 2, 3\\}$, $\\le$ è riflessiva?",
    "On $A = \\{1, 2, 3\\}$, is $\\le$ reflexive?"
   ],
   "r": [
    "Sì",
    "Yes"
   ],
   "i": [
    "**Riflessiva**: $x \\mathrel{R} x$ per ogni $x$. $1 \\le 1$ ecc.",
    "**Reflexive**: $x \\mathrel{R} x$ for every $x$. $1 \\le 1$ etc."
   ]
  },
  {
   "t": [
    "Su $A = \\{1, 2, 3\\}$, $<$ è riflessiva?",
    "On $A = \\{1, 2, 3\\}$, is $<$ reflexive?"
   ],
   "r": [
    "No",
    "No"
   ],
   "i": [
    "$1 < 1$ è falso: basta un caso.",
    "$1 < 1$ is false: one case is enough."
   ]
  },
  {
   "t": [
    "«Essere fratello di» (tra persone) è simmetrica?",
    "Is “being a sibling of” (among people) symmetric?"
   ],
   "r": [
    "Sì",
    "Yes"
   ],
   "i": [
    "**Simmetrica**: se $x \\mathrel{R} y$ allora $y \\mathrel{R} x$.",
    "**Symmetric**: if $x \\mathrel{R} y$ then $y \\mathrel{R} x$."
   ]
  },
  {
   "t": [
    "«Essere fratello di» (maschio) è simmetrica?",
    "Is “being a brother of” symmetric?"
   ],
   "r": [
    "No",
    "No"
   ],
   "i": [
    "Tranello: Luca è fratello di Anna, ma Anna non è fratello di Luca.",
    "Trap: Luke is Anna’s brother, but Anna isn’t Luke’s brother."
   ]
  },
  {
   "t": [
    "$\\le$ sui numeri è antisimmetrica?",
    "Is $\\le$ on numbers antisymmetric?"
   ],
   "r": [
    "Sì",
    "Yes"
   ],
   "i": [
    "**Antisimmetrica**: $x \\le y$ e $y \\le x$ $\\Rightarrow$ $x = y$.",
    "**Antisymmetric**: $x \\le y$ and $y \\le x$ $\\Rightarrow$ $x = y$."
   ]
  },
  {
   "t": [
    "«Essere antenato di» è transitiva?",
    "Is “being an ancestor of” transitive?"
   ],
   "r": [
    "Sì",
    "Yes"
   ],
   "i": [
    "**Transitiva**: $x \\mathrel{R} y$, $y \\mathrel{R} z$ $\\Rightarrow$ $x \\mathrel{R} z$.",
    "**Transitive**: $x \\mathrel{R} y$, $y \\mathrel{R} z$ $\\Rightarrow$ $x \\mathrel{R} z$."
   ]
  },
  {
   "t": [
    "«Essere amico di» è transitiva?",
    "Is “being a friend of” transitive?"
   ],
   "r": [
    "No (in generale)",
    "No (in general)"
   ],
   "i": [
    "Gli amici dei miei amici non sono per forza miei amici.",
    "My friends’ friends aren’t necessarily my friends."
   ]
  },
  {
   "t": [
    "«Essere padre di» è transitiva?",
    "Is “being the father of” transitive?"
   ],
   "r": [
    "No",
    "No"
   ],
   "i": [
    "Il padre del padre è il nonno.",
    "The father’s father is the grandfather."
   ]
  },
  {
   "t": [
    "Una relazione può essere simmetrica e antisimmetrica insieme?",
    "Can a relation be both symmetric and antisymmetric?"
   ],
   "r": [
    "Sì: l’uguaglianza",
    "Yes: equality"
   ],
   "i": [
    "Tranello: «anti» non vuol dire «non». Basta che le uniche coppie siano $(x, x)$.",
    "Trap: “anti” doesn’t mean “not”. It works if the only pairs are $(x, x)$."
   ]
  },
  {
   "t": [
    "Su $A = \\{1, 2, 3\\}$, $R = \\{(1,1), (2,2), (3,3), (1,2), (2,1)\\}$. Proprietà?",
    "On $A = \\{1, 2, 3\\}$, $R = \\{(1,1), (2,2), (3,3), (1,2), (2,1)\\}$. Properties?"
   ],
   "r": [
    "Riflessiva, simmetrica, transitiva",
    "Reflexive, symmetric, transitive"
   ],
   "i": [
    "Controlla le tre proprietà una per una.",
    "Check the three properties one by one."
   ]
  },
  {
   "t": [
    "Su $A = \\{1, 2, 3\\}$, stessa $R$: classi di equivalenza.",
    "On $A = \\{1, 2, 3\\}$, same $R$: equivalence classes."
   ],
   "r": "$\\{1, 2\\}$, $\\{3\\}$",
   "i": [
    "Una classe raccoglie gli elementi in relazione tra loro.",
    "A class collects the elements related to each other."
   ]
  },
  {
   "t": [
    "Su $A = \\{1, 2, 3\\}$, $R = \\{(1,2), (2,3)\\}$: cosa aggiungi per renderla transitiva?",
    "On $A = \\{1, 2, 3\\}$, $R = \\{(1,2), (2,3)\\}$: what to add to make it transitive?"
   ],
   "r": "$(1, 3)$",
   "i": [
    "**Chiusura transitiva**.",
    "**Transitive closure**."
   ]
  },
  {
   "t": [
    "Su $\\mathbb{Z}$, «$x - y$ è pari» è di equivalenza? Quante classi?",
    "On $\\mathbb{Z}$, is “$x - y$ is even” an equivalence? How many classes?"
   ],
   "r": [
    "Sì; 2 (pari e dispari)",
    "Yes; 2 (evens and odds)"
   ],
   "i": [
    "Transitiva: somma di due pari è pari.",
    "Transitive: sum of two evens is even."
   ]
  },
  {
   "t": [
    "Congruenza modulo 5: in che classe è 23?",
    "Congruence mod 5: which class is 23 in?"
   ],
   "r": "$[3]$",
   "i": [
    "La classe è il **resto** della divisione per 5.",
    "The class is the **remainder** on division by 5."
   ]
  },
  {
   "t": [
    "$-7 \\equiv\\ ? \\pmod 5$ (resto tra 0 e 4)",
    "$-7 \\equiv\\ ? \\pmod 5$ (remainder 0 to 4)"
   ],
   "r": "3",
   "s": "$-7 = 5 \\cdot (-2) + 3$",
   "i": [
    "Tranello: il resto è sempre $\\ge 0$, non $-2$.",
    "Trap: the remainder is always $\\ge 0$, not $-2$."
   ]
  },
  {
   "t": [
    "Quante classi ha la congruenza modulo $n$?",
    "How many classes does congruence mod $n$ have?"
   ],
   "r": "$n$",
   "i": [
    "I resti possibili sono $0, \\ldots, n - 1$.",
    "The possible remainders are $0, \\ldots, n - 1$."
   ]
  },
  {
   "t": [
    "Le classi di equivalenza formano una…?",
    "Equivalence classes form a…?"
   ],
   "r": [
    "Partizione",
    "Partition"
   ],
   "i": [
    "Non vuote, disgiunte, la loro unione è tutto.",
    "Non-empty, disjoint, their union is everything."
   ]
  },
  {
   "t": [
    "$\\{\\{1, 2\\}, \\{2, 3\\}\\}$ è una partizione di $\\{1, 2, 3\\}$?",
    "Is $\\{\\{1, 2\\}, \\{2, 3\\}\\}$ a partition of $\\{1, 2, 3\\}$?"
   ],
   "r": [
    "No: si sovrappongono in 2",
    "No: they overlap at 2"
   ],
   "i": [
    "I blocchi devono essere disgiunti.",
    "Blocks must be disjoint."
   ]
  },
  {
   "t": [
    "Relazione d’ordine: quali proprietà?",
    "Order relation: which properties?"
   ],
   "r": [
    "Riflessiva, antisimmetrica, transitiva",
    "Reflexive, antisymmetric, transitive"
   ],
   "i": [
    "Cambia una sola parola rispetto all’equivalenza.",
    "One word differs from equivalence."
   ]
  },
  {
   "t": [
    "«Divide» su $\\mathbb{N} \\setminus \\{0\\}$ è un ordine totale?",
    "Is “divides” on $\\mathbb{N} \\setminus \\{0\\}$ a total order?"
   ],
   "r": [
    "No: parziale (2 e 3 non confrontabili)",
    "No: partial (2 and 3 incomparable)"
   ],
   "i": [
    "**Totale** se ogni coppia è confrontabile.",
    "**Total** if every pair is comparable."
   ]
  },
  {
   "t": [
    "La relazione «$y = x^2$» su $\\mathbb{R}$ è una funzione da $x$ a $y$?",
    "Is “$y = x^2$” on $\\mathbb{R}$ a function from $x$ to $y$?"
   ],
   "r": [
    "Sì",
    "Yes"
   ],
   "i": [
    "Una **funzione** è una relazione che a ogni $x$ associa **un solo** $y$.",
    "A **function** is a relation giving each $x$ **exactly one** $y$."
   ]
  },
  {
   "t": [
    "E «$x = y^2$» come funzione da $x$ a $y$?",
    "And “$x = y^2$” as a function from $x$ to $y$?"
   ],
   "r": [
    "No: $x = 4$ dà $y = \\pm 2$",
    "No: $x = 4$ gives $y = \\pm 2$"
   ],
   "i": [
    "Tranello: un $x$ con due immagini rompe la definizione.",
    "Trap: one $x$ with two images breaks the definition."
   ]
  },
  {
   "t": [
    "Relazione inversa di $\\{(1, a), (2, b)\\}$.",
    "Inverse of $\\{(1, a), (2, b)\\}$."
   ],
   "r": "$\\{(a, 1), (b, 2)\\}$",
   "i": [
    "Si scambiano le componenti.",
    "Swap the components."
   ]
  },
  {
   "t": [
    "Trova l’errore: «Simmetrica e transitiva implica riflessiva: da $xRy$ e $yRx$ segue $xRx$».",
    "Find the mistake: “Symmetric and transitive implies reflexive: from $xRy$ and $yRx$ we get $xRx$”."
   ],
   "r": [
    "Serve che $x$ sia in relazione con qualcuno",
    "$x$ must be related to something"
   ],
   "i": [
    "Controesempio: $R = \\varnothing$ su $\\{1\\}$.",
    "Counterexample: $R = \\varnothing$ on $\\{1\\}$."
   ]
  }
 ],
 "problemi": [
  {
   "t": [
    "Sulle frazioni, $\\frac ab \\sim \\frac cd$ se $ad = bc$. Verifica la transitività.",
    "On fractions, $\\frac ab \\sim \\frac cd$ if $ad = bc$. Check transitivity."
   ],
   "r": [
    "$ad = bc$, $cf = de$ $\\Rightarrow$ $af = be$ (moltiplica e semplifica per $cd$, o caso $c = 0$)",
    "$ad = bc$, $cf = de$ $\\Rightarrow$ $af = be$ (multiply and cancel $cd$, or case $c = 0$)"
   ],
   "i": [
    "Le classi sono i numeri razionali.",
    "The classes are the rational numbers."
   ],
   "l": 3
  },
  {
   "t": [
    "Che giorno della settimana sarà fra 100 giorni, se oggi è lunedì?",
    "If today is Monday, what day is it in 100 days?"
   ],
   "r": [
    "Mercoledì",
    "Wednesday"
   ],
   "s": "$100 \\equiv 2 \\pmod 7$",
   "i": [
    "Congruenza modulo 7.",
    "Congruence mod 7."
   ],
   "l": 1
  },
  {
   "t": [
    "Quante relazioni di equivalenza ci sono su $\\{1, 2, 3\\}$?",
    "How many equivalence relations are there on $\\{1, 2, 3\\}$?"
   ],
   "r": "5",
   "i": [
    "Conta le partizioni: tutti insieme, 3 modi «2+1», tutti separati.",
    "Count partitions: all together, 3 ways “2+1”, all apart."
   ],
   "l": 2
  }
 ],
 "formulario": [
  {
   "f": [
    "$R \\subseteq A \\times A$",
    "$R \\subseteq A \\times A$"
   ],
   "d": [
    "Una relazione è un insieme di coppie.",
    "A relation is a set of pairs."
   ]
  },
  {
   "f": [
    "riflessiva · simmetrica · transitiva",
    "reflexive · symmetric · transitive"
   ],
   "d": [
    "Equivalenza.",
    "Equivalence."
   ]
  },
  {
   "f": [
    "riflessiva · antisimmetrica · transitiva",
    "reflexive · antisymmetric · transitive"
   ],
   "d": [
    "Ordine.",
    "Order."
   ]
  },
  {
   "f": "$a \\equiv b \\pmod n \\iff n \\mid (a - b)$",
   "d": [
    "Congruenza.",
    "Congruence."
   ]
  }
 ],
 "casi": [
  {
   "titolo": [
    "La congruenza modulo 3 è di equivalenza",
    "Congruence mod 3 is an equivalence"
   ],
   "testo": [
    "Verifica le tre proprietà e trova le classi.",
    "Check the three properties and find the classes."
   ],
   "passi": [
    {
     "p": [
      "Riflessiva: $a - a = 0 = 3 \\cdot 0$.",
      "Reflexive: $a - a = 0 = 3 \\cdot 0$."
     ]
    },
    {
     "p": [
      "Simmetrica: $a - b = 3k \\Rightarrow b - a = 3(-k)$.",
      "Symmetric: $a - b = 3k \\Rightarrow b - a = 3(-k)$."
     ]
    },
    {
     "p": [
      "Transitiva: $a - b = 3k$, $b - c = 3h$ $\\Rightarrow$ $a - c = 3(k + h)$.",
      "Transitive: $a - b = 3k$, $b - c = 3h$ $\\Rightarrow$ $a - c = 3(k + h)$."
     ],
     "perche": [
      "Sommo le due uguaglianze.",
      "Add the two equations."
     ]
    },
    {
     "p": [
      "Classi: $[0], [1], [2]$.",
      "Classes: $[0], [1], [2]$."
     ],
     "perche": [
      "I resti possibili.",
      "The possible remainders."
     ]
    }
   ],
   "risultato": [
    "3 classi",
    "3 classes"
   ]
  }
 ],
 "dimostrazioni": [
  {
   "titolo": [
    "Classi diverse sono disgiunte",
    "Different classes are disjoint"
   ],
   "enunciato": [
    "Se $[a] \\cap [b] \\neq \\varnothing$, allora $[a] = [b]$.",
    "If $[a] \\cap [b] \\neq \\varnothing$, then $[a] = [b]$."
   ],
   "tipo": [
    "diretta",
    "direct"
   ],
   "passi": [
    [
     "Sia $c$ comune: $c \\sim a$ e $c \\sim b$.",
     "Let $c$ be common: $c \\sim a$ and $c \\sim b$."
    ],
    [
     "Per simmetria $a \\sim c$; per transitività $a \\sim b$.",
     "By symmetry $a \\sim c$; by transitivity $a \\sim b$."
    ],
    [
     "Se $x \\in [a]$, $x \\sim a \\sim b$, quindi $x \\in [b]$: $[a] \\subseteq [b]$. Allo stesso modo $[b] \\subseteq [a]$.",
     "If $x \\in [a]$, $x \\sim a \\sim b$, so $x \\in [b]$: $[a] \\subseteq [b]$. Likewise $[b] \\subseteq [a]$."
    ]
   ]
  }
 ]
});
