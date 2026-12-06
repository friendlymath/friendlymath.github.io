// Scheda generata da una sorgente bilingue: testi originali.
import { bilingue } from '../../../lib/esercizi-bilingue';
export default bilingue({
 "esercizi": [
  {
   "t": [
    "7 è primo?",
    "Is 7 prime?"
   ],
   "r": [
    "Sì",
    "Yes"
   ],
   "i": [
    "**Primo**: ha esattamente **due** divisori, 1 e sé stesso.",
    "**Prime**: it has exactly **two** divisors, 1 and itself."
   ]
  },
  {
   "t": [
    "1 è primo?",
    "Is 1 prime?"
   ],
   "r": [
    "No",
    "No"
   ],
   "i": [
    "Tranello: 1 ha **un solo** divisore. Se fosse primo, la scomposizione in primi non sarebbe più unica ($6 = 2 \\cdot 3 = 1 \\cdot 2 \\cdot 3$).",
    "Trap: 1 has **only one** divisor. If it were prime, prime factorisation would no longer be unique ($6 = 2 \\cdot 3 = 1 \\cdot 2 \\cdot 3$)."
   ]
  },
  {
   "t": [
    "2 è primo?",
    "Is 2 prime?"
   ],
   "r": [
    "Sì, ed è l’unico primo pari",
    "Yes, and it’s the only even prime"
   ],
   "i": [
    "Ogni altro pari è divisibile per 2, quindi ha almeno tre divisori.",
    "Every other even number is divisible by 2, so it has at least three divisors."
   ]
  },
  {
   "t": [
    "Elenca i primi minori di 30.",
    "List the primes below 30."
   ],
   "r": "2, 3, 5, 7, 11, 13, 17, 19, 23, 29",
   "i": [
    "**Crivello di Eratostene**: cancella i multipli di 2, 3, 5… ciò che resta è primo.",
    "**Sieve of Eratosthenes**: cross out multiples of 2, 3, 5… what remains is prime."
   ]
  },
  {
   "t": [
    "51 è primo?",
    "Is 51 prime?"
   ],
   "r": [
    "No: $51 = 3 \\cdot 17$",
    "No: $51 = 3 \\cdot 17$"
   ],
   "s": [
    "$5 + 1 = 6$",
    "$5 + 1 = 6$"
   ],
   "i": [
    "Tranello: sembra primo, ma la somma delle cifre è multiplo di 3.",
    "Trap: it looks prime, but its digit sum is a multiple of 3."
   ]
  },
  {
   "t": [
    "91 è primo?",
    "Is 91 prime?"
   ],
   "r": [
    "No: $91 = 7 \\cdot 13$",
    "No: $91 = 7 \\cdot 13$"
   ],
   "i": [
    "Uno dei falsi primi più famosi. Prova i primi fino a $\\sqrt{91} \\approx 9{,}5$.",
    "One of the most famous fake primes. Try primes up to $\\sqrt{91} \\approx 9.5$."
   ]
  },
  {
   "t": [
    "Per vedere se 97 è primo, fino a quale primo devi provare?",
    "To see whether 97 is prime, up to which prime must you test?"
   ],
   "r": [
    "7 (perché $11^2 > 97$)",
    "7 (because $11^2 > 97$)"
   ],
   "i": [
    "Se $n = ab$ con $a \\le b$, allora $a \\le \\sqrt n$: basta provare fino alla radice.",
    "If $n = ab$ with $a \\le b$, then $a \\le \\sqrt n$: testing up to the root is enough."
   ]
  },
  {
   "t": [
    "97 è primo?",
    "Is 97 prime?"
   ],
   "r": [
    "Sì",
    "Yes"
   ],
   "s": [
    "non divisibile per 2, 3, 5, 7",
    "not divisible by 2, 3, 5, 7"
   ],
   "i": [
    "Controlla solo i primi fino alla radice.",
    "Check only primes up to the root."
   ]
  },
  {
   "t": [
    "Scomponi 84 in fattori primi.",
    "Factorise 84 into primes."
   ],
   "r": "$2^2 \\cdot 3 \\cdot 7$",
   "i": [
    "Albero dei fattori: $84 = 4 \\cdot 21$, poi scomponi ancora.",
    "Factor tree: $84 = 4 \\cdot 21$, then keep splitting."
   ]
  },
  {
   "t": [
    "Scomponi 1001.",
    "Factorise 1001."
   ],
   "r": "$7 \\cdot 11 \\cdot 13$",
   "i": [
    "Curiosità: per questo $abc \\cdot 1001 = abcabc$.",
    "Fun fact: this is why $abc \\cdot 1001 = abcabc$."
   ]
  },
  {
   "t": [
    "Scomponi 2025.",
    "Factorise 2025."
   ],
   "r": "$3^4 \\cdot 5^2$",
   "s": "$2025 = 45^2$",
   "i": [
    "Termina per 5 e la somma delle cifre è 9: divisibile per 5 e per 9.",
    "It ends in 5 and its digit sum is 9: divisible by 5 and by 9."
   ]
  },
  {
   "t": [
    "Trova l’errore: «$60 = 2 \\cdot 30$, scomposizione finita».",
    "Find the mistake: “$60 = 2 \\cdot 30$, factorisation done”."
   ],
   "r": "$60 = 2^2 \\cdot 3 \\cdot 5$",
   "i": [
    "Tutti i fattori devono essere **primi**: 30 non lo è.",
    "All factors must be **prime**: 30 isn’t."
   ]
  },
  {
   "t": [
    "Il criterio di divisibilità per 4?",
    "The divisibility test for 4?"
   ],
   "r": [
    "Le ultime due cifre formano un multiplo di 4",
    "The last two digits form a multiple of 4"
   ],
   "i": [
    "100 è multiplo di 4, quindi conta solo ciò che resta sotto le centinaia.",
    "100 is a multiple of 4, so only what’s below the hundreds matters."
   ]
  },
  {
   "t": [
    "1 452 è divisibile per 11?",
    "Is 1,452 divisible by 11?"
   ],
   "r": [
    "Sì",
    "Yes"
   ],
   "s": [
    "$2 - 5 + 4 - 1 = 0$",
    "$2 - 5 + 4 - 1 = 0$"
   ],
   "i": [
    "Criterio per 11: somma a segni alterni delle cifre multipla di 11 (anche 0).",
    "Test for 11: alternating digit sum is a multiple of 11 (0 counts)."
   ]
  },
  {
   "t": [
    "1 234 567 è divisibile per 6?",
    "Is 1,234,567 divisible by 6?"
   ],
   "r": [
    "No: è dispari",
    "No: it’s odd"
   ],
   "i": [
    "Per 6 servono **entrambi**: divisibile per 2 e per 3.",
    "For 6 you need **both**: divisible by 2 and by 3."
   ]
  },
  {
   "t": [
    "Trova l’errore: «12 è divisibile per 4 e per 6, quindi per 24».",
    "Find the mistake: “12 is divisible by 4 and by 6, so by 24”."
   ],
   "r": [
    "4 e 6 non sono coprimi: 12 non è divisibile per 24",
    "4 and 6 aren’t coprime: 12 isn’t divisible by 24"
   ],
   "i": [
    "Divisibile per $a$ e $b$ implica divisibile per $ab$ **solo** se MCD($a$, $b$) = 1.",
    "Divisible by $a$ and $b$ implies divisible by $ab$ **only** if GCD($a$, $b$) = 1."
   ]
  },
  {
   "t": [
    "Quanti divisori ha $2^3 \\cdot 5^2$?",
    "How many divisors does $2^3 \\cdot 5^2$ have?"
   ],
   "r": "12",
   "s": "$(3 + 1)(2 + 1)$",
   "i": [
    "Ogni divisore sceglie un esponente per ogni primo.",
    "Each divisor picks an exponent for each prime."
   ]
  },
  {
   "t": [
    "Trova un numero con esattamente 3 divisori.",
    "Find a number with exactly 3 divisors."
   ],
   "r": [
    "ad esempio 4, 9, 25",
    "e.g. 4, 9, 25"
   ],
   "i": [
    "Sono i **quadrati di primi**: $1, p, p^2$.",
    "They are **squares of primes**: $1, p, p^2$."
   ]
  },
  {
   "t": [
    "Quali sono le coppie di primi gemelli sotto 50?",
    "Which twin prime pairs are below 50?"
   ],
   "r": "(3, 5), (5, 7), (11, 13), (17, 19), (29, 31), (41, 43)",
   "i": [
    "**Gemelli**: primi che differiscono di 2. Non si sa se siano infiniti.",
    "**Twins**: primes differing by 2. Nobody knows whether there are infinitely many."
   ]
  },
  {
   "t": [
    "Scrivi 28 come somma di due primi.",
    "Write 28 as a sum of two primes."
   ],
   "r": [
    "$5 + 23$ o $11 + 17$",
    "$5 + 23$ or $11 + 17$"
   ],
   "i": [
    "**Congettura di Goldbach**: ogni pari maggiore di 2 è somma di due primi. Verificata su enormi quantità di numeri, mai dimostrata.",
    "**Goldbach’s conjecture**: every even number above 2 is a sum of two primes. Checked for huge ranges, never proved."
   ]
  },
  {
   "t": [
    "Esiste un primo che termina con 5 oltre a 5?",
    "Is there a prime ending in 5 other than 5?"
   ],
   "r": [
    "No",
    "No"
   ],
   "i": [
    "Termina per 5: è divisibile per 5.",
    "Ends in 5: it’s divisible by 5."
   ]
  },
  {
   "t": [
    "Dopo il 5, con quali cifre può finire un primo?",
    "After 5, which digits can a prime end in?"
   ],
   "r": "1, 3, 7, 9",
   "i": [
    "Le altre cifre danno multipli di 2 o di 5.",
    "Other digits give multiples of 2 or 5."
   ]
  },
  {
   "t": [
    "Ogni primo maggiore di 3 è della forma $6k \\pm 1$. Perché?",
    "Every prime above 3 has the form $6k \\pm 1$. Why?"
   ],
   "r": [
    "$6k$, $6k \\pm 2$, $6k + 3$ sono divisibili per 2 o 3",
    "$6k$, $6k \\pm 2$, $6k + 3$ are divisible by 2 or 3"
   ],
   "i": [
    "Ragiona sui **resti** della divisione per 6.",
    "Reason on the **remainders** on division by 6."
   ]
  },
  {
   "t": [
    "È vero il contrario: ogni $6k \\pm 1$ è primo?",
    "Is the converse true: every $6k \\pm 1$ is prime?"
   ],
   "r": [
    "No: $25 = 6 \\cdot 4 + 1$",
    "No: $25 = 6 \\cdot 4 + 1$"
   ],
   "i": [
    "Tranello logico: una condizione **necessaria** non è anche **sufficiente**.",
    "Logic trap: a **necessary** condition isn’t also **sufficient**."
   ]
  },
  {
   "t": [
    "$n^2 - n + 41$ è primo per $n = 1, 2, …, 40$. E per $n = 41$?",
    "$n^2 - n + 41$ is prime for $n = 1, 2, …, 40$. And for $n = 41$?"
   ],
   "r": [
    "No: $41^2$",
    "No: $41^2$"
   ],
   "i": [
    "Molti esempi non dimostrano nulla: basta un **controesempio**.",
    "Many examples prove nothing: one **counterexample** is enough."
   ]
  },
  {
   "t": [
    "$2^{11} - 1 = 2047$ è primo?",
    "Is $2^{11} - 1 = 2047$ prime?"
   ],
   "r": [
    "No: $23 \\cdot 89$",
    "No: $23 \\cdot 89$"
   ],
   "i": [
    "I **numeri di Mersenne** $2^p - 1$ sono primi solo per alcuni $p$ primi, non per tutti.",
    "**Mersenne numbers** $2^p - 1$ are prime only for some prime $p$, not all."
   ]
  },
  {
   "t": [
    "Se $2^n - 1$ è primo, $n$ deve essere primo. Verifica con $n = 4$.",
    "If $2^n - 1$ is prime, $n$ must be prime. Check with $n = 4$."
   ],
   "r": [
    "$15 = 3 \\cdot 5$",
    "$15 = 3 \\cdot 5$"
   ],
   "s": "$2^4 - 1 = (2^2 - 1)(2^2 + 1)$",
   "i": [
    "Con $n$ composto, $2^n - 1$ si scompone con i prodotti notevoli.",
    "With composite $n$, $2^n - 1$ factorises with special products."
   ]
  },
  {
   "t": [
    "Il prodotto di due primi può essere primo?",
    "Can the product of two primes be prime?"
   ],
   "r": [
    "No",
    "No"
   ],
   "i": [
    "$pq$ ha almeno i divisori $1, p, q, pq$.",
    "$pq$ has at least the divisors $1, p, q, pq$."
   ]
  },
  {
   "t": [
    "Trova 5 numeri consecutivi tutti composti.",
    "Find 5 consecutive numbers that are all composite."
   ],
   "r": [
    "ad esempio 24, 25, 26, 27, 28",
    "e.g. 24, 25, 26, 27, 28"
   ],
   "s": [
    "oppure $6! + 2, \\ldots, 6! + 6$",
    "or $6! + 2, \\ldots, 6! + 6$"
   ],
   "i": [
    "Con $n! + 2, …, n! + n$ si ottengono buchi tra primi lunghi quanto si vuole.",
    "With $n! + 2, …, n! + n$ you get gaps between primes as long as you like."
   ]
  },
  {
   "t": [
    "$p$ è primo e divide $a \\cdot b$. Cosa puoi dire?",
    "$p$ is prime and divides $a \\cdot b$. What can you say?"
   ],
   "r": [
    "$p$ divide $a$ oppure $b$",
    "$p$ divides $a$ or $b$"
   ],
   "s": [
    "con 6: $6 \\mid 4 \\cdot 9$ ma non divide né 4 né 9",
    "with 6: $6 \\mid 4 \\cdot 9$ but divides neither 4 nor 9"
   ],
   "i": [
    "**Lemma di Euclide**: vale per i primi, non per i composti.",
    "**Euclid’s lemma**: true for primes, not for composites."
   ]
  }
 ],
 "problemi": [
  {
   "t": [
    "Un rettangolo ha area 37 cm² e lati interi. Quali?",
    "A rectangle has area 37 cm² and integer sides. Which?"
   ],
   "r": [
    "1 cm e 37 cm",
    "1 cm and 37 cm"
   ],
   "i": [
    "37 è primo: un solo modo di scriverlo come prodotto.",
    "37 is prime: only one way to write it as a product."
   ],
   "l": 1
  },
  {
   "t": [
    "Una cicala ha ciclo di 13 anni, un predatore di 4. Ogni quanti anni si incontrano nell’anno di uscita?",
    "A cicada has a 13-year cycle, a predator a 4-year one. How often do their emergence years coincide?"
   ],
   "r": [
    "52 anni",
    "52 years"
   ],
   "s": [
    "mcm(13, 4)",
    "LCM(13, 4)"
   ],
   "i": [
    "Un ciclo primo rende rari gli incontri: è un’ipotesi studiata dai biologi.",
    "A prime cycle makes meetings rare: an idea studied by biologists."
   ],
   "l": 2
  },
  {
   "t": [
    "Con 60 caramelle vuoi fare sacchetti uguali (più di 1 e meno di 60 caramelle ciascuno). Quanti modi?",
    "With 60 sweets you want equal bags (more than 1, fewer than 60 sweets each). How many ways?"
   ],
   "r": "10",
   "s": [
    "60 ha 12 divisori, tolti 1 e 60",
    "60 has 12 divisors, minus 1 and 60"
   ],
   "i": [
    "$60 = 2^2 \\cdot 3 \\cdot 5$: $(2 + 1)(1 + 1)(1 + 1) = 12$.",
    "$60 = 2^2 \\cdot 3 \\cdot 5$: $(2 + 1)(1 + 1)(1 + 1) = 12$."
   ],
   "l": 2
  }
 ],
 "formulario": [
  {
   "f": [
    "primo: esattamente 2 divisori",
    "prime: exactly 2 divisors"
   ],
   "d": [
    "1 non è primo.",
    "1 is not prime."
   ]
  },
  {
   "f": [
    "basta provare i primi $p \\le \\sqrt n$",
    "test primes $p \\le \\sqrt n$ only"
   ],
   "d": [
    "Test di primalità a mano.",
    "Primality test by hand."
   ]
  },
  {
   "f": [
    "$n = p_1^{a_1} \\cdots p_k^{a_k}$ in modo unico",
    "$n = p_1^{a_1} \\cdots p_k^{a_k}$ uniquely"
   ],
   "d": [
    "Teorema fondamentale dell’aritmetica.",
    "Fundamental theorem of arithmetic."
   ]
  },
  {
   "f": [
    "$p \\mid ab \\Rightarrow p \\mid a$ o $p \\mid b$",
    "$p \\mid ab \\Rightarrow p \\mid a$ or $p \\mid b$"
   ],
   "d": [
    "Lemma di Euclide.",
    "Euclid’s lemma."
   ]
  }
 ],
 "casi": [
  {
   "titolo": [
    "Il crivello fino a 50",
    "The sieve up to 50"
   ],
   "testo": [
    "Trova i primi fino a 50.",
    "Find the primes up to 50."
   ],
   "passi": [
    {
     "p": [
      "Scrivo i numeri da 2 a 50. Il 2 è primo: cancello 4, 6, 8, …",
      "Write 2 to 50. 2 is prime: cross out 4, 6, 8, …"
     ]
    },
    {
     "p": [
      "Il primo non cancellato è 3: cancello 9, 15, 21, … (6, 12… lo sono già).",
      "The first uncrossed is 3: cross out 9, 15, 21, … (6, 12… already gone)."
     ],
     "perche": [
      "Si parte da $p^2$: i multipli più piccoli sono già cancellati.",
      "Start from $p^2$: smaller multiples are already gone."
     ]
    },
    {
     "p": [
      "Poi 5: cancello 25, 35. Poi 7: cancello 49.",
      "Then 5: cross out 25, 35. Then 7: cross out 49."
     ]
    },
    {
     "p": [
      "$11^2 = 121 > 50$: mi fermo.",
      "$11^2 = 121 > 50$: stop."
     ],
     "perche": [
      "Oltre la radice non c’è più niente da cancellare.",
      "Beyond the root nothing else gets crossed out."
     ]
    }
   ],
   "risultato": "2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47"
  }
 ],
 "dimostrazioni": [
  {
   "titolo": [
    "I primi sono infiniti (Euclide)",
    "There are infinitely many primes (Euclid)"
   ],
   "enunciato": [
    "Non esiste un numero primo più grande di tutti.",
    "There is no largest prime."
   ],
   "tipo": [
    "per assurdo",
    "by contradiction"
   ],
   "passi": [
    [
     "Supponiamo che i primi siano solo $p_1, p_2, \\ldots, p_k$.",
     "Suppose the only primes are $p_1, p_2, \\ldots, p_k$."
    ],
    [
     "Considero $N = p_1 p_2 \\cdots p_k + 1$.",
     "Consider $N = p_1 p_2 \\cdots p_k + 1$."
    ],
    [
     "Diviso per qualunque $p_i$, $N$ dà resto 1: nessun $p_i$ lo divide.",
     "Divided by any $p_i$, $N$ leaves remainder 1: no $p_i$ divides it."
    ],
    [
     "Ma $N > 1$ ha almeno un fattore primo, che non è nella lista. Contraddizione.",
     "But $N > 1$ has at least one prime factor, which isn’t on the list. Contradiction."
    ]
   ]
  }
 ]
});
