// Scheda generata da una sorgente bilingue: testi originali.
import { bilingue } from '../../../lib/esercizi-bilingue';
export default bilingue({
 "esercizi": [
  {
   "t": [
    "Calcola $\\frac12 + \\frac14$.",
    "Compute $\\frac12 + \\frac14$."
   ],
   "r": "$\\frac34$",
   "i": [
    "Denominatore comune 4.",
    "Common denominator 4."
   ]
  },
  {
   "t": [
    "Calcola $\\frac12 + \\frac14 + \\frac18 + \\frac1{16}$.",
    "Compute $\\frac12 + \\frac14 + \\frac18 + \\frac1{16}$."
   ],
   "r": "$\\frac{15}{16}$",
   "i": [
    "Manca sempre l’ultimo pezzo: $1 - \\frac1{16}$.",
    "The last piece is always missing: $1 - \\frac1{16}$."
   ]
  },
  {
   "t": [
    "Somma dei primi $n$ termini $\\frac12 + \\ldots + \\frac1{2^n}$.",
    "Sum of the first $n$ terms $\\frac12 + \\ldots + \\frac1{2^n}$."
   ],
   "r": "$1 - \\frac1{2^n}$",
   "i": [
    "Ogni passo dimezza la distanza che manca.",
    "Each step halves the remaining distance."
   ]
  },
  {
   "t": [
    "Quanti termini servono perché manchi meno di $\\frac1{1000}$?",
    "How many terms until less than $\\frac1{1000}$ is missing?"
   ],
   "r": "10",
   "s": "$2^{10} = 1024$",
   "i": [
    "Cerca la prima potenza di 2 oltre 1000.",
    "Find the first power of 2 above 1000."
   ]
  },
  {
   "t": [
    "$\\sum_{n=1}^{\\infty} \\frac1{2^n}$ = ?",
    "$\\sum_{n=1}^{\\infty} \\frac1{2^n}$ = ?"
   ],
   "r": "1",
   "i": [
    "Infiniti addendi, somma **finita**: il cuore della risposta a Zenone.",
    "Infinitely many terms, **finite** sum: the heart of the answer to Zeno."
   ]
  },
  {
   "t": [
    "Serie geometrica: $1 + q + q^2 + \\ldots$ con $|q| < 1$.",
    "Geometric series: $1 + q + q^2 + \\ldots$ with $|q| < 1$."
   ],
   "r": "$\\frac1{1 - q}$",
   "i": [
    "Chiama $S$ la somma: $S - qS = 1$.",
    "Call the sum $S$: $S - qS = 1$."
   ]
  },
  {
   "t": [
    "$1 + \\frac13 + \\frac19 + \\ldots$",
    "$1 + \\frac13 + \\frac19 + \\ldots$"
   ],
   "r": "$\\frac32$",
   "s": "$\\frac1{1 - 1/3}$",
   "i": [
    "$q = \\frac13$.",
    "$q = \\frac13$."
   ]
  },
  {
   "t": [
    "$\\frac13 + \\frac19 + \\frac1{27} + \\ldots$",
    "$\\frac13 + \\frac19 + \\frac1{27} + \\ldots$"
   ],
   "r": "$\\frac12$",
   "i": [
    "Tranello: la serie parte da $q$, non da 1: $\\frac{q}{1 - q}$.",
    "Trap: it starts at $q$, not 1: $\\frac{q}{1 - q}$."
   ]
  },
  {
   "t": [
    "$1 + 2 + 4 + 8 + \\ldots$ converge?",
    "Does $1 + 2 + 4 + 8 + \\ldots$ converge?"
   ],
   "r": [
    "No",
    "No"
   ],
   "i": [
    "Tranello: la formula vale solo per $|q| < 1$. Con $q = 2$ darebbe $-1$, che è assurdo.",
    "Trap: the formula needs $|q| < 1$. With $q = 2$ it gives $-1$, which is absurd."
   ]
  },
  {
   "t": [
    "$1 - 1 + 1 - 1 + \\ldots$ converge?",
    "Does $1 - 1 + 1 - 1 + \\ldots$ converge?"
   ],
   "r": [
    "No: oscilla fra 1 e 0",
    "No: it oscillates between 1 and 0"
   ],
   "i": [
    "$q = -1$, $|q| = 1$: fuori dal caso buono.",
    "$q = -1$, $|q| = 1$: outside the good case."
   ]
  },
  {
   "t": [
    "$0{,}\\overline{9}$ = ?",
    "$0.\\overline{9}$ = ?"
   ],
   "r": "1",
   "i": [
    "$\\frac9{10} + \\frac9{100} + \\ldots = \\frac{9/10}{1 - 1/10} = 1$.",
    "$\\frac9{10} + \\frac9{100} + \\ldots = \\frac{9/10}{1 - 1/10} = 1$."
   ]
  },
  {
   "t": [
    "$0{,}\\overline{3}$ come frazione con la serie.",
    "$0.\\overline{3}$ as a fraction via the series."
   ],
   "r": "$\\frac13$",
   "i": [
    "$\\frac{3/10}{9/10}$.",
    "$\\frac{3/10}{9/10}$."
   ]
  },
  {
   "t": [
    "Achille corre a 10 m/s, la tartaruga a 1 m/s con 90 m di vantaggio. Dopo quanto la raggiunge?",
    "Achilles runs at 10 m/s, the tortoise at 1 m/s with a 90 m lead. When does he catch it?"
   ],
   "r": "10 s",
   "s": "$\\frac{90}{10 - 1}$",
   "i": [
    "Velocità **relativa**: 9 m/s.",
    "**Relative** speed: 9 m/s."
   ]
  },
  {
   "t": [
    "Stessi dati: in quanti metri?",
    "Same data: after how many metres?"
   ],
   "r": "100 m",
   "i": [
    "$10 \\times 10$.",
    "$10 \\times 10$."
   ]
  },
  {
   "t": [
    "Stessi dati con la serie: Achille percorre $90 + 9 + 0{,}9 + \\ldots$",
    "Same data with the series: Achilles runs $90 + 9 + 0.9 + \\ldots$"
   ],
   "r": "100 m",
   "s": "$\\frac{90}{1 - 1/10}$",
   "i": [
    "Ogni «tappa» di Zenone è $\\frac1{10}$ della precedente.",
    "Each of Zeno’s “legs” is $\\frac1{10}$ of the previous one."
   ]
  },
  {
   "t": [
    "Stessi dati: tempi delle tappe $9 + 0{,}9 + 0{,}09 + \\ldots$ s. Somma?",
    "Same data: leg times $9 + 0.9 + 0.09 + \\ldots$ s. Sum?"
   ],
   "r": "10 s",
   "i": [
    "Infinite tappe, tempo finito: dove sbaglia Zenone.",
    "Infinitely many legs, finite time: where Zeno goes wrong."
   ]
  },
  {
   "t": [
    "Dicotomia: per percorrere 1 km devi prima farne mezzo, poi un quarto… Quanti passaggi?",
    "Dichotomy: to walk 1 km you first do half, then a quarter… How many stages?"
   ],
   "r": [
    "Infiniti",
    "Infinitely many"
   ],
   "i": [
    "Il punto non è il numero di passaggi, ma la loro somma.",
    "The point isn’t the number of stages but their sum."
   ]
  },
  {
   "t": [
    "Dicotomia a 5 km/h: tempo per fare 1 km?",
    "Dichotomy at 5 km/h: time to cover 1 km?"
   ],
   "r": "12 min",
   "i": [
    "Somma dei tempi = tempo totale: $\\frac15$ h.",
    "Sum of times = total time: $\\frac15$ h."
   ]
  },
  {
   "t": [
    "Trova l’errore: «Infiniti numeri positivi danno sempre somma infinita».",
    "Find the mistake: “Infinitely many positive numbers always sum to infinity”."
   ],
   "r": [
    "Falso: $\\sum 1/2^n = 1$",
    "False: $\\sum 1/2^n = 1$"
   ],
   "i": [
    "Era l’intuizione di Zenone.",
    "That was Zeno’s intuition."
   ]
  },
  {
   "t": [
    "Trova l’errore: «Se i termini tendono a 0, la serie converge».",
    "Find the mistake: “If the terms tend to 0, the series converges”."
   ],
   "r": [
    "Falso: $1 + \\frac12 + \\frac13 + \\ldots$ diverge",
    "False: $1 + \\frac12 + \\frac13 + \\ldots$ diverges"
   ],
   "i": [
    "Tranello: termini $\\to 0$ è **necessario**, non sufficiente.",
    "Trap: terms $\\to 0$ is **necessary**, not sufficient."
   ]
  },
  {
   "t": [
    "Serie armonica: $\\frac13 + \\frac14$ è maggiore di $\\frac12$?",
    "Harmonic series: is $\\frac13 + \\frac14$ greater than $\\frac12$?"
   ],
   "r": [
    "Sì: $\\frac7{12}$",
    "Yes: $\\frac7{12}$"
   ],
   "i": [
    "Raggruppa: ogni blocco supera $\\frac12$, quindi la somma cresce senza limite.",
    "Group: each block exceeds $\\frac12$, so the sum grows without bound."
   ]
  },
  {
   "t": [
    "$\\frac15 + \\ldots + \\frac18 > \\frac12$?",
    "$\\frac15 + \\ldots + \\frac18 > \\frac12$?"
   ],
   "r": [
    "Sì",
    "Yes"
   ],
   "i": [
    "Ogni termine $\\ge \\frac18$ e sono 4.",
    "Each term $\\ge \\frac18$, and there are 4."
   ]
  },
  {
   "t": [
    "Un quadrato di lato 1: coloro metà, poi metà del resto… Area colorata alla fine?",
    "A unit square: shade half, then half the rest… Final shaded area?"
   ],
   "r": "1",
   "i": [
    "La serie $\\frac12 + \\frac14 + \\ldots$ disegnata.",
    "The series $\\frac12 + \\frac14 + \\ldots$, drawn."
   ]
  },
  {
   "t": [
    "Una palla rimbalza a $\\frac23$ dell’altezza, partendo da 3 m. Spazio totale percorso?",
    "A ball bounces to $\\frac23$ of its height, dropped from 3 m. Total distance travelled?"
   ],
   "r": "15 m",
   "s": "$3 + 2 \\cdot \\frac{2}{1 - 2/3}$",
   "i": [
    "Tranello: ogni rimbalzo si percorre **due volte** (su e giù), tranne la prima caduta.",
    "Trap: each bounce is travelled **twice** (up and down), except the first drop."
   ]
  },
  {
   "t": [
    "Freccia di Zenone: in ogni istante la freccia è ferma. Che concetto risolve il paradosso?",
    "Zeno’s arrow: at each instant the arrow is still. Which concept resolves it?"
   ],
   "r": [
    "La velocità istantanea (derivata)",
    "Instantaneous velocity (derivative)"
   ],
   "i": [
    "La velocità non si vede in un istante: è il limite di $\\frac{\\Delta s}{\\Delta t}$.",
    "Velocity isn’t seen in an instant: it’s the limit of $\\frac{\\Delta s}{\\Delta t}$."
   ]
  },
  {
   "t": [
    "$\\lim_{n \\to \\infty} \\frac1{2^n}$",
    "$\\lim_{n \\to \\infty} \\frac1{2^n}$"
   ],
   "r": "0",
   "i": [
    "Il limite è il valore a cui ci si avvicina quanto si vuole.",
    "The limit is the value you get as close to as you like."
   ]
  },
  {
   "t": [
    "Somma parziale $S_3$ di $\\sum 0{,}5^n$ ($n \\ge 0$).",
    "Partial sum $S_3$ of $\\sum 0.5^n$ ($n \\ge 0$)."
   ],
   "r": [
    "$1{,}875$",
    "$1.875$"
   ],
   "s": [
    "$1 + 0{,}5 + 0{,}25 + 0{,}125$",
    "$1 + 0.5 + 0.25 + 0.125$"
   ],
   "i": [
    "Tranello: $S_3$ ha **quattro** termini se si parte da $n = 0$.",
    "Trap: $S_3$ has **four** terms if you start at $n = 0$."
   ]
  },
  {
   "t": [
    "Formula della somma finita $1 + q + \\ldots + q^{n}$.",
    "Finite-sum formula $1 + q + \\ldots + q^{n}$."
   ],
   "r": "$\\frac{1 - q^{n+1}}{1 - q}$",
   "i": [
    "Se $|q| < 1$, $q^{n+1} \\to 0$ e torni alla serie infinita.",
    "If $|q| < 1$, $q^{n+1} \\to 0$ and you get the infinite series."
   ]
  },
  {
   "t": [
    "$\\sum_{n=0}^{\\infty} \\left(-\\frac12\\right)^n$",
    "$\\sum_{n=0}^{\\infty} \\left(-\\frac12\\right)^n$"
   ],
   "r": "$\\frac23$",
   "i": [
    "$q$ negativo va bene se $|q| < 1$: $\\frac1{1 + 1/2}$.",
    "Negative $q$ is fine if $|q| < 1$: $\\frac1{1 + 1/2}$."
   ]
  },
  {
   "t": [
    "Chi ha dato la risposta rigorosa ai paradossi?",
    "Who gave the rigorous answer to the paradoxes?"
   ],
   "r": [
    "L’analisi dell’Ottocento (Cauchy, Weierstrass)",
    "19th-century analysis (Cauchy, Weierstrass)"
   ],
   "i": [
    "La definizione di limite con $\\varepsilon$ rende precisa la somma infinita.",
    "The $\\varepsilon$ definition of limit makes infinite sums precise."
   ]
  }
 ],
 "problemi": [
  {
   "t": [
    "Un orologio: la lancetta dei minuti è sulle 12, quella delle ore sulle 3. Dopo quanti minuti si sovrappongono la prima volta?",
    "A clock: minute hand at 12, hour hand at 3. After how many minutes do they first overlap?"
   ],
   "r": [
    "$\\frac{180}{11} \\approx 16{,}4$ min",
    "$\\frac{180}{11} \\approx 16.4$ min"
   ],
   "i": [
    "Gradi: 90 di vantaggio, velocità relativa $6 - 0{,}5 = 5{,}5$°/min.",
    "Degrees: 90 lead, relative speed $6 - 0.5 = 5.5$°/min."
   ],
   "l": 2
  },
  {
   "t": [
    "Una mosca vola avanti e indietro a 30 km/h tra due treni che si avvicinano a 20 km/h ciascuno, partendo a 100 km. Quanta strada fa?",
    "A fly zigzags at 30 km/h between two trains approaching at 20 km/h each, starting 100 km apart. How far does it fly?"
   ],
   "r": "75 km",
   "i": [
    "Non sommare la serie: i treni si incontrano dopo $\\frac{100}{40}$ h.",
    "Don’t sum the series: the trains meet after $\\frac{100}{40}$ h."
   ],
   "l": 2
  },
  {
   "t": [
    "Fiocco di Koch: a ogni passo il perimetro si moltiplica per $\\frac43$. Il perimetro è finito? E l’area?",
    "Koch snowflake: each step multiplies the perimeter by $\\frac43$. Is the perimeter finite? The area?"
   ],
   "r": [
    "Perimetro infinito, area finita",
    "Infinite perimeter, finite area"
   ],
   "i": [
    "$q = \\frac43 > 1$ per il perimetro; per l’area si somma una serie con $q = \\frac49$.",
    "$q = \\frac43 > 1$ for the perimeter; the area adds a series with $q = \\frac49$."
   ],
   "l": 3
  }
 ],
 "formulario": [
  {
   "f": "$\\sum_{n=0}^{\\infty} q^n = \\frac1{1 - q}$ ($|q| < 1$)",
   "d": [
    "Serie geometrica.",
    "Geometric series."
   ]
  },
  {
   "f": "$\\sum_{k=0}^{n} q^k = \\frac{1 - q^{n+1}}{1 - q}$",
   "d": [
    "Somma finita.",
    "Finite sum."
   ]
  },
  {
   "f": [
    "$t = \\frac{d}{v_1 - v_2}$",
    "$t = \\frac{d}{v_1 - v_2}$"
   ],
   "d": [
    "Inseguimento: distanza fratto velocità relativa.",
    "Pursuit: distance over relative speed."
   ]
  },
  {
   "f": [
    "termini $\\to 0$ non basta",
    "terms $\\to 0$ is not enough"
   ],
   "d": [
    "Esempio: la serie armonica.",
    "Example: the harmonic series."
   ]
  }
 ],
 "casi": [
  {
   "titolo": [
    "La somma della serie geometrica",
    "Summing the geometric series"
   ],
   "testo": [
    "Ricava $1 + q + q^2 + \\ldots$ senza formula.",
    "Derive $1 + q + q^2 + \\ldots$ without the formula."
   ],
   "passi": [
    {
     "p": "$S_n = 1 + q + \\ldots + q^n$",
     "perche": [
      "Somma parziale.",
      "Partial sum."
     ]
    },
    {
     "p": "$qS_n = q + q^2 + \\ldots + q^{n+1}$",
     "perche": [
      "Moltiplico per $q$.",
      "Multiply by $q$."
     ]
    },
    {
     "p": "$S_n - qS_n = 1 - q^{n+1}$",
     "perche": [
      "Sottraggo: quasi tutto si cancella (somma **telescopica**).",
      "Subtract: almost everything cancels (**telescoping**)."
     ]
    },
    {
     "p": "$S_n = \\frac{1 - q^{n+1}}{1 - q}$",
     "perche": [
      "Divido per $1 - q \\neq 0$.",
      "Divide by $1 - q \\neq 0$."
     ]
    },
    {
     "p": [
      "Se $|q| < 1$, $q^{n+1} \\to 0$.",
      "If $|q| < 1$, $q^{n+1} \\to 0$."
     ]
    }
   ],
   "risultato": "$\\frac1{1 - q}$"
  }
 ],
 "dimostrazioni": [
  {
   "titolo": [
    "La serie armonica diverge",
    "The harmonic series diverges"
   ],
   "enunciato": "$1 + \\frac12 + \\frac13 + \\ldots = +\\infty$",
   "tipo": [
    "confronto (Oresme, XIV secolo)",
    "comparison (Oresme, 14th century)"
   ],
   "passi": [
    [
     "Raggruppo: $1 + \\frac12 + \\left(\\frac13 + \\frac14\\right) + \\left(\\frac15 + \\ldots + \\frac18\\right) + \\ldots$",
     "Group: $1 + \\frac12 + \\left(\\frac13 + \\frac14\\right) + \\left(\\frac15 + \\ldots + \\frac18\\right) + \\ldots$"
    ],
    [
     "Ogni gruppo da $\\frac1{2^k + 1}$ a $\\frac1{2^{k+1}}$ ha $2^k$ termini, ciascuno $\\ge \\frac1{2^{k+1}}$: supera $\\frac12$.",
     "Each group from $\\frac1{2^k + 1}$ to $\\frac1{2^{k+1}}$ has $2^k$ terms, each $\\ge \\frac1{2^{k+1}}$: it exceeds $\\frac12$."
    ],
    [
     "Infiniti gruppi, ognuno $\\ge \\frac12$: la somma supera ogni numero.",
     "Infinitely many groups, each $\\ge \\frac12$: the sum exceeds any number."
    ]
   ]
  }
 ]
});
