// Scheda generata da una sorgente bilingue: testi originali.
import { bilingue } from '../../../lib/esercizi-bilingue';
export default bilingue({
 "esercizi": [
  {
   "t": [
    "Scrivi la negazione: «tutti i cigni sono bianchi».",
    "Write the negation: “all swans are white”."
   ],
   "r": [
    "Esiste un cigno non bianco",
    "Some swan is not white"
   ],
   "i": [
    "Tranello: la negazione di «tutti» è «**almeno uno non**», non «nessuno».",
    "Trap: the negation of “all” is “**at least one is not**”, not “none”."
   ]
  },
  {
   "t": [
    "Scrivi la negazione: «esiste un numero pari primo».",
    "Write the negation: “there is an even prime”."
   ],
   "r": [
    "Nessun numero pari è primo",
    "No even number is prime"
   ],
   "i": [
    "$\\neg \\exists = \\forall \\neg$.",
    "$\\neg \\exists = \\forall \\neg$."
   ]
  },
  {
   "t": [
    "Scrivi la negazione: «$x > 3$».",
    "Write the negation: “$x > 3$”."
   ],
   "r": "$x \\le 3$",
   "i": [
    "Tranello: il contrario di $>$ è $\\le$, non $<$.",
    "Trap: the opposite of $>$ is $\\le$, not $<$."
   ]
  },
  {
   "t": [
    "Scrivi la negazione: «$n$ è pari e positivo».",
    "Write the negation: “$n$ is even and positive”."
   ],
   "r": [
    "$n$ è dispari **o** non positivo",
    "$n$ is odd **or** not positive"
   ],
   "i": [
    "De Morgan: la negazione di un «e» è un «o».",
    "De Morgan: negating an “and” gives an “or”."
   ]
  },
  {
   "t": [
    "Scrivi la negazione: «se piove, prendo l’ombrello».",
    "Write the negation: “if it rains, I take the umbrella”."
   ],
   "r": [
    "Piove e non prendo l’ombrello",
    "It rains and I don’t take the umbrella"
   ],
   "i": [
    "$\\neg(P \\Rightarrow Q) \\equiv P \\wedge \\neg Q$.",
    "$\\neg(P \\Rightarrow Q) \\equiv P \\wedge \\neg Q$."
   ]
  },
  {
   "t": [
    "Scrivi la negazione: «$\\sqrt 2$ è razionale».",
    "Write the negation: “$\\sqrt 2$ is rational”."
   ],
   "r": [
    "$\\sqrt 2$ è irrazionale",
    "$\\sqrt 2$ is irrational"
   ],
   "i": [
    "È l’ipotesi da cui parte la dimostrazione classica per assurdo.",
    "It’s the assumption the classic proof by contradiction starts from."
   ]
  },
  {
   "t": [
    "Per dimostrare «i primi sono infiniti» per assurdo, cosa supponi?",
    "To prove “there are infinitely many primes” by contradiction, what do you assume?"
   ],
   "r": [
    "Che siano finiti: $p_1, \\ldots, p_k$",
    "That they are finite: $p_1, \\ldots, p_k$"
   ],
   "i": [
    "Si suppone la **negazione** della tesi.",
    "Assume the **negation** of the claim."
   ]
  },
  {
   "t": [
    "Euclide: con $2, 3, 5$ forma $N = 2 \\cdot 3 \\cdot 5 + 1$. Quanto vale e cosa noti?",
    "Euclid: with $2, 3, 5$ form $N = 2 \\cdot 3 \\cdot 5 + 1$. Its value and what do you notice?"
   ],
   "r": [
    "31, non divisibile per 2, 3, 5",
    "31, not divisible by 2, 3, 5"
   ],
   "i": [
    "Divisa per ciascun primo dà resto 1.",
    "Divided by each prime it leaves remainder 1."
   ]
  },
  {
   "t": [
    "$2 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11 \\cdot 13 + 1 = 30031$ è primo?",
    "Is $2 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11 \\cdot 13 + 1 = 30031$ prime?"
   ],
   "r": [
    "No: $59 \\cdot 509$",
    "No: $59 \\cdot 509$"
   ],
   "i": [
    "Tranello: Euclide **non** dice che $N$ è primo, ma che ha un fattore primo nuovo.",
    "Trap: Euclid does **not** say $N$ is prime, only that it has a new prime factor."
   ]
  },
  {
   "t": [
    "Se $n^2$ è pari, $n$ è pari? Quale metodo è più comodo?",
    "If $n^2$ is even, is $n$ even? Which method is easiest?"
   ],
   "r": [
    "Sì; contronominale",
    "Yes; contrapositive"
   ],
   "i": [
    "Dimostra «$n$ dispari $\\Rightarrow$ $n^2$ dispari»: $(2k+1)^2 = 2(2k^2 + 2k) + 1$.",
    "Prove “$n$ odd $\\Rightarrow$ $n^2$ odd”: $(2k+1)^2 = 2(2k^2 + 2k) + 1$."
   ]
  },
  {
   "t": [
    "Contronominale di «se $P$ allora $Q$».",
    "Contrapositive of “if $P$ then $Q$”."
   ],
   "r": [
    "Se non $Q$ allora non $P$",
    "If not $Q$ then not $P$"
   ],
   "i": [
    "È **equivalente** all’originale.",
    "It is **equivalent** to the original."
   ]
  },
  {
   "t": [
    "L’inversa «se $Q$ allora $P$» è equivalente all’originale?",
    "Is the converse “if $Q$ then $P$” equivalent to the original?"
   ],
   "r": [
    "No",
    "No"
   ],
   "i": [
    "Tranello classico: «se piove la strada è bagnata» non implica il contrario.",
    "Classic trap: “if it rains the road is wet” doesn’t imply the converse."
   ]
  },
  {
   "t": [
    "Differenza tra assurdo e contronominale?",
    "Difference between contradiction and contrapositive?"
   ],
   "r": [
    "Assurdo: suppongo $P$ e $\\neg Q$ e trovo una contraddizione qualsiasi. Contronominale: da $\\neg Q$ arrivo a $\\neg P$",
    "Contradiction: assume $P$ and $\\neg Q$, reach any contradiction. Contrapositive: from $\\neg Q$ reach $\\neg P$"
   ],
   "i": [
    "La contronominale è un caso particolare dell’assurdo.",
    "The contrapositive is a special case of contradiction."
   ]
  },
  {
   "t": [
    "Dimostra per assurdo: non esiste un intero massimo.",
    "Prove by contradiction: there is no largest integer."
   ],
   "r": [
    "Se $M$ fosse il massimo, $M + 1 > M$: assurdo",
    "If $M$ were the largest, $M + 1 > M$: contradiction"
   ],
   "i": [
    "Costruisci un oggetto che viola l’ipotesi.",
    "Build an object that breaks the assumption."
   ]
  },
  {
   "t": [
    "Dimostra per assurdo: $\\log_2 3$ è irrazionale.",
    "Prove by contradiction: $\\log_2 3$ is irrational."
   ],
   "r": [
    "$2^{p/q} = 3 \\Rightarrow 2^p = 3^q$: pari = dispari",
    "$2^{p/q} = 3 \\Rightarrow 2^p = 3^q$: even = odd"
   ],
   "i": [
    "Eleva tutto alla $q$ per togliere la frazione dall’esponente.",
    "Raise to the power $q$ to clear the fraction in the exponent."
   ]
  },
  {
   "t": [
    "Cassetti: 13 persone. Almeno due nate nello stesso mese?",
    "Pigeonhole: 13 people. Must two share a birth month?"
   ],
   "r": [
    "Sì",
    "Yes"
   ],
   "i": [
    "**Principio dei cassetti**: se fossero tutte in mesi diversi servirebbero 13 mesi.",
    "**Pigeonhole principle**: all different would need 13 months."
   ]
  },
  {
   "t": [
    "Quanti calzini pescare al buio (rossi e blu) per averne due uguali?",
    "How many socks (red and blue) to grab in the dark to get a pair?"
   ],
   "r": "3",
   "i": [
    "Due colori = due cassetti: il terzo calzino ripete un colore.",
    "Two colours = two boxes: the third sock repeats one."
   ]
  },
  {
   "t": [
    "$a + b = 10$ con $a, b$ reali: almeno uno è $\\ge 5$?",
    "$a + b = 10$ with real $a, b$: is at least one $\\ge 5$?"
   ],
   "r": [
    "Sì: se entrambi $< 5$, $a + b < 10$",
    "Yes: if both $< 5$, $a + b < 10$"
   ],
   "i": [
    "La negazione di «almeno uno» è «tutti no».",
    "The negation of “at least one” is “none”."
   ]
  },
  {
   "t": [
    "Trova l’errore: «Suppongo $\\sqrt 2 = p/q$, con $p, q$ qualsiasi».",
    "Find the mistake: “Assume $\\sqrt 2 = p/q$ with any $p, q$”."
   ],
   "r": [
    "Serve $p/q$ ridotta ai minimi termini",
    "$p/q$ must be in lowest terms"
   ],
   "i": [
    "Senza quell’ipotesi non c’è contraddizione finale.",
    "Without that assumption there is no final contradiction."
   ]
  },
  {
   "t": [
    "$\\sqrt 2 = p/q \\Rightarrow p^2 = ?$",
    "$\\sqrt 2 = p/q \\Rightarrow p^2 = ?$"
   ],
   "r": "$2q^2$",
   "i": [
    "Eleva al quadrato e moltiplica per $q^2$.",
    "Square and multiply by $q^2$."
   ]
  },
  {
   "t": [
    "Da $p^2 = 2q^2$ e $p = 2k$, ricava $q^2$.",
    "From $p^2 = 2q^2$ and $p = 2k$, find $q^2$."
   ],
   "r": "$q^2 = 2k^2$",
   "i": [
    "$4k^2 = 2q^2$: dividi per 2. Quindi anche $q$ è pari.",
    "$4k^2 = 2q^2$: divide by 2. So $q$ is even too."
   ]
  },
  {
   "t": [
    "Dimostra per assurdo: $\\sqrt 3$ è irrazionale (idea).",
    "Prove by contradiction: $\\sqrt 3$ is irrational (idea)."
   ],
   "r": [
    "$p^2 = 3q^2$: $3 \\mid p$, poi $3 \\mid q$",
    "$p^2 = 3q^2$: $3 \\mid p$, then $3 \\mid q$"
   ],
   "i": [
    "Stessa struttura di $\\sqrt 2$, con 3 al posto di 2.",
    "Same structure as $\\sqrt 2$, with 3 instead of 2."
   ]
  },
  {
   "t": [
    "Lo stesso metodo prova che $\\sqrt 4$ è irrazionale?",
    "Does the same method prove $\\sqrt 4$ irrational?"
   ],
   "r": [
    "No: $3 \\mid p^2 \\Rightarrow 3 \\mid p$ vale per i primi, e 4 non è primo",
    "No: $3 \\mid p^2 \\Rightarrow 3 \\mid p$ holds for primes, and 4 isn’t prime"
   ],
   "i": [
    "Tranello: controlla dove usi l’ipotesi; $\\sqrt 4 = 2$.",
    "Trap: check where the hypothesis is used; $\\sqrt 4 = 2$."
   ]
  },
  {
   "t": [
    "$\\sqrt 2 + \\sqrt 3$ è razionale?",
    "Is $\\sqrt 2 + \\sqrt 3$ rational?"
   ],
   "r": [
    "No",
    "No"
   ],
   "i": [
    "Se $= r$, allora $\\sqrt 3 = r - \\sqrt 2$; elevando al quadrato $\\sqrt 2 = \\frac{r^2 - 1}{2r}$, razionale: assurdo.",
    "If $= r$, then $\\sqrt 3 = r - \\sqrt 2$; squaring, $\\sqrt 2 = \\frac{r^2 - 1}{2r}$, rational: contradiction."
   ]
  },
  {
   "t": [
    "Razionale + irrazionale: che cos’è?",
    "Rational + irrational: what is it?"
   ],
   "r": [
    "Irrazionale",
    "Irrational"
   ],
   "i": [
    "Se $q + x = r$, allora $x = r - q$ sarebbe razionale.",
    "If $q + x = r$, then $x = r - q$ would be rational."
   ]
  },
  {
   "t": [
    "Irrazionale + irrazionale è sempre irrazionale?",
    "Is irrational + irrational always irrational?"
   ],
   "r": [
    "No: $\\sqrt 2 + (-\\sqrt 2) = 0$",
    "No: $\\sqrt 2 + (-\\sqrt 2) = 0$"
   ],
   "i": [
    "Un controesempio smonta un «sempre».",
    "One counterexample breaks an “always”."
   ]
  },
  {
   "t": [
    "In una festa, ogni stretta di mano coinvolge 2 persone. Il numero di persone che stringono un numero dispari di mani può essere dispari?",
    "At a party, each handshake involves 2 people. Can the number of people shaking an odd number of hands be odd?"
   ],
   "r": [
    "No",
    "No"
   ],
   "i": [
    "La somma delle strette è $2 \\times$ (strette): pari. Se i «dispari» fossero in numero dispari, la somma sarebbe dispari.",
    "The sum of handshakes is $2 \\times$ (handshakes): even. An odd count of odd terms would make it odd."
   ]
  },
  {
   "t": [
    "Dimostrare per assurdo una tesi falsa: cosa succede?",
    "Proving a false claim by contradiction: what happens?"
   ],
   "r": [
    "Non si arriva a nessuna contraddizione",
    "No contradiction is reached"
   ],
   "i": [
    "Il metodo non inventa verità.",
    "The method doesn’t invent truths."
   ]
  },
  {
   "t": [
    "Trova l’errore: «Suppongo che $n$ sia pari; allora $n^2$ è pari. Quindi $n^2$ pari implica $n$ pari».",
    "Find the mistake: “Assume $n$ even; then $n^2$ even. So $n^2$ even implies $n$ even”."
   ],
   "r": [
    "Ha dimostrato l’inversa",
    "It proved the converse"
   ],
   "i": [
    "Tranello: hai dimostrato $P \\Rightarrow Q$, non $Q \\Rightarrow P$.",
    "Trap: you proved $P \\Rightarrow Q$, not $Q \\Rightarrow P$."
   ]
  },
  {
   "t": [
    "Perché l’assurdo funziona in logica classica?",
    "Why does contradiction work in classical logic?"
   ],
   "r": [
    "Per il terzo escluso: $P$ o $\\neg P$",
    "By the excluded middle: $P$ or $\\neg P$"
   ],
   "i": [
    "Se $\\neg P$ è impossibile resta solo $P$.",
    "If $\\neg P$ is impossible, only $P$ remains."
   ]
  }
 ],
 "problemi": [
  {
   "t": [
    "Dimostra che fra 5 punti in un quadrato di lato 2 ce ne sono due a distanza $\\le \\sqrt 2$.",
    "Show that among 5 points in a square of side 2, two are within $\\sqrt 2$."
   ],
   "r": [
    "Dividi in 4 quadrati di lato 1: due punti nello stesso, diagonale $\\sqrt 2$",
    "Split into 4 unit squares: two points share one, diagonal $\\sqrt 2$"
   ],
   "i": [
    "Cassetti geometrici.",
    "Geometric pigeonhole."
   ],
   "l": 2
  },
  {
   "t": [
    "Dimostra che non esistono interi $x, y$ con $x^2 - y^2 = 2$.",
    "Show there are no integers $x, y$ with $x^2 - y^2 = 2$."
   ],
   "r": [
    "$(x - y)(x + y) = 2$: i due fattori hanno la stessa parità, quindi il prodotto è dispari o multiplo di 4",
    "$(x - y)(x + y) = 2$: both factors have the same parity, so the product is odd or a multiple of 4"
   ],
   "i": [
    "$x - y$ e $x + y$ differiscono di $2y$.",
    "$x - y$ and $x + y$ differ by $2y$."
   ],
   "l": 3
  },
  {
   "t": [
    "Una scacchiera $8 \\times 8$ senza due angoli opposti si copre con domino $2 \\times 1$?",
    "Can an $8 \\times 8$ board missing two opposite corners be tiled by $2 \\times 1$ dominoes?"
   ],
   "r": [
    "No: restano 32 caselle di un colore e 30 dell’altro",
    "No: 32 squares of one colour remain and 30 of the other"
   ],
   "i": [
    "Ogni domino copre un bianco e un nero.",
    "Each domino covers one white and one black."
   ],
   "l": 3
  }
 ],
 "formulario": [
  {
   "f": "$\\neg \\forall x\\, P(x) \\equiv \\exists x\\, \\neg P(x)$",
   "d": [
    "Negare un «per ogni».",
    "Negating “for all”."
   ]
  },
  {
   "f": "$\\neg(P \\Rightarrow Q) \\equiv P \\wedge \\neg Q$",
   "d": [
    "Negare un’implicazione.",
    "Negating an implication."
   ]
  },
  {
   "f": "$(P \\Rightarrow Q) \\equiv (\\neg Q \\Rightarrow \\neg P)$",
   "d": [
    "Contronominale.",
    "Contrapositive."
   ]
  },
  {
   "f": [
    "$n + 1$ oggetti in $n$ cassetti $\\Rightarrow$ un cassetto ne ha almeno 2",
    "$n + 1$ objects in $n$ boxes $\\Rightarrow$ one box has at least 2"
   ],
   "d": [
    "Principio dei cassetti.",
    "Pigeonhole principle."
   ]
  }
 ],
 "casi": [
  {
   "titolo": [
    "$\\sqrt 2$ è irrazionale, passo per passo",
    "$\\sqrt 2$ is irrational, step by step"
   ],
   "testo": [
    "Ogni passaggio con la sua giustificazione.",
    "Every step with its justification."
   ],
   "passi": [
    {
     "p": [
      "Suppongo $\\sqrt 2 = \\frac pq$, frazione ridotta.",
      "Assume $\\sqrt 2 = \\frac pq$, in lowest terms."
     ],
     "perche": [
      "Negazione della tesi.",
      "Negation of the claim."
     ]
    },
    {
     "p": "$2 = \\frac{p^2}{q^2} \\Rightarrow p^2 = 2q^2$",
     "perche": [
      "Quadrato e prodotto in croce.",
      "Square and cross-multiply."
     ]
    },
    {
     "p": [
      "$p^2$ pari $\\Rightarrow p$ pari: $p = 2k$.",
      "$p^2$ even $\\Rightarrow p$ even: $p = 2k$."
     ],
     "perche": [
      "Esercizio 10.",
      "Exercise 10."
     ]
    },
    {
     "p": "$4k^2 = 2q^2 \\Rightarrow q^2 = 2k^2$",
     "perche": [
      "Sostituisco e divido per 2.",
      "Substitute and divide by 2."
     ]
    },
    {
     "p": [
      "$q$ pari: $p$ e $q$ hanno il fattore 2, ma la frazione era ridotta.",
      "$q$ even: $p$ and $q$ share 2, but the fraction was reduced."
     ],
     "perche": [
      "Contraddizione.",
      "Contradiction."
     ]
    }
   ],
   "risultato": [
    "$\\sqrt 2 \\notin \\mathbb{Q}$",
    "$\\sqrt 2 \\notin \\mathbb{Q}$"
   ]
  }
 ],
 "dimostrazioni": [
  {
   "titolo": [
    "I numeri primi sono infiniti (Euclide)",
    "There are infinitely many primes (Euclid)"
   ],
   "enunciato": [
    "Non esiste un elenco finito di tutti i primi.",
    "No finite list contains all primes."
   ],
   "tipo": [
    "per assurdo",
    "by contradiction"
   ],
   "passi": [
    [
     "Suppongo che i primi siano solo $p_1, \\ldots, p_k$.",
     "Assume the only primes are $p_1, \\ldots, p_k$."
    ],
    [
     "Pongo $N = p_1 \\cdots p_k + 1$. $N > 1$, quindi ha un fattore primo $p$.",
     "Let $N = p_1 \\cdots p_k + 1$. $N > 1$, so it has a prime factor $p$."
    ],
    [
     "$p$ è nell’elenco, quindi divide $p_1 \\cdots p_k$ e $N$: divide la differenza, cioè 1.",
     "$p$ is in the list, so it divides $p_1 \\cdots p_k$ and $N$: it divides their difference, 1."
    ],
    [
     "Nessun primo divide 1: contraddizione.",
     "No prime divides 1: contradiction."
    ]
   ]
  }
 ]
});
