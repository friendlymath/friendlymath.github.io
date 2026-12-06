// Scheda generata da una sorgente bilingue: testi originali.
import { bilingue } from '../../../lib/esercizi-bilingue';
export default bilingue({
 "esercizi": [
  {
   "t": [
    "$\\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}\\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$ è un multiplo di $\\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$?",
    "Is $\\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}\\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$ a multiple of $\\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$?"
   ],
   "r": [
    "Sì: $2\\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$",
    "Yes: $2\\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$"
   ],
   "i": [
    "**Autovettore**: $A\\mathbf{v} = \\lambda\\mathbf{v}$, la freccia resta sulla sua retta.",
    "**Eigenvector**: $A\\mathbf{v} = \\lambda\\mathbf{v}$, the arrow stays on its line."
   ]
  },
  {
   "t": [
    "Stessa matrice: $\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$ è autovettore?",
    "Same matrix: is $\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$ an eigenvector?"
   ],
   "r": [
    "No: va in $(2, 3)$",
    "No: it goes to $(2, 3)$"
   ],
   "i": [
    "$(2, 3)$ non è multiplo di $(1, 1)$.",
    "$(2, 3)$ is not a multiple of $(1, 1)$."
   ]
  },
  {
   "t": [
    "Autovalori di $\\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}$.",
    "Eigenvalues of $\\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}$."
   ],
   "r": "$2$, $3$",
   "i": [
    "Matrice diagonale: gli autovalori sono sulla diagonale.",
    "Diagonal matrix: eigenvalues are on the diagonal."
   ]
  },
  {
   "t": [
    "Autovalori di $\\begin{pmatrix} 4 & 1 \\\\ 0 & 2 \\end{pmatrix}$.",
    "Eigenvalues of $\\begin{pmatrix} 4 & 1 \\\\ 0 & 2 \\end{pmatrix}$."
   ],
   "r": "$4$, $2$",
   "i": [
    "Anche per le **triangolari**: la diagonale.",
    "Also for **triangular** ones: the diagonal."
   ]
  },
  {
   "t": [
    "$\\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$ = ?",
    "$\\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$ = ?"
   ],
   "r": "$\\begin{pmatrix} 4 \\\\ 4 \\end{pmatrix}$",
   "i": [
    "$= 4\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$: autovalore 4.",
    "$= 4\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$: eigenvalue 4."
   ]
  },
  {
   "t": [
    "Stessa matrice, $\\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}$: autovalore?",
    "Same matrix, $\\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}$: eigenvalue?"
   ],
   "r": "2",
   "i": [
    "$(3 - 1, 1 - 3) = (2, -2)$.",
    "$(3 - 1, 1 - 3) = (2, -2)$."
   ]
  },
  {
   "t": [
    "Polinomio caratteristico di $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$.",
    "Characteristic polynomial of $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$."
   ],
   "r": "$\\lambda^2 - (a + d)\\lambda + (ad - bc)$",
   "i": [
    "$\\det(A - \\lambda I) = 0$: traccia e determinante.",
    "$\\det(A - \\lambda I) = 0$: trace and determinant."
   ]
  },
  {
   "t": [
    "Autovalori di $\\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$.",
    "Eigenvalues of $\\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$."
   ],
   "r": "$4$, $2$",
   "i": [
    "$\\lambda^2 - 6\\lambda + 8 = 0$.",
    "$\\lambda^2 - 6\\lambda + 8 = 0$."
   ]
  },
  {
   "t": [
    "Autovalori di $\\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$.",
    "Eigenvalues of $\\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$."
   ],
   "r": "$5$, $2$",
   "i": [
    "$\\lambda^2 - 7\\lambda + 10$.",
    "$\\lambda^2 - 7\\lambda + 10$."
   ]
  },
  {
   "t": [
    "Autovalori di $\\begin{pmatrix} 1 & 2 \\\\ 2 & 1 \\end{pmatrix}$.",
    "Eigenvalues of $\\begin{pmatrix} 1 & 2 \\\\ 2 & 1 \\end{pmatrix}$."
   ],
   "r": "$3$, $-1$",
   "i": [
    "Tranello: un autovalore può essere **negativo**: la freccia si ribalta.",
    "Trap: an eigenvalue can be **negative**: the arrow flips."
   ]
  },
  {
   "t": [
    "Autovalori di $\\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$.",
    "Eigenvalues of $\\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$."
   ],
   "r": "$3$, $1$",
   "i": [
    "Traccia 4, determinante 3.",
    "Trace 4, determinant 3."
   ]
  },
  {
   "t": [
    "Autovettore di $\\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$ per $\\lambda = 5$.",
    "Eigenvector of $\\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$ for $\\lambda = 5$."
   ],
   "r": "$\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$",
   "i": [
    "$(A - 5I)\\mathbf{v} = 0$: $-x + y = 0$.",
    "$(A - 5I)\\mathbf{v} = 0$: $-x + y = 0$."
   ]
  },
  {
   "t": [
    "Stessa matrice, $\\lambda = 2$.",
    "Same matrix, $\\lambda = 2$."
   ],
   "r": "$\\begin{pmatrix} 1 \\\\ -2 \\end{pmatrix}$",
   "i": [
    "$2x + y = 0$.",
    "$2x + y = 0$."
   ]
  },
  {
   "t": [
    "Se $\\mathbf{v}$ è autovettore, anche $3\\mathbf{v}$ lo è?",
    "If $\\mathbf{v}$ is an eigenvector, is $3\\mathbf{v}$?"
   ],
   "r": [
    "Sì, stesso $\\lambda$",
    "Yes, same $\\lambda$"
   ],
   "i": [
    "Conta la **retta**, non la lunghezza.",
    "The **line** matters, not the length."
   ]
  },
  {
   "t": [
    "$\\mathbf{0}$ è un autovettore?",
    "Is $\\mathbf{0}$ an eigenvector?"
   ],
   "r": [
    "No, per definizione",
    "No, by definition"
   ],
   "i": [
    "Tranello: $A\\mathbf{0} = \\lambda\\mathbf{0}$ per ogni $\\lambda$: non direbbe nulla.",
    "Trap: $A\\mathbf{0} = \\lambda\\mathbf{0}$ for every $\\lambda$: it would say nothing."
   ]
  },
  {
   "t": [
    "$\\lambda = 0$ può essere un autovalore?",
    "Can $\\lambda = 0$ be an eigenvalue?"
   ],
   "r": [
    "Sì, se $\\det A = 0$",
    "Yes, if $\\det A = 0$"
   ],
   "i": [
    "Un autovettore con $\\lambda = 0$ viene schiacciato nell’origine.",
    "An eigenvector with $\\lambda = 0$ is crushed to the origin."
   ]
  },
  {
   "t": [
    "Autovalori di $\\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix}$.",
    "Eigenvalues of $\\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix}$."
   ],
   "r": "$2$, $0$",
   "i": [
    "$\\det = 0$, traccia 2.",
    "$\\det = 0$, trace 2."
   ]
  },
  {
   "t": [
    "Autovalori di $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$.",
    "Eigenvalues of $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$."
   ],
   "r": [
    "nessuno reale ($\\pm i$)",
    "none real ($\\pm i$)"
   ],
   "i": [
    "Una rotazione di 90° non lascia nessuna retta al suo posto: $\\lambda^2 + 1 = 0$.",
    "A 90° rotation leaves no line in place: $\\lambda^2 + 1 = 0$."
   ]
  },
  {
   "t": [
    "Autovalori della simmetria rispetto a $y = x$.",
    "Eigenvalues of reflection in $y = x$."
   ],
   "r": "$1$, $-1$",
   "i": [
    "La retta $y = x$ resta ($\\lambda = 1$), la perpendicolare si ribalta ($\\lambda = -1$).",
    "The line $y = x$ stays ($\\lambda = 1$), the perpendicular flips ($\\lambda = -1$)."
   ]
  },
  {
   "t": [
    "Autovalori del taglio $\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$ e autovettori.",
    "Eigenvalues of the shear $\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$ and eigenvectors."
   ],
   "r": [
    "$\\lambda = 1$ (doppio); solo $\\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$",
    "$\\lambda = 1$ (double); only $\\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$"
   ],
   "i": [
    "Tranello: autovalore doppio ma **una sola** retta di autovettori.",
    "Trap: double eigenvalue but **only one** line of eigenvectors."
   ]
  },
  {
   "t": [
    "Somma e prodotto degli autovalori di $\\begin{pmatrix} 5 & 2 \\\\ 3 & 7 \\end{pmatrix}$.",
    "Sum and product of the eigenvalues of $\\begin{pmatrix} 5 & 2 \\\\ 3 & 7 \\end{pmatrix}$."
   ],
   "r": [
    "12 e 29",
    "12 and 29"
   ],
   "i": [
    "Somma = **traccia**, prodotto = **determinante**.",
    "Sum = **trace**, product = **determinant**."
   ]
  },
  {
   "t": [
    "Autovalori di $A^2$ se quelli di $A$ sono $2$ e $-3$.",
    "Eigenvalues of $A^2$ if those of $A$ are $2$ and $-3$."
   ],
   "r": "$4$, $9$",
   "i": [
    "$A^2\\mathbf{v} = A(\\lambda\\mathbf{v}) = \\lambda^2\\mathbf{v}$.",
    "$A^2\\mathbf{v} = A(\\lambda\\mathbf{v}) = \\lambda^2\\mathbf{v}$."
   ]
  },
  {
   "t": [
    "Autovalori di $A^{-1}$ se quelli di $A$ sono $2$ e $5$.",
    "Eigenvalues of $A^{-1}$ if those of $A$ are $2$ and $5$."
   ],
   "r": "$\\frac12$, $\\frac15$",
   "i": [
    "Applica $A^{-1}$ a $A\\mathbf{v} = \\lambda\\mathbf{v}$ e dividi per $\\lambda$.",
    "Apply $A^{-1}$ to $A\\mathbf{v} = \\lambda\\mathbf{v}$ and divide by $\\lambda$."
   ]
  },
  {
   "t": [
    "Autovalori di $A + 3I$ se quelli di $A$ sono $1$ e $4$.",
    "Eigenvalues of $A + 3I$ if those of $A$ are $1$ and $4$."
   ],
   "r": "$4$, $7$",
   "i": [
    "Stessi autovettori, ogni $\\lambda$ aumenta di 3.",
    "Same eigenvectors, each $\\lambda$ increases by 3."
   ]
  },
  {
   "t": [
    "$\\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}^{10}\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$",
    "$\\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}^{10}\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$"
   ],
   "r": "$4^{10}\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$",
   "i": [
    "Sugli autovettori le potenze sono facili: $A^n\\mathbf{v} = \\lambda^n\\mathbf{v}$.",
    "On eigenvectors powers are easy: $A^n\\mathbf{v} = \\lambda^n\\mathbf{v}$."
   ]
  },
  {
   "t": [
    "Stessa matrice: $A^{10}\\begin{pmatrix} 2 \\\\ 0 \\end{pmatrix}$ (scrivi $\\begin{pmatrix} 2 \\\\ 0 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix} + \\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}$).",
    "Same matrix: $A^{10}\\begin{pmatrix} 2 \\\\ 0 \\end{pmatrix}$ (write $\\begin{pmatrix} 2 \\\\ 0 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix} + \\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}$)."
   ],
   "r": "$\\begin{pmatrix} 4^{10} + 2^{10} \\\\ 4^{10} - 2^{10} \\end{pmatrix}$",
   "i": [
    "Scomponi sugli autovettori e applica $\\lambda^n$ a ciascuno.",
    "Split into eigenvectors and apply $\\lambda^n$ to each."
   ]
  },
  {
   "t": [
    "Diagonalizzare $A$: $A = PDP^{-1}$. Cosa c’è nelle colonne di $P$? E in $D$?",
    "Diagonalising $A$: $A = PDP^{-1}$. What are $P$’s columns? And $D$?"
   ],
   "r": [
    "Autovettori; autovalori",
    "Eigenvectors; eigenvalues"
   ],
   "i": [
    "Nella base degli autovettori la matrice è solo un allungamento.",
    "In the eigenvector basis the matrix is just a stretch."
   ]
  },
  {
   "t": [
    "Una matrice simmetrica reale ha autovalori reali?",
    "Does a real symmetric matrix have real eigenvalues?"
   ],
   "r": [
    "Sì (teorema spettrale)",
    "Yes (spectral theorem)"
   ],
   "i": [
    "E gli autovettori di autovalori diversi sono perpendicolari.",
    "And eigenvectors of different eigenvalues are perpendicular."
   ]
  },
  {
   "t": [
    "Trova l’errore: «Autovalori di $A + B$ = somma degli autovalori».",
    "Find the mistake: “Eigenvalues of $A + B$ = sum of the eigenvalues”."
   ],
   "r": [
    "Falso se gli autovettori sono diversi",
    "False if the eigenvectors differ"
   ],
   "i": [
    "Vale solo con autovettori in comune.",
    "It only holds with shared eigenvectors."
   ]
  },
  {
   "t": [
    "Trova l’errore: «$\\det(A - \\lambda) = 0$».",
    "Find the mistake: “$\\det(A - \\lambda) = 0$”."
   ],
   "r": "$\\det(A - \\lambda I) = 0$",
   "i": [
    "Tranello: non si toglie un numero da una matrice, ma $\\lambda I$.",
    "Trap: you can’t subtract a number from a matrix; subtract $\\lambda I$."
   ]
  }
 ],
 "problemi": [
  {
   "t": [
    "Ogni anno il 10% degli abitanti della città va in campagna e il 20% della campagna va in città. Matrice $\\begin{pmatrix} 0{,}9 & 0{,}2 \\\\ 0{,}1 & 0{,}8 \\end{pmatrix}$. Distribuzione stabile?",
    "Each year 10% of city dwellers move to the country and 20% of the country to the city. Matrix $\\begin{pmatrix} 0.9 & 0.2 \\\\ 0.1 & 0.8 \\end{pmatrix}$. Stable distribution?"
   ],
   "r": [
    "$\\frac23$ città, $\\frac13$ campagna",
    "$\\frac23$ city, $\\frac13$ country"
   ],
   "i": [
    "Autovettore di $\\lambda = 1$: $-0{,}1x + 0{,}2y = 0$.",
    "Eigenvector for $\\lambda = 1$: $-0.1x + 0.2y = 0$."
   ],
   "l": 2
  },
  {
   "t": [
    "Fibonacci: $\\begin{pmatrix} F_{n+1} \\\\ F_n \\end{pmatrix} = \\begin{pmatrix} 1 & 1 \\\\ 1 & 0 \\end{pmatrix}\\begin{pmatrix} F_n \\\\ F_{n-1} \\end{pmatrix}$. Autovalori?",
    "Fibonacci: $\\begin{pmatrix} F_{n+1} \\\\ F_n \\end{pmatrix} = \\begin{pmatrix} 1 & 1 \\\\ 1 & 0 \\end{pmatrix}\\begin{pmatrix} F_n \\\\ F_{n-1} \\end{pmatrix}$. Eigenvalues?"
   ],
   "r": "$\\frac{1 \\pm \\sqrt5}2$",
   "i": [
    "$\\lambda^2 - \\lambda - 1 = 0$: compare la sezione aurea.",
    "$\\lambda^2 - \\lambda - 1 = 0$: the golden ratio appears."
   ],
   "l": 3
  },
  {
   "t": [
    "Una matrice $2 \\times 2$ ha traccia 7 e determinante 12. Autovalori?",
    "A $2 \\times 2$ matrix has trace 7 and determinant 12. Eigenvalues?"
   ],
   "r": "$3$, $4$",
   "i": [
    "Due numeri con somma 7 e prodotto 12.",
    "Two numbers with sum 7 and product 12."
   ],
   "l": 1
  }
 ],
 "formulario": [
  {
   "f": "$A\\mathbf{v} = \\lambda\\mathbf{v}$, $\\mathbf{v} \\neq \\mathbf{0}$",
   "d": [
    "Definizione.",
    "Definition."
   ]
  },
  {
   "f": "$\\det(A - \\lambda I) = 0$",
   "d": [
    "Equazione caratteristica.",
    "Characteristic equation."
   ]
  },
  {
   "f": "$\\lambda^2 - \\mathrm{tr}(A)\\lambda + \\det A = 0$",
   "d": [
    "Caso $2 \\times 2$.",
    "$2 \\times 2$ case."
   ]
  },
  {
   "f": "$\\lambda_1 + \\lambda_2 = \\mathrm{tr}A$ · $\\lambda_1\\lambda_2 = \\det A$",
   "d": [
    "Controllo veloce.",
    "Quick check."
   ]
  },
  {
   "f": "$A^n\\mathbf{v} = \\lambda^n\\mathbf{v}$ · $A = PDP^{-1}$",
   "d": [
    "Potenze e diagonalizzazione.",
    "Powers and diagonalisation."
   ]
  }
 ],
 "casi": [
  {
   "titolo": [
    "Autovalori e autovettori, tutti i passaggi",
    "Eigenvalues and eigenvectors, every step"
   ],
   "testo": [
    "$A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$",
    "$A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$"
   ],
   "passi": [
    {
     "p": "$A - \\lambda I = \\begin{pmatrix} 4 - \\lambda & 1 \\\\ 2 & 3 - \\lambda \\end{pmatrix}$",
     "perche": [
      "Tolgo $\\lambda$ dalla diagonale.",
      "Subtract $\\lambda$ on the diagonal."
     ]
    },
    {
     "p": "$(4 - \\lambda)(3 - \\lambda) - 2 = \\lambda^2 - 7\\lambda + 10$",
     "perche": [
      "Determinante.",
      "Determinant."
     ]
    },
    {
     "p": "$(\\lambda - 5)(\\lambda - 2) = 0$",
     "perche": [
      "Somma 7, prodotto 10.",
      "Sum 7, product 10."
     ]
    },
    {
     "p": [
      "$\\lambda = 5$: $-x + y = 0 \\Rightarrow \\mathbf{v}_1 = (1, 1)$",
      "$\\lambda = 5$: $-x + y = 0 \\Rightarrow \\mathbf{v}_1 = (1, 1)$"
     ],
     "perche": [
      "Prima riga di $A - 5I$.",
      "First row of $A - 5I$."
     ]
    },
    {
     "p": [
      "$\\lambda = 2$: $2x + y = 0 \\Rightarrow \\mathbf{v}_2 = (1, -2)$",
      "$\\lambda = 2$: $2x + y = 0 \\Rightarrow \\mathbf{v}_2 = (1, -2)$"
     ]
    },
    {
     "p": [
      "Verifica: $A(1, -2) = (4 - 2, 2 - 6) = (2, -4)$ ✓",
      "Check: $A(1, -2) = (4 - 2, 2 - 6) = (2, -4)$ ✓"
     ],
     "perche": [
      "Sempre controllare.",
      "Always check."
     ]
    }
   ],
   "risultato": [
    "$\\lambda = 5, 2$",
    "$\\lambda = 5, 2$"
   ]
  }
 ],
 "dimostrazioni": [
  {
   "titolo": [
    "Autovettori di autovalori diversi sono indipendenti",
    "Eigenvectors of distinct eigenvalues are independent"
   ],
   "enunciato": [
    "Se $A\\mathbf{v} = \\lambda\\mathbf{v}$, $A\\mathbf{w} = \\mu\\mathbf{w}$ e $\\lambda \\neq \\mu$, allora $\\mathbf{v}$ e $\\mathbf{w}$ non sono sulla stessa retta.",
    "If $A\\mathbf{v} = \\lambda\\mathbf{v}$, $A\\mathbf{w} = \\mu\\mathbf{w}$ and $\\lambda \\neq \\mu$, then $\\mathbf{v}$ and $\\mathbf{w}$ are not on the same line."
   ],
   "tipo": [
    "per assurdo",
    "by contradiction"
   ],
   "passi": [
    [
     "Suppongo $\\mathbf{w} = k\\mathbf{v}$ con $k \\neq 0$.",
     "Assume $\\mathbf{w} = k\\mathbf{v}$ with $k \\neq 0$."
    ],
    [
     "$A\\mathbf{w} = kA\\mathbf{v} = k\\lambda\\mathbf{v} = \\lambda\\mathbf{w}$.",
     "$A\\mathbf{w} = kA\\mathbf{v} = k\\lambda\\mathbf{v} = \\lambda\\mathbf{w}$."
    ],
    [
     "Ma $A\\mathbf{w} = \\mu\\mathbf{w}$: quindi $(\\lambda - \\mu)\\mathbf{w} = \\mathbf{0}$.",
     "But $A\\mathbf{w} = \\mu\\mathbf{w}$: so $(\\lambda - \\mu)\\mathbf{w} = \\mathbf{0}$."
    ],
    [
     "$\\mathbf{w} \\neq \\mathbf{0}$, quindi $\\lambda = \\mu$: contraddizione.",
     "$\\mathbf{w} \\neq \\mathbf{0}$, so $\\lambda = \\mu$: contradiction."
    ]
   ]
  }
 ]
});
