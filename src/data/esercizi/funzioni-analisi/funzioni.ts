// Scheda generata da una sorgente bilingue: testi originali.
import { bilingue } from '../../../lib/esercizi-bilingue';
export default bilingue({
 "esercizi": [
  {
   "t": [
    "$f(x) = 2x + 3$. Calcola $f(4)$.",
    "$f(x) = 2x + 3$. Find $f(4)$."
   ],
   "r": "11",
   "i": [
    "Una **funzione** associa a ogni input **uno e un solo** output. Sostituisci 4 a $x$.",
    "A **function** assigns to each input **exactly one** output. Put 4 in place of $x$."
   ]
  },
  {
   "t": [
    "$f(x) = x^2 - 1$. Calcola $f(-3)$.",
    "$f(x) = x^2 - 1$. Find $f(-3)$."
   ],
   "r": "8",
   "s": "$(-3)^2 - 1$",
   "i": [
    "Tranello: sostituisci **con le parentesi**: $(-3)^2 = 9$, non $-9$.",
    "Trap: substitute **with brackets**: $(-3)^2 = 9$, not $-9$."
   ]
  },
  {
   "t": [
    "$f(x) = 3x - 2$. Per quale $x$ si ha $f(x) = 10$?",
    "$f(x) = 3x - 2$. For which $x$ is $f(x) = 10$?"
   ],
   "r": "$x = 4$",
   "i": [
    "Dall’output all’input: risolvi un’equazione.",
    "From output to input: solve an equation."
   ]
  },
  {
   "t": [
    "Il cerchio $x^2 + y^2 = 1$ è il grafico di una funzione $y = f(x)$?",
    "Is the circle $x^2 + y^2 = 1$ the graph of a function $y = f(x)$?"
   ],
   "r": [
    "No",
    "No"
   ],
   "s": [
    "per $x = 0$, $y = \\pm 1$",
    "at $x = 0$, $y = \\pm 1$"
   ],
   "i": [
    "**Test della retta verticale**: ogni verticale deve tagliare il grafico al più una volta.",
    "**Vertical line test**: every vertical line must hit the graph at most once."
   ]
  },
  {
   "t": [
    "Dominio di $f(x) = \\dfrac{1}{x - 2}$.",
    "Domain of $f(x) = \\dfrac{1}{x - 2}$."
   ],
   "r": "$x \\neq 2$",
   "i": [
    "Il denominatore non può essere zero.",
    "The denominator can’t be zero."
   ]
  },
  {
   "t": [
    "Dominio di $f(x) = \\sqrt{x + 5}$.",
    "Domain of $f(x) = \\sqrt{x + 5}$."
   ],
   "r": "$x \\ge -5$",
   "i": [
    "Radicando $\\ge 0$.",
    "Radicand $\\ge 0$."
   ]
  },
  {
   "t": [
    "Dominio di $f(x) = \\dfrac{\\sqrt{x}}{x - 4}$.",
    "Domain of $f(x) = \\dfrac{\\sqrt{x}}{x - 4}$."
   ],
   "r": [
    "$x \\ge 0$ e $x \\neq 4$",
    "$x \\ge 0$ and $x \\neq 4$"
   ],
   "i": [
    "Tutte le condizioni insieme (intersezione).",
    "All conditions together (intersection)."
   ]
  },
  {
   "t": [
    "Dominio di $f(x) = \\dfrac{1}{x^2 + 1}$.",
    "Domain of $f(x) = \\dfrac{1}{x^2 + 1}$."
   ],
   "r": [
    "Tutti i reali",
    "All reals"
   ],
   "i": [
    "Tranello: $x^2 + 1$ non è mai zero.",
    "Trap: $x^2 + 1$ is never zero."
   ]
  },
  {
   "t": [
    "Immagine di $f(x) = x^2$.",
    "Range of $f(x) = x^2$."
   ],
   "r": "$y \\ge 0$",
   "i": [
    "**Immagine**: tutti gli output possibili.",
    "**Range**: all possible outputs."
   ]
  },
  {
   "t": [
    "Immagine di $f(x) = x^2 + 3$.",
    "Range of $f(x) = x^2 + 3$."
   ],
   "r": "$y \\ge 3$",
   "i": [
    "Traslare in su di 3 sposta l’immagine.",
    "Shifting up by 3 moves the range."
   ]
  },
  {
   "t": [
    "$f(x) = 2x$ e $g(x) = x + 1$. Calcola $f(g(3))$ e $g(f(3))$.",
    "$f(x) = 2x$ and $g(x) = x + 1$. Find $f(g(3))$ and $g(f(3))$."
   ],
   "r": [
    "8 e 7",
    "8 and 7"
   ],
   "i": [
    "**Composizione**: si parte dalla funzione **più interna**. E l’ordine conta.",
    "**Composition**: start from the **innermost** function. Order matters."
   ]
  },
  {
   "t": [
    "Stesse $f$, $g$: scrivi $f(g(x))$.",
    "Same $f$, $g$: write $f(g(x))$."
   ],
   "r": "$2x + 2$",
   "s": "$2(x + 1)$",
   "i": [
    "Metti tutta $g(x)$ al posto di $x$ in $f$.",
    "Put all of $g(x)$ in place of $x$ in $f$."
   ]
  },
  {
   "t": [
    "Inversa di $f(x) = 3x - 6$.",
    "Inverse of $f(x) = 3x - 6$."
   ],
   "r": "$f^{-1}(x) = \\dfrac{x + 6}{3}$",
   "s": [
    "$y = 3x - 6 \\Rightarrow x = \\frac{y + 6}{3}$",
    "$y = 3x - 6 \\Rightarrow x = \\frac{y + 6}{3}$"
   ],
   "i": [
    "**Inversa**: risolvi rispetto a $x$, poi scambia i nomi.",
    "**Inverse**: solve for $x$, then swap the names."
   ]
  },
  {
   "t": [
    "$f^{-1}(x)$ e $\\dfrac{1}{f(x)}$ sono la stessa cosa?",
    "Are $f^{-1}(x)$ and $\\dfrac{1}{f(x)}$ the same?"
   ],
   "r": [
    "No",
    "No"
   ],
   "s": [
    "per $f(x) = 2x$: $\\frac x2$ contro $\\frac{1}{2x}$",
    "for $f(x) = 2x$: $\\frac x2$ versus $\\frac{1}{2x}$"
   ],
   "i": [
    "Tranello di notazione: per le **funzioni** l’apice $-1$ indica l’inversa, per i **numeri** il reciproco ($a^{-1} = \\frac1a$).",
    "Notation trap: for **functions** the $-1$ means inverse, for **numbers** it means reciprocal ($a^{-1} = \\frac1a$)."
   ]
  },
  {
   "t": [
    "$f(x) = x^2$ è invertibile su tutti i reali?",
    "Is $f(x) = x^2$ invertible on all reals?"
   ],
   "r": [
    "No: non è iniettiva",
    "No: not one-to-one"
   ],
   "s": "$f(2) = f(-2)$",
   "i": [
    "Serve l’**iniettività**: input diversi → output diversi. Restringendo a $x \\ge 0$ si ottiene $\\sqrt x$.",
    "You need **injectivity**: different inputs → different outputs. Restricting to $x \\ge 0$ gives $\\sqrt x$."
   ]
  },
  {
   "t": [
    "Il grafico dell’inversa è simmetrico a quello di $f$ rispetto a…",
    "The inverse’s graph is symmetric to $f$’s about…"
   ],
   "r": [
    "la retta $y = x$",
    "the line $y = x$"
   ],
   "i": [
    "Scambiare $x$ e $y$ = riflettere su $y = x$.",
    "Swapping $x$ and $y$ = reflecting in $y = x$."
   ]
  },
  {
   "t": [
    "$f(x) = x^4 - x^2$ è pari o dispari?",
    "Is $f(x) = x^4 - x^2$ even or odd?"
   ],
   "r": [
    "Pari",
    "Even"
   ],
   "s": "$f(-x) = f(x)$",
   "i": [
    "**Pari**: $f(-x) = f(x)$, simmetria rispetto all’asse $y$.",
    "**Even**: $f(-x) = f(x)$, symmetric about the $y$-axis."
   ]
  },
  {
   "t": [
    "$f(x) = x^3 + x$?",
    "$f(x) = x^3 + x$?"
   ],
   "r": [
    "Dispari",
    "Odd"
   ],
   "s": "$f(-x) = -f(x)$",
   "i": [
    "**Dispari**: simmetria rispetto all’origine.",
    "**Odd**: symmetric about the origin."
   ]
  },
  {
   "t": [
    "$f(x) = x^2 + x$?",
    "$f(x) = x^2 + x$?"
   ],
   "r": [
    "Né pari né dispari",
    "Neither"
   ],
   "s": [
    "$f(1) = 2$, $f(-1) = 0$",
    "$f(1) = 2$, $f(-1) = 0$"
   ],
   "i": [
    "Tranello: una funzione può non essere né l’una né l’altra.",
    "Trap: a function can be neither."
   ]
  },
  {
   "t": [
    "Il grafico di $f(x - 3)$ rispetto a $f(x)$ è…",
    "The graph of $f(x - 3)$ compared with $f(x)$ is…"
   ],
   "r": [
    "spostato di 3 a **destra**",
    "shifted 3 to the **right**"
   ],
   "i": [
    "Tranello: il meno dentro sposta a destra (il valore che prima era in 0 ora arriva in 3).",
    "Trap: minus inside shifts right (what was at 0 now happens at 3)."
   ]
  },
  {
   "t": [
    "E il grafico di $f(x) - 3$?",
    "And the graph of $f(x) - 3$?"
   ],
   "r": [
    "spostato di 3 in **basso**",
    "shifted 3 **down**"
   ],
   "i": [
    "Fuori dalla funzione: verticale, nel verso «intuitivo».",
    "Outside the function: vertical, in the “intuitive” direction."
   ]
  },
  {
   "t": [
    "E di $-f(x)$?",
    "And of $-f(x)$?"
   ],
   "r": [
    "riflesso rispetto all’asse $x$",
    "reflected in the $x$-axis"
   ],
   "i": [
    "Ogni output cambia segno.",
    "Every output changes sign."
   ]
  },
  {
   "t": [
    "$f(x) = 2x - 1$ è crescente?",
    "Is $f(x) = 2x - 1$ increasing?"
   ],
   "r": [
    "Sì",
    "Yes"
   ],
   "i": [
    "Retta con pendenza positiva.",
    "A line with positive slope."
   ]
  },
  {
   "t": [
    "Zeri di $f(x) = x^2 - 5x + 6$.",
    "Zeros of $f(x) = x^2 - 5x + 6$."
   ],
   "r": [
    "$x = 2$ e $x = 3$",
    "$x = 2$ and $x = 3$"
   ],
   "i": [
    "**Zeri**: dove il grafico tocca l’asse $x$, cioè $f(x) = 0$.",
    "**Zeros**: where the graph meets the $x$-axis, i.e. $f(x) = 0$."
   ]
  },
  {
   "t": [
    "Vertice della parabola $y = x^2 - 4x + 1$.",
    "Vertex of the parabola $y = x^2 - 4x + 1$."
   ],
   "r": "$(2, -3)$",
   "s": "$x_V = -\\frac{b}{2a} = 2$",
   "i": [
    "Il vertice sta a metà tra gli zeri (se esistono): $x_V = -\\frac{b}{2a}$.",
    "The vertex is halfway between the zeros (if any): $x_V = -\\frac{b}{2a}$."
   ]
  },
  {
   "t": [
    "$f(x) = \\dfrac{1}{x}$: cosa succede per $x$ vicino a 0?",
    "$f(x) = \\dfrac{1}{x}$: what happens near $x = 0$?"
   ],
   "r": [
    "Diventa grande in valore assoluto (asintoto verticale)",
    "It grows huge in absolute value (vertical asymptote)"
   ],
   "i": [
    "Dividere per numeri piccoli dà numeri grandi.",
    "Dividing by small numbers gives large numbers."
   ]
  },
  {
   "t": [
    "$f(x) = 2^x$: $f(0)$, $f(3)$, $f(-1)$.",
    "$f(x) = 2^x$: $f(0)$, $f(3)$, $f(-1)$."
   ],
   "r": [
    "$1$, $8$, $\\dfrac12$",
    "$1$, $8$, $\\dfrac12$"
   ],
   "i": [
    "Funzione **esponenziale**: con esponente negativo diventa una frazione, mai negativa.",
    "**Exponential** function: a negative exponent gives a fraction, never a negative number."
   ]
  },
  {
   "t": [
    "La relazione «persona → suo numero di telefono» è una funzione?",
    "Is “person → their phone number” a function?"
   ],
   "r": [
    "Non sempre: una persona può avere più numeri",
    "Not always: a person may have several numbers"
   ],
   "i": [
    "Funzione = esattamente **un** output per ogni input.",
    "Function = exactly **one** output per input."
   ]
  },
  {
   "t": [
    "$f(x + 1) = 2x + 5$. Trova $f(x)$.",
    "$f(x + 1) = 2x + 5$. Find $f(x)$."
   ],
   "r": "$f(x) = 2x + 3$",
   "s": [
    "pongo $t = x + 1$: $f(t) = 2(t - 1) + 5$",
    "let $t = x + 1$: $f(t) = 2(t - 1) + 5$"
   ],
   "i": [
    "Cambio di variabile.",
    "Change of variable."
   ]
  },
  {
   "t": [
    "Trova $f$ lineare con $f(1) = 5$ e $f(3) = 11$.",
    "Find a linear $f$ with $f(1) = 5$ and $f(3) = 11$."
   ],
   "r": "$f(x) = 3x + 2$",
   "i": [
    "Due condizioni fissano una retta.",
    "Two conditions fix a line."
   ]
  }
 ],
 "problemi": [
  {
   "t": [
    "Un cellulare perde il 20% della carica in 2 ore, in modo lineare, partendo da 100%. Scrivi $C(t)$ e trova quando si scarica.",
    "A phone loses 20% charge every 2 hours, linearly, from 100%. Write $C(t)$ and find when it’s flat."
   ],
   "r": [
    "$C(t) = 100 - 10t$; dopo 10 ore",
    "$C(t) = 100 - 10t$; after 10 hours"
   ],
   "i": [
    "Tasso: $-10$ punti percentuali all’ora.",
    "Rate: $-10$ percentage points per hour."
   ],
   "l": 1
  },
  {
   "t": [
    "Una palla: $h(t) = -5t^2 + 20t$ (metri). Altezza massima e quando?",
    "A ball: $h(t) = -5t^2 + 20t$ (metres). Maximum height and when?"
   ],
   "r": [
    "20 m a $t = 2$ s",
    "20 m at $t = 2$ s"
   ],
   "i": [
    "Vertice della parabola.",
    "Vertex of the parabola."
   ],
   "l": 2
  },
  {
   "t": [
    "Conversione: $F = \\frac95 C + 32$. Trova la funzione inversa e converti 77 °F.",
    "Conversion: $F = \\frac95 C + 32$. Find the inverse and convert 77 °F."
   ],
   "r": [
    "$C = \\frac59 (F - 32)$; 25 °C",
    "$C = \\frac59 (F - 32)$; 25 °C"
   ],
   "i": [
    "L’inversa «disfa» la conversione.",
    "The inverse “undoes” the conversion."
   ],
   "l": 2
  }
 ],
 "formulario": [
  {
   "f": [
    "dominio: denominatori $\\neq 0$, radicandi (indice pari) $\\ge 0$",
    "domain: denominators $\\neq 0$, even-root radicands $\\ge 0$"
   ],
   "d": [
    "Condizioni di esistenza.",
    "Existence conditions."
   ]
  },
  {
   "f": "$(f \\circ g)(x) = f(g(x))$",
   "d": [
    "Composizione.",
    "Composition."
   ]
  },
  {
   "f": [
    "pari $f(-x) = f(x)$ · dispari $f(-x) = -f(x)$",
    "even $f(-x) = f(x)$ · odd $f(-x) = -f(x)$"
   ],
   "d": [
    "Simmetrie.",
    "Symmetries."
   ]
  },
  {
   "f": [
    "$f(x - a)$ destra · $f(x) + b$ su · $-f(x)$ riflesso",
    "$f(x - a)$ right · $f(x) + b$ up · $-f(x)$ reflection"
   ],
   "d": [
    "Trasformazioni.",
    "Transformations."
   ]
  }
 ],
 "casi": [
  {
   "titolo": [
    "Studio rapido di una funzione",
    "A quick function study"
   ],
   "testo": "$f(x) = \\dfrac{x - 1}{x + 2}$",
   "passi": [
    {
     "p": [
      "Dominio: $x \\neq -2$.",
      "Domain: $x \\neq -2$."
     ]
    },
    {
     "p": [
      "Zero: $x = 1$ (numeratore nullo). Intercetta $y$: $f(0) = -\\frac12$.",
      "Zero: $x = 1$ (numerator zero). $y$-intercept: $f(0) = -\\frac12$."
     ]
    },
    {
     "p": [
      "Segno: positiva per $x < -2$ o $x > 1$, negativa tra $-2$ e $1$.",
      "Sign: positive for $x < -2$ or $x > 1$, negative between $-2$ and $1$."
     ],
     "perche": [
      "Tabella dei segni.",
      "Sign chart."
     ]
    },
    {
     "p": [
      "Inversa: $y(x + 2) = x - 1 \\Rightarrow x = \\frac{2y + 1}{1 - y}$, quindi $f^{-1}(x) = \\frac{2x + 1}{1 - x}$.",
      "Inverse: $y(x + 2) = x - 1 \\Rightarrow x = \\frac{2y + 1}{1 - y}$, so $f^{-1}(x) = \\frac{2x + 1}{1 - x}$."
     ],
     "perche": [
      "Raccolgo $x$ e divido.",
      "Collect $x$ and divide."
     ]
    },
    {
     "p": [
      "Verifica: $f(1) = 0$ e $f^{-1}(0) = 1$ ✔",
      "Check: $f(1) = 0$ and $f^{-1}(0) = 1$ ✔"
     ]
    }
   ],
   "risultato": [
    "dominio $x \\neq -2$; zero in 1; $f^{-1}(x) = \\frac{2x + 1}{1 - x}$",
    "domain $x \\neq -2$; zero at 1; $f^{-1}(x) = \\frac{2x + 1}{1 - x}$"
   ]
  }
 ],
 "dimostrazioni": [
  {
   "titolo": [
    "Una funzione strettamente crescente è iniettiva",
    "A strictly increasing function is one-to-one"
   ],
   "enunciato": [
    "Se $a < b \\Rightarrow f(a) < f(b)$, allora $f$ è iniettiva.",
    "If $a < b \\Rightarrow f(a) < f(b)$, then $f$ is one-to-one."
   ],
   "tipo": [
    "per casi",
    "by cases"
   ],
   "passi": [
    [
     "Prendo $a \\neq b$. Allora $a < b$ oppure $b < a$.",
     "Take $a \\neq b$. Then $a < b$ or $b < a$."
    ],
    [
     "Se $a < b$: $f(a) < f(b)$, quindi $f(a) \\neq f(b)$.",
     "If $a < b$: $f(a) < f(b)$, so $f(a) \\neq f(b)$."
    ],
    [
     "Se $b < a$: $f(b) < f(a)$, di nuovo diversi.",
     "If $b < a$: $f(b) < f(a)$, different again."
    ],
    [
     "In ogni caso input diversi danno output diversi.",
     "Either way different inputs give different outputs."
    ]
   ]
  }
 ]
});
