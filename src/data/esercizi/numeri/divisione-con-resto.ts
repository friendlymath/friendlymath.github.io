// Scheda generata da una sorgente bilingue: testi originali.
import { bilingue } from '../../../lib/esercizi-bilingue';
export default bilingue({
 "esercizi": [
  {
   "t": [
    "Dividi $17 : 5$ (quoziente e resto).",
    "Divide $17 : 5$ (quotient and remainder)."
   ],
   "r": [
    "$q = 3$, $r = 2$",
    "$q = 3$, $r = 2$"
   ],
   "i": [
    "**Divisione con resto**: $a = b \\cdot q + r$ con $0 \\le r < b$.",
    "**Division with remainder**: $a = b \\cdot q + r$ with $0 \\le r < b$."
   ]
  },
  {
   "t": [
    "Dividi $23 : 4$ (quoziente e resto).",
    "Divide $23 : 4$ (quotient and remainder)."
   ],
   "r": [
    "$q = 5$, $r = 3$",
    "$q = 5$, $r = 3$"
   ],
   "i": [
    "Cerca il multiplo di 4 più grande che non supera 23: è 20.",
    "Find the largest multiple of 4 not exceeding 23: it’s 20."
   ]
  },
  {
   "t": [
    "Dividi $30 : 6$ (quoziente e resto).",
    "Divide $30 : 6$ (quotient and remainder)."
   ],
   "r": [
    "$q = 5$, $r = 0$",
    "$q = 5$, $r = 0$"
   ],
   "i": [
    "Resto 0 vuol dire che 6 **divide** 30.",
    "Remainder 0 means 6 **divides** 30."
   ]
  },
  {
   "t": [
    "Dividi $4 : 7$ (quoziente e resto).",
    "Divide $4 : 7$ (quotient and remainder)."
   ],
   "r": [
    "$q = 0$, $r = 4$",
    "$q = 0$, $r = 4$"
   ],
   "i": [
    "Tranello: se il dividendo è minore del divisore, il quoziente è 0 e il resto è il dividendo.",
    "Trap: if the dividend is smaller than the divisor, the quotient is 0 and the remainder is the dividend."
   ]
  },
  {
   "t": [
    "Trova l’errore: «$29 : 4 = 6$ resto 5».",
    "Find the mistake: “$29 : 4 = 6$ remainder 5”."
   ],
   "r": [
    "$7$ resto $1$",
    "$7$ remainder $1$"
   ],
   "i": [
    "Il resto deve essere **minore del divisore**: con resto 5 ci stava ancora un 4.",
    "The remainder must be **less than the divisor**: with remainder 5 another 4 fits."
   ]
  },
  {
   "t": [
    "Verifica: $47 : 6 = 7$ resto 5 è giusto?",
    "Check: is $47 : 6 = 7$ remainder 5 right?"
   ],
   "r": [
    "Sì: $6 \\cdot 7 + 5 = 47$",
    "Yes: $6 \\cdot 7 + 5 = 47$"
   ],
   "i": [
    "La **prova** della divisione: divisore per quoziente più resto deve ridare il dividendo.",
    "The division **check**: divisor times quotient plus remainder must give back the dividend."
   ]
  },
  {
   "t": [
    "Dividi $100 : 7$ (quoziente e resto).",
    "Divide $100 : 7$ (quotient and remainder)."
   ],
   "r": [
    "$q = 14$, $r = 2$",
    "$q = 14$, $r = 2$"
   ],
   "i": [
    "$7 \\cdot 14 = 98$.",
    "$7 \\cdot 14 = 98$."
   ]
  },
  {
   "t": [
    "Dividi $365 : 7$ (quoziente e resto).",
    "Divide $365 : 7$ (quotient and remainder)."
   ],
   "r": [
    "$q = 52$, $r = 1$",
    "$q = 52$, $r = 1$"
   ],
   "i": [
    "Un anno è 52 settimane e 1 giorno: per questo il compleanno slitta di un giorno.",
    "A year is 52 weeks and 1 day: that’s why your birthday shifts by one weekday."
   ]
  },
  {
   "t": [
    "Dividi $1000 : 9$ (quoziente e resto).",
    "Divide $1000 : 9$ (quotient and remainder)."
   ],
   "r": [
    "$q = 111$, $r = 1$",
    "$q = 111$, $r = 1$"
   ],
   "i": [
    "$999 = 9 \\cdot 111$.",
    "$999 = 9 \\cdot 111$."
   ]
  },
  {
   "t": [
    "Quali resti sono possibili dividendo per 5?",
    "Which remainders are possible when dividing by 5?"
   ],
   "r": "0, 1, 2, 3, 4",
   "i": [
    "I resti possibili sono da 0 a $b - 1$: esattamente $b$ valori.",
    "Possible remainders go from 0 to $b - 1$: exactly $b$ values."
   ]
  },
  {
   "t": [
    "Che resto dà 58 diviso 10?",
    "What remainder does 58 give when divided by 10?"
   ],
   "r": "8",
   "i": [
    "Il resto della divisione per 10 è l’ultima cifra.",
    "The remainder on division by 10 is the last digit."
   ]
  },
  {
   "t": [
    "Che resto dà 1 234 diviso 100?",
    "What remainder does 1,234 give when divided by 100?"
   ],
   "r": "34",
   "i": [
    "Per 100: le ultime **due** cifre.",
    "For 100: the last **two** digits."
   ]
  },
  {
   "t": [
    "Che resto dà 247 diviso 2?",
    "What remainder does 247 give when divided by 2?"
   ],
   "r": "1",
   "i": [
    "Resto 0 = pari, resto 1 = dispari.",
    "Remainder 0 = even, remainder 1 = odd."
   ]
  },
  {
   "t": [
    "Che resto dà 2 024 diviso 3?",
    "What remainder does 2,024 give when divided by 3?"
   ],
   "r": "2",
   "s": [
    "$2 + 0 + 2 + 4 = 8$, e $8 : 3$ ha resto 2",
    "$2 + 0 + 2 + 4 = 8$, and $8 : 3$ leaves 2"
   ],
   "i": [
    "Un numero e la **somma delle sue cifre** hanno lo stesso resto nella divisione per 3 (e per 9).",
    "A number and its **digit sum** leave the same remainder on division by 3 (and by 9)."
   ]
  },
  {
   "t": [
    "Che resto dà 7 777 diviso 9?",
    "What remainder does 7,777 give when divided by 9?"
   ],
   "r": "1",
   "s": [
    "$7 \\cdot 4 = 28$, $2 + 8 = 10$, $1 + 0 = 1$",
    "$7 \\cdot 4 = 28$, $2 + 8 = 10$, $1 + 0 = 1$"
   ],
   "i": [
    "Somma le cifre ripetutamente finché resta una cifra (9 conta come 0).",
    "Add the digits repeatedly until one digit is left (9 counts as 0)."
   ]
  },
  {
   "t": [
    "Oggi è lunedì. Che giorno sarà fra 100 giorni?",
    "Today is Monday. What day will it be in 100 days?"
   ],
   "r": [
    "Mercoledì",
    "Wednesday"
   ],
   "s": [
    "$100 = 7 \\cdot 14 + 2$",
    "$100 = 7 \\cdot 14 + 2$"
   ],
   "i": [
    "Le settimane intere non contano: conta solo il **resto**.",
    "Whole weeks don’t matter: only the **remainder** counts."
   ]
  },
  {
   "t": [
    "Sono le 22. Che ora sarà fra 30 ore?",
    "It’s 22:00. What time will it be in 30 hours?"
   ],
   "r": [
    "Le 4",
    "04:00"
   ],
   "s": [
    "$22 + 30 = 52$, $52 = 24 \\cdot 2 + 4$",
    "$22 + 30 = 52$, $52 = 24 \\cdot 2 + 4$"
   ],
   "i": [
    "L’orologio è un’aritmetica dei resti modulo 24.",
    "A clock is remainder arithmetic modulo 24."
   ]
  },
  {
   "t": [
    "Qual è la cifra delle unità di $7^{2}$, $7^{3}$, $7^{4}$, $7^{5}$?",
    "What is the last digit of $7^{2}$, $7^{3}$, $7^{4}$, $7^{5}$?"
   ],
   "r": "9, 3, 1, 7",
   "i": [
    "Le ultime cifre delle potenze si ripetono a ciclo: qui il ciclo è lungo 4.",
    "Last digits of powers repeat in a cycle: here of length 4."
   ]
  },
  {
   "t": [
    "Qual è la cifra delle unità di $7^{100}$?",
    "What is the last digit of $7^{100}$?"
   ],
   "r": "1",
   "s": [
    "$100 = 4 \\cdot 25 + 0$",
    "$100 = 4 \\cdot 25 + 0$"
   ],
   "i": [
    "Resto 0 nel ciclo di lunghezza 4 corrisponde alla **quarta** posizione (1), non alla prima.",
    "Remainder 0 in a length-4 cycle means the **fourth** position (1), not the first."
   ]
  },
  {
   "t": [
    "Trova il più piccolo numero che diviso per 4 dà resto 3 e diviso per 5 dà resto 4.",
    "Find the smallest number that leaves 3 on division by 4 and 4 on division by 5."
   ],
   "r": "19",
   "s": [
    "$n + 1$ è multiplo di 4 e di 5",
    "$n + 1$ is a multiple of 4 and of 5"
   ],
   "i": [
    "Il resto è sempre «divisore meno 1»: aggiungendo 1 ottieni un multiplo comune.",
    "The remainder is always “divisor minus 1”: adding 1 gives a common multiple."
   ]
  },
  {
   "t": [
    "Se $a$ dà resto 2 e $b$ resto 3 nella divisione per 7, che resto dà $a + b$?",
    "If $a$ leaves 2 and $b$ leaves 3 on division by 7, what does $a + b$ leave?"
   ],
   "r": "5",
   "i": [
    "I resti si sommano (e se superano il divisore, si sottrae il divisore).",
    "Remainders add (and if they exceed the divisor, subtract the divisor)."
   ]
  },
  {
   "t": [
    "E $a \\cdot b$?",
    "And $a \\cdot b$?"
   ],
   "r": "6",
   "s": "$2 \\cdot 3 = 6$",
   "i": [
    "Anche i resti si moltiplicano: è l’**aritmetica modulare**.",
    "Remainders multiply too: this is **modular arithmetic**."
   ]
  },
  {
   "t": [
    "Se $a$ dà resto 5 e $b$ resto 4 nella divisione per 7, che resto dà $a + b$?",
    "If $a$ leaves 5 and $b$ leaves 4 on division by 7, what does $a + b$ leave?"
   ],
   "r": "2",
   "s": "$9 - 7$",
   "i": [
    "Tranello: $5 + 4 = 9$ non è un resto valido per 7: togli 7.",
    "Trap: $5 + 4 = 9$ isn’t a valid remainder for 7: subtract 7."
   ]
  },
  {
   "t": [
    "Dividi $-7 : 3$ con resto non negativo.",
    "Divide $-7 : 3$ with a non-negative remainder."
   ],
   "r": [
    "$q = -3$, $r = 2$",
    "$q = -3$, $r = 2$"
   ],
   "s": "$-7 = 3 \\cdot (-3) + 2$",
   "i": [
    "Tranello: con i negativi, il resto resta tra 0 e $b - 1$, quindi il quoziente scende a $-3$.",
    "Trap: with negatives the remainder stays between 0 and $b - 1$, so the quotient drops to $-3$."
   ]
  },
  {
   "t": [
    "Esprimi $17 : 5$ come numero decimale e come frazione mista.",
    "Write $17 : 5$ as a decimal and as a mixed number."
   ],
   "r": [
    "$3{,}4$ e $3\\frac{2}{5}$",
    "$3.4$ and $3\\frac{2}{5}$"
   ],
   "i": [
    "Il resto diviso per il divisore è la **parte frazionaria**: $\\frac25 = 0{,}4$.",
    "The remainder over the divisor is the **fractional part**: $\\frac25 = 0.4$."
   ]
  },
  {
   "t": [
    "Un numero diviso per 6 dà quoziente 8 e resto 5. Qual è?",
    "A number divided by 6 gives quotient 8 and remainder 5. Which is it?"
   ],
   "r": "53",
   "s": "$6 \\cdot 8 + 5$",
   "i": [
    "Usa la relazione $a = bq + r$ al contrario.",
    "Use $a = bq + r$ backwards."
   ]
  },
  {
   "t": [
    "Quanti numeri tra 1 e 100 danno resto 1 diviso per 4?",
    "How many numbers from 1 to 100 leave remainder 1 on division by 4?"
   ],
   "r": "25",
   "s": [
    "1, 5, 9, …, 97",
    "1, 5, 9, …, 97"
   ],
   "i": [
    "Sono $4k + 1$ con $k = 0, \\ldots, 24$.",
    "They are $4k + 1$ with $k = 0, \\ldots, 24$."
   ]
  },
  {
   "t": [
    "Dimostra che un quadrato diviso per 4 dà resto 0 o 1.",
    "Show that a square divided by 4 leaves 0 or 1."
   ],
   "r": [
    "$(2k)^2 = 4k^2$, $(2k + 1)^2 = 4(k^2 + k) + 1$",
    "$(2k)^2 = 4k^2$, $(2k + 1)^2 = 4(k^2 + k) + 1$"
   ],
   "i": [
    "Ragiona **per casi**: pari o dispari.",
    "Reason **by cases**: even or odd."
   ]
  },
  {
   "t": [
    "Può un numero che dà resto 3 diviso per 4 essere somma di due quadrati?",
    "Can a number leaving 3 on division by 4 be a sum of two squares?"
   ],
   "r": [
    "No",
    "No"
   ],
   "s": [
    "i quadrati danno 0 o 1: la somma dà 0, 1 o 2",
    "squares give 0 or 1: the sum gives 0, 1 or 2"
   ],
   "i": [
    "Il ragionamento sui resti dimostra un’impossibilità senza fare tentativi.",
    "Reasoning with remainders proves an impossibility without trial and error."
   ]
  },
  {
   "t": [
    "Che resto dà $10^{50}$ diviso per 9?",
    "What remainder does $10^{50}$ leave on division by 9?"
   ],
   "r": "1",
   "s": [
    "$10$ dà resto 1, quindi $10^{50}$ dà $1^{50}$",
    "$10$ leaves 1, so $10^{50}$ leaves $1^{50}$"
   ],
   "i": [
    "Moltiplicando i resti: $1 \\cdot 1 \\cdots 1 = 1$. È il motivo della regola della somma delle cifre.",
    "Multiplying remainders: $1 \\cdot 1 \\cdots 1 = 1$. This is why the digit-sum rule works."
   ]
  }
 ],
 "problemi": [
  {
   "t": [
    "62 studenti vanno in gita su pulmini da 9 posti. Quanti pulmini servono?",
    "62 students go on a trip in 9-seat minibuses. How many minibuses are needed?"
   ],
   "r": "7",
   "s": "$62 = 9 \\cdot 6 + 8$",
   "i": [
    "Tranello: il quoziente è 6, ma gli 8 rimasti hanno bisogno di un altro pulmino.",
    "Trap: the quotient is 6, but the 8 left over need another minibus."
   ],
   "l": 1
  },
  {
   "t": [
    "Con 50 € compri quaderni da 3 €. Quanti ne compri e quanto resta?",
    "With €50 you buy €3 notebooks. How many and how much is left?"
   ],
   "r": [
    "16 quaderni, restano 2 €",
    "16 notebooks, €2 left"
   ],
   "i": [
    "Qui conta il quoziente (per difetto) **e** il resto.",
    "Here both the quotient (rounded down) **and** the remainder matter."
   ],
   "l": 1
  },
  {
   "t": [
    "Disponi 100 perline in un ciclo rosso, blu, verde, giallo, ripetuto. Di che colore è la 100ª?",
    "You string 100 beads in a repeating red, blue, green, yellow cycle. What colour is the 100th?"
   ],
   "r": [
    "Giallo",
    "Yellow"
   ],
   "s": "$100 = 4 \\cdot 25$",
   "i": [
    "Resto 0: è l’ultimo colore del ciclo.",
    "Remainder 0: it’s the last colour of the cycle."
   ],
   "l": 2
  }
 ],
 "formulario": [
  {
   "f": "$a = b \\cdot q + r$, $0 \\le r < b$",
   "d": [
    "Divisione con resto.",
    "Division with remainder."
   ]
  },
  {
   "f": [
    "resto 0 $\\iff$ $b$ divide $a$",
    "remainder 0 $\\iff$ $b$ divides $a$"
   ],
   "d": [
    "Divisibilità.",
    "Divisibility."
   ]
  },
  {
   "f": [
    "resto per 3 o 9 = resto della somma delle cifre",
    "remainder for 3 or 9 = remainder of the digit sum"
   ],
   "d": [
    "Criterio delle cifre.",
    "Digit-sum rule."
   ]
  },
  {
   "f": [
    "i resti si sommano e si moltiplicano",
    "remainders add and multiply"
   ],
   "d": [
    "Aritmetica modulare.",
    "Modular arithmetic."
   ]
  }
 ],
 "casi": [
  {
   "titolo": [
    "Che giorno sarà?",
    "What day will it be?"
   ],
   "testo": [
    "Il 1° gennaio è martedì. Che giorno è il 1° marzo (anno non bisestile)?",
    "January 1st is a Tuesday. What day is March 1st (non-leap year)?"
   ],
   "passi": [
    {
     "p": [
      "Giorni da aggiungere: 31 (gennaio) + 28 (febbraio) = 59.",
      "Days to add: 31 (January) + 28 (February) = 59."
     ]
    },
    {
     "p": "$59 = 7 \\cdot 8 + 3$",
     "perche": [
      "Le 8 settimane intere riportano a martedì.",
      "The 8 whole weeks bring us back to Tuesday."
     ]
    },
    {
     "p": [
      "Martedì + 3 giorni = venerdì.",
      "Tuesday + 3 days = Friday."
     ],
     "perche": [
      "Conta solo il resto.",
      "Only the remainder counts."
     ]
    }
   ],
   "risultato": [
    "Venerdì",
    "Friday"
   ]
  }
 ],
 "dimostrazioni": [
  {
   "titolo": [
    "Il resto è unico",
    "The remainder is unique"
   ],
   "enunciato": [
    "Se $a = bq + r = bq' + r'$ con $0 \\le r, r' < b$, allora $r = r'$ e $q = q'$.",
    "If $a = bq + r = bq' + r'$ with $0 \\le r, r' < b$, then $r = r'$ and $q = q'$."
   ],
   "tipo": [
    "per assurdo",
    "by contradiction"
   ],
   "passi": [
    [
     "Supponiamo $r \\neq r'$, ad esempio $r > r'$.",
     "Suppose $r \\neq r'$, say $r > r'$."
    ],
    [
     "Sottraendo: $b(q' - q) = r - r'$, quindi $r - r'$ è un multiplo positivo di $b$, cioè almeno $b$.",
     "Subtracting: $b(q' - q) = r - r'$, so $r - r'$ is a positive multiple of $b$, i.e. at least $b$."
    ],
    [
     "Ma $0 \\le r' < r < b$ implica $r - r' < b$. Contraddizione.",
     "But $0 \\le r' < r < b$ gives $r - r' < b$. Contradiction."
    ],
    [
     "Quindi $r = r'$, e da $bq = bq'$ con $b \\neq 0$ segue $q = q'$.",
     "So $r = r'$, and from $bq = bq'$ with $b \\neq 0$ we get $q = q'$."
    ]
   ]
  }
 ]
});
