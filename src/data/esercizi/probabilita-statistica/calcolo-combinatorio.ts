// Scheda generata da una sorgente bilingue: testi originali.
import { bilingue } from '../../../lib/esercizi-bilingue';
export default bilingue({
 "esercizi": [
  {
   "t": [
    "3 magliette e 4 pantaloni: quanti abbinamenti?",
    "3 shirts and 4 trousers: how many outfits?"
   ],
   "r": "12",
   "i": [
    "**Principio moltiplicativo**: scelte indipendenti si moltiplicano.",
    "**Multiplication principle**: independent choices multiply."
   ]
  },
  {
   "t": [
    "Quante targhe con 2 lettere (26) e 3 cifre?",
    "How many plates with 2 letters (26) and 3 digits?"
   ],
   "r": "$676\\,000$",
   "s": "$26^2 \\cdot 10^3$",
   "i": [
    "Ogni posizione è una scelta.",
    "Each position is a choice."
   ]
  },
  {
   "t": [
    "Quanti codici di 3 cifre (anche ripetute)?",
    "How many 3-digit codes (repeats allowed)?"
   ],
   "r": "1 000",
   "s": "$10^3$",
   "i": [
    "**Disposizioni con ripetizione**: $n^k$.",
    "**Arrangements with repetition**: $n^k$."
   ]
  },
  {
   "t": [
    "Quanti codici di 3 cifre **tutte diverse**?",
    "How many 3-digit codes with **all different** digits?"
   ],
   "r": "720",
   "s": "$10 \\cdot 9 \\cdot 8$",
   "i": [
    "**Disposizioni semplici**: le scelte calano di uno a ogni posto.",
    "**Arrangements without repetition**: choices drop by one each place."
   ]
  },
  {
   "t": [
    "Calcola $5!$.",
    "Compute $5!$."
   ],
   "r": "120",
   "s": "$5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1$",
   "i": [
    "**Fattoriale**: prodotto dei naturali da 1 a $n$.",
    "**Factorial**: product of naturals from 1 to $n$."
   ]
  },
  {
   "t": [
    "Calcola $0!$.",
    "Compute $0!$."
   ],
   "r": "1",
   "i": [
    "Tranello: $0! = 1$ per convenzione (c’è un solo modo di ordinare niente).",
    "Trap: $0! = 1$ by convention (there’s one way to arrange nothing)."
   ]
  },
  {
   "t": [
    "Calcola $\\dfrac{8!}{6!}$.",
    "Compute $\\dfrac{8!}{6!}$."
   ],
   "r": "56",
   "s": "$8 \\cdot 7$",
   "i": [
    "Semplifica prima di calcolare: $8! = 8 \\cdot 7 \\cdot 6!$.",
    "Simplify before computing: $8! = 8 \\cdot 7 \\cdot 6!$."
   ]
  },
  {
   "t": [
    "In quanti modi 4 persone si mettono in fila?",
    "In how many ways can 4 people queue?"
   ],
   "r": "24",
   "s": "$4!$",
   "i": [
    "**Permutazioni**: tutti gli ordinamenti di $n$ oggetti: $n!$.",
    "**Permutations**: all orderings of $n$ objects: $n!$."
   ]
  },
  {
   "t": [
    "Anagrammi di ROMA?",
    "Anagrams of ROMA?"
   ],
   "r": "24",
   "i": [
    "Lettere tutte diverse: $4!$.",
    "All letters different: $4!$."
   ]
  },
  {
   "t": [
    "Anagrammi di MAMMA?",
    "Anagrams of MAMMA?"
   ],
   "r": "10",
   "s": "$\\frac{5!}{3! \\cdot 2!}$",
   "i": [
    "Tranello: lettere ripetute. Dividi per i fattoriali delle ripetizioni (**permutazioni con ripetizione**).",
    "Trap: repeated letters. Divide by the factorials of the repeats (**permutations with repetition**)."
   ]
  },
  {
   "t": [
    "Anagrammi di ANANAS?",
    "Anagrams of ANANAS?"
   ],
   "r": "60",
   "s": "$\\frac{6!}{3! \\cdot 2!}$",
   "i": [
    "A ×3, N ×2, S ×1.",
    "A ×3, N ×2, S ×1."
   ]
  },
  {
   "t": [
    "Primo, secondo e terzo tra 10 corridori: quanti podi?",
    "First, second and third among 10 runners: how many podiums?"
   ],
   "r": "720",
   "s": "$10 \\cdot 9 \\cdot 8$",
   "i": [
    "L’**ordine conta**: disposizioni.",
    "**Order matters**: arrangements."
   ]
  },
  {
   "t": [
    "Scegliere 3 rappresentanti tra 10 (senza ruoli): quanti modi?",
    "Choose 3 representatives from 10 (no roles): how many ways?"
   ],
   "r": "120",
   "s": "$\\binom{10}{3} = \\frac{720}{6}$",
   "i": [
    "L’**ordine non conta**: **combinazioni**. Dividi le disposizioni per $3!$.",
    "**Order doesn’t matter**: **combinations**. Divide arrangements by $3!$."
   ]
  },
  {
   "t": [
    "Calcola $\\dbinom{5}{2}$.",
    "Compute $\\dbinom{5}{2}$."
   ],
   "r": "10",
   "s": "$\\frac{5 \\cdot 4}{2}$",
   "i": [
    "$\\binom nk = \\frac{n!}{k!(n-k)!}$.",
    "$\\binom nk = \\frac{n!}{k!(n-k)!}$."
   ]
  },
  {
   "t": [
    "$\\dbinom{20}{18}$ a mente.",
    "$\\dbinom{20}{18}$ in your head."
   ],
   "r": "190",
   "s": "$\\binom{20}{2}$",
   "i": [
    "Simmetria: $\\binom nk = \\binom{n}{n-k}$. Scegliere chi prendere = scegliere chi lasciare.",
    "Symmetry: $\\binom nk = \\binom{n}{n-k}$. Choosing who to take = choosing who to leave."
   ]
  },
  {
   "t": [
    "Strette di mano tra 8 persone (ognuno con ognuno).",
    "Handshakes among 8 people (each with each)."
   ],
   "r": "28",
   "s": "$\\binom82$",
   "i": [
    "Ogni stretta è una **coppia non ordinata**.",
    "Each handshake is an **unordered pair**."
   ]
  },
  {
   "t": [
    "Trova l’errore: «strette di mano tra 8 persone: $8 \\cdot 7 = 56$».",
    "Find the mistake: “handshakes among 8 people: $8 \\cdot 7 = 56$”."
   ],
   "r": [
    "Ogni stretta contata due volte: 28",
    "Each handshake counted twice: 28"
   ],
   "i": [
    "A stringe B = B stringe A: dividi per 2.",
    "A shakes B = B shakes A: divide by 2."
   ]
  },
  {
   "t": [
    "Diagonali di un ottagono.",
    "Diagonals of an octagon."
   ],
   "r": "20",
   "s": "$\\binom82 - 8$",
   "i": [
    "Coppie di vertici meno i lati.",
    "Pairs of vertices minus the sides."
   ]
  },
  {
   "t": [
    "Quante cinquine al lotto da 90 numeri (ordine non conta)?",
    "How many 5-number lotto draws from 90 (order doesn’t matter)?"
   ],
   "r": "43 949 268",
   "s": "$\\binom{90}{5}$",
   "i": [
    "Numeri enormi: ecco perché vincere è improbabile.",
    "Huge numbers: that’s why winning is unlikely."
   ]
  },
  {
   "t": [
    "Quanti sottoinsiemi ha un insieme di 5 elementi?",
    "How many subsets does a 5-element set have?"
   ],
   "r": "32",
   "s": "$2^5$",
   "i": [
    "Ogni elemento: dentro o fuori. Anche $\\sum_k \\binom5k = 2^5$.",
    "Each element: in or out. Also $\\sum_k \\binom5k = 2^5$."
   ]
  },
  {
   "t": [
    "Pizze con almeno un ingrediente scelto tra 6.",
    "Pizzas with at least one topping from 6."
   ],
   "r": "63",
   "s": "$2^6 - 1$",
   "i": [
    "Togli il sottoinsieme vuoto.",
    "Remove the empty subset."
   ]
  },
  {
   "t": [
    "5 persone attorno a un tavolo rotondo: quanti modi (rotazioni uguali)?",
    "5 people round a circular table: how many ways (rotations equal)?"
   ],
   "r": "24",
   "s": "$(5 - 1)!$",
   "i": [
    "**Permutazioni circolari**: fissa una persona e ordina le altre.",
    "**Circular permutations**: fix one person and arrange the rest."
   ]
  },
  {
   "t": [
    "In quanti modi 6 libri in fila con 2 libri specifici sempre vicini?",
    "In how many ways can 6 books stand in a row with 2 specific books always together?"
   ],
   "r": "240",
   "s": "$5! \\cdot 2!$",
   "i": [
    "Incolla i due libri in un **blocco**, poi ricorda che il blocco ha 2 ordini interni.",
    "Glue the two books into a **block**, then remember the block has 2 internal orders."
   ]
  },
  {
   "t": [
    "E con quei 2 **mai** vicini?",
    "And with those 2 **never** together?"
   ],
   "r": "480",
   "s": "$720 - 240$",
   "i": [
    "Contrario: totale meno «sempre vicini».",
    "Complement: total minus “always together”."
   ]
  },
  {
   "t": [
    "Quanti numeri di 4 cifre (prima cifra non zero)?",
    "How many 4-digit numbers (first digit nonzero)?"
   ],
   "r": "9 000",
   "s": "$9 \\cdot 10^3$",
   "i": [
    "Tranello: lo 0 non può stare in testa.",
    "Trap: 0 can’t lead."
   ]
  },
  {
   "t": [
    "Percorsi minimi in una griglia 3 × 2 (3 passi a destra, 2 in su).",
    "Shortest paths on a 3 × 2 grid (3 right, 2 up)."
   ],
   "r": "10",
   "s": "$\\binom52$",
   "i": [
    "Scegli **dove** mettere i 2 passi in su tra 5 passi.",
    "Choose **where** the 2 up-steps go among 5 steps."
   ]
  },
  {
   "t": [
    "Coefficiente di $x^2$ in $(1 + x)^6$.",
    "Coefficient of $x^2$ in $(1 + x)^6$."
   ],
   "r": "15",
   "s": "$\\binom62$",
   "i": [
    "**Binomio di Newton**: i coefficienti sono i $\\binom nk$ (triangolo di Tartaglia).",
    "**Binomial theorem**: the coefficients are the $\\binom nk$ (Pascal’s triangle)."
   ]
  },
  {
   "t": [
    "Verifica $\\binom{5}{2} = \\binom{4}{1} + \\binom{4}{2}$.",
    "Check $\\binom{5}{2} = \\binom{4}{1} + \\binom{4}{2}$."
   ],
   "r": "$10 = 4 + 6$ ✔",
   "i": [
    "**Formula di Stifel**: è la regola del triangolo di Tartaglia.",
    "**Pascal’s rule**: the rule of Pascal’s triangle."
   ]
  },
  {
   "t": [
    "Squadra di 3 da 5 ragazzi e 4 ragazze con almeno una ragazza.",
    "A team of 3 from 5 boys and 4 girls with at least one girl."
   ],
   "r": "74",
   "s": "$\\binom93 - \\binom53 = 84 - 10$",
   "i": [
    "«Almeno una»: tutti meno «nessuna ragazza».",
    "“At least one”: all minus “no girls”."
   ]
  },
  {
   "t": [
    "Probabilità di indovinare un terno scegliendo 3 numeri tra 10, estratti 3?",
    "Probability of matching 3 picked numbers when 3 of 10 are drawn?"
   ],
   "r": "$\\dfrac{1}{120}$",
   "s": "$\\frac{1}{\\binom{10}{3}}$",
   "i": [
    "La combinatoria conta i casi possibili per la probabilità.",
    "Combinatorics counts the possible cases for probability."
   ]
  }
 ],
 "problemi": [
  {
   "t": [
    "Un menù: 3 primi, 4 secondi, 2 dolci. Pasti diversi con un piatto per portata?",
    "A menu: 3 starters, 4 mains, 2 desserts. Different meals with one dish per course?"
   ],
   "r": "24",
   "i": [
    "Moltiplica.",
    "Multiply."
   ],
   "l": 1
  },
  {
   "t": [
    "Un lucchetto a 4 rotelle (cifre 0–9). Provando 1 combinazione ogni 2 secondi, tempo massimo per aprirlo?",
    "A 4-wheel lock (digits 0–9). Trying 1 combination every 2 seconds, longest time to open it?"
   ],
   "r": [
    "20 000 s ≈ 5 ore e mezza",
    "20,000 s ≈ 5.5 hours"
   ],
   "s": "$10^4 \\cdot 2$",
   "i": [
    "Perché i codici lunghi sono più sicuri.",
    "Why longer codes are safer."
   ],
   "l": 2
  },
  {
   "t": [
    "In un torneo all’italiana con 10 squadre, andata e ritorno. Quante partite?",
    "A double round-robin with 10 teams. How many matches?"
   ],
   "r": "90",
   "s": "$10 \\cdot 9$",
   "i": [
    "Andata e ritorno: l’ordine (casa/trasferta) conta.",
    "Home and away: order matters."
   ],
   "l": 2
  }
 ],
 "formulario": [
  {
   "f": "$n! = n(n - 1) \\cdots 1$, $0! = 1$",
   "d": [
    "Fattoriale.",
    "Factorial."
   ]
  },
  {
   "f": "$D_{n,k} = \\dfrac{n!}{(n - k)!}$ · $D'_{n,k} = n^k$",
   "d": [
    "Disposizioni (ordine conta).",
    "Arrangements (order matters)."
   ]
  },
  {
   "f": "$C_{n,k} = \\dbinom nk = \\dfrac{n!}{k!(n - k)!}$",
   "d": [
    "Combinazioni (ordine non conta).",
    "Combinations (order doesn’t matter)."
   ]
  },
  {
   "f": "$\\dfrac{n!}{a! \\, b! \\cdots}$",
   "d": [
    "Permutazioni con ripetizione.",
    "Permutations with repetition."
   ]
  }
 ],
 "casi": [
  {
   "titolo": [
    "Tre domande da porsi",
    "Three questions to ask"
   ],
   "testo": [
    "Quante parole di 4 lettere diverse con le lettere di FIORE, che iniziano con vocale?",
    "How many 4-letter words with different letters from FIORE that start with a vowel?"
   ],
   "passi": [
    {
     "p": [
      "L’ordine conta? Sì (sono parole). Ripetizioni? No.",
      "Does order matter? Yes (they’re words). Repeats? No."
     ],
     "perche": [
      "Così so che sono disposizioni semplici.",
      "So they’re arrangements without repetition."
     ]
    },
    {
     "p": [
      "Prima lettera: una vocale tra I, O, E: 3 scelte.",
      "First letter: a vowel among I, O, E: 3 choices."
     ],
     "perche": [
      "Parto dal vincolo.",
      "Start from the constraint."
     ]
    },
    {
     "p": [
      "Le altre 3 posizioni: $4 \\cdot 3 \\cdot 2 = 24$.",
      "The other 3 places: $4 \\cdot 3 \\cdot 2 = 24$."
     ],
     "perche": [
      "Restano 4 lettere.",
      "4 letters remain."
     ]
    },
    {
     "p": "$3 \\cdot 24 = 72$",
     "perche": [
      "Principio moltiplicativo.",
      "Multiplication principle."
     ]
    }
   ],
   "risultato": "72"
  }
 ],
 "dimostrazioni": [
  {
   "titolo": [
    "La simmetria dei coefficienti binomiali",
    "Symmetry of binomial coefficients"
   ],
   "enunciato": [
    "$\\binom nk = \\binom{n}{n - k}$.",
    "$\\binom nk = \\binom{n}{n - k}$."
   ],
   "tipo": [
    "per conteggio (biiezione)",
    "by counting (bijection)"
   ],
   "passi": [
    [
     "$\\binom nk$ conta i sottoinsiemi di $k$ elementi di un insieme di $n$.",
     "$\\binom nk$ counts the $k$-element subsets of an $n$-element set."
    ],
    [
     "A ogni sottoinsieme di $k$ elementi associo il suo complementare, che ne ha $n - k$.",
     "Pair each $k$-subset with its complement, which has $n - k$ elements."
    ],
    [
     "L’associazione è biunivoca: i due insiemi di sottoinsiemi hanno la stessa grandezza.",
     "The pairing is one-to-one: both collections have the same size."
    ]
   ]
  }
 ]
});
