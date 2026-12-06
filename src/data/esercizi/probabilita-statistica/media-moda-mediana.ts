// Scheda generata da una sorgente bilingue: testi originali.
import { bilingue } from '../../../lib/esercizi-bilingue';
export default bilingue({
 "esercizi": [
  {
   "t": [
    "Media di 4, 7, 10.",
    "Mean of 4, 7, 10."
   ],
   "r": "7",
   "s": "$\\frac{21}{3}$",
   "i": [
    "**Media aritmetica**: somma diviso numero di dati.",
    "**Mean**: sum divided by the number of values."
   ]
  },
  {
   "t": [
    "Mediana di 3, 9, 1, 7, 5.",
    "Median of 3, 9, 1, 7, 5."
   ],
   "r": "5",
   "s": [
    "ordinati: 1, 3, **5**, 7, 9",
    "sorted: 1, 3, **5**, 7, 9"
   ],
   "i": [
    "Tranello: prima **ordina**, poi prendi il valore centrale.",
    "Trap: **sort** first, then take the middle value."
   ]
  },
  {
   "t": [
    "Mediana di 2, 4, 6, 10.",
    "Median of 2, 4, 6, 10."
   ],
   "r": "5",
   "s": "$\\frac{4 + 6}{2}$",
   "i": [
    "Con un numero **pari** di dati: media dei due centrali.",
    "With an **even** count: average the two middle values."
   ]
  },
  {
   "t": [
    "Moda di 2, 3, 3, 5, 7, 7, 7.",
    "Mode of 2, 3, 3, 5, 7, 7, 7."
   ],
   "r": "7",
   "i": [
    "**Moda**: il valore più frequente.",
    "**Mode**: the most frequent value."
   ]
  },
  {
   "t": [
    "Moda di 1, 2, 3, 4.",
    "Mode of 1, 2, 3, 4."
   ],
   "r": [
    "Non c’è",
    "There is none"
   ],
   "i": [
    "Se tutti compaiono una volta, nessuno prevale.",
    "If each appears once, none stands out."
   ]
  },
  {
   "t": [
    "Moda di 1, 1, 2, 3, 3.",
    "Mode of 1, 1, 2, 3, 3."
   ],
   "r": [
    "1 e 3 (bimodale)",
    "1 and 3 (bimodal)"
   ],
   "i": [
    "Le mode possono essere più di una.",
    "There can be more than one mode."
   ]
  },
  {
   "t": [
    "Moda dei colori: rosso, blu, rosso, verde. E la media?",
    "Mode of colours: red, blue, red, green. And the mean?"
   ],
   "r": [
    "Moda: rosso; la media non ha senso",
    "Mode: red; the mean makes no sense"
   ],
   "i": [
    "Per dati **qualitativi** si usa solo la moda.",
    "For **qualitative** data only the mode applies."
   ]
  },
  {
   "t": [
    "Media di 2, 4, 6, 8, 100.",
    "Mean of 2, 4, 6, 8, 100."
   ],
   "r": "24",
   "i": [
    "Un valore anomalo (**outlier**) trascina la media.",
    "An **outlier** drags the mean."
   ]
  },
  {
   "t": [
    "Mediana di 2, 4, 6, 8, 100.",
    "Median of 2, 4, 6, 8, 100."
   ],
   "r": "6",
   "i": [
    "La mediana **resiste** agli outlier: per questo si usa per i redditi.",
    "The median **resists** outliers: that’s why it’s used for incomes."
   ]
  },
  {
   "t": [
    "Hai 6, 7, 8 e un quarto voto. Quale serve per media 7,5?",
    "You have 6, 7, 8 and a fourth mark. What gives a 7.5 average?"
   ],
   "r": "9",
   "s": [
    "$4 \\cdot 7{,}5 - 21$",
    "$4 \\cdot 7.5 - 21$"
   ],
   "i": [
    "Somma necessaria = media × numero dei dati.",
    "Required sum = mean × count."
   ]
  },
  {
   "t": [
    "La media di 5 numeri è 12. Ne togli uno uguale a 20. Nuova media?",
    "The mean of 5 numbers is 12. You remove one equal to 20. New mean?"
   ],
   "r": "10",
   "s": "$\\frac{60 - 20}{4}$",
   "i": [
    "Lavora sulle **somme**, non sulle medie.",
    "Work with **sums**, not means."
   ]
  },
  {
   "t": [
    "Classe A: 20 alunni media 6; classe B: 30 alunni media 8. Media complessiva?",
    "Class A: 20 pupils mean 6; class B: 30 pupils mean 8. Overall mean?"
   ],
   "r": [
    "$7{,}2$",
    "$7.2$"
   ],
   "s": "$\\frac{120 + 240}{50}$",
   "i": [
    "Tranello: non è $\\frac{6 + 8}{2} = 7$. Serve la **media ponderata**.",
    "Trap: it isn’t $\\frac{6 + 8}{2} = 7$. You need a **weighted mean**."
   ]
  },
  {
   "t": [
    "Voti 8 (peso 2) e 5 (peso 1). Media ponderata?",
    "Marks 8 (weight 2) and 5 (weight 1). Weighted mean?"
   ],
   "r": "7",
   "s": "$\\frac{16 + 5}{3}$",
   "i": [
    "$\\bar x = \\frac{\\sum p_i x_i}{\\sum p_i}$.",
    "$\\bar x = \\frac{\\sum w_i x_i}{\\sum w_i}$."
   ]
  },
  {
   "t": [
    "Se aggiungi 3 a ogni dato, cosa succede a media e mediana?",
    "If you add 3 to every value, what happens to mean and median?"
   ],
   "r": [
    "Aumentano entrambe di 3",
    "Both increase by 3"
   ],
   "i": [
    "Traslare i dati trasla tutti gli indici di posizione.",
    "Shifting the data shifts every measure of centre."
   ]
  },
  {
   "t": [
    "Se moltiplichi ogni dato per 2?",
    "If you multiply every value by 2?"
   ],
   "r": [
    "Media e mediana raddoppiano",
    "Mean and median double"
   ],
   "i": [
    "Gli indici di posizione seguono le trasformazioni lineari.",
    "Measures of centre follow linear transformations."
   ]
  },
  {
   "t": [
    "Campo di variazione di 3, 8, 1, 12, 6.",
    "Range of 3, 8, 1, 12, 6."
   ],
   "r": "11",
   "s": "$12 - 1$",
   "i": [
    "**Campo di variazione**: massimo meno minimo. Misura la dispersione, non il centro.",
    "**Range**: max minus min. It measures spread, not centre."
   ]
  },
  {
   "t": [
    "Gruppi 5, 5, 5 e 1, 5, 9: stessa media? Stessa dispersione?",
    "Groups 5, 5, 5 and 1, 5, 9: same mean? Same spread?"
   ],
   "r": [
    "Stessa media (5), dispersione diversa",
    "Same mean (5), different spread"
   ],
   "i": [
    "La media da sola non descrive i dati.",
    "The mean alone doesn’t describe the data."
   ]
  },
  {
   "t": [
    "Scarto quadratico medio di 2, 4, 6.",
    "Standard deviation of 2, 4, 6."
   ],
   "r": [
    "$\\sqrt{\\frac83} \\approx 1{,}63$",
    "$\\sqrt{\\frac83} \\approx 1.63$"
   ],
   "s": [
    "scarti $-2, 0, 2$; quadrati 4, 0, 4",
    "deviations $-2, 0, 2$; squares 4, 0, 4"
   ],
   "i": [
    "**Deviazione standard** (della popolazione): $\\sigma = \\sqrt{\\frac{\\sum (x_i - \\bar x)^2}{n}}$.",
    "**Standard deviation** (population): $\\sigma = \\sqrt{\\frac{\\sum (x_i - \\bar x)^2}{n}}$."
   ]
  },
  {
   "t": [
    "Perché non si usa semplicemente la media degli scarti $x_i - \\bar x$?",
    "Why not just average the deviations $x_i - \\bar x$?"
   ],
   "r": [
    "Fa sempre 0",
    "It is always 0"
   ],
   "i": [
    "Scarti positivi e negativi si compensano: per questo si elevano al quadrato.",
    "Positive and negative deviations cancel: that’s why they’re squared."
   ]
  },
  {
   "t": [
    "Tabella: voto 6 (4 alunni), 7 (5), 8 (1). Media?",
    "Table: mark 6 (4 pupils), 7 (5), 8 (1). Mean?"
   ],
   "r": [
    "$6{,}7$",
    "$6.7$"
   ],
   "s": "$\\frac{24 + 35 + 8}{10}$",
   "i": [
    "Con una tabella di frequenze, la frequenza è il peso.",
    "With a frequency table, frequency is the weight."
   ]
  },
  {
   "t": [
    "Stessa tabella: mediana?",
    "Same table: median?"
   ],
   "r": "7",
   "s": [
    "5° e 6° dato: 7 e 7",
    "5th and 6th values: 7 and 7"
   ],
   "i": [
    "Con 10 dati la mediana sta tra il 5° e il 6°.",
    "With 10 values the median lies between the 5th and 6th."
   ]
  },
  {
   "t": [
    "Trova 5 numeri con media 10 e mediana 6.",
    "Find 5 numbers with mean 10 and median 6."
   ],
   "r": [
    "ad esempio 1, 2, 6, 7, 34",
    "e.g. 1, 2, 6, 7, 34"
   ],
   "s": [
    "somma 50",
    "sum 50"
   ],
   "i": [
    "Media e mediana possono essere lontane: basta un dato grande.",
    "Mean and median can be far apart: one large value is enough."
   ]
  },
  {
   "t": [
    "Può la media essere maggiore di tutti i dati?",
    "Can the mean be larger than every value?"
   ],
   "r": [
    "No",
    "No"
   ],
   "i": [
    "La media sta sempre tra il minimo e il massimo.",
    "The mean always lies between min and max."
   ]
  },
  {
   "t": [
    "«Il reddito medio è salito, quindi tutti stanno meglio.» Corretto?",
    "“Mean income rose, so everyone is better off.” Correct?"
   ],
   "r": [
    "No",
    "No"
   ],
   "i": [
    "Tranello: può salire anche solo per i redditi più alti. Guarda anche la mediana.",
    "Trap: it can rise because only top incomes rose. Check the median too."
   ]
  },
  {
   "t": [
    "Un’auto va a 60 km/h all’andata e 40 km/h al ritorno (stessa strada). Velocità media?",
    "A car goes 60 km/h out and 40 km/h back (same road). Average speed?"
   ],
   "r": "48 km/h",
   "s": [
    "distanza 120 km: tempi 2 h e 3 h",
    "distance 120 km: times 2 h and 3 h"
   ],
   "i": [
    "Tranello: non è 50. Con distanze uguali serve la **media armonica**.",
    "Trap: it isn’t 50. With equal distances you need the **harmonic mean**."
   ]
  },
  {
   "t": [
    "Un capitale cresce del 10% poi del 30%. Crescita media annua?",
    "Capital grows 10% then 30%. Average yearly growth?"
   ],
   "r": [
    "circa 19,6%",
    "about 19.6%"
   ],
   "s": [
    "$\\sqrt{1{,}1 \\cdot 1{,}3} \\approx 1{,}196$",
    "$\\sqrt{1.1 \\cdot 1.3} \\approx 1.196$"
   ],
   "i": [
    "Per tassi composti si usa la **media geometrica**, non aritmetica (20%).",
    "Compound rates use the **geometric mean**, not arithmetic (20%)."
   ]
  },
  {
   "t": [
    "Quale indice cambia se un dato passa da 9 a 90 in 1, 3, 5, 7, 9?",
    "Which measure changes if a value goes from 9 to 90 in 1, 3, 5, 7, 9?"
   ],
   "r": [
    "La media (non la mediana)",
    "The mean (not the median)"
   ],
   "i": [
    "La mediana dipende solo dall’ordine centrale.",
    "The median depends only on the central order."
   ]
  },
  {
   "t": [
    "Quartili di 1, 2, 3, 4, 5, 6, 7, 8.",
    "Quartiles of 1, 2, 3, 4, 5, 6, 7, 8."
   ],
   "r": [
    "$Q_1 = 2{,}5$, $Q_2 = 4{,}5$, $Q_3 = 6{,}5$",
    "$Q_1 = 2.5$, $Q_2 = 4.5$, $Q_3 = 6.5$"
   ],
   "i": [
    "I quartili sono le mediane delle due metà (esistono anche altre convenzioni).",
    "Quartiles are the medians of the two halves (other conventions exist)."
   ]
  },
  {
   "t": [
    "Somma degli scarti dalla media di 3, 5, 10?",
    "Sum of deviations from the mean of 3, 5, 10?"
   ],
   "r": "0",
   "s": [
    "media 6: $-3 - 1 + 4$",
    "mean 6: $-3 - 1 + 4$"
   ],
   "i": [
    "Proprietà della media: è il «baricentro» dei dati.",
    "Property of the mean: it’s the data’s “centre of mass”."
   ]
  },
  {
   "t": [
    "Quale valore $c$ rende minima $|x_1 - c| + \\ldots + |x_n - c|$?",
    "Which value $c$ minimises $|x_1 - c| + \\ldots + |x_n - c|$?"
   ],
   "r": [
    "la mediana",
    "the median"
   ],
   "i": [
    "La mediana minimizza la somma delle distanze; la media quella dei quadrati delle distanze.",
    "The median minimises the sum of distances; the mean the sum of squared distances."
   ]
  }
 ],
 "problemi": [
  {
   "t": [
    "Temperature di una settimana: 12, 15, 14, 9, 11, 15, 8. Media, mediana, moda.",
    "A week’s temperatures: 12, 15, 14, 9, 11, 15, 8. Mean, median, mode."
   ],
   "r": [
    "12; 12; 15",
    "12; 12; 15"
   ],
   "i": [
    "Tre indici, tre informazioni diverse.",
    "Three measures, three different pieces of information."
   ],
   "l": 1
  },
  {
   "t": [
    "In un’azienda 9 dipendenti guadagnano 1 500 € e il titolare 30 000 €. Quale indice descrive meglio lo stipendio tipico?",
    "In a firm 9 employees earn €1,500 and the owner €30,000. Which measure best describes the typical salary?"
   ],
   "r": [
    "La mediana (1 500 €); la media è 4 350 €",
    "The median (€1,500); the mean is €4,350"
   ],
   "i": [
    "Con valori anomali, la media inganna.",
    "With outliers, the mean misleads."
   ],
   "l": 2
  },
  {
   "t": [
    "Per superare l’esame serve media ponderata ≥ 18: scritto (peso 2) 16, orale (peso 1)?",
    "To pass you need a weighted mean ≥ 18: written (weight 2) 16, oral (weight 1)?"
   ],
   "r": [
    "almeno 22",
    "at least 22"
   ],
   "s": "$\\frac{32 + x}{3} \\ge 18$",
   "i": [
    "Disequazione con la media ponderata.",
    "An inequality with the weighted mean."
   ],
   "l": 2
  }
 ],
 "formulario": [
  {
   "f": "$\\bar x = \\dfrac{x_1 + \\ldots + x_n}{n}$",
   "d": [
    "Media aritmetica.",
    "Mean."
   ]
  },
  {
   "f": "$\\bar x = \\dfrac{\\sum p_i x_i}{\\sum p_i}$",
   "d": [
    "Media ponderata.",
    "Weighted mean."
   ]
  },
  {
   "f": [
    "mediana: valore centrale dei dati ordinati",
    "median: middle of the sorted data"
   ],
   "d": [
    "Resistente agli outlier.",
    "Resistant to outliers."
   ]
  },
  {
   "f": "$\\sigma = \\sqrt{\\dfrac{\\sum (x_i - \\bar x)^2}{n}}$",
   "d": [
    "Scarto quadratico medio.",
    "Standard deviation."
   ]
  }
 ],
 "casi": [
  {
   "titolo": [
    "Tutti gli indici di una serie",
    "All the measures of a dataset"
   ],
   "testo": [
    "Dati: 4, 8, 6, 5, 8, 9.",
    "Data: 4, 8, 6, 5, 8, 9."
   ],
   "passi": [
    {
     "p": [
      "Ordino: 4, 5, 6, 8, 8, 9.",
      "Sort: 4, 5, 6, 8, 8, 9."
     ]
    },
    {
     "p": [
      "Media: $\\frac{40}{6} \\approx 6{,}67$.",
      "Mean: $\\frac{40}{6} \\approx 6.67$."
     ]
    },
    {
     "p": [
      "Mediana: $\\frac{6 + 8}{2} = 7$. Moda: 8.",
      "Median: $\\frac{6 + 8}{2} = 7$. Mode: 8."
     ],
     "perche": [
      "Numero pari di dati.",
      "Even count."
     ]
    },
    {
     "p": [
      "Campo di variazione: $9 - 4 = 5$.",
      "Range: $9 - 4 = 5$."
     ]
    },
    {
     "p": [
      "Varianza: scarti al quadrato circa $7{,}1 + 2{,}8 + 0{,}4 + 1{,}8 + 1{,}8 + 5{,}4 = 19{,}3$; $\\sigma = \\sqrt{19{,}3 / 6} \\approx 1{,}8$.",
      "Variance: squared deviations about $7.1 + 2.8 + 0.4 + 1.8 + 1.8 + 5.4 = 19.3$; $\\sigma = \\sqrt{19.3 / 6} \\approx 1.8$."
     ]
    }
   ],
   "risultato": [
    "media ≈ 6,67; mediana 7; moda 8; σ ≈ 1,8",
    "mean ≈ 6.67; median 7; mode 8; σ ≈ 1.8"
   ]
  }
 ],
 "dimostrazioni": [
  {
   "titolo": [
    "La somma degli scarti dalla media è zero",
    "Deviations from the mean sum to zero"
   ],
   "enunciato": [
    "$\\sum (x_i - \\bar x) = 0$.",
    "$\\sum (x_i - \\bar x) = 0$."
   ],
   "tipo": [
    "diretta",
    "direct"
   ],
   "passi": [
    [
     "$\\sum (x_i - \\bar x) = \\sum x_i - n\\bar x$.",
     "$\\sum (x_i - \\bar x) = \\sum x_i - n\\bar x$."
    ],
    [
     "Per definizione $\\bar x = \\frac{\\sum x_i}{n}$, quindi $n\\bar x = \\sum x_i$.",
     "By definition $\\bar x = \\frac{\\sum x_i}{n}$, so $n\\bar x = \\sum x_i$."
    ],
    [
     "La differenza è 0.",
     "The difference is 0."
    ]
   ]
  }
 ]
});
