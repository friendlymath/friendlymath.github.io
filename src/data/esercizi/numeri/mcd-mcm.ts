// Scheda generata da una sorgente bilingue: testi originali.
import { bilingue } from '../../../lib/esercizi-bilingue';
export default bilingue({
 "esercizi": [
  {
   "t": [
    "Elenca i divisori di 18.",
    "List the divisors of 18."
   ],
   "r": "1, 2, 3, 6, 9, 18",
   "i": [
    "Cerca a coppie: $1 \\cdot 18$, $2 \\cdot 9$, $3 \\cdot 6$. Ti fermi quando le coppie si incrociano.",
    "Search in pairs: $1 \\cdot 18$, $2 \\cdot 9$, $3 \\cdot 6$. Stop when the pairs cross."
   ]
  },
  {
   "t": [
    "Elenca i primi 5 multipli di 7.",
    "List the first 5 multiples of 7."
   ],
   "r": "7, 14, 21, 28, 35",
   "i": [
    "I multipli sono **infiniti**, i divisori sono **finiti**.",
    "Multiples are **infinite**, divisors are **finite**."
   ]
  },
  {
   "t": [
    "Il numero 0 è multiplo di 5?",
    "Is 0 a multiple of 5?"
   ],
   "r": [
    "Sì: $0 = 5 \\cdot 0$",
    "Yes: $0 = 5 \\cdot 0$"
   ],
   "i": [
    "Tranello: 0 è multiplo di **ogni** numero.",
    "Trap: 0 is a multiple of **every** number."
   ]
  },
  {
   "t": [
    "Calcola MCD(12, 18).",
    "Find GCD(12, 18)."
   ],
   "r": "6",
   "i": [
    "**MCD**: il più grande numero che divide entrambi.",
    "**GCD**: the largest number dividing both."
   ]
  },
  {
   "t": [
    "Calcola mcm(4, 6).",
    "Find LCM(4, 6)."
   ],
   "r": "12",
   "s": [
    "multipli di 6: 6, **12**",
    "multiples of 6: 6, **12**"
   ],
   "i": [
    "**mcm**: il più piccolo multiplo positivo comune. Scorri i multipli del più grande.",
    "**LCM**: the smallest positive common multiple. Run through the multiples of the larger one."
   ]
  },
  {
   "t": [
    "Calcola mcm(4, 6) con un errore tipico: «$4 \\cdot 6 = 24$». Cosa non va?",
    "Find LCM(4, 6) with a typical mistake: “$4 \\cdot 6 = 24$”. What’s wrong?"
   ],
   "r": [
    "24 è comune ma non il minimo: è 12",
    "24 is common but not the least: it’s 12"
   ],
   "i": [
    "Il prodotto è l’mcm **solo** se i numeri non hanno fattori comuni.",
    "The product is the LCM **only** if the numbers share no factors."
   ]
  },
  {
   "t": [
    "Scomponi 360 in fattori primi.",
    "Write 360 as a product of primes."
   ],
   "r": "$2^3 \\cdot 3^2 \\cdot 5$",
   "i": [
    "Dividi sempre per il primo più piccolo possibile.",
    "Always divide by the smallest possible prime."
   ]
  },
  {
   "t": [
    "Calcola MCD(60, 84) con la scomposizione.",
    "Find GCD(60, 84) by factorising."
   ],
   "r": "12",
   "s": [
    "$2^2 \\cdot 3 \\cdot 5$ e $2^2 \\cdot 3 \\cdot 7$",
    "$2^2 \\cdot 3 \\cdot 5$ and $2^2 \\cdot 3 \\cdot 7$"
   ],
   "i": [
    "MCD: fattori **comuni** con l’esponente **minore**.",
    "GCD: **common** factors with the **lowest** exponent."
   ]
  },
  {
   "t": [
    "Calcola mcm(60, 84).",
    "Find LCM(60, 84)."
   ],
   "r": "420",
   "s": "$2^2 \\cdot 3 \\cdot 5 \\cdot 7$",
   "i": [
    "mcm: **tutti** i fattori, comuni e non comuni, con l’esponente **maggiore**.",
    "LCM: **all** factors, common and not, with the **highest** exponent."
   ]
  },
  {
   "t": [
    "Calcola MCD(8, 15).",
    "Find GCD(8, 15)."
   ],
   "r": "1",
   "i": [
    "MCD = 1: i numeri sono **primi tra loro** (coprimi), anche se nessuno dei due è primo.",
    "GCD = 1: the numbers are **coprime**, even though neither is prime."
   ]
  },
  {
   "t": [
    "Calcola mcm(8, 15).",
    "Find LCM(8, 15)."
   ],
   "r": "120",
   "i": [
    "Coprimi: l’mcm è il prodotto.",
    "Coprime: the LCM is the product."
   ]
  },
  {
   "t": [
    "Calcola MCD(9, 27) e mcm(9, 27).",
    "Find GCD(9, 27) and LCM(9, 27)."
   ],
   "r": [
    "9 e 27",
    "9 and 27"
   ],
   "i": [
    "Se uno divide l’altro: MCD è il più piccolo, mcm il più grande.",
    "If one divides the other: the GCD is the smaller, the LCM the larger."
   ]
  },
  {
   "t": [
    "Calcola MCD(252, 198) con l’algoritmo di Euclide.",
    "Find GCD(252, 198) with Euclid’s algorithm."
   ],
   "r": "18",
   "s": [
    "$252 = 198 + 54$; $198 = 3 \\cdot 54 + 36$; $54 = 36 + 18$; $36 = 2 \\cdot 18$",
    "$252 = 198 + 54$; $198 = 3 \\cdot 54 + 36$; $54 = 36 + 18$; $36 = 2 \\cdot 18$"
   ],
   "i": [
    "**Euclide**: MCD($a$, $b$) = MCD($b$, resto di $a : b$). L’ultimo resto non nullo è l’MCD.",
    "**Euclid**: GCD($a$, $b$) = GCD($b$, remainder of $a : b$). The last nonzero remainder is the GCD."
   ]
  },
  {
   "t": [
    "Calcola MCD(1071, 462).",
    "Find GCD(1071, 462)."
   ],
   "r": "21",
   "s": [
    "resti: 147, 21, 0",
    "remainders: 147, 21, 0"
   ],
   "i": [
    "Euclide funziona anche con numeri difficili da scomporre.",
    "Euclid works even with numbers hard to factorise."
   ]
  },
  {
   "t": [
    "Se MCD(a, b) = 6 e mcm(a, b) = 72, quanto vale $a \\cdot b$?",
    "If GCD(a, b) = 6 and LCM(a, b) = 72, what is $a \\cdot b$?"
   ],
   "r": "432",
   "i": [
    "Vale sempre $\\text{MCD} \\cdot \\text{mcm} = a \\cdot b$.",
    "It always holds that $\\text{GCD} \\cdot \\text{LCM} = a \\cdot b$."
   ]
  },
  {
   "t": [
    "Trova mcm(12, 18) sapendo che MCD(12, 18) = 6.",
    "Find LCM(12, 18) knowing GCD(12, 18) = 6."
   ],
   "r": "36",
   "s": "$\\dfrac{12 \\cdot 18}{6}$",
   "i": [
    "Usa la relazione MCD $\\cdot$ mcm = prodotto.",
    "Use GCD $\\cdot$ LCM = product."
   ]
  },
  {
   "t": [
    "Calcola MCD(12, 18, 30).",
    "Find GCD(12, 18, 30)."
   ],
   "r": "6",
   "i": [
    "Con tre numeri: fattori comuni a **tutti e tre**.",
    "With three numbers: factors common to **all three**."
   ]
  },
  {
   "t": [
    "Calcola mcm(4, 6, 10).",
    "Find LCM(4, 6, 10)."
   ],
   "r": "60",
   "s": "$2^2 \\cdot 3 \\cdot 5$",
   "i": [
    "Ogni fattore con l’esponente maggiore tra i tre numeri.",
    "Each factor with the highest exponent among the three."
   ]
  },
  {
   "t": [
    "MCD(a, b) può essere più grande di $a$?",
    "Can GCD(a, b) be larger than $a$?"
   ],
   "r": [
    "No",
    "No"
   ],
   "i": [
    "Un divisore di $a$ (positivo) non supera $a$.",
    "A (positive) divisor of $a$ never exceeds $a$."
   ]
  },
  {
   "t": [
    "Trova l’errore: «MCD(24, 36): fattori comuni $2^3 \\cdot 3^2 = 72$».",
    "Find the mistake: “GCD(24, 36): common factors $2^3 \\cdot 3^2 = 72$”."
   ],
   "r": [
    "Esponenti minori: $2^2 \\cdot 3 = 12$",
    "Lowest exponents: $2^2 \\cdot 3 = 12$"
   ],
   "i": [
    "Tranello: per l’MCD gli esponenti **minori**. 72 è più grande dei numeri stessi: non può essere un divisore.",
    "Trap: for the GCD use the **lowest** exponents. 72 is larger than the numbers: it can’t be a divisor."
   ]
  },
  {
   "t": [
    "Riduci $\\dfrac{84}{126}$ usando l’MCD.",
    "Reduce $\\dfrac{84}{126}$ using the GCD."
   ],
   "r": "$\\dfrac{2}{3}$",
   "s": [
    "MCD = 42",
    "GCD = 42"
   ],
   "i": [
    "Dividere per l’MCD riduce in un passo solo.",
    "Dividing by the GCD reduces in a single step."
   ]
  },
  {
   "t": [
    "Somma $\\dfrac{5}{12} + \\dfrac{7}{18}$.",
    "Add $\\dfrac{5}{12} + \\dfrac{7}{18}$."
   ],
   "r": "$\\dfrac{29}{36}$",
   "s": [
    "mcm(12, 18) = 36: $\\frac{15}{36} + \\frac{14}{36}$",
    "LCM(12, 18) = 36: $\\frac{15}{36} + \\frac{14}{36}$"
   ],
   "i": [
    "Il **minimo** comune denominatore è l’mcm dei denominatori.",
    "The **least** common denominator is the LCM of the denominators."
   ]
  },
  {
   "t": [
    "Quanti divisori ha 72?",
    "How many divisors does 72 have?"
   ],
   "r": "12",
   "s": [
    "$72 = 2^3 \\cdot 3^2$: $(3 + 1)(2 + 1)$",
    "$72 = 2^3 \\cdot 3^2$: $(3 + 1)(2 + 1)$"
   ],
   "i": [
    "Il numero di divisori è il prodotto degli (esponenti + 1).",
    "The number of divisors is the product of (exponents + 1)."
   ]
  },
  {
   "t": [
    "Quale numero sotto 50 ha più divisori?",
    "Which number under 50 has the most divisors?"
   ],
   "r": [
    "48 (10 divisori)",
    "48 (10 divisors)"
   ],
   "s": [
    "$48 = 2^4 \\cdot 3$: $5 \\cdot 2 = 10$; ad esempio $36 = 2^2 \\cdot 3^2$ ne ha $3 \\cdot 3 = 9$",
    "$48 = 2^4 \\cdot 3$: $5 \\cdot 2 = 10$; e.g. $36 = 2^2 \\cdot 3^2$ has $3 \\cdot 3 = 9$"
   ],
   "i": [
    "Molti fattori piccoli danno molti divisori.",
    "Many small factors give many divisors."
   ]
  },
  {
   "t": [
    "Un numero ha un numero dispari di divisori. Che tipo di numero è?",
    "A number has an odd number of divisors. What kind of number is it?"
   ],
   "r": [
    "Un quadrato perfetto",
    "A perfect square"
   ],
   "i": [
    "I divisori vanno a coppie $d$ e $\\frac nd$; l’unica coppia «doppia» è $d = \\sqrt n$.",
    "Divisors come in pairs $d$ and $\\frac nd$; the only “double” pair is $d = \\sqrt n$."
   ]
  },
  {
   "t": [
    "MCD(n, n + 1) per ogni $n$?",
    "GCD(n, n + 1) for every $n$?"
   ],
   "r": "1",
   "i": [
    "Un divisore comune dividerebbe la differenza, che è 1.",
    "A common divisor would divide the difference, which is 1."
   ]
  },
  {
   "t": [
    "MCD(n, n + 2) può valere?",
    "What values can GCD(n, n + 2) take?"
   ],
   "r": [
    "1 o 2",
    "1 or 2"
   ],
   "i": [
    "Divide la differenza 2: quindi è 1 (n dispari) o 2 (n pari).",
    "It divides the difference 2: so it’s 1 (odd n) or 2 (even n)."
   ]
  },
  {
   "t": [
    "Trova due numeri con MCD 4 e mcm 48, diversi da 4 e 48.",
    "Find two numbers with GCD 4 and LCM 48, other than 4 and 48."
   ],
   "r": [
    "12 e 16",
    "12 and 16"
   ],
   "s": [
    "$a = 4m$, $b = 4n$ con $mn = 12$ coprimi",
    "$a = 4m$, $b = 4n$ with coprime $mn = 12$"
   ],
   "i": [
    "Tranello: $m = 2$, $n = 6$ non va, perché hanno MCD 2.",
    "Trap: $m = 2$, $n = 6$ fails, because their GCD is 2."
   ]
  },
  {
   "t": [
    "Esistono interi $x, y$ con $6x + 9y = 1$?",
    "Are there integers $x, y$ with $6x + 9y = 1$?"
   ],
   "r": [
    "No",
    "No"
   ],
   "s": [
    "3 divide il primo membro ma non 1",
    "3 divides the left side but not 1"
   ],
   "i": [
    "**Bézout**: $ax + by$ può valere esattamente i multipli dell’MCD($a$, $b$).",
    "**Bézout**: $ax + by$ can equal exactly the multiples of GCD($a$, $b$)."
   ]
  },
  {
   "t": [
    "Trova interi $x, y$ con $5x + 3y = 1$.",
    "Find integers $x, y$ with $5x + 3y = 1$."
   ],
   "r": [
    "ad esempio $x = 2$, $y = -3$",
    "e.g. $x = 2$, $y = -3$"
   ],
   "i": [
    "MCD(5, 3) = 1, quindi una soluzione esiste: prova piccoli valori.",
    "GCD(5, 3) = 1, so a solution exists: try small values."
   ]
  }
 ],
 "problemi": [
  {
   "t": [
    "Due fari lampeggiano ogni 12 e ogni 20 secondi. Ora lampeggiano insieme: fra quanto di nuovo?",
    "Two lighthouses flash every 12 and every 20 seconds. They flash together now: when next?"
   ],
   "r": [
    "60 s",
    "60 s"
   ],
   "s": [
    "mcm(12, 20)",
    "LCM(12, 20)"
   ],
   "i": [
    "«Di nuovo insieme» = minimo multiplo comune.",
    "“Together again” = least common multiple."
   ],
   "l": 1
  },
  {
   "t": [
    "Hai 48 rose e 36 tulipani. Vuoi mazzi tutti uguali senza avanzi, il più possibile. Quanti mazzi?",
    "You have 48 roses and 36 tulips. You want identical bunches with nothing left, as many as possible. How many?"
   ],
   "r": [
    "12 mazzi (4 rose e 3 tulipani)",
    "12 bunches (4 roses and 3 tulips)"
   ],
   "s": [
    "MCD(48, 36)",
    "GCD(48, 36)"
   ],
   "i": [
    "«Dividere in parti uguali il più possibile» = MCD.",
    "“Split equally into as many as possible” = GCD."
   ],
   "l": 1
  },
  {
   "t": [
    "Un pavimento 360 × 270 cm va coperto con piastrelle quadrate uguali, le più grandi possibili, senza tagli. Lato?",
    "A 360 × 270 cm floor is to be covered with identical square tiles, as large as possible, uncut. Side?"
   ],
   "r": "90 cm",
   "i": [
    "Il lato deve dividere entrambe le misure.",
    "The side must divide both measurements."
   ],
   "l": 2
  },
  {
   "t": [
    "Tre amici vanno in palestra ogni 2, 3 e 5 giorni. Oggi ci sono tutti. In un anno (365 giorni), quante altre volte?",
    "Three friends go to the gym every 2, 3 and 5 days. Today all are there. In a year (365 days), how many more times?"
   ],
   "r": "12",
   "s": [
    "mcm = 30; $365 : 30 = 12$ resto 5",
    "LCM = 30; $365 : 30 = 12$ remainder 5"
   ],
   "i": [
    "Conta i multipli di 30 entro 365.",
    "Count the multiples of 30 up to 365."
   ],
   "l": 3
  }
 ],
 "formulario": [
  {
   "f": [
    "MCD: fattori comuni, esponente minore",
    "GCD: common factors, lowest exponent"
   ],
   "d": [
    "Dalla scomposizione.",
    "From factorisation."
   ]
  },
  {
   "f": [
    "mcm: tutti i fattori, esponente maggiore",
    "LCM: all factors, highest exponent"
   ],
   "d": [
    "Dalla scomposizione.",
    "From factorisation."
   ]
  },
  {
   "f": [
    "MCD(a, b) = MCD(b, a mod b)",
    "GCD(a, b) = GCD(b, a mod b)"
   ],
   "d": [
    "Algoritmo di Euclide.",
    "Euclid’s algorithm."
   ]
  },
  {
   "f": [
    "MCD · mcm = a · b",
    "GCD · LCM = a · b"
   ],
   "d": [
    "Per due numeri positivi.",
    "For two positive numbers."
   ]
  },
  {
   "f": [
    "$n = p^a q^b \\Rightarrow (a + 1)(b + 1)$ divisori",
    "$n = p^a q^b \\Rightarrow (a + 1)(b + 1)$ divisors"
   ],
   "d": [
    "Contare i divisori.",
    "Counting divisors."
   ]
  }
 ],
 "casi": [
  {
   "titolo": [
    "Euclide e la verifica",
    "Euclid and the check"
   ],
   "testo": [
    "Trova MCD e mcm di 330 e 156.",
    "Find the GCD and LCM of 330 and 156."
   ],
   "passi": [
    {
     "p": [
      "$330 = 2 \\cdot 156 + 18$",
      "$330 = 2 \\cdot 156 + 18$"
     ],
     "perche": [
      "Primo resto.",
      "First remainder."
     ]
    },
    {
     "p": [
      "$156 = 8 \\cdot 18 + 12$; $18 = 1 \\cdot 12 + 6$; $12 = 2 \\cdot 6 + 0$",
      "$156 = 8 \\cdot 18 + 12$; $18 = 1 \\cdot 12 + 6$; $12 = 2 \\cdot 6 + 0$"
     ],
     "perche": [
      "Continuo finché il resto è 0.",
      "Continue until the remainder is 0."
     ]
    },
    {
     "p": [
      "MCD = 6",
      "GCD = 6"
     ],
     "perche": [
      "L’ultimo resto non nullo.",
      "The last nonzero remainder."
     ]
    },
    {
     "p": [
      "mcm $= \\dfrac{330 \\cdot 156}{6} = 8580$",
      "LCM $= \\dfrac{330 \\cdot 156}{6} = 8580$"
     ],
     "perche": [
      "MCD · mcm = prodotto.",
      "GCD · LCM = product."
     ]
    },
    {
     "p": [
      "Verifica: $330 = 2 \\cdot 3 \\cdot 5 \\cdot 11$, $156 = 2^2 \\cdot 3 \\cdot 13$; mcm $= 2^2 \\cdot 3 \\cdot 5 \\cdot 11 \\cdot 13 = 8580$ ✔",
      "Check: $330 = 2 \\cdot 3 \\cdot 5 \\cdot 11$, $156 = 2^2 \\cdot 3 \\cdot 13$; LCM $= 2^2 \\cdot 3 \\cdot 5 \\cdot 11 \\cdot 13 = 8580$ ✔"
     ]
    }
   ],
   "risultato": [
    "MCD 6, mcm 8580",
    "GCD 6, LCM 8580"
   ]
  }
 ],
 "dimostrazioni": [
  {
   "titolo": [
    "Perché l’algoritmo di Euclide funziona",
    "Why Euclid’s algorithm works"
   ],
   "enunciato": [
    "Se $a = bq + r$, allora MCD($a$, $b$) = MCD($b$, $r$).",
    "If $a = bq + r$, then GCD($a$, $b$) = GCD($b$, $r$)."
   ],
   "tipo": [
    "diretta",
    "direct"
   ],
   "passi": [
    [
     "Se $d$ divide $a$ e $b$, divide anche $r = a - bq$.",
     "If $d$ divides $a$ and $b$, it also divides $r = a - bq$."
    ],
    [
     "Se $d$ divide $b$ e $r$, divide anche $a = bq + r$.",
     "If $d$ divides $b$ and $r$, it also divides $a = bq + r$."
    ],
    [
     "Quindi le due coppie hanno **gli stessi** divisori comuni, e in particolare lo stesso massimo.",
     "So both pairs have **the same** common divisors, and in particular the same greatest one."
    ],
    [
     "I resti scendono sempre: l’algoritmo finisce, e MCD($g$, 0) = $g$.",
     "The remainders keep decreasing: the algorithm stops, and GCD($g$, 0) = $g$."
    ]
   ]
  }
 ]
});
