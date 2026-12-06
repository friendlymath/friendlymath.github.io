// Scheda generata da una sorgente bilingue: testi originali.
import { bilingue } from '../../../lib/esercizi-bilingue';
export default bilingue({
 "esercizi": [
  {
   "t": [
    "Calcola $\\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$.",
    "Compute $\\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$."
   ],
   "r": "$\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$",
   "i": [
    "Riga per colonna: $2 \\cdot 1 + 0 \\cdot 1$, $0 \\cdot 1 + 3 \\cdot 1$.",
    "Row by column: $2 \\cdot 1 + 0 \\cdot 1$, $0 \\cdot 1 + 3 \\cdot 1$."
   ]
  },
  {
   "t": [
    "Calcola $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$.",
    "Compute $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$."
   ],
   "r": "$\\begin{pmatrix} 1 \\\\ 3 \\end{pmatrix}$",
   "i": [
    "Tranello: $A\\mathbf{e}_1$ è la **prima colonna**, non la prima riga.",
    "Trap: $A\\mathbf{e}_1$ is the **first column**, not the first row."
   ]
  },
  {
   "t": [
    "Calcola $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix}$.",
    "Compute $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix}$."
   ],
   "r": "$\\begin{pmatrix} 2 \\\\ 4 \\end{pmatrix}$",
   "i": [
    "Seconda colonna = dove va $\\mathbf{e}_2$.",
    "Second column = where $\\mathbf{e}_2$ goes."
   ]
  },
  {
   "t": [
    "Calcola $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix}$.",
    "Compute $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix}$."
   ],
   "r": "$\\begin{pmatrix} 0 \\\\ 2 \\end{pmatrix}$",
   "i": [
    "$2 \\cdot$ (colonna 1) $- 1 \\cdot$ (colonna 2).",
    "$2 \\cdot$ (column 1) $- 1 \\cdot$ (column 2)."
   ]
  },
  {
   "t": [
    "Matrice che manda $\\mathbf{e}_1 \\to (3, 1)$ e $\\mathbf{e}_2 \\to (0, 2)$.",
    "Matrix sending $\\mathbf{e}_1 \\to (3, 1)$ and $\\mathbf{e}_2 \\to (0, 2)$."
   ],
   "r": "$\\begin{pmatrix} 3 & 0 \\\\ 1 & 2 \\end{pmatrix}$",
   "i": [
    "**Le colonne sono le immagini** dei vettori di base.",
    "**The columns are the images** of the basis vectors."
   ]
  },
  {
   "t": [
    "Matrice della simmetria rispetto all’asse $x$.",
    "Matrix of reflection in the $x$-axis."
   ],
   "r": "$\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$",
   "i": [
    "$\\mathbf{e}_1$ resta, $\\mathbf{e}_2$ si ribalta.",
    "$\\mathbf{e}_1$ stays, $\\mathbf{e}_2$ flips."
   ]
  },
  {
   "t": [
    "Matrice della simmetria rispetto alla bisettrice $y = x$.",
    "Matrix of reflection in the line $y = x$."
   ],
   "r": "$\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$",
   "i": [
    "Scambia $x$ e $y$.",
    "Swaps $x$ and $y$."
   ]
  },
  {
   "t": [
    "Rotazione di 90° in senso antiorario.",
    "90° counter-clockwise rotation."
   ],
   "r": "$\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$",
   "i": [
    "$\\mathbf{e}_1 \\to \\mathbf{e}_2$, $\\mathbf{e}_2 \\to -\\mathbf{e}_1$.",
    "$\\mathbf{e}_1 \\to \\mathbf{e}_2$, $\\mathbf{e}_2 \\to -\\mathbf{e}_1$."
   ]
  },
  {
   "t": [
    "Rotazione di angolo $\\theta$.",
    "Rotation by angle $\\theta$."
   ],
   "r": "$\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$",
   "i": [
    "Tranello: il segno meno sta in alto a destra (rotazione antioraria).",
    "Trap: the minus sign is top-right (counter-clockwise)."
   ]
  },
  {
   "t": [
    "Omotetia di fattore 3.",
    "Scaling by factor 3."
   ],
   "r": "$\\begin{pmatrix} 3 & 0 \\\\ 0 & 3 \\end{pmatrix}$",
   "i": [
    "$3I$: tutto si allunga di 3.",
    "$3I$: everything stretches by 3."
   ]
  },
  {
   "t": [
    "Taglio orizzontale: $\\mathbf{e}_2 \\to (1, 1)$, $\\mathbf{e}_1$ fisso.",
    "Horizontal shear: $\\mathbf{e}_2 \\to (1, 1)$, $\\mathbf{e}_1$ fixed."
   ],
   "r": "$\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$",
   "i": [
    "Le colonne raccontano la trasformazione.",
    "Columns tell the transformation."
   ]
  },
  {
   "t": [
    "Proiezione sull’asse $x$.",
    "Projection onto the $x$-axis."
   ],
   "r": "$\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$",
   "i": [
    "$\\mathbf{e}_2$ finisce nell’origine.",
    "$\\mathbf{e}_2$ goes to the origin."
   ]
  },
  {
   "t": [
    "Calcola $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}+\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$.",
    "Compute $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}+\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$."
   ],
   "r": "$\\begin{pmatrix} 1 & 3 \\\\ 4 & 4 \\end{pmatrix}$",
   "i": [
    "Somma elemento per elemento.",
    "Entry-wise sum."
   ]
  },
  {
   "t": [
    "Calcola $3\\begin{pmatrix} 1 & -1 \\\\ 0 & 2 \\end{pmatrix}$.",
    "Compute $3\\begin{pmatrix} 1 & -1 \\\\ 0 & 2 \\end{pmatrix}$."
   ],
   "r": "$\\begin{pmatrix} 3 & -3 \\\\ 0 & 6 \\end{pmatrix}$",
   "i": [
    "Lo scalare moltiplica **ogni** elemento.",
    "The scalar multiplies **every** entry."
   ]
  },
  {
   "t": [
    "Calcola $\\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 0 \\\\ 3 & 1 \\end{pmatrix}$.",
    "Compute $\\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 0 \\\\ 3 & 1 \\end{pmatrix}$."
   ],
   "r": "$\\begin{pmatrix} 7 & 2 \\\\ 3 & 1 \\end{pmatrix}$",
   "i": [
    "Elemento $(i, j)$ = riga $i$ per colonna $j$.",
    "Entry $(i, j)$ = row $i$ times column $j$."
   ]
  },
  {
   "t": [
    "Calcola $\\begin{pmatrix} 1 & 0 \\\\ 3 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}$.",
    "Compute $\\begin{pmatrix} 1 & 0 \\\\ 3 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}$."
   ],
   "r": "$\\begin{pmatrix} 1 & 2 \\\\ 3 & 7 \\end{pmatrix}$",
   "i": [
    "Tranello: confronta con l’esercizio precedente. $AB \\neq BA$.",
    "Trap: compare with the previous exercise. $AB \\neq BA$."
   ]
  },
  {
   "t": [
    "Calcola $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}^2$.",
    "Compute $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}^2$."
   ],
   "r": "$\\begin{pmatrix} -1 & 0 \\\\ 0 & -1 \\end{pmatrix}$",
   "i": [
    "Due rotazioni di 90° = rotazione di 180°.",
    "Two 90° rotations = a 180° rotation."
   ]
  },
  {
   "t": [
    "Calcola $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}^4$.",
    "Compute $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}^4$."
   ],
   "r": "$I$",
   "i": [
    "Quattro quarti di giro.",
    "Four quarter turns."
   ]
  },
  {
   "t": [
    "Calcola $\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$.",
    "Compute $\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$."
   ],
   "r": "$\\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}$",
   "i": [
    "Si legge da **destra**: prima simmetria $y = x$, poi rispetto all’asse $x$.",
    "Read from the **right**: first reflect in $y = x$, then in the $x$-axis."
   ]
  },
  {
   "t": [
    "Calcola $\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}^n$.",
    "Compute $\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}^n$."
   ],
   "r": "$\\begin{pmatrix} 1 & n \\\\ 0 & 1 \\end{pmatrix}$",
   "i": [
    "Ogni taglio aggiunge 1: prova $n = 2, 3$.",
    "Each shear adds 1: try $n = 2, 3$."
   ]
  },
  {
   "t": [
    "$A$ è $2 \\times 3$, $B$ è $3 \\times 4$. Dimensioni di $AB$? Esiste $BA$?",
    "$A$ is $2 \\times 3$, $B$ is $3 \\times 4$. Size of $AB$? Does $BA$ exist?"
   ],
   "r": [
    "$2 \\times 4$; no",
    "$2 \\times 4$; no"
   ],
   "i": [
    "Colonne della prima = righe della seconda.",
    "Columns of the first = rows of the second."
   ]
  },
  {
   "t": [
    "Calcola $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}^T$.",
    "Compute $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}^T$."
   ],
   "r": "$\\begin{pmatrix} 1 & 3 \\\\ 2 & 4 \\end{pmatrix}$",
   "i": [
    "**Trasposta**: righe e colonne si scambiano.",
    "**Transpose**: rows and columns swap."
   ]
  },
  {
   "t": [
    "Calcola $(AB)^T$.",
    "Compute $(AB)^T$."
   ],
   "r": "$B^T A^T$",
   "i": [
    "Tranello: l’ordine si **inverte**, come togliersi calze e scarpe.",
    "Trap: the order **reverses**, like taking off socks and shoes."
   ]
  },
  {
   "t": [
    "$AB = 0$ implica $A = 0$ o $B = 0$?",
    "Does $AB = 0$ imply $A = 0$ or $B = 0$?"
   ],
   "r": [
    "No",
    "No"
   ],
   "s": "$\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}\\begin{pmatrix} 0 & 0 \\\\ 0 & 1 \\end{pmatrix} = 0$",
   "i": [
    "Tranello: con le matrici la legge di annullamento del prodotto non vale.",
    "Trap: the zero-product law fails for matrices."
   ]
  },
  {
   "t": [
    "Un sistema $\\begin{cases} x + 2y = 5 \\\\ 3x + 4y = 6 \\end{cases}$ in forma matriciale.",
    "A system $\\begin{cases} x + 2y = 5 \\\\ 3x + 4y = 6 \\end{cases}$ in matrix form."
   ],
   "r": "$\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} 5 \\\\ 6 \\end{pmatrix}$",
   "i": [
    "$A\\mathbf{x} = \\mathbf{b}$: cerchi la freccia che $A$ manda in $\\mathbf{b}$.",
    "$A\\mathbf{x} = \\mathbf{b}$: find the arrow $A$ sends to $\\mathbf{b}$."
   ]
  },
  {
   "t": [
    "Inversa di $\\begin{pmatrix} 2 & 0 \\\\ 0 & 5 \\end{pmatrix}$.",
    "Inverse of $\\begin{pmatrix} 2 & 0 \\\\ 0 & 5 \\end{pmatrix}$."
   ],
   "r": "$\\begin{pmatrix} \\frac12 & 0 \\\\ 0 & \\frac15 \\end{pmatrix}$",
   "i": [
    "Annulla l’allungamento: dividi.",
    "Undo the stretch: divide."
   ]
  },
  {
   "t": [
    "Inversa della rotazione di 90° antioraria.",
    "Inverse of the 90° counter-clockwise rotation."
   ],
   "r": "$\\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}$",
   "i": [
    "Rotazione di 90° oraria (= trasposta).",
    "90° clockwise rotation (= transpose)."
   ]
  },
  {
   "t": [
    "Una trasformazione lineare manda l’origine in…?",
    "A linear map sends the origin to…?"
   ],
   "r": [
    "L’origine",
    "The origin"
   ],
   "i": [
    "$A\\mathbf{0} = \\mathbf{0}$: per questo una traslazione **non** è lineare.",
    "$A\\mathbf{0} = \\mathbf{0}$: so a translation is **not** linear."
   ]
  },
  {
   "t": [
    "Le rette restano rette dopo una trasformazione lineare?",
    "Do lines stay lines under a linear map?"
   ],
   "r": [
    "Sì (o collassano in un punto)",
    "Yes (or collapse to a point)"
   ],
   "i": [
    "La griglia resta fatta di parallele equidistanti.",
    "The grid stays made of evenly spaced parallels."
   ]
  },
  {
   "t": [
    "Trova l’errore: «$(A + B)^2 = A^2 + 2AB + B^2$».",
    "Find the mistake: “$(A + B)^2 = A^2 + 2AB + B^2$”."
   ],
   "r": "$A^2 + AB + BA + B^2$",
   "i": [
    "Senza commutatività $AB + BA \\neq 2AB$.",
    "Without commutativity $AB + BA \\neq 2AB$."
   ]
  }
 ],
 "problemi": [
  {
   "t": [
    "Trova la matrice che ruota di 45° antiorari.",
    "Find the matrix that rotates by 45° counter-clockwise."
   ],
   "r": "$\\frac{\\sqrt2}2\\begin{pmatrix} 1 & -1 \\\\ 1 & 1 \\end{pmatrix}$",
   "i": [
    "$\\cos 45° = \\sin 45° = \\frac{\\sqrt2}2$.",
    "$\\cos 45° = \\sin 45° = \\frac{\\sqrt2}2$."
   ],
   "l": 1
  },
  {
   "t": [
    "In un videogioco un personaggio subisce prima un allungamento orizzontale di 2, poi una rotazione di 90°. Matrice complessiva?",
    "In a video game a sprite is first stretched horizontally by 2, then rotated 90°. Overall matrix?"
   ],
   "r": "$\\begin{pmatrix} 0 & -1 \\\\ 2 & 0 \\end{pmatrix}$",
   "s": "$\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}\\begin{pmatrix} 2 & 0 \\\\ 0 & 1 \\end{pmatrix}$",
   "i": [
    "La prima operazione sta a **destra**.",
    "The first operation goes on the **right**."
   ],
   "l": 2
  },
  {
   "t": [
    "Trova tutte le $A$ $2 \\times 2$ con $A^2 = I$ diagonali.",
    "Find all diagonal $2 \\times 2$ $A$ with $A^2 = I$."
   ],
   "r": "$\\begin{pmatrix} \\pm1 & 0 \\\\ 0 & \\pm1 \\end{pmatrix}$ (4)",
   "i": [
    "Ogni elemento diagonale ha quadrato 1.",
    "Each diagonal entry squares to 1."
   ],
   "l": 2
  }
 ],
 "formulario": [
  {
   "f": "$\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}\\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} ax + by \\\\ cx + dy \\end{pmatrix}$",
   "d": [
    "Matrice per vettore.",
    "Matrix times vector."
   ]
  },
  {
   "f": [
    "colonna $j$ = immagine di $\\mathbf{e}_j$",
    "column $j$ = image of $\\mathbf{e}_j$"
   ],
   "d": [
    "La regola d’oro.",
    "The golden rule."
   ]
  },
  {
   "f": "$R_\\theta = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$",
   "d": [
    "Rotazione.",
    "Rotation."
   ]
  },
  {
   "f": [
    "$AB$: prima $B$, poi $A$ · $AB \\neq BA$",
    "$AB$: first $B$, then $A$ · $AB \\neq BA$"
   ],
   "d": [
    "Composizione.",
    "Composition."
   ]
  },
  {
   "f": "$(AB)^T = B^TA^T$ · $(AB)^{-1} = B^{-1}A^{-1}$",
   "d": [
    "Ordine invertito.",
    "Reversed order."
   ]
  }
 ],
 "casi": [
  {
   "titolo": [
    "Composizione di due trasformazioni",
    "Composing two transformations"
   ],
   "testo": [
    "Prima simmetria rispetto a $y = x$ ($S$), poi rotazione di 90° ($R$). Che cosa ottieni?",
    "First reflect in $y = x$ ($S$), then rotate 90° ($R$). What do you get?"
   ],
   "passi": [
    {
     "p": "$RS = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$",
     "perche": [
      "La prima trasformazione va a destra.",
      "The first transformation goes on the right."
     ]
    },
    {
     "p": [
      "Riga 1: $(0 \\cdot 0 + (-1) \\cdot 1,\\ 0 \\cdot 1 + (-1) \\cdot 0) = (-1, 0)$",
      "Row 1: $(0 \\cdot 0 + (-1) \\cdot 1,\\ 0 \\cdot 1 + (-1) \\cdot 0) = (-1, 0)$"
     ],
     "perche": [
      "Riga per colonna.",
      "Row by column."
     ]
    },
    {
     "p": [
      "Riga 2: $(1 \\cdot 0 + 0 \\cdot 1,\\ 1 \\cdot 1 + 0 \\cdot 0) = (0, 1)$",
      "Row 2: $(1 \\cdot 0 + 0 \\cdot 1,\\ 1 \\cdot 1 + 0 \\cdot 0) = (0, 1)$"
     ]
    },
    {
     "p": "$RS = \\begin{pmatrix} -1 & 0 \\\\ 0 & 1 \\end{pmatrix}$",
     "perche": [
      "Simmetria rispetto all’asse $y$.",
      "Reflection in the $y$-axis."
     ]
    }
   ],
   "risultato": [
    "Simmetria rispetto all’asse $y$",
    "Reflection in the $y$-axis"
   ]
  }
 ],
 "dimostrazioni": [
  {
   "titolo": [
    "Le colonne determinano la matrice",
    "Columns determine the matrix"
   ],
   "enunciato": [
    "Se $A\\mathbf{e}_1 = \\mathbf{u}$ e $A\\mathbf{e}_2 = \\mathbf{w}$, allora $A(x, y) = x\\mathbf{u} + y\\mathbf{w}$.",
    "If $A\\mathbf{e}_1 = \\mathbf{u}$ and $A\\mathbf{e}_2 = \\mathbf{w}$, then $A(x, y) = x\\mathbf{u} + y\\mathbf{w}$."
   ],
   "tipo": [
    "diretta (linearità)",
    "direct (linearity)"
   ],
   "passi": [
    [
     "$(x, y) = x\\mathbf{e}_1 + y\\mathbf{e}_2$.",
     "$(x, y) = x\\mathbf{e}_1 + y\\mathbf{e}_2$."
    ],
    [
     "Per linearità $A(x\\mathbf{e}_1 + y\\mathbf{e}_2) = xA\\mathbf{e}_1 + yA\\mathbf{e}_2$.",
     "By linearity $A(x\\mathbf{e}_1 + y\\mathbf{e}_2) = xA\\mathbf{e}_1 + yA\\mathbf{e}_2$."
    ],
    [
     "$= x\\mathbf{u} + y\\mathbf{w}$: conoscere le colonne basta per conoscere tutta la trasformazione.",
     "$= x\\mathbf{u} + y\\mathbf{w}$: knowing the columns is enough to know the whole map."
    ]
   ]
  }
 ]
});
