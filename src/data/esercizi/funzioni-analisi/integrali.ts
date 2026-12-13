// Scheda generata da una sorgente bilingue: testi originali.
import { bilingue } from '../../../lib/esercizi-bilingue';
export default bilingue({
 "esercizi": [
  {
   "t": [
    "Calcola $\\int 5\\,dx$",
    "Compute $\\int 5\\,dx$"
   ],
   "r": "$5x + c$",
   "i": [
    "Usa la tabella delle primitive.",
    "Use the table of antiderivatives."
   ],
   "l": 1
  },
  {
   "t": [
    "Calcola $\\int x^3\\,dx$",
    "Compute $\\int x^3\\,dx$"
   ],
   "r": "$\\frac{x^4}{4} + c$",
   "i": [
    "$\\int x^n dx = \\frac{x^{n+1}}{n+1} + c$.",
    "$\\int x^n dx = \\frac{x^{n+1}}{n+1} + c$."
   ],
   "l": 1
  },
  {
   "t": [
    "Calcola $\\int 6x^2\\,dx$",
    "Compute $\\int 6x^2\\,dx$"
   ],
   "r": "$2x^3 + c$",
   "i": [
    "$\\int x^n dx = \\frac{x^{n+1}}{n+1} + c$.",
    "$\\int x^n dx = \\frac{x^{n+1}}{n+1} + c$."
   ],
   "l": 1
  },
  {
   "t": [
    "Calcola $\\int (4x + 1)\\,dx$",
    "Compute $\\int (4x + 1)\\,dx$"
   ],
   "r": "$2x^2 + x + c$",
   "i": [
    "Integra termine per termine.",
    "Integrate term by term."
   ],
   "l": 1
  },
  {
   "t": [
    "Calcola $\\int (3x^2 - 2x + 7)\\,dx$",
    "Compute $\\int (3x^2 - 2x + 7)\\,dx$"
   ],
   "r": "$x^3 - x^2 + 7x + c$",
   "i": [
    "Integra termine per termine.",
    "Integrate term by term."
   ],
   "l": 2
  },
  {
   "t": [
    "Calcola $\\int \\sqrt{x}\\,dx$",
    "Compute $\\int \\sqrt{x}\\,dx$"
   ],
   "r": "$\\frac23 x^{3/2} + c$",
   "i": [
    "$\\sqrt x = x^{1/2}$.",
    "$\\sqrt x = x^{1/2}$."
   ],
   "l": 2
  },
  {
   "t": [
    "Calcola $\\int \\frac{1}{x^2}\\,dx$",
    "Compute $\\int \\frac{1}{x^2}\\,dx$"
   ],
   "r": "$-\\frac1x + c$",
   "i": [
    "$\\frac{1}{x^2} = x^{-2}$.",
    "$\\frac{1}{x^2} = x^{-2}$."
   ],
   "l": 2
  },
  {
   "t": [
    "Calcola $\\int \\frac{3}{x}\\,dx \\ (x > 0)$",
    "Compute $\\int \\frac{3}{x}\\,dx \\ (x > 0)$"
   ],
   "r": "$3\\ln x + c$",
   "i": [
    "La primitiva di $\\frac1x$ è $\\ln x$, non la formula delle potenze.",
    "The antiderivative of $\\frac1x$ is $\\ln x$, not the power rule."
   ],
   "l": 2
  },
  {
   "t": [
    "Calcola $\\int e^x\\,dx$",
    "Compute $\\int e^x\\,dx$"
   ],
   "r": "$e^x + c$",
   "i": [
    "Usa la tabella delle primitive.",
    "Use the table of antiderivatives."
   ],
   "l": 1
  },
  {
   "t": [
    "Calcola $\\int \\cos x\\,dx$",
    "Compute $\\int \\cos x\\,dx$"
   ],
   "r": "$\\sin x + c$",
   "i": [
    "Usa la tabella delle primitive.",
    "Use the table of antiderivatives."
   ],
   "l": 1
  },
  {
   "t": [
    "Calcola $\\int (\\sin x + 2)\\,dx$",
    "Compute $\\int (\\sin x + 2)\\,dx$"
   ],
   "r": "$-\\cos x + 2x + c$",
   "i": [
    "La primitiva di $\\sin x$ è $-\\cos x$: attento al segno.",
    "The antiderivative of $\\sin x$ is $-\\cos x$: mind the sign."
   ],
   "l": 2
  },
  {
   "t": [
    "Verifica che $F(x) = x^4 + 3$ è una primitiva di $4x^3$.",
    "Check that $F(x) = x^4 + 3$ is an antiderivative of $4x^3$."
   ],
   "r": [
    "$F'(x) = 4x^3$ ✔",
    "$F'(x) = 4x^3$ ✔"
   ],
   "i": [
    "Deriva $F$.",
    "Differentiate $F$."
   ],
   "l": 1
  },
  {
   "t": [
    "Trova la primitiva di $2x$ che vale 5 in $x = 0$.",
    "Find the antiderivative of $2x$ that equals 5 at $x = 0$."
   ],
   "r": "$x^2 + 5$",
   "i": [
    "$x^2 + c$ con $c$ scelto per avere $F(0) = 5$.",
    "$x^2 + c$ with $c$ chosen so that $F(0) = 5$."
   ],
   "l": 2
  },
  {
   "t": [
    "Calcola $\\int _0^2 3\\,dx$",
    "Compute $\\int _0^2 3\\,dx$"
   ],
   "r": "6",
   "i": [
    "Rettangolo di base 2 e altezza 3.",
    "Rectangle with base 2 and height 3."
   ],
   "l": 1
  },
  {
   "t": [
    "Calcola $\\int _0^4 x\\,dx$",
    "Compute $\\int _0^4 x\\,dx$"
   ],
   "r": "8",
   "i": [
    "Trova una primitiva e calcola $F(b) - F(a)$.",
    "Find an antiderivative and compute $F(b) - F(a)$."
   ],
   "l": 1
  },
  {
   "t": [
    "Calcola $\\int _1^3 2x\\,dx$",
    "Compute $\\int _1^3 2x\\,dx$"
   ],
   "r": "8",
   "i": [
    "Trova una primitiva e calcola $F(b) - F(a)$.",
    "Find an antiderivative and compute $F(b) - F(a)$."
   ],
   "l": 1
  },
  {
   "t": [
    "Calcola $\\int _0^3 x^2\\,dx$",
    "Compute $\\int _0^3 x^2\\,dx$"
   ],
   "r": "9",
   "i": [
    "Trova una primitiva e calcola $F(b) - F(a)$.",
    "Find an antiderivative and compute $F(b) - F(a)$."
   ],
   "l": 1
  },
  {
   "t": [
    "Calcola $\\int _1^2 x^3\\,dx$",
    "Compute $\\int _1^2 x^3\\,dx$"
   ],
   "r": "$\\frac{15}{4}$",
   "i": [
    "Trova una primitiva e calcola $F(b) - F(a)$.",
    "Find an antiderivative and compute $F(b) - F(a)$."
   ],
   "l": 2
  },
  {
   "t": [
    "Calcola $\\int _{-1}^{1} x^2\\,dx$",
    "Compute $\\int _{-1}^{1} x^2\\,dx$"
   ],
   "r": "$\\frac23$",
   "i": [
    "Trova una primitiva e calcola $F(b) - F(a)$.",
    "Find an antiderivative and compute $F(b) - F(a)$."
   ],
   "l": 2
  },
  {
   "t": [
    "Calcola $\\int _0^1 (x^2 + x)\\,dx$",
    "Compute $\\int _0^1 (x^2 + x)\\,dx$"
   ],
   "r": "$\\frac56$",
   "i": [
    "Trova una primitiva e calcola $F(b) - F(a)$.",
    "Find an antiderivative and compute $F(b) - F(a)$."
   ],
   "l": 2
  },
  {
   "t": [
    "Calcola $\\int _1^4 \\sqrt x\\,dx$",
    "Compute $\\int _1^4 \\sqrt x\\,dx$"
   ],
   "r": "$\\frac{14}{3}$",
   "i": [
    "Primitiva $\\frac23 x^{3/2}$; $4^{3/2} = 8$.",
    "Antiderivative $\\frac23 x^{3/2}$; $4^{3/2} = 8$."
   ],
   "l": 3
  },
  {
   "t": [
    "Calcola $\\int _1^e \\frac1x\\,dx$",
    "Compute $\\int _1^e \\frac1x\\,dx$"
   ],
   "r": "1",
   "i": [
    "$\\ln e - \\ln 1$.",
    "$\\ln e - \\ln 1$."
   ],
   "l": 2
  },
  {
   "t": [
    "Calcola $\\int _0^{\\pi} \\sin x\\,dx$",
    "Compute $\\int _0^{\\pi} \\sin x\\,dx$"
   ],
   "r": "2",
   "i": [
    "$[-\\cos x]_0^\\pi$.",
    "$[-\\cos x]_0^\\pi$."
   ],
   "l": 2
  },
  {
   "t": [
    "Calcola $\\int _0^{\\pi/2} \\cos x\\,dx$",
    "Compute $\\int _0^{\\pi/2} \\cos x\\,dx$"
   ],
   "r": "1",
   "i": [
    "Trova una primitiva e calcola $F(b) - F(a)$.",
    "Find an antiderivative and compute $F(b) - F(a)$."
   ],
   "l": 2
  },
  {
   "t": [
    "Calcola $\\int _0^{2\\pi} \\sin x\\,dx$",
    "Compute $\\int _0^{2\\pi} \\sin x\\,dx$"
   ],
   "r": "0",
   "i": [
    "Tranello: le aree sopra e sotto l’asse si compensano.",
    "Trap: the areas above and below the axis cancel out."
   ],
   "l": 2
  },
  {
   "t": [
    "Qual è l’area geometrica tra $y = \\sin x$ e l’asse $x$ per $0 \\le x \\le 2\\pi$?",
    "What is the geometric area between $y = \\sin x$ and the $x$-axis for $0 \\le x \\le 2\\pi$?"
   ],
   "r": "4",
   "i": [
    "Integra i due archi separatamente e somma i valori assoluti.",
    "Integrate the two arches separately and add the absolute values."
   ],
   "l": 3
  },
  {
   "t": [
    "Calcola $\\int _0^2 (x - 2)\\,dx$",
    "Compute $\\int _0^2 (x - 2)\\,dx$"
   ],
   "r": "$-2$",
   "i": [
    "Il grafico sta sotto l’asse: il risultato è negativo.",
    "The graph lies below the axis: the result is negative."
   ],
   "l": 2
  },
  {
   "t": [
    "Calcola $\\int _2^2 x^5\\,dx$",
    "Compute $\\int _2^2 x^5\\,dx$"
   ],
   "r": "0",
   "i": [
    "Gli estremi coincidono.",
    "The limits coincide."
   ],
   "l": 1
  },
  {
   "t": [
    "Se $\\int_0^3 f(x)\\,dx = 7$, quanto vale $\\int_3^0 f(x)\\,dx$?",
    "If $\\int_0^3 f(x)\\,dx = 7$, what is $\\int_3^0 f(x)\\,dx$?"
   ],
   "r": "$-7$",
   "i": [
    "Scambiare gli estremi cambia il segno.",
    "Swapping the limits changes the sign."
   ],
   "l": 2
  },
  {
   "t": [
    "Se $\\int_0^2 f = 3$ e $\\int_2^5 f = 4$, quanto vale $\\int_0^5 f$?",
    "If $\\int_0^2 f = 3$ and $\\int_2^5 f = 4$, what is $\\int_0^5 f$?"
   ],
   "r": "7",
   "i": [
    "Additività rispetto all’intervallo.",
    "Additivity over the interval."
   ],
   "l": 1
  },
  {
   "t": [
    "Approssima $\\int_0^2 x^2\\,dx$ con 2 rettangoli larghi 1, altezza presa a destra.",
    "Approximate $\\int_0^2 x^2\\,dx$ with 2 rectangles of width 1, height taken on the right."
   ],
   "r": "5",
   "i": [
    "$1^2 + 2^2$. Il valore esatto è $\\frac83$.",
    "$1^2 + 2^2$. The exact value is $\\frac83$."
   ],
   "l": 2
  },
  {
   "t": [
    "Trova l’area tra $y = x^2$ e $y = x$ per $0 \\le x \\le 1$.",
    "Find the area between $y = x^2$ and $y = x$ for $0 \\le x \\le 1$."
   ],
   "r": "$\\frac16$",
   "i": [
    "$\\int_0^1 (x - x^2)\\,dx$: sopra meno sotto.",
    "$\\int_0^1 (x - x^2)\\,dx$: top minus bottom."
   ],
   "l": 3
  },
  {
   "t": [
    "Vero o falso: $\\int x^{-1}\\,dx = \\frac{x^0}{0} + c$.",
    "True or false: $\\int x^{-1}\\,dx = \\frac{x^0}{0} + c$."
   ],
   "r": [
    "Falso: la formula delle potenze non vale per $n = -1$; la primitiva è $\\ln|x| + c$",
    "False: the power rule does not hold for $n = -1$; the antiderivative is $\\ln|x| + c$"
   ],
   "i": [
    "Tranello del Barone.",
    "The Baron's trap."
   ],
   "l": 2
  }
 ],
 "problemi": [
  {
   "t": [
    "Un’auto parte da ferma con velocità $v(t) = 4t$ m/s. Quanti metri percorre nei primi 5 secondi?",
    "A car starts from rest with speed $v(t) = 4t$ m/s. How many metres does it cover in the first 5 seconds?"
   ],
   "r": "50 m",
   "i": [
    "Lo spazio è $\\int_0^5 v(t)\\,dt$.",
    "Distance is $\\int_0^5 v(t)\\,dt$."
   ],
   "l": 2
  },
  {
   "t": [
    "Una lampada assorbe potenza $P(t) = 60$ W costante. Quanta energia in joule consuma in 10 minuti?",
    "A lamp draws a constant power $P(t) = 60$ W. How much energy in joules does it use in 10 minutes?"
   ],
   "r": "36 000 J",
   "i": [
    "$E = \\int_0^{600} 60\\,dt$, con il tempo in secondi.",
    "$E = \\int_0^{600} 60\\,dt$, with time in seconds."
   ],
   "l": 2
  },
  {
   "t": [
    "Una vasca si riempie con portata $q(t) = 2t + 1$ litri al minuto. Quanti litri entrano tra il minuto 0 e il minuto 10?",
    "A tank fills at a rate $q(t) = 2t + 1$ litres per minute. How many litres flow in between minute 0 and minute 10?"
   ],
   "r": "110 L",
   "i": [
    "$\\int_0^{10} (2t + 1)\\,dt$.",
    "$\\int_0^{10} (2t + 1)\\,dt$."
   ],
   "l": 2
  }
 ],
 "formulario": [
  {
   "f": "$\\int x^n\\,dx = \\frac{x^{n+1}}{n + 1} + c \\quad (n \\neq -1)$",
   "d": [
    "Potenze.",
    "Powers."
   ]
  },
  {
   "f": "$\\int \\frac1x\\,dx = \\ln|x| + c$ · $\\int e^x\\,dx = e^x + c$",
   "d": [
    "Logaritmo ed esponenziale.",
    "Logarithm and exponential."
   ]
  },
  {
   "f": "$\\int \\sin x\\,dx = -\\cos x + c$ · $\\int \\cos x\\,dx = \\sin x + c$",
   "d": [
    "Seno e coseno.",
    "Sine and cosine."
   ]
  },
  {
   "f": "$\\int_a^b f(x)\\,dx = F(b) - F(a)$",
   "d": [
    "Teorema fondamentale del calcolo.",
    "Fundamental theorem of calculus."
   ]
  },
  {
   "f": "$\\int_a^b f = -\\int_b^a f$ · $\\int_a^b f + \\int_b^c f = \\int_a^c f$",
   "d": [
    "Proprietà degli estremi.",
    "Properties of the limits."
   ]
  },
  {
   "f": "$\\int_a^b (f - g)\\,dx$",
   "d": [
    "Area tra due curve, con $f \\ge g$.",
    "Area between two curves, with $f \\ge g$."
   ]
  }
 ],
 "casi": [
  {
   "titolo": [
    "L’area tra una parabola e l’asse x",
    "The area between a parabola and the x-axis"
   ],
   "testo": [
    "Calcola l’area della regione tra $y = 4 - x^2$ e l’asse $x$.",
    "Compute the area of the region between $y = 4 - x^2$ and the $x$-axis."
   ],
   "passi": [
    {
     "p": "$4 - x^2 = 0 \\Rightarrow x = \\pm 2$",
     "perche": [
      "Gli estremi sono i punti in cui la parabola taglia l’asse.",
      "The limits are where the parabola crosses the axis."
     ]
    },
    {
     "p": [
      "tra $-2$ e $2$ la funzione è $\\ge 0$",
      "between $-2$ and $2$ the function is $\\ge 0$"
     ],
     "perche": [
      "L’integrale coincide con l’area, senza segni meno.",
      "The integral equals the area, no minus signs."
     ]
    },
    {
     "p": "$F(x) = 4x - \\frac{x^3}{3}$",
     "perche": [
      "Primitiva termine per termine.",
      "Antiderivative term by term."
     ]
    },
    {
     "p": "$F(2) - F(-2) = \\frac{16}{3} - \\left(-\\frac{16}{3}\\right) = \\frac{32}{3}$",
     "perche": [
      "Teorema fondamentale.",
      "Fundamental theorem."
     ]
    }
   ],
   "risultato": [
    "L’area è $\\frac{32}{3} \\approx 10{,}67$. Archimede avrebbe detto: $\\frac43$ del triangolo inscritto di area 8.",
    "The area is $\\frac{32}{3} \\approx 10.67$. Archimedes would have said: $\\frac43$ of the inscribed triangle of area 8."
   ]
  }
 ],
 "dimostrazioni": [
  {
   "titolo": [
    "Due primitive differiscono per una costante",
    "Two antiderivatives differ by a constant"
   ],
   "enunciato": [
    "Se $F$ e $G$ sono primitive di $f$ su un intervallo, allora $G - F$ è costante.",
    "If $F$ and $G$ are antiderivatives of $f$ on an interval, then $G - F$ is constant."
   ],
   "tipo": [
    "diretta",
    "direct"
   ],
   "passi": [
    [
     "Poni $H = G - F$.",
     "Let $H = G - F$."
    ],
    [
     "Deriva: $H' = G' - F' = f - f = 0$ su tutto l’intervallo.",
     "Differentiate: $H' = G' - F' = f - f = 0$ on the whole interval."
    ],
    [
     "Una funzione con derivata sempre nulla su un intervallo è costante (conseguenza del teorema di Lagrange).",
     "A function whose derivative is always zero on an interval is constant (a consequence of the mean value theorem)."
    ],
    [
     "Quindi $G = F + c$ per una costante $c$. ∎",
     "So $G = F + c$ for some constant $c$. ∎"
    ]
   ]
  }
 ]
});
