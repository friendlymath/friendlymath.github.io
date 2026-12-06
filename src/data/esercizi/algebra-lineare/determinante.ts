// Scheda generata da una sorgente bilingue: testi originali.
import { bilingue } from '../../../lib/esercizi-bilingue';
export default bilingue({
 "esercizi": [
  {
   "t": [
    "Calcola $\\det\\begin{pmatrix} 3 & 1 \\\\ 2 & 4 \\end{pmatrix}$.",
    "Compute $\\det\\begin{pmatrix} 3 & 1 \\\\ 2 & 4 \\end{pmatrix}$."
   ],
   "r": "10",
   "i": [
    "$ad - bc = 12 - 2$.",
    "$ad - bc = 12 - 2$."
   ]
  },
  {
   "t": [
    "Calcola $\\det\\begin{pmatrix} 2 & 5 \\\\ 1 & 3 \\end{pmatrix}$.",
    "Compute $\\det\\begin{pmatrix} 2 & 5 \\\\ 1 & 3 \\end{pmatrix}$."
   ],
   "r": "1",
   "i": [
    "$6 - 5$.",
    "$6 - 5$."
   ]
  },
  {
   "t": [
    "Calcola $\\det\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$.",
    "Compute $\\det\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$."
   ],
   "r": "$-2$",
   "i": [
    "Tranello: $ad - bc$, non $ab - cd$. $4 - 6$.",
    "Trap: $ad - bc$, not $ab - cd$. $4 - 6$."
   ]
  },
  {
   "t": [
    "Calcola $\\det\\begin{pmatrix} -2 & 3 \\\\ -1 & -4 \\end{pmatrix}$.",
    "Compute $\\det\\begin{pmatrix} -2 & 3 \\\\ -1 & -4 \\end{pmatrix}$."
   ],
   "r": "11",
   "i": [
    "Attento ai segni: $(-2)(-4) - 3(-1) = 8 + 3$.",
    "Watch the signs: $(-2)(-4) - 3(-1) = 8 + 3$."
   ]
  },
  {
   "t": [
    "Calcola $\\det\\begin{pmatrix} 2 & 4 \\\\ 1 & 2 \\end{pmatrix}$.",
    "Compute $\\det\\begin{pmatrix} 2 & 4 \\\\ 1 & 2 \\end{pmatrix}$."
   ],
   "r": "0",
   "i": [
    "Colonne proporzionali: il piano si schiaccia su una retta.",
    "Proportional columns: the plane collapses onto a line."
   ]
  },
  {
   "t": [
    "Calcola $\\det\\begin{pmatrix} 5 & 0 \\\\ 0 & 3 \\end{pmatrix}$.",
    "Compute $\\det\\begin{pmatrix} 5 & 0 \\\\ 0 & 3 \\end{pmatrix}$."
   ],
   "r": "15",
   "i": [
    "Diagonale: prodotto degli elementi. Rettangolo $5 \\times 3$.",
    "Diagonal: product of entries. A $5 \\times 3$ rectangle."
   ]
  },
  {
   "t": [
    "Calcola $\\det\\begin{pmatrix} 1 & 7 \\\\ 0 & 1 \\end{pmatrix}$.",
    "Compute $\\det\\begin{pmatrix} 1 & 7 \\\\ 0 & 1 \\end{pmatrix}$."
   ],
   "r": "1",
   "i": [
    "Il taglio non cambia l’area.",
    "A shear doesn’t change area."
   ]
  },
  {
   "t": [
    "Calcola $\\det\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$.",
    "Compute $\\det\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$."
   ],
   "r": "1",
   "i": [
    "$\\cos^2 + \\sin^2 = 1$: le rotazioni conservano l’area.",
    "$\\cos^2 + \\sin^2 = 1$: rotations preserve area."
   ]
  },
  {
   "t": [
    "Calcola $\\det\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$.",
    "Compute $\\det\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$."
   ],
   "r": "$-1$",
   "i": [
    "Segno negativo: la simmetria **ribalta** l’orientazione.",
    "Negative sign: reflection **flips** orientation."
   ]
  },
  {
   "t": [
    "Area del parallelogramma con lati $(3, 1)$ e $(1, 2)$.",
    "Area of the parallelogram with sides $(3, 1)$ and $(1, 2)$."
   ],
   "r": "5",
   "s": "$|3 \\cdot 2 - 1 \\cdot 1|$",
   "i": [
    "L’area è il **valore assoluto** del determinante.",
    "Area is the **absolute value** of the determinant."
   ]
  },
  {
   "t": [
    "Area del parallelogramma con lati $(1, 3)$ e $(2, 1)$.",
    "Area of the parallelogram with sides $(1, 3)$ and $(2, 1)$."
   ],
   "r": "5",
   "s": "$|1 - 6|$",
   "i": [
    "Tranello: il determinante è $-5$, ma l’area non è negativa.",
    "Trap: the determinant is $-5$, but area isn’t negative."
   ]
  },
  {
   "t": [
    "Area del triangolo di vertici $(0,0)$, $(4,1)$, $(1,3)$.",
    "Area of the triangle with vertices $(0,0)$, $(4,1)$, $(1,3)$."
   ],
   "r": "$\\frac{11}2$",
   "s": "$\\frac12|12 - 1|$",
   "i": [
    "Il triangolo è metà del parallelogramma.",
    "The triangle is half the parallelogram."
   ]
  },
  {
   "t": [
    "Area del triangolo $(1,1)$, $(4,2)$, $(2,5)$.",
    "Area of triangle $(1,1)$, $(4,2)$, $(2,5)$."
   ],
   "r": "$\\frac{11}2$",
   "i": [
    "Trasla in modo che un vertice vada nell’origine: lati $(3, 1)$ e $(1, 4)$.",
    "Translate one vertex to the origin: sides $(3, 1)$ and $(1, 4)$."
   ]
  },
  {
   "t": [
    "Una figura di area 6 subisce $\\begin{pmatrix} 2 & 1 \\\\ 0 & 3 \\end{pmatrix}$. Nuova area?",
    "A shape of area 6 undergoes $\\begin{pmatrix} 2 & 1 \\\\ 0 & 3 \\end{pmatrix}$. New area?"
   ],
   "r": "36",
   "s": "$6 \\cdot 6$",
   "i": [
    "Il determinante è il **fattore di scala delle aree**.",
    "The determinant is the **area scale factor**."
   ]
  },
  {
   "t": [
    "$\\det(3A)$ se $A$ è $2 \\times 2$ con $\\det A = 2$.",
    "$\\det(3A)$ if $A$ is $2 \\times 2$ with $\\det A = 2$."
   ],
   "r": "18",
   "s": "$3^2 \\cdot 2$",
   "i": [
    "Tranello: ogni **lato** si moltiplica per 3, l’area per 9.",
    "Trap: each **side** scales by 3, the area by 9."
   ]
  },
  {
   "t": [
    "$\\det(AB)$ con $\\det A = 2$, $\\det B = -3$.",
    "$\\det(AB)$ with $\\det A = 2$, $\\det B = -3$."
   ],
   "r": "$-6$",
   "i": [
    "$\\det(AB) = \\det A \\cdot \\det B$: fattori di scala in successione.",
    "$\\det(AB) = \\det A \\cdot \\det B$: scale factors in sequence."
   ]
  },
  {
   "t": [
    "$\\det(A + B) = \\det A + \\det B$?",
    "Is $\\det(A + B) = \\det A + \\det B$?"
   ],
   "r": [
    "No",
    "No"
   ],
   "s": "$\\det(I + I) = 4 \\neq 2$",
   "i": [
    "Il determinante non è lineare.",
    "The determinant isn’t linear."
   ]
  },
  {
   "t": [
    "$\\det(A^{-1})$ con $\\det A = 4$.",
    "$\\det(A^{-1})$ with $\\det A = 4$."
   ],
   "r": "$\\frac14$",
   "i": [
    "Annullare la trasformazione divide l’area.",
    "Undoing the map divides the area."
   ]
  },
  {
   "t": [
    "$\\det A^T$ rispetto a $\\det A$?",
    "$\\det A^T$ compared to $\\det A$?"
   ],
   "r": [
    "Uguali",
    "Equal"
   ],
   "i": [
    "$ad - cb = ad - bc$.",
    "$ad - cb = ad - bc$."
   ]
  },
  {
   "t": [
    "Scambiando le due colonne, il determinante…",
    "Swapping the two columns, the determinant…"
   ],
   "r": [
    "Cambia segno",
    "Changes sign"
   ],
   "i": [
    "Cambia l’orientazione.",
    "Orientation flips."
   ]
  },
  {
   "t": [
    "Per quale $k$ la matrice $\\begin{pmatrix} k & 2 \\\\ 3 & 6 \\end{pmatrix}$ non è invertibile?",
    "For which $k$ is $\\begin{pmatrix} k & 2 \\\\ 3 & 6 \\end{pmatrix}$ not invertible?"
   ],
   "r": "$k = 1$",
   "s": "$6k - 6 = 0$",
   "i": [
    "Invertibile $\\iff \\det \\neq 0$.",
    "Invertible $\\iff \\det \\neq 0$."
   ]
  },
  {
   "t": [
    "Inversa di $\\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix}$.",
    "Inverse of $\\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix}$."
   ],
   "r": "$\\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix}$",
   "i": [
    "$\\frac1{\\det}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$, qui $\\det = 1$.",
    "$\\frac1{\\det}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$, here $\\det = 1$."
   ]
  },
  {
   "t": [
    "Inversa di $\\begin{pmatrix} 4 & 2 \\\\ 1 & 1 \\end{pmatrix}$.",
    "Inverse of $\\begin{pmatrix} 4 & 2 \\\\ 1 & 1 \\end{pmatrix}$."
   ],
   "r": "$\\frac12\\begin{pmatrix} 1 & -2 \\\\ -1 & 4 \\end{pmatrix}$",
   "i": [
    "Tranello: scambia la diagonale, **cambia segno** all’altra, dividi per $\\det = 2$.",
    "Trap: swap the diagonal, **negate** the other, divide by $\\det = 2$."
   ]
  },
  {
   "t": [
    "Cramer: $\\begin{cases} 2x + y = 5 \\\\ x + 3y = 5 \\end{cases}$. Trova $x$.",
    "Cramer: $\\begin{cases} 2x + y = 5 \\\\ x + 3y = 5 \\end{cases}$. Find $x$."
   ],
   "r": "$x = 2$",
   "s": "$\\frac{15 - 5}{6 - 1}$",
   "i": [
    "$x = \\frac{\\det A_x}{\\det A}$: sostituisci la colonna di $x$ con i termini noti.",
    "$x = \\frac{\\det A_x}{\\det A}$: replace the $x$ column with the constants."
   ]
  },
  {
   "t": [
    "Stesso sistema: $y$.",
    "Same system: $y$."
   ],
   "r": "$y = 1$",
   "s": "$\\frac{10 - 5}{5}$",
   "i": [
    "$A_y$: colonna di $y$ sostituita.",
    "$A_y$: $y$ column replaced."
   ]
  },
  {
   "t": [
    "Sistema con $\\det A = 0$: quante soluzioni?",
    "System with $\\det A = 0$: how many solutions?"
   ],
   "r": [
    "Nessuna o infinite",
    "None or infinitely many"
   ],
   "i": [
    "Rette parallele o coincidenti.",
    "Parallel or coincident lines."
   ]
  },
  {
   "t": [
    "I punti $(1, 2)$, $(3, 6)$ e l’origine sono allineati?",
    "Are $(1, 2)$, $(3, 6)$ and the origin collinear?"
   ],
   "r": [
    "Sì: $\\det = 0$",
    "Yes: $\\det = 0$"
   ],
   "i": [
    "Area nulla = allineati.",
    "Zero area = collinear."
   ]
  },
  {
   "t": [
    "Determinante $3 \\times 3$ di $\\mathrm{diag}(2, 3, 4)$.",
    "$3 \\times 3$ determinant of $\\mathrm{diag}(2, 3, 4)$."
   ],
   "r": "24",
   "i": [
    "In 3D il determinante è un fattore di **volume**.",
    "In 3D the determinant is a **volume** factor."
   ]
  },
  {
   "t": [
    "Sarrus: $\\det\\begin{pmatrix} 1 & 2 & 0 \\\\ 0 & 1 & 3 \\\\ 2 & 0 & 1 \\end{pmatrix}$",
    "Sarrus: $\\det\\begin{pmatrix} 1 & 2 & 0 \\\\ 0 & 1 & 3 \\\\ 2 & 0 & 1 \\end{pmatrix}$"
   ],
   "r": "13",
   "s": "$1 + 12 + 0 - 0 - 0 - 0$",
   "i": [
    "Tre diagonali discendenti meno tre ascendenti.",
    "Three down-diagonals minus three up-diagonals."
   ]
  },
  {
   "t": [
    "Trova l’errore: «$\\det(-A) = -\\det A$ per una $2 \\times 2$».",
    "Find the mistake: “$\\det(-A) = -\\det A$ for a $2 \\times 2$”."
   ],
   "r": "$\\det(-A) = (-1)^2\\det A = \\det A$",
   "i": [
    "Il segno esce elevato alla dimensione.",
    "The sign comes out raised to the dimension."
   ]
  }
 ],
 "problemi": [
  {
   "t": [
    "Un campo ha vertici $(0,0)$, $(60,10)$, $(70,50)$, $(10,40)$ (metri). Area?",
    "A field has vertices $(0,0)$, $(60,10)$, $(70,50)$, $(10,40)$ (metres). Area?"
   ],
   "r": "2300 m²",
   "i": [
    "Formula di Gauss (laccio): somma dei determinanti dei lati consecutivi, diviso 2.",
    "Shoelace formula: sum of determinants of consecutive sides, over 2."
   ],
   "l": 2
  },
  {
   "t": [
    "Per quali $k$ il sistema $\\begin{cases} kx + y = 1 \\\\ x + ky = 1 \\end{cases}$ ha una sola soluzione?",
    "For which $k$ does $\\begin{cases} kx + y = 1 \\\\ x + ky = 1 \\end{cases}$ have exactly one solution?"
   ],
   "r": "$k \\neq \\pm 1$",
   "i": [
    "$\\det = k^2 - 1$.",
    "$\\det = k^2 - 1$."
   ],
   "l": 2
  },
  {
   "t": [
    "Stesso sistema: che succede per $k = 1$ e per $k = -1$?",
    "Same system: what happens for $k = 1$ and $k = -1$?"
   ],
   "r": [
    "$k = 1$: infinite; $k = -1$: nessuna",
    "$k = 1$: infinitely many; $k = -1$: none"
   ],
   "i": [
    "Con $\\det = 0$ guarda i termini noti.",
    "With $\\det = 0$ look at the constants."
   ],
   "l": 3
  }
 ],
 "formulario": [
  {
   "f": "$\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc$",
   "d": [
    "Determinante $2 \\times 2$.",
    "$2 \\times 2$ determinant."
   ]
  },
  {
   "f": [
    "area $= |\\det|$ · segno = orientazione",
    "area $= |\\det|$ · sign = orientation"
   ],
   "d": [
    "Significato geometrico.",
    "Geometric meaning."
   ]
  },
  {
   "f": "$\\det(AB) = \\det A \\det B$ · $\\det(kA) = k^n \\det A$",
   "d": [
    "Proprietà.",
    "Properties."
   ]
  },
  {
   "f": "$A^{-1} = \\frac1{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$",
   "d": [
    "Inversa $2 \\times 2$.",
    "$2 \\times 2$ inverse."
   ]
  },
  {
   "f": "$x = \\frac{\\det A_x}{\\det A}$, $y = \\frac{\\det A_y}{\\det A}$",
   "d": [
    "Cramer.",
    "Cramer."
   ]
  }
 ],
 "casi": [
  {
   "titolo": [
    "Area di un quadrilatero con la formula del laccio",
    "Quadrilateral area by the shoelace formula"
   ],
   "testo": [
    "Vertici in ordine: $(0,0)$, $(60,10)$, $(70,50)$, $(10,40)$.",
    "Vertices in order: $(0,0)$, $(60,10)$, $(70,50)$, $(10,40)$."
   ],
   "passi": [
    {
     "p": "$\\det\\begin{pmatrix} 0 & 60 \\\\ 0 & 10 \\end{pmatrix} = 0$",
     "perche": [
      "Da $(0,0)$ a $(60,10)$: colonne = i due vertici.",
      "From $(0,0)$ to $(60,10)$: columns = the two vertices."
     ]
    },
    {
     "p": "$\\det\\begin{pmatrix} 60 & 70 \\\\ 10 & 50 \\end{pmatrix} = 3000 - 700 = 2300$"
    },
    {
     "p": "$\\det\\begin{pmatrix} 70 & 10 \\\\ 50 & 40 \\end{pmatrix} = 2800 - 500 = 2300$"
    },
    {
     "p": "$\\det\\begin{pmatrix} 10 & 0 \\\\ 40 & 0 \\end{pmatrix} = 0$",
     "perche": [
      "Ultimo lato, di ritorno all’origine.",
      "Last side, back to the origin."
     ]
    },
    {
     "p": [
      "Area $= \\frac12(0 + 2300 + 2300 + 0)$",
      "Area $= \\frac12(0 + 2300 + 2300 + 0)$"
     ],
     "perche": [
      "Metà della somma.",
      "Half the sum."
     ]
    }
   ],
   "risultato": "2300 m²"
  }
 ],
 "dimostrazioni": [
  {
   "titolo": [
    "Area del parallelogramma $= |ad - bc|$",
    "Parallelogram area $= |ad - bc|$"
   ],
   "enunciato": [
    "Con lati $(a, c)$ e $(b, d)$ in un rettangolo $(a + b) \\times (c + d)$, con $a, b, c, d > 0$ e $ad > bc$.",
    "With sides $(a, c)$ and $(b, d)$ inside an $(a + b) \\times (c + d)$ rectangle, with $a, b, c, d > 0$ and $ad > bc$."
   ],
   "tipo": [
    "diretta, per scomposizione",
    "direct, by decomposition"
   ],
   "passi": [
    [
     "Area del rettangolo: $(a + b)(c + d)$.",
     "Rectangle area: $(a + b)(c + d)$."
    ],
    [
     "Fuori dal parallelogramma: due triangoli $\\frac{ac}2$, due triangoli $\\frac{bd}2$, due rettangoli $bc$.",
     "Outside the parallelogram: two triangles $\\frac{ac}2$, two triangles $\\frac{bd}2$, two rectangles $bc$."
    ],
    [
     "$(a + b)(c + d) - ac - bd - 2bc = ac + ad + bc + bd - ac - bd - 2bc$.",
     "$(a + b)(c + d) - ac - bd - 2bc = ac + ad + bc + bd - ac - bd - 2bc$."
    ],
    [
     "$= ad - bc$.",
     "$= ad - bc$."
    ]
   ]
  }
 ]
});
