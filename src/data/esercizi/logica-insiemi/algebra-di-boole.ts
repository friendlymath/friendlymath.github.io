// Scheda generata da una sorgente bilingue: testi originali.
import { bilingue } from '../../../lib/esercizi-bilingue';
export default bilingue({
 "esercizi": [
  {
   "t": [
    "Calcola $A \\cdot B$ con $A = 1$, $B = 0$.",
    "Compute $A \\cdot B$ with $A = 1$, $B = 0$."
   ],
   "r": "0",
   "i": [
    "**AND** ($\\cdot$): vale 1 solo se entrambi valgono 1.",
    "**AND** ($\\cdot$): 1 only if both are 1."
   ]
  },
  {
   "t": [
    "Calcola $A + B$ con $A = 1$, $B = 0$.",
    "Compute $A + B$ with $A = 1$, $B = 0$."
   ],
   "r": "1",
   "i": [
    "**OR** ($+$): vale 1 se almeno uno vale 1.",
    "**OR** ($+$): 1 if at least one is 1."
   ]
  },
  {
   "t": [
    "Calcola $1 + 1$ con $A = B = 1$.",
    "Compute $1 + 1$ with $A = B = 1$."
   ],
   "r": "1",
   "i": [
    "Tranello: in Boole $1 + 1 = 1$, non 2. Il $+$ è un «o», non una somma.",
    "Trap: in Boolean algebra $1 + 1 = 1$, not 2. The $+$ is an “or”, not a sum."
   ]
  },
  {
   "t": [
    "Calcola $\\overline{A}$ con $A = 0$.",
    "Compute $\\overline{A}$ with $A = 0$."
   ],
   "r": "1",
   "i": [
    "**NOT**: scambia 0 e 1.",
    "**NOT**: swaps 0 and 1."
   ]
  },
  {
   "t": [
    "Calcola $\\overline{A \\cdot B}$ con $A = 1$, $B = 1$.",
    "Compute $\\overline{A \\cdot B}$ with $A = 1$, $B = 1$."
   ],
   "r": "0",
   "i": [
    "**NAND**: prima AND, poi NOT.",
    "**NAND**: AND first, then NOT."
   ]
  },
  {
   "t": [
    "Calcola $A \\oplus B$ con $A = 1$, $B = 1$.",
    "Compute $A \\oplus B$ with $A = 1$, $B = 1$."
   ],
   "r": "0",
   "i": [
    "**XOR**: 1 se i due sono **diversi**.",
    "**XOR**: 1 if the two **differ**."
   ]
  },
  {
   "t": [
    "Semplifica $A \\cdot A$.",
    "Simplify $A \\cdot A$."
   ],
   "r": "$A$",
   "i": [
    "**Idempotenza**: $A \\cdot A = A$, non $A^2$.",
    "**Idempotence**: $A \\cdot A = A$, not $A^2$."
   ]
  },
  {
   "t": [
    "Semplifica $A + A$.",
    "Simplify $A + A$."
   ],
   "r": "$A$",
   "i": [
    "Idempotenza: $A + A = A$, non $2A$.",
    "Idempotence: $A + A = A$, not $2A$."
   ]
  },
  {
   "t": [
    "Semplifica $A \\cdot \\overline{A}$.",
    "Simplify $A \\cdot \\overline{A}$."
   ],
   "r": "0",
   "i": [
    "**Complemento**: «A e non A» è sempre falso.",
    "**Complement**: “A and not A” is always false."
   ]
  },
  {
   "t": [
    "Semplifica $A + \\overline{A}$.",
    "Simplify $A + \\overline{A}$."
   ],
   "r": "1",
   "i": [
    "Terzo escluso: «A o non A» è sempre vero.",
    "Excluded middle: “A or not A” is always true."
   ]
  },
  {
   "t": [
    "Semplifica $A + 1$.",
    "Simplify $A + 1$."
   ],
   "r": "1",
   "i": [
    "Tranello: **assorbimento dell’1**. Basta un vero per rendere vero un OR.",
    "Trap: **1 absorbs** in OR. One true makes an OR true."
   ]
  },
  {
   "t": [
    "Semplifica $A \\cdot 0$.",
    "Simplify $A \\cdot 0$."
   ],
   "r": "0",
   "i": [
    "Basta un falso per rendere falso un AND.",
    "One false makes an AND false."
   ]
  },
  {
   "t": [
    "Semplifica $\\overline{\\overline{A}}$.",
    "Simplify $\\overline{\\overline{A}}$."
   ],
   "r": "$A$",
   "i": [
    "Doppia negazione.",
    "Double negation."
   ]
  },
  {
   "t": [
    "Semplifica $A + A \\cdot B$.",
    "Simplify $A + A \\cdot B$."
   ],
   "r": "$A$",
   "i": [
    "**Assorbimento**: $A(1 + B) = A \\cdot 1 = A$.",
    "**Absorption**: $A(1 + B) = A \\cdot 1 = A$."
   ]
  },
  {
   "t": [
    "Semplifica $A \\cdot (A + B)$.",
    "Simplify $A \\cdot (A + B)$."
   ],
   "r": "$A$",
   "i": [
    "Assorbimento duale: sviluppa e usa $A \\cdot A = A$.",
    "Dual absorption: expand and use $A \\cdot A = A$."
   ]
  },
  {
   "t": [
    "Semplifica $\\overline{A + B}$.",
    "Simplify $\\overline{A + B}$."
   ],
   "r": "$\\overline A \\cdot \\overline B$",
   "i": [
    "**De Morgan**: la negazione scambia $+$ e $\\cdot$.",
    "**De Morgan**: negation swaps $+$ and $\\cdot$."
   ]
  },
  {
   "t": [
    "Semplifica $\\overline{A \\cdot B}$.",
    "Simplify $\\overline{A \\cdot B}$."
   ],
   "r": "$\\overline A + \\overline B$",
   "i": [
    "Tranello: $\\overline{A \\cdot B} \\neq \\overline A \\cdot \\overline B$.",
    "Trap: $\\overline{A \\cdot B} \\neq \\overline A \\cdot \\overline B$."
   ]
  },
  {
   "t": [
    "Semplifica $A + \\overline{A} \\cdot B$.",
    "Simplify $A + \\overline{A} \\cdot B$."
   ],
   "r": "$A + B$",
   "i": [
    "Distributiva di $+$ su $\\cdot$: $(A + \\overline A)(A + B) = 1 \\cdot (A + B)$.",
    "Distribute $+$ over $\\cdot$: $(A + \\overline A)(A + B) = 1 \\cdot (A + B)$."
   ]
  },
  {
   "t": [
    "Semplifica $A \\cdot B + A \\cdot \\overline{B}$.",
    "Simplify $A \\cdot B + A \\cdot \\overline{B}$."
   ],
   "r": "$A$",
   "i": [
    "Raccogli $A$: $A(B + \\overline B) = A$.",
    "Factor $A$: $A(B + \\overline B) = A$."
   ]
  },
  {
   "t": [
    "Semplifica $(A + B)(A + C)$.",
    "Simplify $(A + B)(A + C)$."
   ],
   "r": "$A + B \\cdot C$",
   "i": [
    "Tranello: in Boole vale anche la distributiva **di $+$ su $\\cdot$**, che in aritmetica è falsa.",
    "Trap: Boolean algebra also distributes **$+$ over $\\cdot$**, false in arithmetic."
   ]
  },
  {
   "t": [
    "Semplifica $\\overline{\\overline{A} + \\overline{B}}$.",
    "Simplify $\\overline{\\overline{A} + \\overline{B}}$."
   ],
   "r": "$A \\cdot B$",
   "i": [
    "De Morgan, poi doppia negazione.",
    "De Morgan, then double negation."
   ]
  },
  {
   "t": [
    "Semplifica $A \\cdot B + \\overline{A} \\cdot B + A \\cdot \\overline{B}$.",
    "Simplify $A \\cdot B + \\overline{A} \\cdot B + A \\cdot \\overline{B}$."
   ],
   "r": "$A + B$",
   "i": [
    "I primi due danno $B$; poi $B + A\\overline B = B + A$.",
    "The first two give $B$; then $B + A\\overline B = B + A$."
   ]
  },
  {
   "t": [
    "Quante righe ha la tabella di verità di una funzione di 3 variabili?",
    "How many rows does a 3-variable truth table have?"
   ],
   "r": "8",
   "s": "$2^3$",
   "i": [
    "Ogni variabile raddoppia le righe.",
    "Each variable doubles the rows."
   ]
  },
  {
   "t": [
    "Quante funzioni booleane diverse di 2 variabili esistono?",
    "How many distinct Boolean functions of 2 variables exist?"
   ],
   "r": "16",
   "s": "$2^{2^2}$",
   "i": [
    "4 righe, ognuna con uscita 0 o 1: $2^4$.",
    "4 rows, each output 0 or 1: $2^4$."
   ]
  },
  {
   "t": [
    "Scrivi $A \\oplus B$ con AND, OR, NOT.",
    "Write $A \\oplus B$ with AND, OR, NOT."
   ],
   "r": "$A \\overline B + \\overline A B$",
   "i": [
    "Somma delle righe in cui l’uscita è 1 (**forma canonica**).",
    "Sum of the rows where the output is 1 (**canonical form**)."
   ]
  },
  {
   "t": [
    "Tabella: uscita 1 solo per $(A, B) = (0, 1)$. Espressione?",
    "Table: output 1 only for $(A, B) = (0, 1)$. Expression?"
   ],
   "r": "$\\overline A \\cdot B$",
   "i": [
    "Una riga = un prodotto: la variabile negata dove vale 0.",
    "One row = one product: negate the variable where it is 0."
   ]
  },
  {
   "t": [
    "Funzione maggioranza di 3 bit: espressione minima.",
    "Majority of 3 bits: minimal expression."
   ],
   "r": "$AB + AC + BC$",
   "i": [
    "Vale 1 se almeno due ingressi sono 1.",
    "It is 1 if at least two inputs are 1."
   ]
  },
  {
   "t": [
    "Esprimi NOT $A$ usando solo NAND.",
    "Express NOT $A$ using only NAND."
   ],
   "r": "$\\overline{A \\cdot A}$",
   "i": [
    "Il NAND è **universale**: con lui si costruisce tutto.",
    "NAND is **universal**: everything can be built from it."
   ]
  },
  {
   "t": [
    "Semisommatore: con $A = B = 1$, bit somma e riporto?",
    "Half adder: with $A = B = 1$, sum bit and carry?"
   ],
   "r": [
    "somma 0, riporto 1",
    "sum 0, carry 1"
   ],
   "i": [
    "Somma = XOR, riporto = AND: $1 + 1 = 10_2$.",
    "Sum = XOR, carry = AND: $1 + 1 = 10_2$."
   ]
  },
  {
   "t": [
    "Trova l’errore: «$A + B \\cdot C = (A + B) \\cdot C$».",
    "Find the mistake: “$A + B \\cdot C = (A + B) \\cdot C$”."
   ],
   "r": [
    "Falso: prova $A = 1$, $C = 0$",
    "False: try $A = 1$, $C = 0$"
   ],
   "i": [
    "Il $\\cdot$ ha la precedenza sul $+$, come in aritmetica. Un controesempio basta.",
    "$\\cdot$ binds tighter than $+$, as in arithmetic. One counterexample suffices."
   ]
  }
 ],
 "problemi": [
  {
   "t": [
    "Una lampada si accende se l’interruttore è acceso **e** (è buio **o** c’è movimento). Scrivi l’espressione con $I$, $B$, $M$.",
    "A lamp turns on if the switch is on **and** (it is dark **or** there is motion). Write it with $I$, $B$, $M$."
   ],
   "r": "$I \\cdot (B + M)$",
   "i": [
    "Le parentesi rispecchiano la frase.",
    "Brackets mirror the sentence."
   ],
   "l": 1
  },
  {
   "t": [
    "Un allarme suona se esattamente uno dei due sensori scatta. Che porta serve?",
    "An alarm sounds if exactly one of two sensors trips. Which gate?"
   ],
   "r": "XOR",
   "i": [
    "«Esattamente uno» = diversi.",
    "“Exactly one” = different."
   ],
   "l": 2
  },
  {
   "t": [
    "Una scala con due interruttori: cambiando uno qualsiasi, la luce cambia stato. Scrivi la funzione e verifica le 4 righe.",
    "A staircase with two switches: flipping either changes the light. Write the function and check the 4 rows."
   ],
   "r": [
    "$A \\oplus B$ (o il suo negato)",
    "$A \\oplus B$ (or its negation)"
   ],
   "i": [
    "Cambiare un ingresso cambia sempre l’uscita: proprietà dello XOR.",
    "Changing one input always changes the output: an XOR property."
   ],
   "l": 3
  }
 ],
 "formulario": [
  {
   "f": "$A + 0 = A$ · $A \\cdot 1 = A$ · $A + 1 = 1$ · $A \\cdot 0 = 0$",
   "d": [
    "Elementi neutri e assorbenti.",
    "Identity and absorbing elements."
   ]
  },
  {
   "f": "$A + A = A$ · $A \\cdot A = A$ · $A + \\overline A = 1$ · $A \\overline A = 0$",
   "d": [
    "Idempotenza e complemento.",
    "Idempotence and complement."
   ]
  },
  {
   "f": "$A + AB = A$ · $A(A + B) = A$",
   "d": [
    "Assorbimento.",
    "Absorption."
   ]
  },
  {
   "f": "$\\overline{A + B} = \\overline A\\,\\overline B$ · $\\overline{AB} = \\overline A + \\overline B$",
   "d": [
    "De Morgan.",
    "De Morgan."
   ]
  },
  {
   "f": "$A + BC = (A + B)(A + C)$",
   "d": [
    "Distributiva duale.",
    "Dual distributive law."
   ]
  }
 ],
 "casi": [
  {
   "titolo": [
    "Dalla tabella al circuito minimo",
    "From truth table to minimal circuit"
   ],
   "testo": [
    "Uscita 1 per $(A, B, C) = (1,1,0), (1,1,1), (1,0,1)$. Trova l’espressione più semplice.",
    "Output 1 for $(A, B, C) = (1,1,0), (1,1,1), (1,0,1)$. Find the simplest expression."
   ],
   "passi": [
    {
     "p": "$AB\\overline C + ABC + A\\overline B C$",
     "perche": [
      "Forma canonica: un prodotto per riga.",
      "Canonical form: one product per row."
     ]
    },
    {
     "p": "$= AB(\\overline C + C) + A\\overline B C = AB + A\\overline B C$",
     "perche": [
      "Raccolgo e uso $C + \\overline C = 1$.",
      "Factor and use $C + \\overline C = 1$."
     ]
    },
    {
     "p": "$= A(B + \\overline B C) = A(B + C)$",
     "perche": [
      "$B + \\overline B C = B + C$ (stessa legge dell’esercizio 18).",
      "$B + \\overline B C = B + C$ (same law as exercise 18)."
     ]
    }
   ],
   "risultato": "$A(B + C)$"
  }
 ],
 "dimostrazioni": [
  {
   "titolo": [
    "La legge di assorbimento",
    "The absorption law"
   ],
   "enunciato": "$A + AB = A$",
   "tipo": [
    "dimostrazione algebrica e per casi",
    "algebraic proof and proof by cases"
   ],
   "passi": [
    [
     "$A + AB = A \\cdot 1 + A \\cdot B = A(1 + B)$.",
     "$A + AB = A \\cdot 1 + A \\cdot B = A(1 + B)$."
    ],
    [
     "$1 + B = 1$, quindi $A \\cdot 1 = A$.",
     "$1 + B = 1$, so $A \\cdot 1 = A$."
    ],
    [
     "Verifica per casi: se $A = 1$ entrambi i lati valgono 1; se $A = 0$ entrambi valgono 0.",
     "Check by cases: if $A = 1$ both sides are 1; if $A = 0$ both are 0."
    ]
   ]
  }
 ]
});
