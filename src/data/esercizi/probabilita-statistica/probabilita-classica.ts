// Scheda generata da una sorgente bilingue: testi originali.
import { bilingue } from '../../../lib/esercizi-bilingue';
export default bilingue({
 "esercizi": [
  {
   "t": [
    "Probabilità di ottenere 4 con un dado.",
    "Probability of rolling a 4 with a die."
   ],
   "r": "$\\dfrac16$",
   "i": [
    "**Definizione classica**: casi favorevoli / casi possibili, se **equiprobabili**.",
    "**Classical definition**: favourable / possible outcomes, if **equally likely**."
   ]
  },
  {
   "t": [
    "Probabilità di un numero pari con un dado.",
    "Probability of an even number with a die."
   ],
   "r": "$\\dfrac12$",
   "s": [
    "favorevoli 2, 4, 6",
    "favourable 2, 4, 6"
   ],
   "i": [
    "Conta i casi favorevoli uno per uno.",
    "Count favourable outcomes one by one."
   ]
  },
  {
   "t": [
    "Probabilità di ottenere 7 con un dado.",
    "Probability of rolling 7 with a die."
   ],
   "r": "$0$",
   "i": [
    "Evento **impossibile**: probabilità 0.",
    "**Impossible** event: probability 0."
   ]
  },
  {
   "t": [
    "Probabilità di ottenere un numero minore di 7 con un dado.",
    "Probability of a number below 7 with a die."
   ],
   "r": "$1$",
   "i": [
    "Evento **certo**: probabilità 1. Ogni probabilità sta tra 0 e 1.",
    "**Certain** event: probability 1. Every probability is between 0 and 1."
   ]
  },
  {
   "t": [
    "Probabilità di **non** ottenere 6.",
    "Probability of **not** rolling 6."
   ],
   "r": "$\\dfrac56$",
   "s": "$1 - \\frac16$",
   "i": [
    "**Evento contrario**: $P(\\bar E) = 1 - P(E)$.",
    "**Complement**: $P(\\bar E) = 1 - P(E)$."
   ]
  },
  {
   "t": [
    "Un’urna ha 3 rosse e 5 blu. Probabilità di rossa?",
    "An urn has 3 red and 5 blue. Probability of red?"
   ],
   "r": "$\\dfrac38$",
   "i": [
    "Tranello: i casi possibili sono **8**, non 5.",
    "Trap: there are **8** possible outcomes, not 5."
   ]
  },
  {
   "t": [
    "Lanci due monete. Probabilità di due teste?",
    "Toss two coins. Probability of two heads?"
   ],
   "r": "$\\dfrac14$",
   "s": [
    "TT, TC, CT, CC",
    "HH, HT, TH, TT"
   ],
   "i": [
    "Elenca lo **spazio campionario**: 4 esiti equiprobabili.",
    "List the **sample space**: 4 equally likely outcomes."
   ]
  },
  {
   "t": [
    "Due monete: probabilità di una testa e una croce?",
    "Two coins: probability of one head and one tail?"
   ],
   "r": "$\\dfrac12$",
   "s": [
    "TC e CT",
    "HT and TH"
   ],
   "i": [
    "Tranello: «una e una» corrisponde a **due** esiti. Non è $\\frac13$.",
    "Trap: “one of each” is **two** outcomes. It isn’t $\\frac13$."
   ]
  },
  {
   "t": [
    "Due dadi: probabilità che la somma sia 7.",
    "Two dice: probability the sum is 7."
   ],
   "r": "$\\dfrac16$",
   "s": [
    "6 coppie su 36",
    "6 pairs out of 36"
   ],
   "i": [
    "Con due dadi ci sono $6 \\cdot 6 = 36$ coppie ordinate.",
    "With two dice there are $6 \\cdot 6 = 36$ ordered pairs."
   ]
  },
  {
   "t": [
    "Due dadi: probabilità che la somma sia 2.",
    "Two dice: probability the sum is 2."
   ],
   "r": "$\\dfrac{1}{36}$",
   "i": [
    "Le somme **non** sono equiprobabili: 7 è la più probabile.",
    "Sums are **not** equally likely: 7 is the most likely."
   ]
  },
  {
   "t": [
    "Due dadi: probabilità di almeno un 6.",
    "Two dice: probability of at least one 6."
   ],
   "r": "$\\dfrac{11}{36}$",
   "s": "$1 - \\left(\\frac56\\right)^2$",
   "i": [
    "«Almeno uno»: passa al contrario «nessuno».",
    "“At least one”: switch to the complement “none”."
   ]
  },
  {
   "t": [
    "Pesca da un mazzo di 52 carte: probabilità di un asso?",
    "Draw from a 52-card deck: probability of an ace?"
   ],
   "r": "$\\dfrac{1}{13}$",
   "s": "$\\frac{4}{52}$",
   "i": [
    "Semplifica la frazione alla fine.",
    "Simplify the fraction at the end."
   ]
  },
  {
   "t": [
    "Probabilità di un asso **o** una carta di cuori.",
    "Probability of an ace **or** a heart."
   ],
   "r": "$\\dfrac{4}{13}$",
   "s": "$\\frac{4 + 13 - 1}{52}$",
   "i": [
    "**Somma**: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$. L’asso di cuori non va contato due volte.",
    "**Addition**: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$. Don’t count the ace of hearts twice."
   ]
  },
  {
   "t": [
    "Dado: probabilità di 1 **o** 2.",
    "Die: probability of 1 **or** 2."
   ],
   "r": "$\\dfrac13$",
   "i": [
    "Eventi **incompatibili**: si sommano senza correzioni.",
    "**Mutually exclusive** events: just add."
   ]
  },
  {
   "t": [
    "Lanci una moneta e un dado. Probabilità di testa **e** 6?",
    "Toss a coin and roll a die. Probability of heads **and** 6?"
   ],
   "r": "$\\dfrac{1}{12}$",
   "s": "$\\frac12 \\cdot \\frac16$",
   "i": [
    "Eventi **indipendenti**: $P(A \\cap B) = P(A) \\cdot P(B)$.",
    "**Independent** events: $P(A \\cap B) = P(A) \\cdot P(B)$."
   ]
  },
  {
   "t": [
    "Dopo 5 teste di fila, la probabilità di testa al 6° lancio?",
    "After 5 heads in a row, the probability of heads on the 6th toss?"
   ],
   "r": "$\\dfrac12$",
   "i": [
    "Tranello: **fallacia del giocatore**. La moneta non ha memoria.",
    "Trap: the **gambler’s fallacy**. The coin has no memory."
   ]
  },
  {
   "t": [
    "Urna 3 rosse e 2 blu. Peschi 2 palline **senza** rimettere. Probabilità di 2 rosse?",
    "Urn 3 red and 2 blue. Draw 2 **without** replacement. Probability of 2 red?"
   ],
   "r": "$\\dfrac{3}{10}$",
   "s": "$\\frac35 \\cdot \\frac24$",
   "i": [
    "Senza reimmissione la seconda estrazione cambia: **probabilità condizionata**.",
    "Without replacement the second draw changes: **conditional probability**."
   ]
  },
  {
   "t": [
    "Stessa urna, **con** reimmissione: 2 rosse?",
    "Same urn, **with** replacement: 2 red?"
   ],
   "r": "$\\dfrac{9}{25}$",
   "s": "$\\frac35 \\cdot \\frac35$",
   "i": [
    "Con reimmissione le estrazioni sono indipendenti.",
    "With replacement the draws are independent."
   ]
  },
  {
   "t": [
    "Probabilità di 3 teste in 3 lanci.",
    "Probability of 3 heads in 3 tosses."
   ],
   "r": "$\\dfrac18$",
   "i": [
    "$\\left(\\frac12\\right)^3$.",
    "$\\left(\\frac12\\right)^3$."
   ]
  },
  {
   "t": [
    "Probabilità di esattamente 2 teste in 3 lanci.",
    "Probability of exactly 2 heads in 3 tosses."
   ],
   "r": "$\\dfrac38$",
   "s": [
    "TTC, TCT, CTT",
    "HHT, HTH, THH"
   ],
   "i": [
    "Conta in quante posizioni può stare la croce.",
    "Count where the tail can go."
   ]
  },
  {
   "t": [
    "Probabilità che in una famiglia con 2 figli, sapendo che almeno uno è maschio, siano entrambi maschi.",
    "In a two-child family, given at least one is a boy, probability both are boys."
   ],
   "r": "$\\dfrac13$",
   "s": [
    "MM, MF, FM (FF escluso)",
    "BB, BG, GB (GG excluded)"
   ],
   "i": [
    "Tranello celebre: l’informazione riduce lo spazio a **3** casi, non 2.",
    "Famous trap: the information shrinks the space to **3** cases, not 2."
   ]
  },
  {
   "t": [
    "Una lettera a caso da MATEMATICA: probabilità di A?",
    "A random letter from MATEMATICA: probability of A?"
   ],
   "r": "$\\dfrac{3}{10}$",
   "i": [
    "10 lettere, 3 sono A.",
    "10 letters, 3 are A."
   ]
  },
  {
   "t": [
    "Quote: un evento con probabilità $\\frac14$ ha quote…",
    "Odds: an event with probability $\\frac14$ has odds…"
   ],
   "r": [
    "1 a 3 (a favore)",
    "1 to 3 (for)"
   ],
   "i": [
    "Tranello: **quote** (favorevoli : sfavorevoli) e **probabilità** (favorevoli : totali) sono diverse.",
    "Trap: **odds** (for : against) and **probability** (for : total) differ."
   ]
  },
  {
   "t": [
    "Estrai un numero da 1 a 20. Probabilità che sia primo?",
    "Pick a number from 1 to 20. Probability it’s prime?"
   ],
   "r": "$\\dfrac{2}{5}$",
   "s": [
    "8 primi: 2, 3, 5, 7, 11, 13, 17, 19",
    "8 primes: 2, 3, 5, 7, 11, 13, 17, 19"
   ],
   "i": [
    "Ricorda: 1 non è primo.",
    "Remember: 1 isn’t prime."
   ]
  },
  {
   "t": [
    "Probabilità che due persone siano nate lo stesso giorno della settimana.",
    "Probability that two people were born on the same weekday."
   ],
   "r": "$\\dfrac17$",
   "i": [
    "Fissa il giorno della prima; la seconda deve coincidere.",
    "Fix the first person’s day; the second must match."
   ]
  },
  {
   "t": [
    "Lanci un dado finché esce 6. Probabilità che serva più di 3 lanci?",
    "Roll a die until a 6. Probability it takes more than 3 rolls?"
   ],
   "r": "$\\dfrac{125}{216}$",
   "s": "$\\left(\\frac56\\right)^3$",
   "i": [
    "«Più di 3» = nessun 6 nei primi 3.",
    "“More than 3” = no 6 in the first 3."
   ]
  },
  {
   "t": [
    "Un test frequentista: in 1 000 lanci di una moneta escono 520 teste. Frequenza relativa?",
    "A frequency test: 1,000 coin tosses give 520 heads. Relative frequency?"
   ],
   "r": [
    "$0{,}52$",
    "$0.52$"
   ],
   "i": [
    "La **frequenza** si avvicina alla probabilità con molte prove (legge dei grandi numeri), ma non coincide esattamente.",
    "The **frequency** approaches the probability with many trials (law of large numbers), but isn’t exactly equal."
   ]
  },
  {
   "t": [
    "Problema di Monty Hall: 3 porte, scegli la 1, il conduttore apre una porta vuota. Conviene cambiare?",
    "Monty Hall: 3 doors, you pick door 1, the host opens an empty one. Should you switch?"
   ],
   "r": [
    "Sì: vinci con probabilità $\\frac23$",
    "Yes: you win with probability $\\frac23$"
   ],
   "i": [
    "Cambiando vinci ogni volta che la prima scelta era sbagliata: $\\frac23$ dei casi.",
    "Switching wins whenever your first pick was wrong: $\\frac23$ of the time."
   ]
  },
  {
   "t": [
    "Un evento ha probabilità $0{,}3$. In 200 prove, quante volte ti aspetti che accada?",
    "An event has probability $0.3$. In 200 trials, how often do you expect it?"
   ],
   "r": [
    "circa 60",
    "about 60"
   ],
   "i": [
    "**Valore atteso** del numero di successi: $n \\cdot p$.",
    "**Expected** number of successes: $n \\cdot p$."
   ]
  },
  {
   "t": [
    "Gioco: paghi 1 €, vinci 5 € se esce 6 con un dado. Ti conviene in media?",
    "Game: pay €1, win €5 if you roll a 6. Worth it on average?"
   ],
   "r": [
    "No: guadagno atteso $-\\frac16$ €",
    "No: expected gain $-\\frac16$ €"
   ],
   "s": "$\\frac16 \\cdot 5 - 1$",
   "i": [
    "**Speranza matematica**: somma di (vincita × probabilità) meno il costo.",
    "**Expected value**: sum of (payout × probability) minus the cost."
   ]
  }
 ],
 "problemi": [
  {
   "t": [
    "In una classe di 25, 15 fanno sport e 10 suonano; 6 fanno entrambe. Probabilità che uno scelto a caso faccia almeno una delle due?",
    "In a class of 25, 15 do sport and 10 play music; 6 do both. Probability a random pupil does at least one?"
   ],
   "r": "$\\dfrac{19}{25}$",
   "s": "$\\frac{15 + 10 - 6}{25}$",
   "i": [
    "Non contare due volte chi fa entrambe.",
    "Don’t double-count those who do both."
   ],
   "l": 2
  },
  {
   "t": [
    "Una password di 4 cifre a caso. Probabilità di indovinarla al primo tentativo?",
    "A random 4-digit PIN. Probability of guessing it first time?"
   ],
   "r": "$\\dfrac{1}{10\\,000}$",
   "i": [
    "$10^4$ combinazioni.",
    "$10^4$ combinations."
   ],
   "l": 1
  },
  {
   "t": [
    "Paradosso del compleanno: con 23 persone, la probabilità che due compiano gli anni lo stesso giorno supera il 50%. Calcola la probabilità per 3 persone.",
    "Birthday paradox: with 23 people, the chance two share a birthday exceeds 50%. Compute it for 3 people."
   ],
   "r": [
    "$1 - \\frac{365 \\cdot 364 \\cdot 363}{365^3} \\approx 0{,}82\\%$",
    "$1 - \\frac{365 \\cdot 364 \\cdot 363}{365^3} \\approx 0.82\\%$"
   ],
   "i": [
    "Calcola il contrario: tutti diversi.",
    "Compute the complement: all different."
   ],
   "l": 3
  }
 ],
 "formulario": [
  {
   "f": [
    "$P(E) = \\dfrac{\\text{favorevoli}}{\\text{possibili}}$",
    "$P(E) = \\dfrac{\\text{favourable}}{\\text{possible}}$"
   ],
   "d": [
    "Definizione classica (casi equiprobabili).",
    "Classical definition (equally likely cases)."
   ]
  },
  {
   "f": "$P(\\bar E) = 1 - P(E)$",
   "d": [
    "Evento contrario.",
    "Complement."
   ]
  },
  {
   "f": "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$",
   "d": [
    "Somma.",
    "Addition."
   ]
  },
  {
   "f": "$P(A \\cap B) = P(A) \\cdot P(B | A)$",
   "d": [
    "Prodotto (indipendenti: $P(B|A) = P(B)$).",
    "Product (independent: $P(B|A) = P(B)$)."
   ]
  }
 ],
 "casi": [
  {
   "titolo": [
    "Almeno un 6 in quattro lanci",
    "At least one 6 in four rolls"
   ],
   "testo": [
    "Probabilità di ottenere almeno un 6 lanciando un dado 4 volte.",
    "Probability of at least one 6 in four rolls of a die."
   ],
   "passi": [
    {
     "p": [
      "Contrario: nessun 6 in 4 lanci.",
      "Complement: no 6 in 4 rolls."
     ],
     "perche": [
      "«Almeno uno» ha molti casi; il contrario uno solo.",
      "“At least one” has many cases; its complement just one."
     ]
    },
    {
     "p": [
      "$P(\\text{nessun } 6) = \\left(\\frac56\\right)^4 = \\frac{625}{1296}$",
      "$P(\\text{no } 6) = \\left(\\frac56\\right)^4 = \\frac{625}{1296}$"
     ],
     "perche": [
      "Lanci indipendenti: moltiplico.",
      "Independent rolls: multiply."
     ]
    },
    {
     "p": [
      "$1 - \\frac{625}{1296} = \\frac{671}{1296} \\approx 0{,}518$",
      "$1 - \\frac{625}{1296} = \\frac{671}{1296} \\approx 0.518$"
     ]
    },
    {
     "p": [
      "È poco più del 50%: è il problema che il cavaliere de Méré pose a Pascal (secondo la tradizione).",
      "Just over 50%: the problem the Chevalier de Méré is said to have posed to Pascal."
     ]
    }
   ],
   "risultato": [
    "$\\frac{671}{1296} \\approx 51{,}8\\%$",
    "$\\frac{671}{1296} \\approx 51.8\\%$"
   ]
  }
 ],
 "dimostrazioni": [
  {
   "titolo": [
    "La regola dell’evento contrario",
    "The complement rule"
   ],
   "enunciato": [
    "$P(\\bar E) = 1 - P(E)$.",
    "$P(\\bar E) = 1 - P(E)$."
   ],
   "tipo": [
    "diretta",
    "direct"
   ],
   "passi": [
    [
     "Con $n$ casi possibili equiprobabili, se $E$ ha $k$ casi favorevoli, $\\bar E$ ne ha $n - k$.",
     "With $n$ equally likely cases, if $E$ has $k$ favourable ones, $\\bar E$ has $n - k$."
    ],
    [
     "$P(\\bar E) = \\frac{n - k}{n} = 1 - \\frac kn = 1 - P(E)$.",
     "$P(\\bar E) = \\frac{n - k}{n} = 1 - \\frac kn = 1 - P(E)$."
    ]
   ]
  }
 ]
});
