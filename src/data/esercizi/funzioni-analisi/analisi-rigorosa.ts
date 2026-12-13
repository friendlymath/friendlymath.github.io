// Scheda generata da una sorgente bilingue: testi originali.
import { bilingue } from '../../../lib/esercizi-bilingue';
export default bilingue({
 "esercizi": [
  {
   "t": [
    "Per $\\lim_{x \\to 2} (3x) = 6$, trova $\\delta$ in funzione di $\\varepsilon$",
    "For $\\lim_{x \\to 2} (3x) = 6$, find $\\delta$ in terms of $\\varepsilon$"
   ],
   "r": "$\\delta = \\frac{\\varepsilon}{3}$",
   "i": [
    "Parti da $|f(x) - L| < \\varepsilon$ e ricava una condizione su $|x - c|$.",
    "Start from $|f(x) - L| < \\varepsilon$ and derive a condition on $|x - c|$."
   ],
   "l": 2
  },
  {
   "t": [
    "Per $\\lim_{x \\to 1} (4x - 1) = 3$, trova $\\delta$ in funzione di $\\varepsilon$",
    "For $\\lim_{x \\to 1} (4x - 1) = 3$, find $\\delta$ in terms of $\\varepsilon$"
   ],
   "r": "$\\delta = \\frac{\\varepsilon}{4}$",
   "i": [
    "Parti da $|f(x) - L| < \\varepsilon$ e ricava una condizione su $|x - c|$.",
    "Start from $|f(x) - L| < \\varepsilon$ and derive a condition on $|x - c|$."
   ],
   "l": 2
  },
  {
   "t": [
    "Per $\\lim_{x \\to 0} (-2x + 5) = 5$, trova $\\delta$ in funzione di $\\varepsilon$",
    "For $\\lim_{x \\to 0} (-2x + 5) = 5$, find $\\delta$ in terms of $\\varepsilon$"
   ],
   "r": "$\\delta = \\frac{\\varepsilon}{2}$",
   "i": [
    "Parti da $|f(x) - L| < \\varepsilon$ e ricava una condizione su $|x - c|$.",
    "Start from $|f(x) - L| < \\varepsilon$ and derive a condition on $|x - c|$."
   ],
   "l": 2
  },
  {
   "t": [
    "Per $\\lim_{x \\to -1} (7x + 2) = -5$, trova $\\delta$ in funzione di $\\varepsilon$",
    "For $\\lim_{x \\to -1} (7x + 2) = -5$, find $\\delta$ in terms of $\\varepsilon$"
   ],
   "r": "$\\delta = \\frac{\\varepsilon}{7}$",
   "i": [
    "Parti da $|f(x) - L| < \\varepsilon$ e ricava una condizione su $|x - c|$.",
    "Start from $|f(x) - L| < \\varepsilon$ and derive a condition on $|x - c|$."
   ],
   "l": 2
  },
  {
   "t": [
    "Per $\\lim_{x \\to 4} (\\frac{1}{2}x + 1) = 3$, trova $\\delta$ in funzione di $\\varepsilon$",
    "For $\\lim_{x \\to 4} (\\frac{1}{2}x + 1) = 3$, find $\\delta$ in terms of $\\varepsilon$"
   ],
   "r": "$\\delta = 2\\varepsilon$",
   "i": [
    "Parti da $|f(x) - L| < \\varepsilon$ e ricava una condizione su $|x - c|$.",
    "Start from $|f(x) - L| < \\varepsilon$ and derive a condition on $|x - c|$."
   ],
   "l": 2
  },
  {
   "t": [
    "Per $\\lim_{x \\to 3} (2x + 1) = 7$ e $\\varepsilon = 0{,}1$, il più grande $\\delta$ che funziona",
    "For $\\lim_{x \\to 3} (2x + 1) = 7$ and $\\varepsilon = 0.1$, the largest $\\delta$ that works"
   ],
   "r": [
    "$\\delta = 0{,}05$",
    "$\\delta = 0.05$"
   ],
   "i": [
    "$2|x - 3| < 0{,}1$.",
    "$2|x - 3| < 0.1$."
   ],
   "l": 1
  },
  {
   "t": [
    "$a_n = \\frac1n$, $\\varepsilon = 0{,}1$: da quale $N$ in poi $|a_n| < \\varepsilon$?",
    "$a_n = \\frac1n$, $\\varepsilon = 0.1$: from which $N$ on is $|a_n| < \\varepsilon$?"
   ],
   "r": "$N = 10$ ($n > 10$)",
   "i": [
    "$\\frac1n < \\varepsilon \\iff n > \\frac1\\varepsilon$.",
    "$\\frac1n < \\varepsilon \\iff n > \\frac1\\varepsilon$."
   ],
   "l": 1
  },
  {
   "t": [
    "$a_n = \\frac1n$, $\\varepsilon = 0{,}001$: da quale $N$ in poi $|a_n| < \\varepsilon$?",
    "$a_n = \\frac1n$, $\\varepsilon = 0.001$: from which $N$ on is $|a_n| < \\varepsilon$?"
   ],
   "r": "$N = 1000$ ($n > 1000$)",
   "i": [
    "$\\frac1n < \\varepsilon \\iff n > \\frac1\\varepsilon$.",
    "$\\frac1n < \\varepsilon \\iff n > \\frac1\\varepsilon$."
   ],
   "l": 1
  },
  {
   "t": [
    "$a_n = \\frac{1}{n^2}$, $\\varepsilon = 0{,}0001$: quale $N$ basta?",
    "$a_n = \\frac{1}{n^2}$, $\\varepsilon = 0.0001$: which $N$ is enough?"
   ],
   "r": "$N = 100$",
   "i": [
    "$n^2 > 10\\,000$.",
    "$n^2 > 10\\,000$."
   ],
   "l": 2
  },
  {
   "t": [
    "$a_n = \\frac{n}{n+1}$: limite e $N$ per $\\varepsilon = 0{,}01$",
    "$a_n = \\frac{n}{n+1}$: limit and $N$ for $\\varepsilon = 0.01$"
   ],
   "r": [
    "$L = 1$; $N = 99$",
    "$L = 1$; $N = 99$"
   ],
   "i": [
    "$|a_n - 1| = \\frac{1}{n+1}$.",
    "$|a_n - 1| = \\frac{1}{n+1}$."
   ],
   "l": 3
  },
  {
   "t": [
    "Scrivi la negazione di «$\\lim_{x \\to c} f(x) = L$»",
    "Write the negation of \"$\\lim_{x \\to c} f(x) = L$\""
   ],
   "r": [
    "Esiste $\\varepsilon > 0$ tale che per ogni $\\delta > 0$ c’è un $x$ con $0 < |x - c| < \\delta$ e $|f(x) - L| \\ge \\varepsilon$",
    "There is $\\varepsilon > 0$ such that for every $\\delta > 0$ some $x$ has $0 < |x - c| < \\delta$ and $|f(x) - L| \\ge \\varepsilon$"
   ],
   "i": [
    "«Per ogni» diventa «esiste» e viceversa.",
    "\"For every\" becomes \"there exists\" and vice versa."
   ],
   "l": 3
  },
  {
   "t": [
    "È continua? $f(x) = x^2 - 3x$ in $c = 2$",
    "Is it continuous? $f(x) = x^2 - 3x$ at $c = 2$"
   ],
   "r": [
    "Continua (polinomio)",
    "Continuous (polynomial)"
   ],
   "i": [
    "Controlla: $f(c)$ esiste? il limite esiste? coincidono?",
    "Check: does $f(c)$ exist? does the limit exist? do they agree?"
   ],
   "l": 1
  },
  {
   "t": [
    "È continua? $f(x) = \\frac{x^2 - 1}{x - 1}$ in $c = 1$",
    "Is it continuous? $f(x) = \\frac{x^2 - 1}{x - 1}$ at $c = 1$"
   ],
   "r": [
    "Non continua: $f(1)$ non esiste (il limite è 2)",
    "Not continuous: $f(1)$ does not exist (the limit is 2)"
   ],
   "i": [
    "Controlla: $f(c)$ esiste? il limite esiste? coincidono?",
    "Check: does $f(c)$ exist? does the limit exist? do they agree?"
   ],
   "l": 2
  },
  {
   "t": [
    "È continua? $f(x) = \\lfloor x \\rfloor$ (parte intera) in $c = 1$",
    "Is it continuous? $f(x) = \\lfloor x \\rfloor$ (floor) at $c = 1$"
   ],
   "r": [
    "Non continua: limiti sinistro 0 e destro 1",
    "Not continuous: left limit 0, right limit 1"
   ],
   "i": [
    "Controlla: $f(c)$ esiste? il limite esiste? coincidono?",
    "Check: does $f(c)$ exist? does the limit exist? do they agree?"
   ],
   "l": 2
  },
  {
   "t": [
    "È continua? $f(x) = |x|$ in $c = 0$",
    "Is it continuous? $f(x) = |x|$ at $c = 0$"
   ],
   "r": [
    "Continua",
    "Continuous"
   ],
   "i": [
    "Controlla: $f(c)$ esiste? il limite esiste? coincidono?",
    "Check: does $f(c)$ exist? does the limit exist? do they agree?"
   ],
   "l": 1
  },
  {
   "t": [
    "Per quale $k$ è continua in 1 la funzione che vale $x^2 + k$ per $x \\le 1$ e $3x$ per $x > 1$?",
    "For which $k$ is the function $x^2 + k$ for $x \\le 1$, $3x$ for $x > 1$ continuous at 1?"
   ],
   "r": "$k = 2$",
   "i": [
    "Uguaglia i due valori in 1.",
    "Match the two values at 1."
   ],
   "l": 2
  },
  {
   "t": [
    "Trova un intervallo di ampiezza 1 che contiene una soluzione di $x^3 + x - 1 = 0$",
    "Find an interval of width 1 containing a solution of $x^3 + x - 1 = 0$"
   ],
   "r": "$(0, 1)$: $f(0) = -1,\\ f(1) = 1$",
   "i": [
    "Cerca un cambio di segno e usa il teorema degli zeri.",
    "Look for a sign change and use the intermediate value theorem."
   ],
   "l": 2
  },
  {
   "t": [
    "Trova un intervallo di ampiezza 1 che contiene una soluzione di $x^2 = 2$",
    "Find an interval of width 1 containing a solution of $x^2 = 2$"
   ],
   "r": [
    "$(1, 2)$: $f(1) = -1,\\ f(2) = 2$ con $f(x) = x^2 - 2$",
    "$(1, 2)$: $f(1) = -1,\\ f(2) = 2$ with $f(x) = x^2 - 2$"
   ],
   "i": [
    "Cerca un cambio di segno e usa il teorema degli zeri.",
    "Look for a sign change and use the intermediate value theorem."
   ],
   "l": 1
  },
  {
   "t": [
    "Trova un intervallo di ampiezza 1 che contiene una soluzione di $e^x = 3 - x$",
    "Find an interval of width 1 containing a solution of $e^x = 3 - x$"
   ],
   "r": [
    "$(0, 1)$: $g(x) = e^x + x - 3$, $g(0) = -2,\\ g(1) \\approx 0{,}72$",
    "$(0, 1)$: $g(x) = e^x + x - 3$, $g(0) = -2,\\ g(1) \\approx 0.72$"
   ],
   "i": [
    "Cerca un cambio di segno e usa il teorema degli zeri.",
    "Look for a sign change and use the intermediate value theorem."
   ],
   "l": 3
  },
  {
   "t": [
    "Bisezione: $f(x) = x^2 - 2$ su $[1, 2]$. Dopo due passi, in quale intervallo sta la radice?",
    "Bisection: $f(x) = x^2 - 2$ on $[1, 2]$. After two steps, which interval holds the root?"
   ],
   "r": "$[1{,}25;\\ 1{,}5]$",
   "i": [
    "$f(1{,}5) > 0$, poi $f(1{,}25) < 0$.",
    "$f(1.5) > 0$, then $f(1.25) < 0$."
   ],
   "l": 3
  },
  {
   "t": [
    "$f(x) = x$ su $(0, 1)$ ha massimo?",
    "Does $f(x) = x$ on $(0, 1)$ have a maximum?"
   ],
   "r": [
    "No: l’intervallo non è chiuso",
    "No: the interval is not closed"
   ],
   "i": [
    "Weierstrass richiede $[a, b]$ chiuso.",
    "Weierstrass needs a closed $[a, b]$."
   ],
   "l": 2
  },
  {
   "t": [
    "$f(x) = x^2$ su $[-1, 2]$: massimo e minimo",
    "$f(x) = x^2$ on $[-1, 2]$: maximum and minimum"
   ],
   "r": [
    "max $4$ in $x = 2$, min $0$ in $x = 0$",
    "max $4$ at $x = 2$, min $0$ at $x = 0$"
   ],
   "i": [
    "Confronta estremi e punti stazionari.",
    "Compare endpoints and stationary points."
   ],
   "l": 2
  },
  {
   "t": [
    "Calcola con la definizione la derivata di $x^2$ in $c = 3$",
    "Use the definition to find the derivative of $x^2$ at $c = 3$"
   ],
   "r": "$6$",
   "i": [
    "$\\frac{(3 + h)^2 - 9}{h} = 6 + h$.",
    "$\\frac{(3 + h)^2 - 9}{h} = 6 + h$."
   ],
   "l": 2
  },
  {
   "t": [
    "Calcola con la definizione la derivata di $\\frac1x$ in $c = 1$",
    "Use the definition to find the derivative of $\\frac1x$ at $c = 1$"
   ],
   "r": "$-1$",
   "i": [
    "$\\frac{\\frac{1}{1 + h} - 1}{h} = -\\frac{1}{1 + h}$.",
    "$\\frac{\\frac{1}{1 + h} - 1}{h} = -\\frac{1}{1 + h}$."
   ],
   "l": 3
  },
  {
   "t": [
    "Vero o falso: ogni funzione continua è derivabile",
    "True or false: every continuous function is differentiable"
   ],
   "r": [
    "Falso: $|x|$ in 0",
    "False: $|x|$ at 0"
   ],
   "i": [
    "Tranello: vale solo il contrario.",
    "Trap: only the converse holds."
   ],
   "l": 2
  },
  {
   "t": [
    "Vero o falso: se $f$ è derivabile in $c$, è continua in $c$",
    "True or false: if $f$ is differentiable at $c$, it is continuous at $c$"
   ],
   "r": [
    "Vero",
    "True"
   ],
   "i": [
    "Moltiplica il rapporto incrementale per $h$.",
    "Multiply the difference quotient by $h$."
   ],
   "l": 1
  },
  {
   "t": [
    "Somma di Riemann di $f(x) = x$ su $[0, 1]$ con 4 rettangoli, estremo destro",
    "Riemann sum of $f(x) = x$ on $[0, 1]$ with 4 rectangles, right endpoints"
   ],
   "r": "$\\frac{5}{8}$",
   "i": [
    "$\\frac14 \\left(\\frac14 + \\frac24 + \\frac34 + 1\\right)$.",
    "$\\frac14 \\left(\\frac14 + \\frac24 + \\frac34 + 1\\right)$."
   ],
   "l": 2
  },
  {
   "t": [
    "Se $F(x) = \\int_0^x t^2\\,dt$, quanto vale $F'(3)$?",
    "If $F(x) = \\int_0^x t^2\\,dt$, what is $F'(3)$?"
   ],
   "r": "$9$",
   "i": [
    "Teorema fondamentale: $F'(x) = f(x)$.",
    "Fundamental theorem: $F'(x) = f(x)$."
   ],
   "l": 2
  },
  {
   "t": [
    "Se $F(x) = \\int_1^{x} \\cos t\\,dt$, quanto vale $F'(0)$?",
    "If $F(x) = \\int_1^{x} \\cos t\\,dt$, what is $F'(0)$?"
   ],
   "r": "$1$",
   "i": [
    "$F'(x) = \\cos x$.",
    "$F'(x) = \\cos x$."
   ],
   "l": 2
  },
  {
   "t": [
    "$\\lim_{x \\to 0} \\sin\\frac1x$ esiste?",
    "Does $\\lim_{x \\to 0} \\sin\\frac1x$ exist?"
   ],
   "r": [
    "No: in ogni intorno di 0 assume tutti i valori tra $-1$ e $1$",
    "No: in every neighbourhood of 0 it takes every value between $-1$ and $1$"
   ],
   "i": [
    "Prova $x = \\frac{1}{k\\pi}$ e $x = \\frac{1}{\\pi/2 + 2k\\pi}$.",
    "Try $x = \\frac{1}{k\\pi}$ and $x = \\frac{1}{\\pi/2 + 2k\\pi}$."
   ],
   "l": 3
  }
 ],
 "problemi": [
  {
   "t": [
    "Una macchina taglia barre di lunghezza $\\ell = 2r$, dove $r$ è il raggio di regolazione. Per avere $|\\ell - 50| < 0{,}02$ mm, con che precisione va regolato $r$ attorno a 25 mm?",
    "A machine cuts bars of length $\\ell = 2r$, where $r$ is the setting. To get $|\\ell - 50| < 0.02$ mm, how precisely must $r$ be set around 25 mm?"
   ],
   "r": [
    "$|r - 25| < 0{,}01$ mm",
    "$|r - 25| < 0.01$ mm"
   ],
   "i": [
    "Parti da $|f(x) - L| < \\varepsilon$ e ricava una condizione su $|x - c|$.",
    "Start from $|f(x) - L| < \\varepsilon$ and derive a condition on $|x - c|$."
   ],
   "l": 2
  },
  {
   "t": [
    "Alle 6 la temperatura era $-3$ °C, alle 14 era $8$ °C. Perché in qualche istante era esattamente $0$ °C?",
    "At 6 am it was $-3$ °C, at 2 pm $8$ °C. Why was it exactly $0$ °C at some moment?"
   ],
   "r": [
    "La temperatura varia con continuità e cambia segno: teorema degli zeri",
    "Temperature varies continuously and changes sign: intermediate value theorem"
   ],
   "i": [
    "Cerca un cambio di segno e usa il teorema degli zeri.",
    "Look for a sign change and use the intermediate value theorem."
   ],
   "l": 2
  },
  {
   "t": [
    "Un recinto rettangolare ha perimetro 20 m e lato $x \\in [0, 10]$. Perché esiste un’area massima, e quanto vale?",
    "A rectangular pen has perimeter 20 m and side $x \\in [0, 10]$. Why is there a maximum area, and what is it?"
   ],
   "r": [
    "$A(x) = x(10 - x)$ è continua su $[0, 10]$ (Weierstrass); massimo $25\\ \\text{m}^2$ per $x = 5$",
    "$A(x) = x(10 - x)$ is continuous on $[0, 10]$ (Weierstrass); maximum $25\\ \\text{m}^2$ at $x = 5$"
   ],
   "i": [
    "Intervallo chiuso e funzione continua.",
    "Closed interval and continuous function."
   ],
   "l": 3
  }
 ],
 "formulario": [
  {
   "f": "$\\forall \\varepsilon > 0\\ \\exists \\delta > 0 : 0 < |x - c| < \\delta \\Rightarrow |f(x) - L| < \\varepsilon$",
   "d": [
    "Limite di funzione.",
    "Limit of a function."
   ]
  },
  {
   "f": "$\\forall \\varepsilon > 0\\ \\exists N : n > N \\Rightarrow |a_n - L| < \\varepsilon$",
   "d": [
    "Limite di successione.",
    "Limit of a sequence."
   ]
  },
  {
   "f": "$\\lim_{x \\to c} f(x) = f(c)$",
   "d": [
    "Continuità.",
    "Continuity."
   ]
  },
  {
   "f": "$f'(c) = \\lim_{h \\to 0} \\frac{f(c + h) - f(c)}{h}$",
   "d": [
    "Derivata.",
    "Derivative."
   ]
  },
  {
   "f": "$F(x) = \\int_a^x f(t)\\,dt \\Rightarrow F'(x) = f(x)$",
   "d": [
    "Teorema fondamentale ($f$ continua).",
    "Fundamental theorem ($f$ continuous)."
   ]
  }
 ],
 "casi": [
  {
   "titolo": [
    "Un limite non lineare",
    "A nonlinear limit"
   ],
   "testo": [
    "Dimostra che $\\lim_{x \\to 2} x^2 = 4$.",
    "Prove that $\\lim_{x \\to 2} x^2 = 4$."
   ],
   "passi": [
    {
     "p": "$|x^2 - 4| = |x - 2|\\,|x + 2|$",
     "perche": [
      "Scompongo.",
      "Factorise."
     ]
    },
    {
     "p": [
      "Se $|x - 2| < 1$ allora $|x + 2| < 5$",
      "If $|x - 2| < 1$ then $|x + 2| < 5$"
     ],
     "perche": [
      "$1 < x < 3$.",
      "$1 < x < 3$."
     ]
    },
    {
     "p": "$\\delta = \\min\\left(1, \\frac{\\varepsilon}{5}\\right)$",
     "perche": [
      "Allora $|x^2 - 4| < 5\\delta \\le \\varepsilon$.",
      "Then $|x^2 - 4| < 5\\delta \\le \\varepsilon$."
     ]
    }
   ],
   "risultato": "$\\delta = \\min(1, \\varepsilon/5)$"
  }
 ],
 "dimostrazioni": [
  {
   "titolo": [
    "Derivabile implica continua",
    "Differentiable implies continuous"
   ],
   "enunciato": [
    "Se $f'(c)$ esiste finito, allora $\\lim_{x \\to c} f(x) = f(c)$.",
    "If $f'(c)$ exists and is finite, then $\\lim_{x \\to c} f(x) = f(c)$."
   ],
   "tipo": [
    "diretta",
    "direct"
   ],
   "passi": [
    [
     "Per $h \\neq 0$: $f(c + h) - f(c) = \\frac{f(c + h) - f(c)}{h} \\cdot h$.",
     "For $h \\neq 0$: $f(c + h) - f(c) = \\frac{f(c + h) - f(c)}{h} \\cdot h$."
    ],
    [
     "Per $h \\to 0$ il primo fattore tende a $f'(c)$, il secondo a $0$.",
     "As $h \\to 0$ the first factor tends to $f'(c)$, the second to $0$."
    ],
    [
     "Il limite del prodotto è il prodotto dei limiti: $f'(c) \\cdot 0 = 0$.",
     "The limit of a product is the product of the limits: $f'(c) \\cdot 0 = 0$."
    ],
    [
     "Quindi $f(c + h) \\to f(c)$: $f$ è continua in $c$. ∎",
     "So $f(c + h) \\to f(c)$: $f$ is continuous at $c$. ∎"
    ]
   ]
  }
 ]
});
