// Scheda generata da una sorgente bilingue: testi originali.
import { bilingue } from '../../../lib/esercizi-bilingue';
export default bilingue({
 "esercizi": [
  {
   "t": [
    "Verifico «$n^2 + n + 41$ è primo» per $n = 0, \\ldots, 39$: è dimostrato?",
    "I check “$n^2 + n + 41$ is prime” for $n = 0, \\ldots, 39$: is it proved?"
   ],
   "r": [
    "No: per $n = 40$ vale $41^2$",
    "No: at $n = 40$ it equals $41^2$"
   ],
   "i": [
    "Tranello: **gli esempi non dimostrano** un «per ogni».",
    "Trap: **examples don’t prove** a “for all”."
   ]
  },
  {
   "t": [
    "Basta un esempio per smentire «ogni dispari è primo»?",
    "Is one example enough to refute “every odd number is prime”?"
   ],
   "r": [
    "Sì: 9",
    "Yes: 9"
   ],
   "i": [
    "Un **controesempio** basta a smentire un «per ogni».",
    "One **counterexample** refutes a “for all”."
   ]
  },
  {
   "t": [
    "Ipotesi e tesi di «se un triangolo è equilatero, ha gli angoli di 60°».",
    "Hypothesis and claim of “if a triangle is equilateral, its angles are 60°”."
   ],
   "r": [
    "Ipotesi: equilatero; tesi: angoli di 60°",
    "Hypothesis: equilateral; claim: 60° angles"
   ],
   "i": [
    "Prima di dimostrare, separa ciò che sai da ciò che vuoi.",
    "Before proving, separate what you know from what you want."
   ]
  },
  {
   "t": [
    "Dimostra: la somma di due pari è pari.",
    "Prove: the sum of two evens is even."
   ],
   "r": "$2a + 2b = 2(a + b)$",
   "i": [
    "**Diretta**: traduci «pari» in $2k$ e calcola.",
    "**Direct**: translate “even” into $2k$ and compute."
   ]
  },
  {
   "t": [
    "Dimostra: pari $\\times$ qualsiasi è pari.",
    "Prove: even $\\times$ anything is even."
   ],
   "r": "$2a \\cdot b = 2(ab)$",
   "i": [
    "Diretta.",
    "Direct."
   ]
  },
  {
   "t": [
    "Dimostra: dispari $\\times$ dispari è dispari.",
    "Prove: odd $\\times$ odd is odd."
   ],
   "r": "$(2a+1)(2b+1) = 2(2ab + a + b) + 1$",
   "i": [
    "Tranello: usa lettere **diverse** ($a$ e $b$), non lo stesso $k$: sarebbero due dispari uguali.",
    "Trap: use **different** letters ($a$, $b$), not the same $k$: that would make the two odds equal."
   ]
  },
  {
   "t": [
    "Dimostra: $n^2 + n$ è sempre pari.",
    "Prove: $n^2 + n$ is always even."
   ],
   "r": [
    "$n(n + 1)$: uno dei due è pari",
    "$n(n + 1)$: one of them is even"
   ],
   "i": [
    "**Per casi** ($n$ pari / dispari) o raccogliendo.",
    "**By cases** ($n$ even / odd) or by factoring."
   ]
  },
  {
   "t": [
    "Dimostra: $n^3 - n$ è multiplo di 6.",
    "Prove: $n^3 - n$ is a multiple of 6."
   ],
   "r": [
    "$(n - 1)n(n + 1)$: tre consecutivi",
    "$(n - 1)n(n + 1)$: three consecutive"
   ],
   "i": [
    "Fra tre consecutivi c’è un pari e un multiplo di 3.",
    "Among three consecutive numbers there is an even and a multiple of 3."
   ]
  },
  {
   "t": [
    "Dimostra per casi: $|xy| = |x||y|$. Quanti casi?",
    "Prove by cases: $|xy| = |x||y|$. How many cases?"
   ],
   "r": [
    "4 (segni di $x$ e $y$)",
    "4 (signs of $x$ and $y$)"
   ],
   "i": [
    "I casi devono coprire **tutte** le possibilità.",
    "Cases must cover **all** possibilities."
   ]
  },
  {
   "t": [
    "Ogni quadrato perfetto, diviso per 4, dà resto 0 o 1. Come?",
    "Every perfect square leaves remainder 0 or 1 mod 4. How?"
   ],
   "r": [
    "Casi: $(2k)^2 = 4k^2$; $(2k+1)^2 = 4(k^2 + k) + 1$",
    "Cases: $(2k)^2 = 4k^2$; $(2k+1)^2 = 4(k^2 + k) + 1$"
   ],
   "i": [
    "Per casi sulla parità.",
    "By cases on parity."
   ]
  },
  {
   "t": [
    "Induzione: quali due passi?",
    "Induction: which two steps?"
   ],
   "r": [
    "Base e passo induttivo",
    "Base case and inductive step"
   ],
   "i": [
    "Come i domino: cade il primo, e ognuno fa cadere il successivo.",
    "Like dominoes: the first falls, and each knocks the next."
   ]
  },
  {
   "t": [
    "Induzione: $1 + 2 + \\ldots + n = \\frac{n(n+1)}2$. Base?",
    "Induction: $1 + 2 + \\ldots + n = \\frac{n(n+1)}2$. Base case?"
   ],
   "r": [
    "$n = 1$: $1 = \\frac{1 \\cdot 2}{2}$",
    "$n = 1$: $1 = \\frac{1 \\cdot 2}{2}$"
   ],
   "i": [
    "Verifica sul primo valore.",
    "Check the first value."
   ]
  },
  {
   "t": [
    "Stessa formula: passo induttivo.",
    "Same formula: inductive step."
   ],
   "r": "$\\frac{n(n+1)}2 + (n + 1) = \\frac{(n+1)(n+2)}2$",
   "i": [
    "Raccogli $(n + 1)$: $(n + 1)\\left(\\frac n2 + 1\\right)$.",
    "Factor $(n + 1)$: $(n + 1)\\left(\\frac n2 + 1\\right)$."
   ]
  },
  {
   "t": [
    "Induzione: $1 + 3 + 5 + \\ldots + (2n - 1) = ?$",
    "Induction: $1 + 3 + 5 + \\ldots + (2n - 1) = ?$"
   ],
   "r": "$n^2$",
   "i": [
    "Passo: $n^2 + 2n + 1 = (n + 1)^2$.",
    "Step: $n^2 + 2n + 1 = (n + 1)^2$."
   ]
  },
  {
   "t": [
    "Induzione: $2^n > n$ per ogni $n \\ge 1$. Passo?",
    "Induction: $2^n > n$ for all $n \\ge 1$. Step?"
   ],
   "r": "$2^{n+1} = 2 \\cdot 2^n > 2n \\ge n + 1$",
   "i": [
    "Usa l’ipotesi induttiva, poi $n \\ge 1$.",
    "Use the inductive hypothesis, then $n \\ge 1$."
   ]
  },
  {
   "t": [
    "Per quali $n$ vale $2^n > n^2$?",
    "For which $n$ does $2^n > n^2$ hold?"
   ],
   "r": [
    "$n = 0, 1$ e $n \\ge 5$",
    "$n = 0, 1$ and $n \\ge 5$"
   ],
   "i": [
    "Tranello: la base dell’induzione può essere $n = 5$, non per forza 1.",
    "Trap: the base case may be $n = 5$, not necessarily 1."
   ]
  },
  {
   "t": [
    "Trova l’errore: «Tutti i cavalli hanno lo stesso colore: per $n$ cavalli, togli il primo e poi l’ultimo; i gruppi di $n - 1$ si sovrappongono».",
    "Find the mistake: “All horses are the same colour: for $n$ horses, remove the first then the last; the groups of $n - 1$ overlap”."
   ],
   "r": [
    "Da 1 a 2 cavalli i gruppi non si sovrappongono",
    "From 1 to 2 horses the groups don’t overlap"
   ],
   "i": [
    "Il passo induttivo deve valere per **ogni** $n$, anche il primo.",
    "The inductive step must work for **every** $n$, including the first."
   ]
  },
  {
   "t": [
    "Esistenza costruttiva: esiste un primo tra 20 e 30?",
    "Constructive existence: is there a prime between 20 and 30?"
   ],
   "r": [
    "Sì: 23",
    "Yes: 23"
   ],
   "i": [
    "Per mostrare che esiste, spesso basta **esibirlo**.",
    "To show it exists, it’s often enough to **exhibit** it."
   ]
  },
  {
   "t": [
    "Esistono $a, b$ irrazionali con $a^b$ razionale?",
    "Are there irrational $a, b$ with $a^b$ rational?"
   ],
   "r": [
    "Sì",
    "Yes"
   ],
   "i": [
    "Prova $\\sqrt2^{\\sqrt2}$: se è razionale hai finito; se no, $(\\sqrt2^{\\sqrt2})^{\\sqrt2} = 2$. Esistenza **non costruttiva**.",
    "Try $\\sqrt2^{\\sqrt2}$: if rational, done; if not, $(\\sqrt2^{\\sqrt2})^{\\sqrt2} = 2$. **Non-constructive** existence."
   ]
  },
  {
   "t": [
    "Unicità: come si dimostra che c’è **un solo** $x$ con $2x + 3 = 7$?",
    "Uniqueness: how do you show there is **only one** $x$ with $2x + 3 = 7$?"
   ],
   "r": [
    "Se $x_1$, $x_2$ la risolvono, $2x_1 = 2x_2$, quindi $x_1 = x_2$",
    "If $x_1$, $x_2$ solve it, $2x_1 = 2x_2$, so $x_1 = x_2$"
   ],
   "i": [
    "Supponi due soluzioni e mostra che coincidono.",
    "Assume two solutions and show they coincide."
   ]
  },
  {
   "t": [
    "«$P$ se e solo se $Q$»: quante dimostrazioni servono?",
    "“$P$ if and only if $Q$”: how many proofs are needed?"
   ],
   "r": [
    "Due: $P \\Rightarrow Q$ e $Q \\Rightarrow P$",
    "Two: $P \\Rightarrow Q$ and $Q \\Rightarrow P$"
   ],
   "i": [
    "Tranello: dimostrarne una sola è l’errore più comune.",
    "Trap: proving only one direction is the most common mistake."
   ]
  },
  {
   "t": [
    "$n$ pari $\\iff$ $n^2$ pari: dimostra le due frecce.",
    "$n$ even $\\iff$ $n^2$ even: prove both arrows."
   ],
   "r": [
    "$\\Rightarrow$ diretta; $\\Leftarrow$ contronominale",
    "$\\Rightarrow$ direct; $\\Leftarrow$ contrapositive"
   ],
   "i": [
    "Le due direzioni possono usare metodi diversi.",
    "The two directions can use different methods."
   ]
  },
  {
   "t": [
    "Quale metodo useresti? «Non esiste un razionale con quadrato 2».",
    "Which method would you use? “No rational squares to 2”."
   ],
   "r": [
    "Per assurdo",
    "Contradiction"
   ],
   "i": [
    "«Non esiste» invita a supporre che esista.",
    "“There is no” invites assuming there is one."
   ]
  },
  {
   "t": [
    "Quale metodo useresti? «Per ogni $n \\ge 1$, $3 \\mid 4^n - 1$».",
    "Which method would you use? “For all $n \\ge 1$, $3 \\mid 4^n - 1$”."
   ],
   "r": [
    "Induzione (o $4 \\equiv 1 \\pmod 3$)",
    "Induction (or $4 \\equiv 1 \\pmod 3$)"
   ],
   "i": [
    "Un «per ogni $n$» con una struttura ricorsiva.",
    "A “for all $n$” with recursive structure."
   ]
  },
  {
   "t": [
    "Quale metodo useresti? «Se $n^2$ è dispari, $n$ è dispari».",
    "Which method would you use? “If $n^2$ is odd, $n$ is odd”."
   ],
   "r": [
    "Contronominale",
    "Contrapositive"
   ],
   "i": [
    "Dalla tesi negata ($n$ pari) è facile.",
    "From the negated claim ($n$ even) it’s easy."
   ]
  },
  {
   "t": [
    "Quale metodo useresti? «$\\max(a, b) + \\min(a, b) = a + b$».",
    "Which method would you use? “$\\max(a, b) + \\min(a, b) = a + b$”."
   ],
   "r": [
    "Per casi ($a \\ge b$ o $a < b$)",
    "By cases ($a \\ge b$ or $a < b$)"
   ],
   "i": [
    "Le definizioni stesse sono a casi.",
    "The definitions themselves are by cases."
   ]
  },
  {
   "t": [
    "Nega: «per ogni $\\varepsilon > 0$ esiste $n$ tale che $\\frac1n < \\varepsilon$».",
    "Negate: “for every $\\varepsilon > 0$ there is $n$ with $\\frac1n < \\varepsilon$”."
   ],
   "r": [
    "Esiste $\\varepsilon > 0$ tale che per ogni $n$, $\\frac1n \\ge \\varepsilon$",
    "There is $\\varepsilon > 0$ such that for every $n$, $\\frac1n \\ge \\varepsilon$"
   ],
   "i": [
    "Si scambiano i quantificatori e si nega la parte finale.",
    "Swap the quantifiers and negate the final part."
   ]
  },
  {
   "t": [
    "Trova l’errore: «$a = b \\Rightarrow a^2 = ab \\Rightarrow a^2 - b^2 = ab - b^2 \\Rightarrow (a+b)(a-b) = b(a-b) \\Rightarrow a + b = b \\Rightarrow 2 = 1$».",
    "Find the mistake: “$a = b \\Rightarrow a^2 = ab \\Rightarrow a^2 - b^2 = ab - b^2 \\Rightarrow (a+b)(a-b) = b(a-b) \\Rightarrow a + b = b \\Rightarrow 2 = 1$”."
   ],
   "r": [
    "Divisione per $a - b = 0$",
    "Division by $a - b = 0$"
   ],
   "i": [
    "Tranello: prima di semplificare, chiediti se il fattore può essere zero.",
    "Trap: before cancelling, ask whether the factor can be zero."
   ]
  },
  {
   "t": [
    "Trova l’errore: «Voglio $x = 2$. Suppongo $x = 2$; allora $x^2 = 4$, vero. Quindi $x = 2$».",
    "Find the mistake: “I want $x = 2$. Assume $x = 2$; then $x^2 = 4$, true. So $x = 2$”."
   ],
   "r": [
    "Ha usato la tesi come ipotesi",
    "It assumed the claim"
   ],
   "i": [
    "**Petizione di principio**: partire dalla tesi e arrivare a qualcosa di vero non dimostra nulla.",
    "**Begging the question**: starting from the claim and reaching a truth proves nothing."
   ]
  },
  {
   "t": [
    "Che cosa chiude una dimostrazione?",
    "What closes a proof?"
   ],
   "r": [
    "□ o «c.v.d.» (come volevasi dimostrare)",
    "□ or “Q.E.D.”"
   ],
   "i": [
    "Segnala che la tesi è stata raggiunta.",
    "It signals the claim has been reached."
   ]
  }
 ],
 "problemi": [
  {
   "t": [
    "Dimostra per induzione: $1^2 + 2^2 + \\ldots + n^2 = \\frac{n(n+1)(2n+1)}6$.",
    "Prove by induction: $1^2 + 2^2 + \\ldots + n^2 = \\frac{n(n+1)(2n+1)}6$."
   ],
   "r": [
    "Passo: $\\frac{n(n+1)(2n+1) + 6(n+1)^2}{6} = \\frac{(n+1)(n+2)(2n+3)}6$",
    "Step: $\\frac{n(n+1)(2n+1) + 6(n+1)^2}{6} = \\frac{(n+1)(n+2)(2n+3)}6$"
   ],
   "i": [
    "Raccogli $(n + 1)$: resta $2n^2 + 7n + 6 = (n + 2)(2n + 3)$.",
    "Factor $(n + 1)$: $2n^2 + 7n + 6 = (n + 2)(2n + 3)$ remains."
   ],
   "l": 2
  },
  {
   "t": [
    "Dimostra che la somma delle cifre di un numero, modulo 9, è uguale al numero modulo 9 (3 cifre).",
    "Prove that a number’s digit sum equals the number mod 9 (3 digits)."
   ],
   "r": [
    "$100a + 10b + c = 99a + 9b + (a + b + c)$",
    "$100a + 10b + c = 99a + 9b + (a + b + c)$"
   ],
   "i": [
    "Diretta: scrivi il numero con il valore posizionale.",
    "Direct: write the number in place value."
   ],
   "l": 2
  },
  {
   "t": [
    "Dimostra che ogni intero $n \\ge 2$ è prodotto di primi.",
    "Prove that every integer $n \\ge 2$ is a product of primes."
   ],
   "r": [
    "Induzione forte: se $n$ non è primo, $n = ab$ con $a, b < n$",
    "Strong induction: if $n$ is not prime, $n = ab$ with $a, b < n$"
   ],
   "i": [
    "**Induzione forte**: si suppone vero per **tutti** i valori minori.",
    "**Strong induction**: assume it for **all** smaller values."
   ],
   "l": 3
  }
 ],
 "formulario": [
  {
   "f": [
    "diretta: ipotesi $\\to \\ldots \\to$ tesi",
    "direct: hypothesis $\\to \\ldots \\to$ claim"
   ],
   "d": [
    "Il percorso più semplice.",
    "The simplest route."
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
    "$P(1)$ e $P(n) \\Rightarrow P(n+1)$ $\\Rightarrow$ $\\forall n\\, P(n)$",
    "$P(1)$ and $P(n) \\Rightarrow P(n+1)$ $\\Rightarrow$ $\\forall n\\, P(n)$"
   ],
   "d": [
    "Induzione.",
    "Induction."
   ]
  },
  {
   "f": "$\\neg \\forall x\\, P \\equiv \\exists x\\, \\neg P$",
   "d": [
    "Un controesempio basta.",
    "One counterexample suffices."
   ]
  },
  {
   "f": [
    "pari: $2k$ · dispari: $2k + 1$",
    "even: $2k$ · odd: $2k + 1$"
   ],
   "d": [
    "Le traduzioni più usate.",
    "The most used translations."
   ]
  }
 ],
 "casi": [
  {
   "titolo": [
    "Induzione completa: somma dei primi $n$ dispari",
    "Full induction: sum of the first $n$ odd numbers"
   ],
   "testo": [
    "$1 + 3 + \\ldots + (2n - 1) = n^2$",
    "$1 + 3 + \\ldots + (2n - 1) = n^2$"
   ],
   "passi": [
    {
     "p": [
      "Base: $n = 1$, $1 = 1^2$.",
      "Base: $n = 1$, $1 = 1^2$."
     ],
     "perche": [
      "Verifico il primo caso.",
      "Check the first case."
     ]
    },
    {
     "p": [
      "Ipotesi: $1 + \\ldots + (2n - 1) = n^2$.",
      "Hypothesis: $1 + \\ldots + (2n - 1) = n^2$."
     ],
     "perche": [
      "Suppongo vero per $n$.",
      "Assume true for $n$."
     ]
    },
    {
     "p": "$1 + \\ldots + (2n - 1) + (2n + 1) = n^2 + 2n + 1$",
     "perche": [
      "Aggiungo il termine successivo e uso l’ipotesi.",
      "Add the next term and use the hypothesis."
     ]
    },
    {
     "p": "$= (n + 1)^2$",
     "perche": [
      "Quadrato di binomio.",
      "Square of a binomial."
     ]
    }
   ],
   "risultato": [
    "Vero per ogni $n \\ge 1$ □",
    "True for every $n \\ge 1$ □"
   ]
  }
 ],
 "dimostrazioni": [
  {
   "titolo": [
    "$\\sqrt 2^{\\sqrt 2}$: esistenza non costruttiva",
    "$\\sqrt 2^{\\sqrt 2}$: non-constructive existence"
   ],
   "enunciato": [
    "Esistono irrazionali $a, b$ con $a^b$ razionale.",
    "There exist irrationals $a, b$ with $a^b$ rational."
   ],
   "tipo": [
    "per casi, non costruttiva",
    "by cases, non-constructive"
   ],
   "passi": [
    [
     "Sia $x = \\sqrt2^{\\sqrt2}$. O $x$ è razionale, o no (terzo escluso).",
     "Let $x = \\sqrt2^{\\sqrt2}$. Either $x$ is rational or not (excluded middle)."
    ],
    [
     "Se è razionale: $a = b = \\sqrt 2$.",
     "If rational: $a = b = \\sqrt 2$."
    ],
    [
     "Se è irrazionale: $a = x$, $b = \\sqrt 2$, e $x^{\\sqrt 2} = \\sqrt2^{\\sqrt2 \\cdot \\sqrt2} = \\sqrt2^2 = 2$.",
     "If irrational: $a = x$, $b = \\sqrt 2$, and $x^{\\sqrt 2} = \\sqrt2^{\\sqrt2 \\cdot \\sqrt2} = \\sqrt2^2 = 2$."
    ],
    [
     "In entrambi i casi la coppia esiste, anche se non sappiamo quale sia.",
     "In both cases the pair exists, even if we don’t know which."
    ]
   ]
  }
 ]
});
