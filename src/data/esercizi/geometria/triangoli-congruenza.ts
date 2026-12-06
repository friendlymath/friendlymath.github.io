// Scheda generata da una sorgente bilingue: testi originali.
import { bilingue } from '../../../lib/esercizi-bilingue';
export default bilingue({
 "esercizi": [
  {
   "t": [
    "Un triangolo ha angoli 50° e 60°. Il terzo?",
    "A triangle has angles 50° and 60°. The third?"
   ],
   "r": "70°",
   "i": [
    "La somma degli angoli interni di un triangolo è 180°.",
    "The interior angles of a triangle add up to 180°."
   ]
  },
  {
   "t": [
    "Può un triangolo avere due angoli retti?",
    "Can a triangle have two right angles?"
   ],
   "r": [
    "No",
    "No"
   ],
   "i": [
    "Sarebbero già 180°: il terzo angolo varrebbe 0.",
    "That’s already 180°: the third angle would be 0."
   ]
  },
  {
   "t": [
    "Esiste un triangolo di lati 3, 4, 8?",
    "Is there a triangle with sides 3, 4, 8?"
   ],
   "r": [
    "No: $3 + 4 < 8$",
    "No: $3 + 4 < 8$"
   ],
   "i": [
    "**Disuguaglianza triangolare**: ogni lato è minore della somma degli altri due.",
    "**Triangle inequality**: each side is less than the sum of the other two."
   ]
  },
  {
   "t": [
    "E di lati 3, 4, 7?",
    "And with sides 3, 4, 7?"
   ],
   "r": [
    "No: degenere (schiacciato)",
    "No: degenerate (flat)"
   ],
   "i": [
    "Tranello: con l’uguaglianza i tre punti sono allineati.",
    "Trap: with equality the three points are collinear."
   ]
  },
  {
   "t": [
    "Un angolo esterno di un triangolo misura 110°; uno degli interni non adiacenti 40°. L’altro?",
    "An exterior angle of a triangle is 110°; one non-adjacent interior angle is 40°. The other?"
   ],
   "r": "70°",
   "i": [
    "**Angolo esterno** = somma dei due interni non adiacenti.",
    "**Exterior angle** = sum of the two non-adjacent interior angles."
   ]
  },
  {
   "t": [
    "Triangolo isoscele con angolo al vertice 40°. Angoli alla base?",
    "Isosceles triangle with apex angle 40°. Base angles?"
   ],
   "r": [
    "70° e 70°",
    "70° and 70°"
   ],
   "i": [
    "Nel triangolo isoscele gli angoli alla base sono **uguali**.",
    "In an isosceles triangle the base angles are **equal**."
   ]
  },
  {
   "t": [
    "Triangolo isoscele con un angolo di 100°. Gli altri?",
    "Isosceles triangle with a 100° angle. The others?"
   ],
   "r": [
    "40° e 40°",
    "40° and 40°"
   ],
   "i": [
    "Tranello: 100° non può essere un angolo alla base (due da 100° superano 180°).",
    "Trap: 100° can’t be a base angle (two of them exceed 180°)."
   ]
  },
  {
   "t": [
    "Triangolo isoscele con un angolo di 70°. Gli altri?",
    "Isosceles triangle with a 70° angle. The others?"
   ],
   "r": [
    "70° e 40°, oppure 55° e 55°",
    "70° and 40°, or 55° and 55°"
   ],
   "i": [
    "Se non è detto dov’è l’angolo, considera **entrambi** i casi.",
    "If it doesn’t say where the angle is, consider **both** cases."
   ]
  },
  {
   "t": [
    "Quali sono i criteri di congruenza dei triangoli?",
    "What are the triangle congruence criteria?"
   ],
   "r": [
    "LAL, ALA, LLL",
    "SAS, ASA, SSS"
   ],
   "i": [
    "Tre informazioni scelte bene bastano a fissare il triangolo.",
    "Three well-chosen pieces of information fix the triangle."
   ]
  },
  {
   "t": [
    "Due triangoli con i tre angoli uguali sono congruenti?",
    "Are two triangles with three equal angles congruent?"
   ],
   "r": [
    "No: solo simili",
    "No: only similar"
   ],
   "i": [
    "AAA non è un criterio di congruenza: la grandezza può cambiare.",
    "AAA isn’t a congruence criterion: the size can change."
   ]
  },
  {
   "t": [
    "Due lati e un angolo **non compreso** uguali bastano?",
    "Do two sides and a **non-included** angle suffice?"
   ],
   "r": [
    "Non in generale",
    "Not in general"
   ],
   "i": [
    "Tranello: con LLA possono esistere **due** triangoli diversi (caso ambiguo).",
    "Trap: with SSA there can be **two** different triangles (ambiguous case)."
   ]
  },
  {
   "t": [
    "$AB = DE$, $\\hat A = \\hat D$, $AC = DF$. Che criterio?",
    "$AB = DE$, $\\hat A = \\hat D$, $AC = DF$. Which criterion?"
   ],
   "r": [
    "LAL",
    "SAS"
   ],
   "i": [
    "L’angolo deve stare **tra** i due lati.",
    "The angle must lie **between** the two sides."
   ]
  },
  {
   "t": [
    "$\\hat A = \\hat D$, $AB = DE$, $\\hat B = \\hat E$. Che criterio?",
    "$\\hat A = \\hat D$, $AB = DE$, $\\hat B = \\hat E$. Which criterion?"
   ],
   "r": [
    "ALA",
    "ASA"
   ],
   "i": [
    "Il lato è quello **compreso** fra i due angoli.",
    "The side is the one **between** the two angles."
   ]
  },
  {
   "t": [
    "$\\hat A = \\hat D$, $\\hat B = \\hat E$, $BC = EF$. Congruenti?",
    "$\\hat A = \\hat D$, $\\hat B = \\hat E$, $BC = EF$. Congruent?"
   ],
   "r": [
    "Sì (ALA generalizzato)",
    "Yes (generalised ASA)"
   ],
   "s": [
    "anche $\\hat C = \\hat F$",
    "also $\\hat C = \\hat F$"
   ],
   "i": [
    "Due angoli uguali implicano il terzo uguale: ci si riconduce ad ALA.",
    "Two equal angles force the third: reduce to ASA."
   ]
  },
  {
   "t": [
    "In un triangolo, al lato maggiore si oppone…",
    "In a triangle, opposite the longest side is…"
   ],
   "r": [
    "l’angolo maggiore",
    "the largest angle"
   ],
   "i": [
    "Lati e angoli opposti sono nello stesso ordine.",
    "Sides and opposite angles come in the same order."
   ]
  },
  {
   "t": [
    "Angoli 30°, 70°, 80°: qual è il lato più corto?",
    "Angles 30°, 70°, 80°: which side is shortest?"
   ],
   "r": [
    "quello opposto a 30°",
    "the one opposite 30°"
   ],
   "i": [
    "Angolo minore ↔ lato minore.",
    "Smallest angle ↔ shortest side."
   ]
  },
  {
   "t": [
    "Somma degli angoli interni di un esagono.",
    "Sum of the interior angles of a hexagon."
   ],
   "r": "720°",
   "s": "$(6 - 2) \\cdot 180°$",
   "i": [
    "Un poligono di $n$ lati si divide in $n - 2$ triangoli.",
    "An $n$-sided polygon splits into $n - 2$ triangles."
   ]
  },
  {
   "t": [
    "Ogni angolo di un ottagono regolare.",
    "Each angle of a regular octagon."
   ],
   "r": "135°",
   "s": "$\\frac{6 \\cdot 180°}{8}$",
   "i": [
    "Somma diviso numero di angoli.",
    "Sum divided by the number of angles."
   ]
  },
  {
   "t": [
    "Somma degli angoli **esterni** di un qualsiasi poligono convesso?",
    "Sum of the **exterior** angles of any convex polygon?"
   ],
   "r": "360°",
   "i": [
    "Girando attorno al poligono fai un giro completo.",
    "Walking round the polygon you make one full turn."
   ]
  },
  {
   "t": [
    "Un poligono regolare ha angoli esterni di 24°. Quanti lati?",
    "A regular polygon has 24° exterior angles. How many sides?"
   ],
   "r": "15",
   "s": "$360 : 24$",
   "i": [
    "Formula inversa dalla somma degli esterni.",
    "Inverse formula from the exterior sum."
   ]
  },
  {
   "t": [
    "Rette parallele tagliate da una trasversale: angoli alterni interni sono…",
    "Parallel lines cut by a transversal: alternate interior angles are…"
   ],
   "r": [
    "congruenti",
    "congruent"
   ],
   "i": [
    "È la proprietà che dimostra la somma di 180°.",
    "It’s the property behind the 180° sum."
   ]
  },
  {
   "t": [
    "Angoli coniugati interni con rette parallele: 65° e…?",
    "Co-interior angles with parallel lines: 65° and…?"
   ],
   "r": "115°",
   "i": [
    "Coniugati interni sono **supplementari**.",
    "Co-interior angles are **supplementary**."
   ]
  },
  {
   "t": [
    "Due angoli opposti al vertice: uno è 38°. L’altro?",
    "Two vertically opposite angles: one is 38°. The other?"
   ],
   "r": "38°",
   "i": [
    "Opposti al vertice sono uguali (non supplementari!).",
    "Vertically opposite angles are equal (not supplementary!)."
   ]
  },
  {
   "t": [
    "In un triangolo isoscele, l’altezza sulla base è anche…",
    "In an isosceles triangle, the height to the base is also…"
   ],
   "r": [
    "mediana e bisettrice",
    "median and bisector"
   ],
   "i": [
    "Si dimostra con LAL o LLL sui due mezzi triangoli.",
    "Proved with SAS or SSS on the two halves."
   ]
  },
  {
   "t": [
    "In un triangolo equilatero, ogni angolo?",
    "In an equilateral triangle, each angle?"
   ],
   "r": "60°",
   "i": [
    "Tre lati uguali → tre angoli uguali.",
    "Three equal sides → three equal angles."
   ]
  },
  {
   "t": [
    "Lati 5, 5, 5 e lati 5, 5, 6: stessi angoli?",
    "Sides 5, 5, 5 and sides 5, 5, 6: same angles?"
   ],
   "r": [
    "No",
    "No"
   ],
   "i": [
    "Il terzo lato decide l’angolo al vertice (LLL).",
    "The third side determines the apex angle (SSS)."
   ]
  },
  {
   "t": [
    "Il punto medio $M$ di $AB$, e $P$ sull’asse di $AB$: cosa si sa di $PA$ e $PB$?",
    "Midpoint $M$ of $AB$, and $P$ on the perpendicular bisector of $AB$: what about $PA$ and $PB$?"
   ],
   "r": "$PA = PB$",
   "s": [
    "triangoli $PMA$ e $PMB$ congruenti per LAL",
    "triangles $PMA$ and $PMB$ congruent by SAS"
   ],
   "i": [
    "L’**asse** è il luogo dei punti equidistanti dagli estremi.",
    "The **perpendicular bisector** is the set of points equidistant from the ends."
   ]
  },
  {
   "t": [
    "Un parallelogramma: la diagonale lo divide in due triangoli…",
    "A parallelogram: a diagonal splits it into two triangles that are…"
   ],
   "r": [
    "congruenti (ALA)",
    "congruent (ASA)"
   ],
   "i": [
    "Angoli alterni interni + lato comune.",
    "Alternate interior angles + the common side."
   ]
  },
  {
   "t": [
    "Trova l’errore: «due triangoli con due lati uguali sono congruenti».",
    "Find the mistake: “two triangles with two equal sides are congruent”."
   ],
   "r": [
    "Manca il terzo dato (angolo compreso o terzo lato)",
    "A third fact is missing (included angle or third side)"
   ],
   "i": [
    "Due lati come le aste di un compasso: l’apertura cambia.",
    "Two sides are like compass arms: the opening can change."
   ]
  },
  {
   "t": [
    "Gli angoli di un triangolo sono in rapporto 1 : 2 : 3. Quali sono?",
    "A triangle’s angles are in ratio 1 : 2 : 3. What are they?"
   ],
   "r": [
    "30°, 60°, 90°",
    "30°, 60°, 90°"
   ],
   "s": "$180 : 6 = 30$",
   "i": [
    "Ripartizione proporzionale di 180°.",
    "Share 180° proportionally."
   ]
  }
 ],
 "problemi": [
  {
   "t": [
    "Per misurare la larghezza di un fiume, Ada pianta un paletto, cammina lungo la riva e costruisce un triangolo congruente a terra. Quale criterio usa se riproduce un lato e i due angoli adiacenti?",
    "To measure a river’s width, Ada builds a congruent triangle on land. Which criterion does she use if she copies one side and the two adjacent angles?"
   ],
   "r": [
    "ALA",
    "ASA"
   ],
   "i": [
    "La congruenza permette di misurare a distanza.",
    "Congruence lets you measure at a distance."
   ],
   "l": 2
  },
  {
   "t": [
    "Un tetto a capanna è un triangolo isoscele con angolo al colmo 110°. Inclinazione delle falde?",
    "A gable roof is an isosceles triangle with a 110° ridge angle. Pitch of the slopes?"
   ],
   "r": "35°",
   "s": "$(180 - 110) : 2$",
   "i": [
    "Angoli alla base uguali.",
    "Equal base angles."
   ],
   "l": 1
  },
  {
   "t": [
    "Un telaio triangolare non si deforma, uno quadrato sì. Perché?",
    "A triangular frame doesn’t deform, a square one does. Why?"
   ],
   "r": [
    "Per LLL i lati fissano il triangolo; il quadrilatero no",
    "By SSS the sides fix the triangle; the quadrilateral not"
   ],
   "i": [
    "È il motivo dei tralicci triangolari nelle strutture.",
    "That’s why structures use triangular trusses."
   ],
   "l": 3
  }
 ],
 "formulario": [
  {
   "f": "$\\hat A + \\hat B + \\hat C = 180°$",
   "d": [
    "Angoli del triangolo.",
    "Triangle angles."
   ]
  },
  {
   "f": "$|b - c| < a < b + c$",
   "d": [
    "Disuguaglianza triangolare.",
    "Triangle inequality."
   ]
  },
  {
   "f": [
    "LAL · ALA · LLL",
    "SAS · ASA · SSS"
   ],
   "d": [
    "Criteri di congruenza.",
    "Congruence criteria."
   ]
  },
  {
   "f": "$(n - 2) \\cdot 180°$",
   "d": [
    "Somma degli angoli di un poligono.",
    "Polygon angle sum."
   ]
  }
 ],
 "casi": [
  {
   "titolo": [
    "Dimostrare che due segmenti sono uguali",
    "Proving two segments equal"
   ],
   "testo": [
    "In $ABC$ isoscele su $AB$ ($CA = CB$), $M$ punto medio di $AB$. Dimostra che $CM \\perp AB$.",
    "In $ABC$ isosceles on $AB$ ($CA = CB$), $M$ midpoint of $AB$. Prove $CM \\perp AB$."
   ],
   "passi": [
    {
     "p": [
      "Triangoli $AMC$ e $BMC$: $CA = CB$ (ipotesi), $AM = MB$ ($M$ medio), $CM$ comune.",
      "Triangles $AMC$ and $BMC$: $CA = CB$ (given), $AM = MB$ ($M$ midpoint), $CM$ common."
     ],
     "perche": [
      "Elenco i dati per ciascun triangolo.",
      "List the data for each triangle."
     ]
    },
    {
     "p": [
      "Congruenti per LLL.",
      "Congruent by SSS."
     ]
    },
    {
     "p": [
      "Quindi $\\widehat{AMC} = \\widehat{BMC}$.",
      "So $\\widehat{AMC} = \\widehat{BMC}$."
     ],
     "perche": [
      "Elementi corrispondenti di triangoli congruenti.",
      "Corresponding parts of congruent triangles."
     ]
    },
    {
     "p": [
      "Sono adiacenti e sommano a 180°: ciascuno vale 90°.",
      "They’re adjacent and add to 180°: each is 90°."
     ]
    }
   ],
   "risultato": "$CM \\perp AB$"
  }
 ],
 "dimostrazioni": [
  {
   "titolo": [
    "La somma degli angoli di un triangolo",
    "The angle sum of a triangle"
   ],
   "enunciato": [
    "In ogni triangolo $\\hat A + \\hat B + \\hat C = 180°$.",
    "In every triangle $\\hat A + \\hat B + \\hat C = 180°$."
   ],
   "tipo": [
    "diretta",
    "direct"
   ],
   "passi": [
    [
     "Traccio per $C$ la parallela $r$ ad $AB$.",
     "Draw through $C$ the line $r$ parallel to $AB$."
    ],
    [
     "Gli angoli formati da $r$ con $CA$ e $CB$ sono alterni interni con $\\hat A$ e $\\hat B$: quindi uguali.",
     "The angles $r$ makes with $CA$ and $CB$ are alternate interior to $\\hat A$ and $\\hat B$: so equal."
    ],
    [
     "In $C$, questi due angoli e $\\hat C$ formano un angolo piatto: $180°$.",
     "At $C$, these two angles and $\\hat C$ make a straight angle: $180°$."
    ]
   ]
  }
 ]
});
