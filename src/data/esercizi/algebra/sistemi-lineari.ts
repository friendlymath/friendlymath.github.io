// Scheda generata da una sorgente bilingue: testi originali.
import { bilingue } from '../../../lib/esercizi-bilingue';
export default bilingue({
 "esercizi": [
  {
   "t": [
    "Verifica se $(2, 1)$ risolve $\\begin{cases} x + y = 3 \\\\ x - y = 1 \\end{cases}$",
    "Check whether $(2, 1)$ solves $\\begin{cases} x + y = 3 \\\\ x - y = 1 \\end{cases}$"
   ],
   "r": [
    "Sì",
    "Yes"
   ],
   "i": [
    "Una soluzione di un sistema deve soddisfare **tutte** le equazioni insieme.",
    "A solution of a system must satisfy **all** the equations at once."
   ]
  },
  {
   "t": [
    "Verifica se $(1, 2)$ risolve $\\begin{cases} x + y = 3 \\\\ x - y = 1 \\end{cases}$",
    "Check whether $(1, 2)$ solves $\\begin{cases} x + y = 3 \\\\ x - y = 1 \\end{cases}$"
   ],
   "r": [
    "No",
    "No"
   ],
   "s": [
    "$1 - 2 = -1 \\neq 1$",
    "$1 - 2 = -1 \\neq 1$"
   ],
   "i": [
    "Tranello: la coppia è **ordinata**: $(1, 2)$ vuol dire $x = 1$, $y = 2$, non il contrario.",
    "Trap: the pair is **ordered**: $(1, 2)$ means $x = 1$, $y = 2$, not the other way round."
   ]
  },
  {
   "t": [
    "Risolvi per sostituzione $\\begin{cases} y = 2x \\\\ x + y = 9 \\end{cases}$",
    "Solve by substitution $\\begin{cases} y = 2x \\\\ x + y = 9 \\end{cases}$"
   ],
   "r": "$(3, 6)$",
   "s": "$x + 2x = 9$",
   "i": [
    "**Sostituzione**: un’equazione dà già $y$; mettila nell’altra.",
    "**Substitution**: one equation already gives $y$; plug it into the other."
   ]
  },
  {
   "t": [
    "Risolvi $\\begin{cases} x = y + 1 \\\\ 2x + y = 8 \\end{cases}$",
    "Solve $\\begin{cases} x = y + 1 \\\\ 2x + y = 8 \\end{cases}$"
   ],
   "r": "$(3, 2)$",
   "s": "$2(y + 1) + y = 8$",
   "i": [
    "Quando sostituisci, metti l’espressione **tra parentesi**.",
    "When you substitute, put the expression **in brackets**."
   ]
  },
  {
   "t": [
    "Risolvi $\\begin{cases} x + y = 10 \\\\ x - y = 4 \\end{cases}$",
    "Solve $\\begin{cases} x + y = 10 \\\\ x - y = 4 \\end{cases}$"
   ],
   "r": "$(7, 3)$",
   "s": [
    "sommo: $2x = 14$",
    "add: $2x = 14$"
   ],
   "i": [
    "**Riduzione**: sommando le equazioni, $y$ e $-y$ si annullano.",
    "**Elimination**: adding the equations, $y$ and $-y$ cancel."
   ]
  },
  {
   "t": [
    "Risolvi $\\begin{cases} 2x + y = 7 \\\\ 2x - 3y = -1 \\end{cases}$",
    "Solve $\\begin{cases} 2x + y = 7 \\\\ 2x - 3y = -1 \\end{cases}$"
   ],
   "r": [
    "$(2{,}5;\\ 2)$",
    "$(2.5;\\ 2)$"
   ],
   "s": [
    "sottraggo: $4y = 8$",
    "subtract: $4y = 8$"
   ],
   "i": [
    "Tranello: sottraendo un’equazione, cambiano segno **tutti** i suoi termini, anche il termine noto.",
    "Trap: subtracting an equation changes the sign of **all** its terms, the constant too."
   ]
  },
  {
   "t": [
    "Risolvi $\\begin{cases} 3x + 2y = 12 \\\\ x - y = -1 \\end{cases}$",
    "Solve $\\begin{cases} 3x + 2y = 12 \\\\ x - y = -1 \\end{cases}$"
   ],
   "r": "$(2, 3)$",
   "s": [
    "seconda $\\times 2$: $2x - 2y = -2$, poi sommo",
    "second $\\times 2$: $2x - 2y = -2$, then add"
   ],
   "i": [
    "Moltiplica un’equazione per un numero così che un’incognita abbia coefficienti **opposti**.",
    "Multiply an equation by a number so one unknown has **opposite** coefficients."
   ]
  },
  {
   "t": [
    "Risolvi $\\begin{cases} 2x + 3y = 13 \\\\ 3x - 2y = 0 \\end{cases}$",
    "Solve $\\begin{cases} 2x + 3y = 13 \\\\ 3x - 2y = 0 \\end{cases}$"
   ],
   "r": "$(2, 3)$",
   "s": [
    "$\\times 2$ e $\\times 3$, poi sommo",
    "$\\times 2$ and $\\times 3$, then add"
   ],
   "i": [
    "Se nessun coefficiente va bene, moltiplica **entrambe** le equazioni (come per il mcm).",
    "If no coefficient fits, multiply **both** equations (as for the LCM)."
   ]
  },
  {
   "t": [
    "Risolvi $\\begin{cases} x + y = 2 \\\\ x + y = 5 \\end{cases}$",
    "Solve $\\begin{cases} x + y = 2 \\\\ x + y = 5 \\end{cases}$"
   ],
   "r": [
    "Impossibile",
    "Inconsistent (no solution)"
   ],
   "i": [
    "Stessa somma che vale 2 e 5: contraddizione. Sono due **rette parallele**.",
    "The same sum equal to 2 and 5: contradiction. They are two **parallel lines**."
   ]
  },
  {
   "t": [
    "Risolvi $\\begin{cases} x - 2y = 3 \\\\ 2x - 4y = 6 \\end{cases}$",
    "Solve $\\begin{cases} x - 2y = 3 \\\\ 2x - 4y = 6 \\end{cases}$"
   ],
   "r": [
    "Indeterminato: infinite soluzioni",
    "Dependent: infinitely many solutions"
   ],
   "s": [
    "la seconda è la prima $\\times 2$",
    "the second is the first $\\times 2$"
   ],
   "i": [
    "Due equazioni equivalenti descrivono la **stessa retta**: ogni suo punto è soluzione.",
    "Two equivalent equations describe the **same line**: each of its points is a solution."
   ]
  },
  {
   "t": [
    "Senza risolverlo, quante soluzioni ha $\\begin{cases} 3x + y = 1 \\\\ 6x + 2y = 5 \\end{cases}$",
    "Without solving, how many solutions does this have: $\\begin{cases} 3x + y = 1 \\\\ 6x + 2y = 5 \\end{cases}$"
   ],
   "r": [
    "Nessuna",
    "None"
   ],
   "s": "$\\dfrac{3}{6} = \\dfrac{1}{2} \\neq \\dfrac{1}{5}$",
   "i": [
    "Coefficienti **proporzionali** ma termini noti no: rette parallele distinte.",
    "Coefficients **proportional** but constants not: distinct parallel lines."
   ]
  },
  {
   "t": [
    "Risolvi $\\begin{cases} y = 3x - 1 \\\\ y = -x + 7 \\end{cases}$",
    "Solve $\\begin{cases} y = 3x - 1 \\\\ y = -x + 7 \\end{cases}$"
   ],
   "r": "$(2, 5)$",
   "s": "$3x - 1 = -x + 7$",
   "i": [
    "**Confronto**: se entrambe danno $y$, uguagliale.",
    "**Comparison**: if both give $y$, set them equal."
   ]
  },
  {
   "t": [
    "Risolvi $\\begin{cases} \\dfrac{x}{2} + y = 4 \\\\ x - \\dfrac{y}{3} = 1 \\end{cases}$",
    "Solve $\\begin{cases} \\dfrac{x}{2} + y = 4 \\\\ x - \\dfrac{y}{3} = 1 \\end{cases}$"
   ],
   "r": "$(2, 3)$",
   "s": [
    "$x + 2y = 8$ e $3x - y = 3$",
    "$x + 2y = 8$ and $3x - y = 3$"
   ],
   "i": [
    "Prima togli i denominatori da ogni equazione, poi risolvi.",
    "Clear the denominators in each equation first, then solve."
   ]
  },
  {
   "t": [
    "Risolvi $\\begin{cases} 2(x - 1) = y \\\\ 3x - (y + 1) = 2 \\end{cases}$",
    "Solve $\\begin{cases} 2(x - 1) = y \\\\ 3x - (y + 1) = 2 \\end{cases}$"
   ],
   "r": "$(1, 0)$",
   "s": [
    "$y = 2x - 2$; $3x - 2x + 2 - 1 = 2$",
    "$y = 2x - 2$; $3x - 2x + 2 - 1 = 2$"
   ],
   "i": [
    "Tranello: $-(y + 1)$ con $y = 2x - 2$ diventa $-(2x - 1) = -2x + 1$.",
    "Trap: $-(y + 1)$ with $y = 2x - 2$ becomes $-(2x - 1) = -2x + 1$."
   ]
  },
  {
   "t": [
    "Risolvi $\\begin{cases} 0{,}2x + 0{,}5y = 1{,}6 \\\\ x - y = 1 \\end{cases}$",
    "Solve $\\begin{cases} 0.2x + 0.5y = 1.6 \\\\ x - y = 1 \\end{cases}$"
   ],
   "r": "$(3, 2)$",
   "s": [
    "$\\times 10$: $2x + 5y = 16$",
    "$\\times 10$: $2x + 5y = 16$"
   ],
   "i": [
    "Con i decimali, moltiplica per 10 o 100 per lavorare con interi.",
    "With decimals, multiply by 10 or 100 to work with integers."
   ]
  },
  {
   "t": [
    "Risolvi con Cramer $\\begin{cases} 2x + y = 5 \\\\ x - y = 1 \\end{cases}$",
    "Solve with Cramer’s rule $\\begin{cases} 2x + y = 5 \\\\ x - y = 1 \\end{cases}$"
   ],
   "r": "$(2, 1)$",
   "s": "$D = -3$, $D_x = -6$, $D_y = -3$",
   "i": [
    "**Regola di Cramer**: $x = \\frac{D_x}{D}$, $y = \\frac{D_y}{D}$, dove $D_x$ ha la colonna dei termini noti al posto di quella di $x$.",
    "**Cramer’s rule**: $x = \\frac{D_x}{D}$, $y = \\frac{D_y}{D}$, where $D_x$ has the constants column in place of the $x$ column."
   ]
  },
  {
   "t": [
    "Calcola il determinante $D$ di $\\begin{cases} x + 2y = 3 \\\\ 2x + 4y = 5 \\end{cases}$",
    "Compute the determinant $D$ of $\\begin{cases} x + 2y = 3 \\\\ 2x + 4y = 5 \\end{cases}$"
   ],
   "r": [
    "$D = 0$: niente soluzione unica",
    "$D = 0$: no unique solution"
   ],
   "s": "$1 \\cdot 4 - 2 \\cdot 2$",
   "i": [
    "Se $D = 0$ il sistema è impossibile o indeterminato: Cramer non si applica.",
    "If $D = 0$ the system is inconsistent or dependent: Cramer doesn’t apply."
   ]
  },
  {
   "t": [
    "Risolvi $\\begin{cases} \\dfrac{1}{x} + \\dfrac{1}{y} = 5 \\\\ \\dfrac{1}{x} - \\dfrac{1}{y} = 1 \\end{cases}$",
    "Solve $\\begin{cases} \\dfrac{1}{x} + \\dfrac{1}{y} = 5 \\\\ \\dfrac{1}{x} - \\dfrac{1}{y} = 1 \\end{cases}$"
   ],
   "r": [
    "$x = \\dfrac{1}{3}$, $y = \\dfrac{1}{2}$",
    "$x = \\dfrac{1}{3}$, $y = \\dfrac{1}{2}$"
   ],
   "s": [
    "pongo $u = \\frac{1}{x}$, $v = \\frac{1}{y}$: $u = 3$, $v = 2$",
    "let $u = \\frac{1}{x}$, $v = \\frac{1}{y}$: $u = 3$, $v = 2$"
   ],
   "i": [
    "**Cambio di variabile**: se le incognite compaiono sempre nella stessa forma, rinominala. Poi elevare $u = 3$ alla $-1$ dà la frazione $x = \\frac13$.",
    "**Change of variable**: if the unknowns always appear in the same form, rename it. Then raising $u = 3$ to the $-1$ gives the fraction $x = \\frac13$."
   ]
  },
  {
   "t": [
    "Risolvi il sistema a tre incognite: $x + y + z = 6$, $y + z = 5$, $z = 2$.",
    "Solve the three-unknown system: $x + y + z = 6$, $y + z = 5$, $z = 2$."
   ],
   "r": "$(1, 3, 2)$",
   "i": [
    "Sistema **a scala**: parti dall’ultima e risali.",
    "**Triangular** system: start from the last and work back up."
   ]
  },
  {
   "t": [
    "Risolvi: $x + y = 5$, $y + z = 7$, $x + z = 6$.",
    "Solve: $x + y = 5$, $y + z = 7$, $x + z = 6$."
   ],
   "r": "$(2, 3, 4)$",
   "s": [
    "sommo tutto: $2(x + y + z) = 18$",
    "add all: $2(x + y + z) = 18$"
   ],
   "i": [
    "Con la simmetria, sommare tutte le equazioni dà subito $x + y + z$.",
    "With symmetry, adding all equations gives $x + y + z$ at once."
   ]
  },
  {
   "t": [
    "Per quale $k$ il sistema $x + ky = 1$, $2x + 4y = 3$ è impossibile?",
    "For which $k$ is the system $x + ky = 1$, $2x + 4y = 3$ inconsistent?"
   ],
   "r": "$k = 2$",
   "s": [
    "$D = 4 - 2k = 0$; e $\\frac12 \\neq \\frac13$",
    "$D = 4 - 2k = 0$; and $\\frac12 \\neq \\frac13$"
   ],
   "i": [
    "Prima trova quando $D = 0$, poi controlla se i termini noti rompono la proporzionalità.",
    "First find when $D = 0$, then check whether the constants break the proportion."
   ]
  },
  {
   "t": [
    "Trova la retta $y = mx + q$ per $(1, 3)$ e $(3, 7)$.",
    "Find the line $y = mx + q$ through $(1, 3)$ and $(3, 7)$."
   ],
   "r": "$y = 2x + 1$",
   "s": [
    "sistema $m + q = 3$, $3m + q = 7$",
    "system $m + q = 3$, $3m + q = 7$"
   ],
   "i": [
    "Ogni punto dà un’equazione nelle incognite $m$ e $q$.",
    "Each point gives an equation in the unknowns $m$ and $q$."
   ]
  },
  {
   "t": [
    "Trova la parabola $y = ax^2 + b$ per $(1, 5)$ e $(2, 11)$.",
    "Find the parabola $y = ax^2 + b$ through $(1, 5)$ and $(2, 11)$."
   ],
   "r": "$y = 2x^2 + 3$",
   "s": "$a + b = 5$, $4a + b = 11$",
   "i": [
    "Le incognite sono $a$ e $b$: il sistema è lineare in loro anche se c’è $x^2$.",
    "The unknowns are $a$ and $b$: the system is linear in them even though $x^2$ appears."
   ]
  },
  {
   "t": [
    "Dove si incontrano le rette $y = x + 1$ e $y = 2x - 3$?",
    "Where do the lines $y = x + 1$ and $y = 2x - 3$ meet?"
   ],
   "r": "$(4, 5)$",
   "i": [
    "Risolvere un sistema di due equazioni = trovare l’**intersezione** di due rette.",
    "Solving a two-equation system = finding the **intersection** of two lines."
   ]
  },
  {
   "t": [
    "Trova l’errore: da $x + y = 5$ e $x - y = 1$, «sottraggo e ottengo $2y = 6$».",
    "Find the mistake: from $x + y = 5$ and $x - y = 1$, “I subtract and get $2y = 6$”."
   ],
   "r": [
    "$2y = 4$, quindi $y = 2$",
    "$2y = 4$, so $y = 2$"
   ],
   "s": "$y - (-y) = 2y$, $5 - 1 = 4$",
   "i": [
    "Il termine noto si sottrae anche lui. Verifica sempre la soluzione nelle equazioni di partenza.",
    "The constant gets subtracted too. Always check the solution in the original equations."
   ]
  },
  {
   "t": [
    "Un sistema di 2 equazioni lineari in 2 incognite può avere esattamente 2 soluzioni?",
    "Can a system of 2 linear equations in 2 unknowns have exactly 2 solutions?"
   ],
   "r": [
    "No: 0, 1 o infinite",
    "No: 0, 1 or infinitely many"
   ],
   "i": [
    "Due rette o si incontrano in un punto, o sono parallele, o coincidono.",
    "Two lines either meet at one point, are parallel, or coincide."
   ]
  },
  {
   "t": [
    "Risolvi $\\begin{cases} x + y = 2a \\\\ x - y = 2b \\end{cases}$",
    "Solve $\\begin{cases} x + y = 2a \\\\ x - y = 2b \\end{cases}$"
   ],
   "r": "$(a + b,\\ a - b)$",
   "i": [
    "Le lettere $a, b$ sono **parametri**: trattale come numeri noti.",
    "The letters $a, b$ are **parameters**: treat them as known numbers."
   ]
  },
  {
   "t": [
    "Risolvi $\\begin{cases} 3x - 2y = 4 \\\\ -6x + 4y = -8 \\end{cases}$",
    "Solve $\\begin{cases} 3x - 2y = 4 \\\\ -6x + 4y = -8 \\end{cases}$"
   ],
   "r": [
    "Indeterminato",
    "Dependent"
   ],
   "s": [
    "la seconda è la prima $\\times (-2)$",
    "the second is the first $\\times (-2)$"
   ],
   "i": [
    "Tranello: anche se i segni sono tutti diversi, le equazioni sono proporzionali.",
    "Trap: even though all signs differ, the equations are proportional."
   ]
  },
  {
   "t": [
    "Risolvi $\\begin{cases} x + 2y = 0 \\\\ 3x - y = 0 \\end{cases}$",
    "Solve $\\begin{cases} x + 2y = 0 \\\\ 3x - y = 0 \\end{cases}$"
   ],
   "r": "$(0, 0)$",
   "i": [
    "Un sistema **omogeneo** (termini noti nulli) ha sempre la soluzione $(0, 0)$; con $D \\neq 0$ è l’unica.",
    "A **homogeneous** system (zero constants) always has $(0, 0)$; with $D \\neq 0$ it’s the only one."
   ]
  },
  {
   "t": [
    "Quale numero, sommato a numeratore e denominatore di $\\frac{3}{5}$, dà $\\frac{2}{3}$?",
    "Which number, added to the numerator and denominator of $\\frac{3}{5}$, gives $\\frac{2}{3}$?"
   ],
   "r": "$1$",
   "s": "$\\dfrac{3 + n}{5 + n} = \\dfrac{2}{3}$",
   "i": [
    "Una sola incognita può bastare: non serve sempre un sistema.",
    "One unknown may be enough: you don’t always need a system."
   ]
  }
 ],
 "problemi": [
  {
   "t": [
    "Al cinema 2 adulti e 3 bambini spendono 31 €; 1 adulto e 2 bambini 18 €. Quanto costano i biglietti?",
    "At the cinema 2 adults and 3 children pay €31; 1 adult and 2 children pay €18. What do the tickets cost?"
   ],
   "r": [
    "adulto 8 €, bambino 5 €",
    "adult €8, child €5"
   ],
   "s": "$2a + 3b = 31$, $a + 2b = 18$",
   "i": [
    "Due incognite, due informazioni indipendenti: un sistema.",
    "Two unknowns, two independent pieces of information: a system."
   ],
   "l": 1
  },
  {
   "t": [
    "In un recinto ci sono galline e conigli: 20 teste e 56 zampe. Quanti sono?",
    "A pen has hens and rabbits: 20 heads and 56 legs. How many of each?"
   ],
   "r": [
    "12 galline e 8 conigli",
    "12 hens and 8 rabbits"
   ],
   "s": "$g + c = 20$, $2g + 4c = 56$",
   "i": [
    "Problema classico: già nei testi cinesi antichi si risolveva così.",
    "A classic problem, solved this way already in ancient Chinese texts."
   ],
   "l": 2
  },
  {
   "t": [
    "Mescoli una soluzione al 10% e una al 40% per ottenere 30 litri al 20%. Quanti litri di ciascuna?",
    "You mix a 10% and a 40% solution to get 30 litres at 20%. How many litres of each?"
   ],
   "r": [
    "20 L al 10% e 10 L al 40%",
    "20 L at 10% and 10 L at 40%"
   ],
   "s": [
    "$a + b = 30$, $0{,}1a + 0{,}4b = 6$",
    "$a + b = 30$, $0.1a + 0.4b = 6$"
   ],
   "i": [
    "Un’equazione per il volume, una per la sostanza.",
    "One equation for volume, one for the substance."
   ],
   "l": 2
  },
  {
   "t": [
    "Una barca fa 24 km in 2 h a favore di corrente e in 3 h contro. Velocità della barca e della corrente?",
    "A boat goes 24 km in 2 h downstream and in 3 h upstream. Speed of boat and current?"
   ],
   "r": [
    "barca 10 km/h, corrente 2 km/h",
    "boat 10 km/h, current 2 km/h"
   ],
   "s": "$b + c = 12$, $b - c = 8$",
   "i": [
    "Le velocità si sommano o si sottraggono: riduzione immediata.",
    "Speeds add or subtract: instant elimination."
   ],
   "l": 3
  }
 ],
 "formulario": [
  {
   "f": [
    "sostituzione · confronto · riduzione",
    "substitution · comparison · elimination"
   ],
   "d": [
    "I tre metodi algebrici.",
    "The three algebraic methods."
   ]
  },
  {
   "f": "$D = a_1 b_2 - a_2 b_1$",
   "d": [
    "Determinante dei coefficienti.",
    "Determinant of the coefficients."
   ]
  },
  {
   "f": "$x = \\dfrac{D_x}{D}$ · $y = \\dfrac{D_y}{D}$",
   "d": [
    "Regola di Cramer, se $D \\neq 0$.",
    "Cramer’s rule, if $D \\neq 0$."
   ]
  },
  {
   "f": "$\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} \\neq \\dfrac{c_1}{c_2}$",
   "d": [
    "Sistema impossibile (rette parallele).",
    "Inconsistent system (parallel lines)."
   ]
  },
  {
   "f": "$\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}$",
   "d": [
    "Sistema indeterminato (rette coincidenti).",
    "Dependent system (same line)."
   ]
  }
 ],
 "casi": [
  {
   "titolo": [
    "Lo stesso sistema con due metodi",
    "The same system with two methods"
   ],
   "testo": "$\\begin{cases} 3x - 2y = 1 \\\\ 5x + 4y = 31 \\end{cases}$",
   "passi": [
    {
     "p": [
      "**Riduzione**: moltiplico la prima per 2: $6x - 4y = 2$.",
      "**Elimination**: multiply the first by 2: $6x - 4y = 2$."
     ],
     "perche": [
      "Così $y$ ha coefficienti opposti.",
      "Now $y$ has opposite coefficients."
     ]
    },
    {
     "p": [
      "Sommo: $11x = 33$, quindi $x = 3$.",
      "Add: $11x = 33$, so $x = 3$."
     ]
    },
    {
     "p": [
      "Sostituisco nella prima: $9 - 2y = 1$, quindi $y = 4$.",
      "Substitute in the first: $9 - 2y = 1$, so $y = 4$."
     ]
    },
    {
     "p": [
      "**Cramer**: $D = 3 \\cdot 4 - 5 \\cdot (-2) = 22$; $D_x = 1 \\cdot 4 - 31 \\cdot (-2) = 66$; $D_y = 3 \\cdot 31 - 5 \\cdot 1 = 88$.",
      "**Cramer**: $D = 3 \\cdot 4 - 5 \\cdot (-2) = 22$; $D_x = 1 \\cdot 4 - 31 \\cdot (-2) = 66$; $D_y = 3 \\cdot 31 - 5 \\cdot 1 = 88$."
     ],
     "perche": [
      "Stesso risultato: $66 / 22 = 3$, $88 / 22 = 4$.",
      "Same result: $66 / 22 = 3$, $88 / 22 = 4$."
     ]
    },
    {
     "p": [
      "Verifica: $9 - 8 = 1$ ✔, $15 + 16 = 31$ ✔",
      "Check: $9 - 8 = 1$ ✔, $15 + 16 = 31$ ✔"
     ]
    }
   ],
   "risultato": "$(3, 4)$"
  }
 ],
 "dimostrazioni": [
  {
   "titolo": [
    "Perché la riduzione funziona",
    "Why elimination works"
   ],
   "enunciato": [
    "Se $(x_0, y_0)$ risolve $A = B$ e $C = D$, risolve anche $A + kC = B + kD$ per ogni $k$.",
    "If $(x_0, y_0)$ solves $A = B$ and $C = D$, it also solves $A + kC = B + kD$ for every $k$."
   ],
   "tipo": [
    "diretta",
    "direct"
   ],
   "passi": [
    [
     "In $(x_0, y_0)$ i numeri $A$ e $B$ sono uguali, e così $C$ e $D$.",
     "At $(x_0, y_0)$ the numbers $A$ and $B$ are equal, and so are $C$ and $D$."
    ],
    [
     "Moltiplicando uguali per lo stesso $k$ restano uguali: $kC = kD$.",
     "Multiplying equals by the same $k$ keeps them equal: $kC = kD$."
    ],
    [
     "Sommando uguali a uguali si ottengono uguali: $A + kC = B + kD$.",
     "Adding equals to equals gives equals: $A + kC = B + kD$."
    ],
    [
     "Viceversa, con $k \\neq 0$ si torna indietro: il nuovo sistema ha **le stesse** soluzioni.",
     "Conversely, with $k \\neq 0$ you can go back: the new system has **the same** solutions."
    ]
   ]
  }
 ]
});
