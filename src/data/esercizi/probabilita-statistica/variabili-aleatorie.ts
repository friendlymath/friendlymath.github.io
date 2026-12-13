// Scheda generata da una sorgente bilingue: testi originali.
import { bilingue } from '../../../lib/esercizi-bilingue';
export default bilingue({
 "esercizi": [
  {
   "t": [
    "$X$ vale 1, 2, 3 con probabilità $0{,}2$, $0{,}5$ e $p$. Quanto vale $p$?",
    "$X$ takes 1, 2, 3 with probabilities $0.2$, $0.5$ and $p$. What is $p$?"
   ],
   "r": [
    "$0{,}3$",
    "$0.3$"
   ],
   "i": [
    "Le probabilità sommano a 1.",
    "Probabilities add up to 1."
   ],
   "l": 1
  },
  {
   "t": [
    "Valore atteso di $X$ che vale 1, 2, 3 con probabilità $0{,}2$; $0{,}5$; $0{,}3$",
    "Expected value of $X$ taking 1, 2, 3 with probabilities $0.2$; $0.5$; $0.3$"
   ],
   "r": [
    "$2{,}1$",
    "$2.1$"
   ],
   "i": [
    "$E(X) = \\sum x_i p_i$.",
    "$E(X) = \\sum x_i p_i$."
   ],
   "l": 1
  },
  {
   "t": [
    "Distribuzione del numero di teste in 2 lanci di moneta",
    "Distribution of the number of heads in 2 coin tosses"
   ],
   "r": [
    "$P(0) = \\frac14$, $P(1) = \\frac12$, $P(2) = \\frac14$",
    "$P(0) = \\frac14$, $P(1) = \\frac12$, $P(2) = \\frac14$"
   ],
   "i": [
    "Esiti TT, TC, CT, CC.",
    "Outcomes HH, HT, TH, TT."
   ],
   "l": 1
  },
  {
   "t": [
    "Valore atteso del numero di teste in 2 lanci",
    "Expected number of heads in 2 tosses"
   ],
   "r": "1",
   "i": [
    "$E(X) = \\sum x_i p_i$.",
    "$E(X) = \\sum x_i p_i$."
   ],
   "l": 1
  },
  {
   "t": [
    "Si vince 10 € se esce 6 con un dado, altrimenti nulla. Valore atteso della vincita?",
    "You win €10 if a die shows 6, otherwise nothing. Expected winnings?"
   ],
   "r": [
    "$\\frac{10}{6} \\approx 1{,}67$ €",
    "$\\frac{10}{6} \\approx €1.67$"
   ],
   "i": [
    "$E(X) = \\sum x_i p_i$.",
    "$E(X) = \\sum x_i p_i$."
   ],
   "l": 1
  },
  {
   "t": [
    "Il gioco precedente costa 2 € a partita. Conviene giocare a lungo?",
    "The previous game costs €2 per play. Is it worth playing for a long time?"
   ],
   "r": [
    "No: si perdono in media circa 0,33 € a partita",
    "No: on average you lose about €0.33 per play"
   ],
   "i": [
    "Confronta il costo con il valore atteso.",
    "Compare the cost with the expected value."
   ],
   "l": 2
  },
  {
   "t": [
    "Valore atteso della somma di due dadi",
    "Expected value of the total of two dice"
   ],
   "r": "7",
   "i": [
    "Somma dei valori attesi: $3{,}5 + 3{,}5$.",
    "Sum of expected values: $3.5 + 3.5$."
   ],
   "l": 2
  },
  {
   "t": [
    "Varianza di $X$ che vale 0 o 2 con probabilità $\\frac12$ ciascuno",
    "Variance of $X$ taking 0 or 2 with probability $\\frac12$ each"
   ],
   "r": "1",
   "i": [
    "$\\mu = 1$; $(0 - 1)^2 \\frac12 + (2 - 1)^2 \\frac12$.",
    "$\\mu = 1$; $(0 - 1)^2 \\frac12 + (2 - 1)^2 \\frac12$."
   ],
   "l": 2
  },
  {
   "t": [
    "Varianza del lancio di un dado",
    "Variance of a die roll"
   ],
   "r": [
    "$\\frac{35}{12} \\approx 2{,}92$",
    "$\\frac{35}{12} \\approx 2.92$"
   ],
   "i": [
    "$E(X^2) - \\mu^2 = \\frac{91}{6} - \\frac{49}{4}$.",
    "$E(X^2) - \\mu^2 = \\frac{91}{6} - \\frac{49}{4}$."
   ],
   "l": 3
  },
  {
   "t": [
    "Una variabile vale sempre 5. Varianza?",
    "A variable always equals 5. Variance?"
   ],
   "r": "0",
   "i": [
    "Nessuna dispersione.",
    "No spread at all."
   ],
   "l": 1
  },
  {
   "t": [
    "In $B(5, \\frac12)$, $P(X = 0)$?",
    "In $B(5, \\frac12)$, $P(X = 0)$?"
   ],
   "r": "$\\frac1{32}$",
   "i": [
    "$P(X = k) = \\binom nk p^k (1 - p)^{n-k}$.",
    "$P(X = k) = \\binom nk p^k (1 - p)^{n-k}$."
   ],
   "l": 1
  },
  {
   "t": [
    "In $B(5, \\frac12)$, $P(X = 2)$?",
    "In $B(5, \\frac12)$, $P(X = 2)$?"
   ],
   "r": "$\\frac{10}{32} = \\frac5{16}$",
   "i": [
    "$P(X = k) = \\binom nk p^k (1 - p)^{n-k}$.",
    "$P(X = k) = \\binom nk p^k (1 - p)^{n-k}$."
   ],
   "l": 2
  },
  {
   "t": [
    "In $B(3, 0{,}2)$, $P(X = 1)$?",
    "In $B(3, 0.2)$, $P(X = 1)$?"
   ],
   "r": [
    "$3 \\cdot 0{,}2 \\cdot 0{,}64 = 0{,}384$",
    "$3 \\cdot 0.2 \\cdot 0.64 = 0.384$"
   ],
   "i": [
    "$P(X = k) = \\binom nk p^k (1 - p)^{n-k}$.",
    "$P(X = k) = \\binom nk p^k (1 - p)^{n-k}$."
   ],
   "l": 2
  },
  {
   "t": [
    "In $B(4, 0{,}1)$, probabilità di almeno un successo?",
    "In $B(4, 0.1)$, probability of at least one success?"
   ],
   "r": [
    "$1 - 0{,}9^4 \\approx 0{,}344$",
    "$1 - 0.9^4 \\approx 0.344$"
   ],
   "i": [
    "Passa al complementare.",
    "Use the complement."
   ],
   "l": 2
  },
  {
   "t": [
    "Media e deviazione standard di $B(50, 0{,}2)$",
    "Mean and standard deviation of $B(50, 0.2)$"
   ],
   "r": [
    "$\\mu = 10$, $\\sigma = \\sqrt8 \\approx 2{,}83$",
    "$\\mu = 10$, $\\sigma = \\sqrt8 \\approx 2.83$"
   ],
   "i": [
    "$E = np$, $\\sigma = \\sqrt{np(1 - p)}$.",
    "$E = np$, $\\sigma = \\sqrt{np(1 - p)}$."
   ],
   "l": 2
  },
  {
   "t": [
    "Media di $B(12, \\frac16)$: numero di 6 in 12 lanci di dado",
    "Mean of $B(12, \\frac16)$: number of sixes in 12 die rolls"
   ],
   "r": "2",
   "i": [
    "$E = np$, $\\sigma = \\sqrt{np(1 - p)}$.",
    "$E = np$, $\\sigma = \\sqrt{np(1 - p)}$."
   ],
   "l": 1
  },
  {
   "t": [
    "Un tiratore fa centro con probabilità $0{,}8$. Su 10 tiri, quanti centri in media?",
    "A shooter hits with probability $0.8$. Out of 10 shots, how many hits on average?"
   ],
   "r": "8",
   "i": [
    "$E = np$, $\\sigma = \\sqrt{np(1 - p)}$.",
    "$E = np$, $\\sigma = \\sqrt{np(1 - p)}$."
   ],
   "l": 1
  },
  {
   "t": [
    "Il numero di teste in 10 lanci è binomiale?",
    "Is the number of heads in 10 tosses binomial?"
   ],
   "r": [
    "Sì: $B(10, \\frac12)$",
    "Yes: $B(10, \\frac12)$"
   ],
   "i": [
    "Prove indipendenti, stessa probabilità.",
    "Independent trials, same probability."
   ],
   "l": 1
  },
  {
   "t": [
    "Estrai 3 carte senza reimmissione e conta gli assi. È binomiale?",
    "Draw 3 cards without replacement and count the aces. Is it binomial?"
   ],
   "r": [
    "No: le estrazioni non sono indipendenti",
    "No: the draws are not independent"
   ],
   "i": [
    "Tranello: senza reimmissione la probabilità cambia.",
    "Trap: without replacement the probability changes."
   ],
   "l": 3
  },
  {
   "t": [
    "Valore più probabile di $B(4, \\frac12)$",
    "Most likely value of $B(4, \\frac12)$"
   ],
   "r": "2",
   "i": [
    "Coefficiente binomiale massimo.",
    "Largest binomial coefficient."
   ],
   "l": 1
  },
  {
   "t": [
    "In una normale con $\\mu = 100$, $\\sigma = 15$: che percentuale sta tra 85 e 115?",
    "In a normal with $\\mu = 100$, $\\sigma = 15$: what share lies between 85 and 115?"
   ],
   "r": [
    "Circa 68%",
    "About 68%"
   ],
   "i": [
    "Regola 68–95–99,7.",
    "The 68–95–99.7 rule."
   ],
   "l": 1
  },
  {
   "t": [
    "Stessa normale: che percentuale sta tra 70 e 130?",
    "Same normal: what share lies between 70 and 130?"
   ],
   "r": [
    "Circa 95%",
    "About 95%"
   ],
   "i": [
    "Regola 68–95–99,7.",
    "The 68–95–99.7 rule."
   ],
   "l": 1
  },
  {
   "t": [
    "Stessa normale: che percentuale supera 130?",
    "Same normal: what share is above 130?"
   ],
   "r": [
    "Circa 2,5%",
    "About 2.5%"
   ],
   "i": [
    "Metà di quello che resta fuori dal 95%.",
    "Half of what is left outside the 95%."
   ],
   "l": 2
  },
  {
   "t": [
    "Stessa normale: che percentuale sta sotto 100?",
    "Same normal: what share is below 100?"
   ],
   "r": "50%",
   "i": [
    "La normale è simmetrica.",
    "The normal is symmetric."
   ],
   "l": 1
  },
  {
   "t": [
    "Stessa normale: che percentuale sta tra 100 e 115?",
    "Same normal: what share lies between 100 and 115?"
   ],
   "r": [
    "Circa 34%",
    "About 34%"
   ],
   "i": [
    "Metà del 68%.",
    "Half of 68%."
   ],
   "l": 2
  },
  {
   "t": [
    "Il peso di confezioni è normale con $\\mu = 500$ g e $\\sigma = 4$ g. Entro quali pesi sta circa il 99,7%?",
    "Package weights are normal with $\\mu = 500$ g and $\\sigma = 4$ g. Within which weights does about 99.7% lie?"
   ],
   "r": [
    "Tra 488 e 512 g",
    "Between 488 and 512 g"
   ],
   "i": [
    "$\\mu \\pm 3\\sigma$.",
    "$\\mu \\pm 3\\sigma$."
   ],
   "l": 2
  },
  {
   "t": [
    "Approssima $B(100, \\frac12)$ con una normale: media e $\\sigma$?",
    "Approximate $B(100, \\frac12)$ with a normal: mean and $\\sigma$?"
   ],
   "r": [
    "$\\mu = 50$, $\\sigma = 5$",
    "$\\mu = 50$, $\\sigma = 5$"
   ],
   "i": [
    "$E = np$, $\\sigma = \\sqrt{np(1 - p)}$.",
    "$E = np$, $\\sigma = \\sqrt{np(1 - p)}$."
   ],
   "l": 2
  },
  {
   "t": [
    "Con l’approssimazione precedente: tra quali valori cade circa il 95% dei risultati?",
    "With the previous approximation: between which values do about 95% of results fall?"
   ],
   "r": [
    "Tra 40 e 60 teste",
    "Between 40 and 60 heads"
   ],
   "i": [
    "Regola 68–95–99,7.",
    "The 68–95–99.7 rule."
   ],
   "l": 2
  },
  {
   "t": [
    "Su 100 lanci escono 75 teste. È un risultato normale per una moneta equa?",
    "In 100 tosses there are 75 heads. Is that normal for a fair coin?"
   ],
   "r": [
    "No: è a 5 deviazioni standard dalla media, molto improbabile",
    "No: it is 5 standard deviations from the mean, very unlikely"
   ],
   "i": [
    "$\\frac{75 - 50}{5}$.",
    "$\\frac{75 - 50}{5}$."
   ],
   "l": 3
  },
  {
   "t": [
    "Se raddoppi tutti i valori di $X$, come cambiano media e deviazione standard?",
    "If you double all values of $X$, how do mean and standard deviation change?"
   ],
   "r": [
    "Raddoppiano entrambe (la varianza quadruplica)",
    "Both double (the variance quadruples)"
   ],
   "i": [
    "La varianza usa i quadrati.",
    "Variance uses squares."
   ],
   "l": 3
  },
  {
   "t": [
    "Se aggiungi 10 a tutti i valori di $X$, come cambia la deviazione standard?",
    "If you add 10 to all values of $X$, how does the standard deviation change?"
   ],
   "r": [
    "Non cambia",
    "It does not change"
   ],
   "i": [
    "Lo spostamento non cambia la dispersione.",
    "A shift does not change the spread."
   ],
   "l": 2
  },
  {
   "t": [
    "Vero o falso: il valore atteso è sempre uno dei valori possibili.",
    "True or false: the expected value is always one of the possible values."
   ],
   "r": [
    "Falso: per un dado è 3,5",
    "False: for a die it is 3.5"
   ],
   "i": [
    "Tranello della Sirena.",
    "The Siren's trap."
   ],
   "l": 1
  },
  {
   "t": [
    "Vero o falso: dopo 5 teste di fila, la sesta è più probabile croce.",
    "True or false: after 5 heads in a row, a tail is more likely on the sixth toss."
   ],
   "r": [
    "Falso: i lanci sono indipendenti, resta $\\frac12$",
    "False: the tosses are independent, it stays $\\frac12$"
   ],
   "i": [
    "Fallacia del giocatore.",
    "Gambler's fallacy."
   ],
   "l": 1
  }
 ],
 "problemi": [
  {
   "t": [
    "Una compagnia assicura 1000 biciclette per un anno. Ognuna viene rubata con probabilità $0{,}02$ e il rimborso è 300 €. Quanto deve chiedere come minimo per ogni polizza per non perdere in media?",
    "A company insures 1000 bikes for a year. Each is stolen with probability $0.02$ and the payout is €300. What is the minimum premium per policy so as not to lose money on average?"
   ],
   "r": "6 €",
   "i": [
    "Valore atteso del rimborso: $0{,}02 \\cdot 300$.",
    "Expected payout: $0.02 \\cdot 300$."
   ],
   "l": 2
  },
  {
   "t": [
    "Una macchina produce pezzi difettosi con probabilità $0{,}05$. In una scatola da 20 pezzi, qual è la probabilità che non ci sia nessun difettoso? E il numero medio di difettosi?",
    "A machine produces faulty parts with probability $0.05$. In a box of 20, what is the probability of no faulty part? And the mean number of faulty parts?"
   ],
   "r": [
    "$0{,}95^{20} \\approx 0{,}358$; media 1",
    "$0.95^{20} \\approx 0.358$; mean 1"
   ],
   "i": [
    "$B(20, 0{,}05)$.",
    "$B(20, 0.05)$."
   ],
   "l": 2
  },
  {
   "t": [
    "Un test a crocette ha 10 domande con 4 opzioni. Rispondendo a caso, qual è il numero medio di risposte giuste? Qual è la probabilità di indovinarle tutte?",
    "A multiple-choice test has 10 questions with 4 options. Answering at random, what is the mean number of correct answers? What is the probability of getting them all right?"
   ],
   "r": [
    "Media $2{,}5$; $\\left(\\frac14\\right)^{10} \\approx 9{,}5 \\cdot 10^{-7}$",
    "Mean $2.5$; $\\left(\\frac14\\right)^{10} \\approx 9.5 \\cdot 10^{-7}$"
   ],
   "i": [
    "$B(10, \\frac14)$.",
    "$B(10, \\frac14)$."
   ],
   "l": 2
  }
 ],
 "formulario": [
  {
   "f": "$\\sum p_i = 1$",
   "d": [
    "Le probabilità di una distribuzione sommano a 1.",
    "The probabilities of a distribution add up to 1."
   ]
  },
  {
   "f": "$E(X) = \\sum x_i p_i$",
   "d": [
    "Valore atteso.",
    "Expected value."
   ]
  },
  {
   "f": "$\\mathrm{Var}(X) = \\sum (x_i - \\mu)^2 p_i = E(X^2) - \\mu^2$",
   "d": [
    "Varianza.",
    "Variance."
   ]
  },
  {
   "f": "$P(X = k) = \\binom nk p^k (1 - p)^{n-k}$",
   "d": [
    "Binomiale $B(n, p)$.",
    "Binomial $B(n, p)$."
   ]
  },
  {
   "f": "$E = np$, $\\sigma = \\sqrt{np(1 - p)}$",
   "d": [
    "Media e deviazione standard della binomiale.",
    "Mean and standard deviation of the binomial."
   ]
  },
  {
   "f": "$\\mu \\pm \\sigma$: 68% · $\\mu \\pm 2\\sigma$: 95% · $\\mu \\pm 3\\sigma$: 99,7%",
   "d": [
    "Normale.",
    "Normal."
   ]
  }
 ],
 "casi": [
  {
   "titolo": [
    "Conviene questo gioco?",
    "Is this game worth it?"
   ],
   "testo": [
    "Si lanciano due monete. Due teste: vinci 5 €. Una testa: vinci 1 €. Nessuna: perdi 4 €. Calcola valore atteso e deviazione standard della vincita.",
    "Two coins are tossed. Two heads: you win €5. One head: you win €1. None: you lose €4. Compute the expected value and standard deviation of the winnings."
   ],
   "passi": [
    {
     "p": [
      "valori $5, 1, -4$ con probabilità $\\frac14, \\frac12, \\frac14$",
      "values $5, 1, -4$ with probabilities $\\frac14, \\frac12, \\frac14$"
     ],
     "perche": [
      "Distribuzione del numero di teste.",
      "Distribution of the number of heads."
     ]
    },
    {
     "p": "$E = \\frac54 + \\frac12 - 1 = 0{,}75$",
     "perche": [
      "Media pesata.",
      "Weighted average."
     ]
    },
    {
     "p": "$E(X^2) = \\frac{25}{4} + \\frac12 + \\frac{16}{4} = 10{,}75$",
     "perche": [
      "Media dei quadrati.",
      "Mean of the squares."
     ]
    },
    {
     "p": "$\\mathrm{Var} = 10{,}75 - 0{,}5625 = 10{,}1875$, $\\sigma \\approx 3{,}19$",
     "perche": "$E(X^2) - \\mu^2$"
    }
   ],
   "risultato": [
    "In media si guadagnano 0,75 € a partita, ma con forte variabilità ($\\sigma \\approx 3{,}19$ €): conviene a lungo andare, non garantisce nulla nella singola partita.",
    "On average you gain €0.75 per game, but with large variability ($\\sigma \\approx €3.19$): it pays in the long run, it guarantees nothing in a single game."
   ]
  }
 ],
 "dimostrazioni": [
  {
   "titolo": [
    "La media della binomiale",
    "The mean of the binomial"
   ],
   "enunciato": [
    "Se $X \\sim B(n, p)$, allora $E(X) = np$.",
    "If $X \\sim B(n, p)$, then $E(X) = np$."
   ],
   "tipo": [
    "diretta",
    "direct"
   ],
   "passi": [
    [
     "Scrivi $X = X_1 + X_2 + \\dots + X_n$, dove $X_i$ vale 1 se la prova $i$ riesce e 0 altrimenti.",
     "Write $X = X_1 + X_2 + \\dots + X_n$, where $X_i$ is 1 if trial $i$ succeeds and 0 otherwise."
    ],
    [
     "Ogni $X_i$ ha valore atteso $1 \\cdot p + 0 \\cdot (1 - p) = p$.",
     "Each $X_i$ has expected value $1 \\cdot p + 0 \\cdot (1 - p) = p$."
    ],
    [
     "Il valore atteso di una somma è la somma dei valori attesi.",
     "The expected value of a sum is the sum of the expected values."
    ],
    [
     "Quindi $E(X) = p + p + \\dots + p = np$. ∎",
     "So $E(X) = p + p + \\dots + p = np$. ∎"
    ]
   ]
  }
 ]
});
