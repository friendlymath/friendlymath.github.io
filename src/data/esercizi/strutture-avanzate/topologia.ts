// Scheda generata da una sorgente bilingue: testi originali.
import { bilingue } from '../../../lib/esercizi-bilingue';
export default bilingue({
 "esercizi": [
  {
   "t": [
    "Calcola $V - S + F$ per il tetraedro ($V = 4$, $S = 6$, $F = 4$).",
    "Compute $V - E + F$ for the tetrahedron ($V = 4$, $E = 6$, $F = 4$)."
   ],
   "r": "2",
   "i": [
    "$4 - 6 + 4$.",
    "$4 - 6 + 4$."
   ],
   "l": 1
  },
  {
   "t": [
    "Quanti spigoli ha un cubo?",
    "How many edges does a cube have?"
   ],
   "r": "12",
   "i": [
    "4 sopra, 4 sotto, 4 verticali.",
    "4 on top, 4 at the bottom, 4 vertical."
   ],
   "l": 1
  },
  {
   "t": [
    "Un poliedro senza buchi ha 10 vertici e 15 spigoli. Quante facce ha?",
    "A polyhedron without holes has 10 vertices and 15 edges. How many faces?"
   ],
   "r": "7",
   "i": [
    "Usa $V - S + F = 2$.",
    "Use $V - E + F = 2$."
   ],
   "l": 1
  },
  {
   "t": [
    "Un icosaedro ha 12 vertici e 30 spigoli. Quante facce ha?",
    "An icosahedron has 12 vertices and 30 edges. How many faces?"
   ],
   "r": "20",
   "i": [
    "Usa $V - S + F = 2$.",
    "Use $V - E + F = 2$."
   ],
   "l": 1
  },
  {
   "t": [
    "Una piramide a base pentagonale: quanti vertici, spigoli e facce?",
    "A pentagonal pyramid: how many vertices, edges and faces?"
   ],
   "r": [
    "$V = 6$, $S = 10$, $F = 6$",
    "$V = 6$, $E = 10$, $F = 6$"
   ],
   "i": [
    "Base: 5 vertici e 5 spigoli; più la punta e 5 spigoli laterali.",
    "Base: 5 vertices and 5 edges; plus the apex and 5 side edges."
   ],
   "l": 2
  },
  {
   "t": [
    "Un prisma a base triangolare: calcola $V - S + F$.",
    "A triangular prism: compute $V - E + F$."
   ],
   "r": "2",
   "i": [
    "$V = 6$, $S = 9$, $F = 5$.",
    "$V = 6$, $E = 9$, $F = 5$."
   ],
   "l": 1
  },
  {
   "t": [
    "Un prisma con base di $n$ lati ha quanti vertici?",
    "A prism whose base has $n$ sides has how many vertices?"
   ],
   "r": "$2n$",
   "i": [
    "$n$ sopra e $n$ sotto.",
    "$n$ on top and $n$ at the bottom."
   ],
   "l": 2
  },
  {
   "t": [
    "Un prisma con base di $n$ lati ha quanti spigoli?",
    "A prism whose base has $n$ sides has how many edges?"
   ],
   "r": "$3n$",
   "i": [
    "$n$ sopra, $n$ sotto, $n$ laterali.",
    "$n$ on top, $n$ at the bottom, $n$ at the sides."
   ],
   "l": 2
  },
  {
   "t": [
    "Un poliedro senza buchi ha 8 facce e 12 vertici. Quanti spigoli?",
    "A polyhedron without holes has 8 faces and 12 vertices. How many edges?"
   ],
   "r": "18",
   "i": [
    "Usa $V - S + F = 2$.",
    "Use $V - E + F = 2$."
   ],
   "l": 2
  },
  {
   "t": [
    "Una cornice (con un buco) ha $V = 16$ e $F = 16$. Se $V - S + F = 0$, quanti spigoli ha?",
    "A picture frame (with one hole) has $V = 16$ and $F = 16$. If $V - E + F = 0$, how many edges?"
   ],
   "r": "32",
   "i": [
    "Con un buco la caratteristica è $0$, non $2$.",
    "With one hole the characteristic is $0$, not $2$."
   ],
   "l": 2
  },
  {
   "t": [
    "Quanto vale la caratteristica di Eulero di una sfera?",
    "What is the Euler characteristic of a sphere?"
   ],
   "r": "2",
   "i": [
    "È il valore per tutti i poliedri senza buchi.",
    "It is the value for every polyhedron without holes."
   ],
   "l": 1
  },
  {
   "t": [
    "Quanto vale la caratteristica di Eulero di una ciambella?",
    "What is the Euler characteristic of a doughnut?"
   ],
   "r": "0",
   "i": [
    "Come la cornice.",
    "Like the picture frame."
   ],
   "l": 2
  },
  {
   "t": [
    "Un grafo ha gradi $2, 2, 2, 2$. Esiste un giro chiuso che usa ogni linea una volta?",
    "A graph has degrees $2, 2, 2, 2$. Is there a closed walk using every line once?"
   ],
   "r": [
    "Sì: zero gradi dispari",
    "Yes: zero odd degrees"
   ],
   "i": [
    "Conta i gradi dispari.",
    "Count the odd degrees."
   ],
   "l": 1
  },
  {
   "t": [
    "Un grafo ha gradi $3, 3, 2, 2$. Esiste un percorso che usa ogni linea una volta?",
    "A graph has degrees $3, 3, 2, 2$. Is there a walk using every line once?"
   ],
   "r": [
    "Sì, da un punto di grado 3 all’altro",
    "Yes, from one degree-3 point to the other"
   ],
   "i": [
    "Due gradi dispari.",
    "Two odd degrees."
   ],
   "l": 1
  },
  {
   "t": [
    "Un grafo ha gradi $3, 3, 3, 3$. Esiste un percorso che usa ogni linea una volta?",
    "A graph has degrees $3, 3, 3, 3$. Is there a walk using every line once?"
   ],
   "r": [
    "No: quattro gradi dispari",
    "No: four odd degrees"
   ],
   "i": [
    "Più di due gradi dispari.",
    "More than two odd degrees."
   ],
   "l": 1
  },
  {
   "t": [
    "A Königsberg, quali sono i gradi delle quattro terre?",
    "In Königsberg, what are the degrees of the four land masses?"
   ],
   "r": "$5, 3, 3, 3$",
   "i": [
    "L’isola centrale tocca 5 ponti.",
    "The central island touches 5 bridges."
   ],
   "l": 1
  },
  {
   "t": [
    "Un grafo ha 4 linee. Quanto fa la somma di tutti i gradi?",
    "A graph has 4 lines. What is the sum of all degrees?"
   ],
   "r": "8",
   "i": [
    "Ogni linea ha due estremi.",
    "Every line has two ends."
   ],
   "l": 2
  },
  {
   "t": [
    "Un grafo ha gradi $1, 2, 3, 4$. Quante linee ha?",
    "A graph has degrees $1, 2, 3, 4$. How many lines?"
   ],
   "r": "5",
   "i": [
    "Somma dei gradi diviso 2.",
    "Sum of degrees divided by 2."
   ],
   "l": 2
  },
  {
   "t": [
    "Può esistere un grafo con gradi $1, 1, 1$?",
    "Can a graph have degrees $1, 1, 1$?"
   ],
   "r": [
    "No: la somma dei gradi deve essere pari",
    "No: the sum of degrees must be even"
   ],
   "i": [
    "Somma dei gradi = 2 × numero di linee.",
    "Sum of degrees = 2 × number of lines."
   ],
   "l": 3
  },
  {
   "t": [
    "Nel grafo «casa» (un quadrato con un tetto triangolo) i gradi sono $2, 3, 3, 2, 2$. Si può disegnare senza staccare la penna e senza ripassare?",
    "In the “house” graph (a square with a triangle roof) the degrees are $2, 3, 3, 2, 2$. Can it be drawn without lifting the pen or retracing?"
   ],
   "r": [
    "Sì, partendo da un vertice di grado 3",
    "Yes, starting from a degree-3 vertex"
   ],
   "i": [
    "Due gradi dispari.",
    "Two odd degrees."
   ],
   "l": 2
  },
  {
   "t": [
    "La «busta aperta» con le due diagonali del quadrato ha gradi $3, 3, 4, 4, 2$. Si può disegnare in un tratto solo?",
    "The “open envelope” with both diagonals of the square has degrees $3, 3, 4, 4, 2$. Can it be drawn in one stroke?"
   ],
   "r": [
    "Sì",
    "Yes"
   ],
   "i": [
    "Due gradi dispari.",
    "Two odd degrees."
   ],
   "l": 2
  },
  {
   "t": [
    "Un quadrato con entrambe le diagonali (senza tetto) ha 4 vertici di grado 3. Si può disegnare in un tratto solo?",
    "A square with both diagonals (no roof) has 4 vertices of degree 3. Can it be drawn in one stroke?"
   ],
   "r": [
    "No",
    "No"
   ],
   "i": [
    "Quattro gradi dispari.",
    "Four odd degrees."
   ],
   "l": 2
  },
  {
   "t": [
    "Una tazza con un manico è equivalente a…",
    "A mug with one handle is equivalent to…"
   ],
   "r": [
    "una ciambella",
    "a doughnut"
   ],
   "i": [
    "Conta i buchi.",
    "Count the holes."
   ],
   "l": 1
  },
  {
   "t": [
    "Una palla è equivalente a una ciambella?",
    "Is a ball equivalent to a doughnut?"
   ],
   "r": [
    "No: per fare il buco bisogna strappare",
    "No: making the hole needs a tear"
   ],
   "i": [
    "Il numero di buchi è un invariante.",
    "The number of holes is an invariant."
   ],
   "l": 1
  },
  {
   "t": [
    "Quanti buchi ha la lettera B, vista come figura piena?",
    "How many holes does the letter B have, seen as a solid shape?"
   ],
   "r": "2",
   "i": [
    "Due occhielli chiusi.",
    "Two closed loops."
   ],
   "l": 1
  },
  {
   "t": [
    "Quali di queste lettere sono equivalenti a O: A, C, D, P?",
    "Which of these letters are equivalent to O: A, C, D, P?"
   ],
   "r": "A, D, P",
   "i": [
    "Un solo buco; la C non ne ha.",
    "Exactly one hole; C has none."
   ],
   "l": 2
  },
  {
   "t": [
    "Le lettere L, M, N sono equivalenti tra loro?",
    "Are the letters L, M, N equivalent to one another?"
   ],
   "r": [
    "Sì: sono tutte un tratto senza buchi",
    "Yes: they are all a stroke with no holes"
   ],
   "i": [
    "Si possono stirare in un segmento.",
    "They can be stretched into a segment."
   ],
   "l": 2
  },
  {
   "t": [
    "Un paio di occhiali (due lenti) quanti buchi ha?",
    "How many holes does a pair of glasses (two lenses) have?"
   ],
   "r": "2",
   "i": [
    "Una per lente.",
    "One per lens."
   ],
   "l": 1
  },
  {
   "t": [
    "Quante facce ha un normale anello di carta?",
    "How many sides does an ordinary paper ring have?"
   ],
   "r": "2",
   "i": [
    "Dentro e fuori.",
    "Inside and outside."
   ],
   "l": 1
  },
  {
   "t": [
    "Quanti bordi ha un nastro di Möbius?",
    "How many edges does a Möbius strip have?"
   ],
   "r": "1",
   "i": [
    "Seguilo con il dito.",
    "Follow it with your finger."
   ],
   "l": 1
  },
  {
   "t": [
    "Che cosa succede tagliando il nastro di Möbius lungo la linea di mezzo?",
    "What happens when you cut a Möbius strip along its middle line?"
   ],
   "r": [
    "Resta un unico anello, più lungo",
    "It stays a single, longer loop"
   ],
   "i": [
    "Tranello: non si divide in due.",
    "Trap: it does not split in two."
   ],
   "l": 2
  },
  {
   "t": [
    "Vero o falso: un quadrato e un cerchio sono equivalenti in topologia.",
    "True or false: a square and a circle are equivalent in topology."
   ],
   "r": [
    "Vero",
    "True"
   ],
   "i": [
    "Gli spigoli si arrotondano senza strappi.",
    "Corners can be rounded without tearing."
   ],
   "l": 1
  },
  {
   "t": [
    "Vero o falso: un segmento e un cerchio sono equivalenti.",
    "True or false: a segment and a circle are equivalent."
   ],
   "r": [
    "Falso: per chiudere il segmento bisogna incollare",
    "False: closing the segment needs gluing"
   ],
   "i": [
    "Incollare non è permesso.",
    "Gluing is not allowed."
   ],
   "l": 2
  }
 ],
 "problemi": [
  {
   "t": [
    "Un pallone da calcio classico è cucito con pentagoni ed esagoni: 12 pentagoni e 20 esagoni. Ogni spigolo è condiviso da due facce, ogni vertice da tre. Quanti vertici e spigoli ha? Verifica la formula di Eulero.",
    "A classic football is stitched from 12 pentagons and 20 hexagons. Each edge is shared by two faces, each vertex by three. How many vertices and edges? Check Euler’s formula."
   ],
   "r": [
    "$S = 90$, $V = 60$, $F = 32$: $60 - 90 + 32 = 2$",
    "$E = 90$, $V = 60$, $F = 32$: $60 - 90 + 32 = 2$"
   ],
   "i": [
    "Lati totali $12 \\cdot 5 + 20 \\cdot 6 = 180$: dividi per 2 per gli spigoli, per 3 per i vertici.",
    "Total sides $12 \\cdot 5 + 20 \\cdot 6 = 180$: divide by 2 for edges, by 3 for vertices."
   ],
   "l": 2
  },
  {
   "t": [
    "Un parco ha 6 incroci con gradi $2, 4, 3, 4, 5, 2$. Il custode vuole percorrere ogni vialetto una volta e tornare al punto di partenza. Quanti vialetti nuovi deve costruire, al minimo?",
    "A park has 6 crossings with degrees $2, 4, 3, 4, 5, 2$. The keeper wants to walk every path once and return to the start. What is the fewest new paths needed?"
   ],
   "r": [
    "1: un vialetto tra gli incroci di grado 3 e 5",
    "1: a path between the degree-3 and degree-5 crossings"
   ],
   "i": [
    "Servono zero gradi dispari; un nuovo vialetto cambia la parità di due incroci.",
    "You need zero odd degrees; a new path changes the parity of two crossings."
   ],
   "l": 2
  },
  {
   "t": [
    "Dimostra che in un poliedro senza buchi formato solo da triangoli, con ogni vertice condiviso da 5 triangoli, le facce sono 20.",
    "Show that a hole-free polyhedron made only of triangles, with 5 triangles at every vertex, has 20 faces."
   ],
   "r": [
    "$S = \\frac{3F}{2}$, $V = \\frac{3F}{5}$; $\\frac{3F}{5} - \\frac{3F}{2} + F = 2$ dà $F = 20$",
    "$E = \\frac{3F}{2}$, $V = \\frac{3F}{5}$; $\\frac{3F}{5} - \\frac{3F}{2} + F = 2$ gives $F = 20$"
   ],
   "i": [
    "Conta i lati dei triangoli in due modi.",
    "Count the triangle sides in two ways."
   ],
   "l": 3
  }
 ],
 "formulario": [
  {
   "f": [
    "$V - S + F = 2$",
    "$V - E + F = 2$"
   ],
   "d": [
    "Poliedri senza buchi (caratteristica di Eulero della sfera).",
    "Polyhedra without holes (Euler characteristic of the sphere)."
   ]
  },
  {
   "f": [
    "con $g$ buchi: $V - S + F = 2 - 2g$",
    "with $g$ holes: $V - E + F = 2 - 2g$"
   ],
   "d": [
    "Ciambella ($g = 1$): $0$.",
    "Doughnut ($g = 1$): $0$."
   ]
  },
  {
   "f": [
    "somma dei gradi $= 2 \\times$ numero di linee",
    "sum of degrees $= 2 \\times$ number of lines"
   ],
   "d": [
    "Ogni linea ha due estremi.",
    "Every line has two ends."
   ]
  },
  {
   "f": [
    "percorso di Eulero: 0 o 2 vertici di grado dispari",
    "Euler walk: 0 or 2 vertices of odd degree"
   ],
   "d": [
    "0: giro chiuso; 2: da un dispari all’altro.",
    "0: closed round; 2: from one odd vertex to the other."
   ]
  }
 ],
 "casi": [
  {
   "titolo": [
    "Si può disegnare in un tratto solo?",
    "Can it be drawn in one stroke?"
   ],
   "testo": [
    "Una figura è fatta da un quadrato $ABCD$ con la diagonale $AC$. Si può disegnare senza staccare la penna e senza ripassare?",
    "A figure is a square $ABCD$ with the diagonal $AC$. Can it be drawn without lifting the pen or retracing?"
   ],
   "passi": [
    {
     "p": [
      "linee: $AB, BC, CD, DA, AC$",
      "lines: $AB, BC, CD, DA, AC$"
     ],
     "perche": [
      "Elenca i tratti.",
      "List the strokes."
     ]
    },
    {
     "p": [
      "gradi: $A = 3$, $B = 2$, $C = 3$, $D = 2$",
      "degrees: $A = 3$, $B = 2$, $C = 3$, $D = 2$"
     ],
     "perche": [
      "$A$ e $C$ toccano anche la diagonale.",
      "$A$ and $C$ also touch the diagonal."
     ]
    },
    {
     "p": [
      "gradi dispari: 2 ($A$ e $C$)",
      "odd degrees: 2 ($A$ and $C$)"
     ],
     "perche": [
      "Teorema di Eulero.",
      "Euler’s theorem."
     ]
    },
    {
     "p": "$A \\to B \\to C \\to D \\to A \\to C$",
     "perche": [
      "Un percorso esplicito da $A$ a $C$.",
      "An explicit walk from $A$ to $C$."
     ]
    }
   ],
   "risultato": [
    "Sì, partendo da $A$ e finendo in $C$ (o viceversa).",
    "Yes, starting at $A$ and finishing at $C$ (or the other way round)."
   ]
  }
 ],
 "dimostrazioni": [
  {
   "titolo": [
    "Il numero di vertici di grado dispari è pari",
    "The number of odd-degree vertices is even"
   ],
   "enunciato": [
    "In ogni grafo, i vertici di grado dispari sono in numero pari.",
    "In every graph, the vertices of odd degree are even in number."
   ],
   "tipo": [
    "diretta",
    "direct"
   ],
   "passi": [
    [
     "Ogni linea ha due estremi, quindi conta $2$ nella somma dei gradi: la somma di tutti i gradi è $2 \\times$ (numero di linee), un numero pari.",
     "Every line has two ends, so it counts $2$ in the sum of degrees: the sum of all degrees is $2 \\times$ (number of lines), an even number."
    ],
    [
     "Separa la somma in due parti: i gradi pari e i gradi dispari. La somma dei gradi pari è pari.",
     "Split the sum into two parts: the even degrees and the odd degrees. The sum of the even degrees is even."
    ],
    [
     "Quindi anche la somma dei gradi dispari è pari (pari − pari = pari).",
     "So the sum of the odd degrees is also even (even − even = even)."
    ],
    [
     "Una somma di numeri dispari è pari solo se gli addendi sono in numero pari. ∎",
     "A sum of odd numbers is even only if there is an even number of terms. ∎"
    ]
   ]
  }
 ]
});
