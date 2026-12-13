// Scheda generata da una sorgente bilingue: testi originali.
import { bilingue } from '../../../lib/esercizi-bilingue';
export default bilingue({
 "esercizi": [
  {
   "t": [
    "Lanci un dado: esce un numero pari. Probabilità che sia 2?",
    "You roll a die: it shows an even number. Probability it is 2?"
   ],
   "r": "$\\frac13$",
   "i": [
    "Restano 2, 4, 6.",
    "2, 4, 6 remain."
   ],
   "l": 1
  },
  {
   "t": [
    "Lanci un dado: esce un numero minore di 5. Probabilità che sia pari?",
    "You roll a die: it shows a number less than 5. Probability it is even?"
   ],
   "r": "$\\frac12$",
   "i": [
    "Restano 1, 2, 3, 4.",
    "1, 2, 3, 4 remain."
   ],
   "l": 1
  },
  {
   "t": [
    "Lanci un dado: esce un numero dispari. Probabilità che sia 4?",
    "You roll a die: it shows an odd number. Probability it is 4?"
   ],
   "r": "0",
   "i": [
    "4 non è dispari.",
    "4 is not odd."
   ],
   "l": 1
  },
  {
   "t": [
    "Pesca una carta da un mazzo di 52: è una figura (J, Q, K). Probabilità che sia un re?",
    "Draw a card from a 52-card deck: it is a face card (J, Q, K). Probability it is a king?"
   ],
   "r": "$\\frac13$",
   "i": [
    "12 figure, 4 re.",
    "12 face cards, 4 kings."
   ],
   "l": 1
  },
  {
   "t": [
    "Pesca una carta: è di cuori. Probabilità che sia un asso?",
    "Draw a card: it is a heart. Probability it is an ace?"
   ],
   "r": "$\\frac{1}{13}$",
   "i": [
    "13 cuori, un solo asso.",
    "13 hearts, one ace."
   ],
   "l": 1
  },
  {
   "t": [
    "$P(A \\cap B) = 0{,}2$, $P(B) = 0{,}5$. Calcola $P(A \\mid B)$.",
    "$P(A \\cap B) = 0.2$, $P(B) = 0.5$. Compute $P(A \\mid B)$."
   ],
   "r": [
    "$0{,}4$",
    "$0.4$"
   ],
   "i": [
    "$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$.",
    "$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$."
   ],
   "l": 1
  },
  {
   "t": [
    "$P(A \\cap B) = 0{,}06$, $P(A) = 0{,}3$. Calcola $P(B \\mid A)$.",
    "$P(A \\cap B) = 0.06$, $P(A) = 0.3$. Compute $P(B \\mid A)$."
   ],
   "r": [
    "$0{,}2$",
    "$0.2$"
   ],
   "i": [
    "Al denominatore va l’evento che sai essere successo.",
    "The event known to have happened goes in the denominator."
   ],
   "l": 1
  },
  {
   "t": [
    "$P(B) = 0{,}4$ e $P(A \\mid B) = 0{,}25$. Calcola $P(A \\cap B)$.",
    "$P(B) = 0.4$ and $P(A \\mid B) = 0.25$. Compute $P(A \\cap B)$."
   ],
   "r": [
    "$0{,}1$",
    "$0.1$"
   ],
   "i": [
    "Regola del prodotto.",
    "Product rule."
   ],
   "l": 1
  },
  {
   "t": [
    "$A$ e $B$ indipendenti, $P(A) = 0{,}3$, $P(B) = 0{,}5$. Calcola $P(A \\cap B)$.",
    "$A$ and $B$ independent, $P(A) = 0.3$, $P(B) = 0.5$. Compute $P(A \\cap B)$."
   ],
   "r": [
    "$0{,}15$",
    "$0.15$"
   ],
   "i": [
    "Si moltiplica.",
    "Multiply."
   ],
   "l": 1
  },
  {
   "t": [
    "$A$ e $B$ indipendenti, $P(A) = 0{,}7$. Quanto vale $P(A \\mid B)$?",
    "$A$ and $B$ independent, $P(A) = 0.7$. What is $P(A \\mid B)$?"
   ],
   "r": [
    "$0{,}7$",
    "$0.7$"
   ],
   "i": [
    "Sapere $B$ non cambia nulla.",
    "Knowing $B$ changes nothing."
   ],
   "l": 1
  },
  {
   "t": [
    "$P(A) = 0{,}4$, $P(B) = 0{,}5$, $P(A \\cap B) = 0{,}2$. Sono indipendenti?",
    "$P(A) = 0.4$, $P(B) = 0.5$, $P(A \\cap B) = 0.2$. Are they independent?"
   ],
   "r": [
    "Sì: $0{,}4 \\cdot 0{,}5 = 0{,}2$",
    "Yes: $0.4 \\cdot 0.5 = 0.2$"
   ],
   "i": [
    "Confronta $P(A)P(B)$ con $P(A \\cap B)$.",
    "Compare $P(A)P(B)$ with $P(A \\cap B)$."
   ],
   "l": 2
  },
  {
   "t": [
    "$P(A) = 0{,}5$, $P(B) = 0{,}4$, $P(A \\cap B) = 0{,}3$. Sono indipendenti?",
    "$P(A) = 0.5$, $P(B) = 0.4$, $P(A \\cap B) = 0.3$. Are they independent?"
   ],
   "r": [
    "No: $0{,}5 \\cdot 0{,}4 = 0{,}2 \\neq 0{,}3$",
    "No: $0.5 \\cdot 0.4 = 0.2 \\neq 0.3$"
   ],
   "i": [
    "Confronta il prodotto.",
    "Compare the product."
   ],
   "l": 2
  },
  {
   "t": [
    "Lanci due monete. Probabilità di due teste?",
    "You toss two coins. Probability of two heads?"
   ],
   "r": "$\\frac14$",
   "i": [
    "Indipendenti: $\\frac12 \\cdot \\frac12$.",
    "Independent: $\\frac12 \\cdot \\frac12$."
   ],
   "l": 1
  },
  {
   "t": [
    "Lanci due monete: almeno una è testa. Probabilità che siano due teste?",
    "You toss two coins: at least one is heads. Probability both are heads?"
   ],
   "r": "$\\frac13$",
   "i": [
    "Tranello: restano TT, TC, CT.",
    "Trap: HH, HT, TH remain."
   ],
   "l": 3
  },
  {
   "t": [
    "Lanci due dadi: la somma è 8. Probabilità che il primo sia 3?",
    "You roll two dice: the sum is 8. Probability the first is 3?"
   ],
   "r": "$\\frac15$",
   "i": [
    "Coppie con somma 8: (2,6), (3,5), (4,4), (5,3), (6,2).",
    "Pairs summing to 8: (2,6), (3,5), (4,4), (5,3), (6,2)."
   ],
   "l": 2
  },
  {
   "t": [
    "Lanci due dadi: il primo è 6. Probabilità che la somma sia 10?",
    "You roll two dice: the first is 6. Probability the sum is 10?"
   ],
   "r": "$\\frac16$",
   "i": [
    "Serve che il secondo sia 4.",
    "The second must be 4."
   ],
   "l": 2
  },
  {
   "t": [
    "Un’urna ha 3 rosse e 2 blu. Estrai due palline senza rimetterle. Probabilità che siano entrambe rosse?",
    "An urn has 3 red and 2 blue balls. Draw two without replacement. Probability both are red?"
   ],
   "r": [
    "$\\frac{3}{10}$",
    "$\\frac{3}{10}$"
   ],
   "i": [
    "$\\frac35 \\cdot \\frac24$.",
    "$\\frac35 \\cdot \\frac24$."
   ],
   "l": 2
  },
  {
   "t": [
    "Stessa urna, con reinserimento. Probabilità di due rosse?",
    "Same urn, with replacement. Probability of two reds?"
   ],
   "r": "$\\frac{9}{25}$",
   "i": [
    "$\\frac35 \\cdot \\frac35$.",
    "$\\frac35 \\cdot \\frac35$."
   ],
   "l": 2
  },
  {
   "t": [
    "Stessa urna senza reinserimento: la prima è blu. Probabilità che la seconda sia blu?",
    "Same urn without replacement: the first is blue. Probability the second is blue?"
   ],
   "r": "$\\frac14$",
   "i": [
    "Resta 1 blu su 4 palline.",
    "1 blue left out of 4 balls."
   ],
   "l": 2
  },
  {
   "t": [
    "Tabella: 30 studenti, 18 ragazze; 12 ragazze e 6 ragazzi suonano uno strumento. Scelto uno che suona, probabilità che sia una ragazza?",
    "Table: 30 students, 18 girls; 12 girls and 6 boys play an instrument. Picking one who plays, probability it is a girl?"
   ],
   "r": "$\\frac23$",
   "i": [
    "Suonano in 18.",
    "18 play."
   ],
   "l": 2
  },
  {
   "t": [
    "Stessa classe: scelta una ragazza, probabilità che suoni?",
    "Same class: picking a girl, probability she plays?"
   ],
   "r": "$\\frac23$",
   "i": [
    "12 su 18.",
    "12 out of 18."
   ],
   "l": 2
  },
  {
   "t": [
    "Stessa classe: scelto un ragazzo, probabilità che suoni?",
    "Same class: picking a boy, probability he plays?"
   ],
   "r": "$\\frac12$",
   "i": [
    "I ragazzi sono 12, ne suonano 6.",
    "There are 12 boys, 6 play."
   ],
   "l": 2
  },
  {
   "t": [
    "$P(B \\mid A) = 0{,}8$, $P(A) = 0{,}25$, $P(B) = 0{,}4$. Calcola $P(A \\mid B)$.",
    "$P(B \\mid A) = 0.8$, $P(A) = 0.25$, $P(B) = 0.4$. Compute $P(A \\mid B)$."
   ],
   "r": [
    "$0{,}5$",
    "$0.5$"
   ],
   "i": [
    "Bayes: $\\frac{0{,}8 \\cdot 0{,}25}{0{,}4}$.",
    "Bayes: $\\frac{0.8 \\cdot 0.25}{0.4}$."
   ],
   "l": 2
  },
  {
   "t": [
    "$P(A) = 0{,}3$, $P(B \\mid A) = 0{,}5$, $P(B \\mid \\bar A) = 0{,}2$. Calcola $P(B)$.",
    "$P(A) = 0.3$, $P(B \\mid A) = 0.5$, $P(B \\mid \\bar A) = 0.2$. Compute $P(B)$."
   ],
   "r": [
    "$0{,}29$",
    "$0.29$"
   ],
   "i": [
    "Probabilità totale: $0{,}5 \\cdot 0{,}3 + 0{,}2 \\cdot 0{,}7$.",
    "Total probability: $0.5 \\cdot 0.3 + 0.2 \\cdot 0.7$."
   ],
   "l": 2
  },
  {
   "t": [
    "Con i dati dell’esercizio precedente, calcola $P(A \\mid B)$.",
    "With the data of the previous exercise, compute $P(A \\mid B)$."
   ],
   "r": [
    "$\\frac{15}{29} \\approx 0{,}52$",
    "$\\frac{15}{29} \\approx 0.52$"
   ],
   "i": [
    "$\\frac{0{,}15}{0{,}29}$.",
    "$\\frac{0.15}{0.29}$."
   ],
   "l": 3
  },
  {
   "t": [
    "Una fabbrica: la macchina A fa il 60% dei pezzi con il 2% di difetti, la B il 40% con il 5%. Probabilità che un pezzo sia difettoso?",
    "A factory: machine A makes 60% of the parts with 2% defects, B makes 40% with 5%. Probability a part is defective?"
   ],
   "r": [
    "$0{,}032$",
    "$0.032$"
   ],
   "i": [
    "$0{,}6 \\cdot 0{,}02 + 0{,}4 \\cdot 0{,}05$.",
    "$0.6 \\cdot 0.02 + 0.4 \\cdot 0.05$."
   ],
   "l": 2
  },
  {
   "t": [
    "Stessa fabbrica: un pezzo è difettoso. Probabilità che venga dalla B?",
    "Same factory: a part is defective. Probability it came from B?"
   ],
   "r": [
    "$\\frac{0{,}02}{0{,}032} = 0{,}625$",
    "$\\frac{0.02}{0.032} = 0.625$"
   ],
   "i": [
    "Bayes.",
    "Bayes."
   ],
   "l": 3
  },
  {
   "t": [
    "Vero o falso: se $A$ e $B$ sono incompatibili e hanno probabilità positive, sono indipendenti.",
    "True or false: if $A$ and $B$ are mutually exclusive with positive probabilities, they are independent."
   ],
   "r": [
    "Falso: $P(A \\cap B) = 0 \\neq P(A)P(B)$",
    "False: $P(A \\cap B) = 0 \\neq P(A)P(B)$"
   ],
   "i": [
    "Tranello: se succede $A$, $B$ è impossibile.",
    "Trap: if $A$ happens, $B$ is impossible."
   ],
   "l": 3
  },
  {
   "t": [
    "Una moneta dà testa 5 volte di fila. Probabilità che il sesto lancio sia testa?",
    "A coin lands heads 5 times in a row. Probability the sixth toss is heads?"
   ],
   "r": "$\\frac12$",
   "i": [
    "Tranello: la moneta non ha memoria.",
    "Trap: the coin has no memory."
   ],
   "l": 1
  },
  {
   "t": [
    "Probabilità di fare 6 almeno una volta in due lanci di un dado?",
    "Probability of at least one 6 in two rolls of a die?"
   ],
   "r": "$\\frac{11}{36}$",
   "i": [
    "$1 - \\left(\\frac56\\right)^2$.",
    "$1 - \\left(\\frac56\\right)^2$."
   ],
   "l": 2
  },
  {
   "t": [
    "Una famiglia ha due figli; il maggiore è femmina. Probabilità che siano due femmine?",
    "A family has two children; the elder is a girl. Probability both are girls?"
   ],
   "r": "$\\frac12$",
   "i": [
    "Conta solo il minore.",
    "Only the younger matters."
   ],
   "l": 2
  },
  {
   "t": [
    "Se $P(A \\mid B) = P(A)$, quanto vale $P(B \\mid A)$ (con $P(A) > 0$)?",
    "If $P(A \\mid B) = P(A)$, what is $P(B \\mid A)$ (with $P(A) > 0$)?"
   ],
   "r": "$P(B)$",
   "i": [
    "L’indipendenza è simmetrica.",
    "Independence is symmetric."
   ],
   "l": 3
  }
 ],
 "problemi": [
  {
   "t": [
    "Un test per un virus è positivo nel 95% dei contagiati e nel 2% dei non contagiati. Il virus colpisce il 4% della popolazione. Una persona risulta positiva: probabilità che sia contagiata?",
    "A virus test is positive in 95% of infected people and 2% of uninfected. The virus affects 4% of the population. Someone tests positive: probability they are infected?"
   ],
   "r": [
    "circa 66%",
    "about 66%"
   ],
   "i": [
    "Su 10 000: 380 veri positivi, 192 falsi positivi.",
    "Out of 10,000: 380 true positives, 192 false positives."
   ],
   "l": 3
  },
  {
   "t": [
    "Il 30% delle email è spam. La parola «gratis» compare nel 40% dello spam e nel 5% delle altre. Un’email contiene «gratis»: probabilità che sia spam?",
    "30% of emails are spam. The word “free” appears in 40% of spam and 5% of other emails. An email contains “free”: probability it is spam?"
   ],
   "r": [
    "$\\frac{12}{15{,}5} \\approx 77\\%$",
    "$\\frac{12}{15.5} \\approx 77\\%$"
   ],
   "i": [
    "Su 100 email: 12 spam con «gratis», 3,5 non spam con «gratis».",
    "Out of 100 emails: 12 spam with “free”, 3.5 non-spam with “free”."
   ],
   "l": 3
  },
  {
   "t": [
    "Da un mazzo di 40 carte (4 semi da 10) peschi due carte senza rimetterle. Probabilità che siano due assi?",
    "From a 40-card deck (4 suits of 10) you draw two cards without replacement. Probability of two aces?"
   ],
   "r": "$\\frac{1}{130}$",
   "i": [
    "$\\frac{4}{40} \\cdot \\frac{3}{39}$.",
    "$\\frac{4}{40} \\cdot \\frac{3}{39}$."
   ],
   "l": 2
  }
 ],
 "formulario": [
  {
   "f": "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}$",
   "d": [
    "Probabilità condizionata.",
    "Conditional probability."
   ]
  },
  {
   "f": "$P(A \\cap B) = P(B)\\,P(A \\mid B)$",
   "d": [
    "Regola del prodotto.",
    "Product rule."
   ]
  },
  {
   "f": "$P(A \\cap B) = P(A)\\,P(B)$",
   "d": [
    "Eventi indipendenti.",
    "Independent events."
   ]
  },
  {
   "f": "$P(B) = P(B \\mid A)P(A) + P(B \\mid \\bar A)P(\\bar A)$",
   "d": [
    "Probabilità totale.",
    "Total probability."
   ]
  },
  {
   "f": "$P(A \\mid B) = \\dfrac{P(B \\mid A)\\,P(A)}{P(B)}$",
   "d": [
    "Formula di Bayes.",
    "Bayes' formula."
   ]
  }
 ],
 "casi": [
  {
   "titolo": [
    "Il ladro e l’allarme",
    "The burglar alarm"
   ],
   "testo": [
    "In una notte qualsiasi la probabilità di un furto in un negozio è 0,1%. L’allarme suona nel 99% dei furti e, per errore, nell’1% delle notti senza furto. Stanotte suona: probabilità che ci sia un furto?",
    "On any given night the probability of a burglary at a shop is 0.1%. The alarm goes off in 99% of burglaries and, by mistake, on 1% of nights without one. Tonight it goes off: probability of a burglary?"
   ],
   "passi": [
    {
     "p": [
      "su 100 000 notti: 100 furti, 99 900 notti tranquille",
      "over 100,000 nights: 100 burglaries, 99,900 quiet nights"
     ],
     "perche": [
      "Si ragiona con numeri interi.",
      "Reason with whole numbers."
     ]
    },
    {
     "p": [
      "allarmi veri: 99; falsi: 999",
      "true alarms: 99; false: 999"
     ],
     "perche": [
      "99% di 100 e 1% di 99 900.",
      "99% of 100 and 1% of 99,900."
     ]
    },
    {
     "p": [
      "allarmi in tutto: 1098",
      "alarms in all: 1098"
     ],
     "perche": [
      "Somma.",
      "Sum."
     ]
    },
    {
     "p": [
      "$P(\\text{furto} \\mid \\text{allarme}) = \\frac{99}{1098} \\approx 0{,}09$",
      "$P(\\text{burglary} \\mid \\text{alarm}) = \\frac{99}{1098} \\approx 0.09$"
     ],
     "perche": [
      "Bayes.",
      "Bayes."
     ]
    }
   ],
   "risultato": [
    "Circa 9%: la maggior parte degli allarmi è falsa.",
    "About 9%: most alarms are false."
   ]
  }
 ],
 "dimostrazioni": [
  {
   "titolo": [
    "La formula di Bayes",
    "Bayes' formula"
   ],
   "enunciato": [
    "Se $P(A) > 0$ e $P(B) > 0$, allora $P(A \\mid B) = \\dfrac{P(B \\mid A)\\,P(A)}{P(B)}$.",
    "If $P(A) > 0$ and $P(B) > 0$, then $P(A \\mid B) = \\dfrac{P(B \\mid A)\\,P(A)}{P(B)}$."
   ],
   "tipo": [
    "diretta",
    "direct"
   ],
   "passi": [
    [
     "Dalla definizione, $P(A \\cap B) = P(B)\\,P(A \\mid B)$.",
     "From the definition, $P(A \\cap B) = P(B)\\,P(A \\mid B)$."
    ],
    [
     "Scambiando i ruoli, anche $P(B \\cap A) = P(A)\\,P(B \\mid A)$.",
     "Swapping the roles, also $P(B \\cap A) = P(A)\\,P(B \\mid A)$."
    ],
    [
     "Ma $A \\cap B = B \\cap A$, quindi $P(B)\\,P(A \\mid B) = P(A)\\,P(B \\mid A)$.",
     "But $A \\cap B = B \\cap A$, so $P(B)\\,P(A \\mid B) = P(A)\\,P(B \\mid A)$."
    ],
    [
     "Dividendo per $P(B) > 0$ si ottiene la formula. ∎",
     "Dividing by $P(B) > 0$ gives the formula. ∎"
    ]
   ]
  }
 ]
});
