// Scheda generata da una sorgente bilingue: testi originali.
import { bilingue } from '../../../lib/esercizi-bilingue';
export default bilingue({
 "esercizi": [
  {
   "t": [
    "Sviluppa $(x + 5)^2$.",
    "Expand $(x + 5)^2$."
   ],
   "r": "$x^2 + 10x + 25$",
   "i": [
    "**Quadrato di binomio**: $(a + b)^2 = a^2 + 2ab + b^2$. Il termine $2ab$ è il **doppio prodotto**.",
    "**Square of a binomial**: $(a + b)^2 = a^2 + 2ab + b^2$. The term $2ab$ is **twice the product**."
   ]
  },
  {
   "t": [
    "Sviluppa $(a - 3)^2$.",
    "Expand $(a - 3)^2$."
   ],
   "r": "$a^2 - 6a + 9$",
   "i": [
    "Con la differenza cambia solo il segno del doppio prodotto: $(a - b)^2 = a^2 - 2ab + b^2$.",
    "With a difference only the middle term changes sign: $(a - b)^2 = a^2 - 2ab + b^2$."
   ]
  },
  {
   "t": [
    "Trova l’errore: «$(x + 3)^2 = x^2 + 9$».",
    "Find the mistake: “$(x + 3)^2 = x^2 + 9$”."
   ],
   "r": [
    "Manca il doppio prodotto $6x$",
    "The middle term $6x$ is missing"
   ],
   "i": [
    "Tranello classico: il quadrato **non** si distribuisce sulla somma. Prova con $x = 1$: $16 \\neq 10$.",
    "Classic trap: squaring does **not** distribute over a sum. Try $x = 1$: $16 \\neq 10$."
   ]
  },
  {
   "t": [
    "Sviluppa $(2x + 1)^2$.",
    "Expand $(2x + 1)^2$."
   ],
   "r": "$4x^2 + 4x + 1$",
   "s": "$2 \\cdot 2x \\cdot 1 = 4x$",
   "i": [
    "Tranello: il primo quadrato è $(2x)^2 = 4x^2$, non $2x^2$. L’esponente va anche sul coefficiente.",
    "Trap: the first square is $(2x)^2 = 4x^2$, not $2x^2$. The exponent applies to the coefficient too."
   ]
  },
  {
   "t": [
    "Sviluppa $(3a - 2b)^2$.",
    "Expand $(3a - 2b)^2$."
   ],
   "r": "$9a^2 - 12ab + 4b^2$",
   "i": [
    "Il doppio prodotto è $2 \\cdot 3a \\cdot 2b = 12ab$, con segno meno.",
    "Twice the product is $2 \\cdot 3a \\cdot 2b = 12ab$, with a minus sign."
   ]
  },
  {
   "t": [
    "Sviluppa $(-x - 4)^2$.",
    "Expand $(-x - 4)^2$."
   ],
   "r": "$x^2 + 8x + 16$",
   "s": "$(-x - 4)^2 = (x + 4)^2$",
   "i": [
    "Un quadrato non cambia se cambi segno alla base: $(-A)^2 = A^2$.",
    "A square doesn’t change if you flip the sign of the base: $(-A)^2 = A^2$."
   ]
  },
  {
   "t": [
    "Sviluppa $(x + 4)(x - 4)$.",
    "Expand $(x + 4)(x - 4)$."
   ],
   "r": "$x^2 - 16$",
   "i": [
    "**Somma per differenza**: $(a + b)(a - b) = a^2 - b^2$. I termini misti si cancellano.",
    "**Sum times difference**: $(a + b)(a - b) = a^2 - b^2$. The mixed terms cancel."
   ]
  },
  {
   "t": [
    "Sviluppa $(3a - 2b)(3a + 2b)$.",
    "Expand $(3a - 2b)(3a + 2b)$."
   ],
   "r": "$9a^2 - 4b^2$",
   "i": [
    "Eleva al quadrato **tutto** il termine, coefficiente compreso.",
    "Square the **whole** term, coefficient included."
   ]
  },
  {
   "t": [
    "Sviluppa $(x - 2)(-x - 2)$.",
    "Expand $(x - 2)(-x - 2)$."
   ],
   "r": "$4 - x^2$",
   "s": "$(-2 + x)(-2 - x) = (-2)^2 - x^2$",
   "i": [
    "Tranello: il termine **uguale** nei due fattori è $-2$, quello **opposto** è $x$. Il quadrato con il meno è quello del termine opposto.",
    "Trap: the **equal** term in both factors is $-2$, the **opposite** one is $x$. The squared term with the minus is the opposite one."
   ]
  },
  {
   "t": [
    "Sviluppa $(x^2 + 1)(x^2 - 1)$.",
    "Expand $(x^2 + 1)(x^2 - 1)$."
   ],
   "r": "$x^4 - 1$",
   "i": [
    "$(x^2)^2 = x^4$: potenza di potenza, gli esponenti si **moltiplicano**.",
    "$(x^2)^2 = x^4$: power of a power, the exponents **multiply**."
   ]
  },
  {
   "t": [
    "Calcola a mente $41 \\cdot 39$.",
    "Compute $41 \\cdot 39$ in your head."
   ],
   "r": "$1599$",
   "s": "$(40 + 1)(40 - 1) = 1600 - 1$",
   "i": [
    "Due numeri equidistanti da un tondo: somma per differenza.",
    "Two numbers equally far from a round number: sum times difference."
   ]
  },
  {
   "t": [
    "Calcola a mente $99^2$.",
    "Compute $99^2$ in your head."
   ],
   "r": "$9801$",
   "s": "$(100 - 1)^2 = 10000 - 200 + 1$",
   "i": [
    "Scrivi il numero come tondo meno qualcosa e usa il quadrato di binomio.",
    "Write the number as round minus something and use the square of a binomial."
   ]
  },
  {
   "t": [
    "Sviluppa $(x + 1)^3$.",
    "Expand $(x + 1)^3$."
   ],
   "r": "$x^3 + 3x^2 + 3x + 1$",
   "s": [
    "coefficienti 1, 3, 3, 1",
    "coefficients 1, 3, 3, 1"
   ],
   "i": [
    "**Cubo di binomio**: $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$.",
    "**Cube of a binomial**: $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$."
   ]
  },
  {
   "t": [
    "Trova l’errore: «$(a + b)^3 = a^3 + b^3$».",
    "Find the mistake: “$(a + b)^3 = a^3 + b^3$”."
   ],
   "r": [
    "Mancano $3a^2b + 3ab^2$",
    "$3a^2b + 3ab^2$ are missing"
   ],
   "i": [
    "Stesso tranello del quadrato: la potenza non si distribuisce sulla somma. Con $a = b = 1$: $8 \\neq 2$.",
    "Same trap as the square: powers don’t distribute over a sum. With $a = b = 1$: $8 \\neq 2$."
   ]
  },
  {
   "t": [
    "Sviluppa $(x - 2)^3$.",
    "Expand $(x - 2)^3$."
   ],
   "r": "$x^3 - 6x^2 + 12x - 8$",
   "i": [
    "Con la differenza i segni **si alternano**: $+, -, +, -$.",
    "With a difference the signs **alternate**: $+, -, +, -$."
   ]
  },
  {
   "t": [
    "Sviluppa $(2a + 1)^3$.",
    "Expand $(2a + 1)^3$."
   ],
   "r": "$8a^3 + 12a^2 + 6a + 1$",
   "s": "$3 \\cdot (2a)^2 \\cdot 1 = 12a^2$",
   "i": [
    "Tranello: $3a^2b$ con $a \\to 2a$ diventa $3 \\cdot 4a^2$, non $3 \\cdot 2a^2$.",
    "Trap: $3a^2b$ with $a \\to 2a$ becomes $3 \\cdot 4a^2$, not $3 \\cdot 2a^2$."
   ]
  },
  {
   "t": [
    "Sviluppa $(a + b + c)^2$.",
    "Expand $(a + b + c)^2$."
   ],
   "r": "$a^2 + b^2 + c^2 + 2ab + 2ac + 2bc$",
   "i": [
    "**Quadrato di trinomio**: tutti i quadrati più tutti i doppi prodotti a coppie.",
    "**Square of a trinomial**: all the squares plus twice every pairwise product."
   ]
  },
  {
   "t": [
    "Sviluppa $(x - y + 1)^2$.",
    "Expand $(x - y + 1)^2$."
   ],
   "r": "$x^2 + y^2 + 1 - 2xy + 2x - 2y$",
   "i": [
    "Ogni doppio prodotto prende il segno del prodotto dei due termini: $(-y)(+1)$ è negativo.",
    "Each double product takes the sign of the product of its two terms: $(-y)(+1)$ is negative."
   ]
  },
  {
   "t": [
    "Quale numero manca? $(x + \\_)^2 = x^2 + 14x + \\_$",
    "Which number is missing? $(x + \\_)^2 = x^2 + 14x + \\_$"
   ],
   "r": [
    "$7$ e $49$",
    "$7$ and $49$"
   ],
   "s": "$2 \\cdot 7 = 14$",
   "i": [
    "Il coefficiente di $x$ è il **doppio** della seconda base: dividi per 2.",
    "The coefficient of $x$ is **twice** the second base: halve it."
   ]
  },
  {
   "t": [
    "Completa il quadrato: $x^2 + 6x + 1 = (x + 3)^2 - \\_$",
    "Complete the square: $x^2 + 6x + 1 = (x + 3)^2 - \\_$"
   ],
   "r": "$8$",
   "s": "$(x + 3)^2 = x^2 + 6x + 9$",
   "i": [
    "**Completare il quadrato**: aggiungi e togli lo stesso numero, così il valore non cambia.",
    "**Completing the square**: add and subtract the same number, so the value doesn’t change."
   ]
  },
  {
   "t": [
    "Sviluppa $(x + 2)^2 - (x - 2)^2$.",
    "Expand $(x + 2)^2 - (x - 2)^2$."
   ],
   "r": "$8x$",
   "i": [
    "Tranello: il meno davanti alla seconda parentesi cambia **tutti** i segni dello sviluppo.",
    "Trap: the minus before the second bracket changes **all** the signs of its expansion."
   ]
  },
  {
   "t": [
    "Sviluppa $(x + 3)^2 - (x + 3)(x - 3)$.",
    "Expand $(x + 3)^2 - (x + 3)(x - 3)$."
   ],
   "r": "$6x + 18$",
   "s": "$x^2 + 6x + 9 - x^2 + 9$",
   "i": [
    "Sviluppa ogni pezzo in parentesi prima di togliere: $-(x^2 - 9) = -x^2 + 9$.",
    "Expand each piece in brackets before subtracting: $-(x^2 - 9) = -x^2 + 9$."
   ]
  },
  {
   "t": [
    "Sviluppa $(a + b - 1)(a + b + 1)$.",
    "Expand $(a + b - 1)(a + b + 1)$."
   ],
   "r": "$a^2 + 2ab + b^2 - 1$",
   "s": "$(a + b)^2 - 1$",
   "i": [
    "Vedi $a + b$ come **un solo blocco** $A$: è $(A - 1)(A + 1) = A^2 - 1$.",
    "See $a + b$ as **one block** $A$: it’s $(A - 1)(A + 1) = A^2 - 1$."
   ]
  },
  {
   "t": [
    "Sviluppa $\\left(\\dfrac{x}{2} - 1\\right)^2$.",
    "Expand $\\left(\\dfrac{x}{2} - 1\\right)^2$."
   ],
   "r": "$\\dfrac{x^2}{4} - x + 1$",
   "s": "$2 \\cdot \\dfrac{x}{2} \\cdot 1 = x$",
   "i": [
    "Il quadrato di una frazione eleva **numeratore e denominatore**: $\\left(\\frac{x}{2}\\right)^2 = \\frac{x^2}{4}$.",
    "Squaring a fraction squares **numerator and denominator**: $\\left(\\frac{x}{2}\\right)^2 = \\frac{x^2}{4}$."
   ]
  },
  {
   "t": [
    "Sviluppa $(x + 1)^4$.",
    "Expand $(x + 1)^4$."
   ],
   "r": "$x^4 + 4x^3 + 6x^2 + 4x + 1$",
   "s": [
    "riga 1, 4, 6, 4, 1",
    "row 1, 4, 6, 4, 1"
   ],
   "i": [
    "**Triangolo di Tartaglia**: ogni numero è la somma dei due sopra. La riga $n$ dà i coefficienti di $(a + b)^n$.",
    "**Pascal’s triangle**: each number is the sum of the two above. Row $n$ gives the coefficients of $(a + b)^n$."
   ]
  },
  {
   "t": [
    "Qual è il coefficiente di $x^3$ in $(x + 2)^5$?",
    "What is the coefficient of $x^3$ in $(x + 2)^5$?"
   ],
   "r": "$40$",
   "s": [
    "riga 1, 5, 10, 10, 5, 1: $10 \\cdot 2^2$",
    "row 1, 5, 10, 10, 5, 1: $10 \\cdot 2^2$"
   ],
   "i": [
    "Tranello: oltre al numero di Tartaglia conta la potenza della **seconda** base: $10 \\cdot x^3 \\cdot 2^2$.",
    "Trap: besides Pascal’s number, count the power of the **second** base: $10 \\cdot x^3 \\cdot 2^2$."
   ]
  },
  {
   "t": [
    "Verifica che $(n + 1)^2 - n^2$ è sempre dispari.",
    "Check that $(n + 1)^2 - n^2$ is always odd."
   ],
   "r": "$2n + 1$",
   "i": [
    "Sviluppando si vede la struttura: $2n$ è pari, più 1 è dispari. I quadrati consecutivi distano 1, 3, 5, 7…",
    "Expanding reveals the structure: $2n$ is even, plus 1 is odd. Consecutive squares are 1, 3, 5, 7… apart."
   ]
  },
  {
   "t": [
    "Semplifica $(x + 1)^2 + (x - 1)^2$.",
    "Simplify $(x + 1)^2 + (x - 1)^2$."
   ],
   "r": "$2x^2 + 2$",
   "i": [
    "I doppi prodotti $+2x$ e $-2x$ si cancellano.",
    "The middle terms $+2x$ and $-2x$ cancel."
   ]
  },
  {
   "t": [
    "Se $a + b = 7$ e $ab = 10$, quanto vale $a^2 + b^2$?",
    "If $a + b = 7$ and $ab = 10$, what is $a^2 + b^2$?"
   ],
   "r": "$29$",
   "s": "$(a + b)^2 - 2ab = 49 - 20$",
   "i": [
    "Non serve trovare $a$ e $b$: il quadrato di binomio lega somma, prodotto e somma dei quadrati.",
    "No need to find $a$ and $b$: the square of a binomial links sum, product and sum of squares."
   ]
  },
  {
   "t": [
    "Se $a - b = 3$ e $a^2 - b^2 = 21$, quanto vale $a + b$?",
    "If $a - b = 3$ and $a^2 - b^2 = 21$, what is $a + b$?"
   ],
   "r": "$7$",
   "s": "$a^2 - b^2 = (a - b)(a + b)$",
   "i": [
    "Leggi il prodotto notevole al contrario: $21 = 3 \\cdot (a + b)$.",
    "Read the special product backwards: $21 = 3 \\cdot (a + b)$."
   ]
  }
 ],
 "problemi": [
  {
   "t": [
    "Un quadrato di lato $x$ cm viene allargato di 2 cm su ogni lato. Di quanto cresce l’area?",
    "A square of side $x$ cm is enlarged by 2 cm on each side. By how much does the area grow?"
   ],
   "r": "$4x + 4$ cm²",
   "s": "$(x + 2)^2 - x^2$",
   "i": [
    "Il disegno del quadrato allargato mostra le due strisce $2x$ e il quadratino $4$.",
    "The picture of the enlarged square shows the two strips $2x$ and the small square $4$."
   ],
   "l": 1
  },
  {
   "t": [
    "Da una piastrella quadrata di 15 cm si ritaglia un quadrato di 5 cm. Quanta area resta?",
    "A 5 cm square is cut out of a 15 cm square tile. How much area is left?"
   ],
   "r": "$200$ cm²",
   "s": "$(15 - 5)(15 + 5) = 10 \\cdot 20$",
   "i": [
    "La differenza di quadrati è un rettangolo nascosto.",
    "A difference of squares is a hidden rectangle."
   ],
   "l": 1
  },
  {
   "t": [
    "Un cubo di lato $x$ viene allungato di 1 su ogni spigolo. Di quanto cresce il volume?",
    "A cube of edge $x$ is lengthened by 1 on every edge. By how much does the volume grow?"
   ],
   "r": "$3x^2 + 3x + 1$",
   "s": "$(x + 1)^3 - x^3$",
   "i": [
    "Le tre lastre, le tre aste e il cubetto d’angolo sono i tre termini.",
    "The three slabs, the three rods and the corner cube are the three terms."
   ],
   "l": 2
  },
  {
   "t": [
    "Mostra che il prodotto di due dispari consecutivi più 1 è un quadrato.",
    "Show that the product of two consecutive odd numbers plus 1 is a square."
   ],
   "r": "$(2n - 1)(2n + 1) + 1 = 4n^2 = (2n)^2$",
   "i": [
    "Somma per differenza: il $-1$ e il $+1$ si annullano.",
    "Sum times difference: the $-1$ and the $+1$ cancel."
   ],
   "l": 3
  }
 ],
 "formulario": [
  {
   "f": "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
   "d": [
    "Quadrato di binomio.",
    "Square of a binomial."
   ]
  },
  {
   "f": "$(a + b)(a - b) = a^2 - b^2$",
   "d": [
    "Somma per differenza.",
    "Sum times difference."
   ]
  },
  {
   "f": "$(a \\pm b)^3 = a^3 \\pm 3a^2b + 3ab^2 \\pm b^3$",
   "d": [
    "Cubo di binomio.",
    "Cube of a binomial."
   ]
  },
  {
   "f": "$(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc$",
   "d": [
    "Quadrato di trinomio.",
    "Square of a trinomial."
   ]
  },
  {
   "f": "$(-A)^2 = A^2$ · $(-A)^3 = -A^3$",
   "d": [
    "Segni nelle potenze.",
    "Signs in powers."
   ]
  }
 ],
 "casi": [
  {
   "titolo": [
    "Un’espressione con tre prodotti notevoli",
    "An expression with three special products"
   ],
   "testo": "$(2x - 1)^2 - (x + 3)(x - 3) - 3x(x - 2)$",
   "passi": [
    {
     "p": "$(2x - 1)^2 = 4x^2 - 4x + 1$",
     "perche": [
      "Quadrato di binomio: $(2x)^2$, doppio prodotto $2 \\cdot 2x \\cdot 1$.",
      "Square of a binomial: $(2x)^2$, middle term $2 \\cdot 2x \\cdot 1$."
     ]
    },
    {
     "p": "$(x + 3)(x - 3) = x^2 - 9$",
     "perche": [
      "Somma per differenza.",
      "Sum times difference."
     ]
    },
    {
     "p": "$3x(x - 2) = 3x^2 - 6x$",
     "perche": [
      "Distributiva.",
      "Distributive law."
     ]
    },
    {
     "p": "$4x^2 - 4x + 1 - x^2 + 9 - 3x^2 + 6x$",
     "perche": [
      "Il meno davanti a una parentesi cambia tutti i segni dentro.",
      "A minus before a bracket changes every sign inside."
     ]
    },
    {
     "p": "$(4 - 1 - 3)x^2 + (-4 + 6)x + (1 + 9) = 2x + 10$",
     "perche": [
      "Sommo i termini simili.",
      "Collect like terms."
     ]
    }
   ],
   "risultato": "$2x + 10$"
  }
 ],
 "dimostrazioni": [
  {
   "titolo": [
    "Il quadrato di binomio",
    "The square of a binomial"
   ],
   "enunciato": [
    "Per ogni $a, b$: $(a + b)^2 = a^2 + 2ab + b^2$.",
    "For all $a, b$: $(a + b)^2 = a^2 + 2ab + b^2$."
   ],
   "tipo": [
    "diretta",
    "direct"
   ],
   "passi": [
    [
     "Per definizione di potenza, $(a + b)^2 = (a + b)(a + b)$.",
     "By the definition of a power, $(a + b)^2 = (a + b)(a + b)$."
    ],
    [
     "Per la distributiva: $a \\cdot a + a \\cdot b + b \\cdot a + b \\cdot b$.",
     "By the distributive law: $a \\cdot a + a \\cdot b + b \\cdot a + b \\cdot b$."
    ],
    [
     "Il prodotto è commutativo, quindi $ab + ba = 2ab$.",
     "Multiplication commutes, so $ab + ba = 2ab$."
    ],
    [
     "Risulta $a^2 + 2ab + b^2$. Geometricamente: un quadrato di lato $a + b$ si divide in due quadrati e due rettangoli $a \\times b$.",
     "We get $a^2 + 2ab + b^2$. Geometrically: a square of side $a + b$ splits into two squares and two $a \\times b$ rectangles."
    ]
   ]
  }
 ]
});
