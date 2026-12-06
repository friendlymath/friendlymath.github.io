// Scheda generata da una sorgente bilingue: testi originali.
import { bilingue } from '../../../lib/esercizi-bilingue';
export default bilingue({
 "esercizi": [
  {
   "t": [
    "«Tutti gli uomini sono mortali. Socrate è un uomo.» Conclusione?",
    "“All men are mortal. Socrates is a man.” Conclusion?"
   ],
   "r": [
    "«Socrate è mortale»",
    "“Socrates is mortal”"
   ],
   "i": [
    "**Sillogismo**: due premesse con un **termine medio** (uomo) che sparisce nella conclusione.",
    "**Syllogism**: two premises with a **middle term** (man) that disappears in the conclusion."
   ]
  },
  {
   "t": [
    "Nel sillogismo precedente, qual è il termine medio?",
    "In the previous syllogism, which is the middle term?"
   ],
   "r": [
    "«uomo»",
    "“man”"
   ],
   "i": [
    "Compare in entrambe le premesse, non nella conclusione.",
    "It appears in both premises, not in the conclusion."
   ]
  },
  {
   "t": [
    "«Tutti i gatti sono felini. Tutti i felini sono animali.» Conclusione?",
    "“All cats are felines. All felines are animals.” Conclusion?"
   ],
   "r": [
    "«Tutti i gatti sono animali»",
    "“All cats are animals”"
   ],
   "i": [
    "Schema **Barbara**: tutti A sono B, tutti B sono C ⇒ tutti A sono C.",
    "**Barbara** form: all A are B, all B are C ⇒ all A are C."
   ]
  },
  {
   "t": [
    "«Tutti i gatti sono animali. Tutti i cani sono animali.» Quindi i cani sono gatti?",
    "“All cats are animals. All dogs are animals.” So dogs are cats?"
   ],
   "r": [
    "No: non segue",
    "No: it doesn’t follow"
   ],
   "i": [
    "Tranello: il medio («animali») non è mai preso **in tutta la sua estensione** (medio non distribuito).",
    "Trap: the middle term (“animals”) is never taken **in full** (undistributed middle)."
   ]
  },
  {
   "t": [
    "«Nessun pesce vola. Il salmone è un pesce.» Conclusione?",
    "“No fish flies. The salmon is a fish.” Conclusion?"
   ],
   "r": [
    "«Il salmone non vola»",
    "“The salmon doesn’t fly”"
   ],
   "i": [
    "Premessa universale negativa.",
    "A universal negative premise."
   ]
  },
  {
   "t": [
    "«Alcuni studenti sono musicisti. Tutti i musicisti sono creativi.» Conclusione?",
    "“Some students are musicians. All musicians are creative.” Conclusion?"
   ],
   "r": [
    "«Alcuni studenti sono creativi»",
    "“Some students are creative”"
   ],
   "i": [
    "Una premessa particolare dà una conclusione **particolare**.",
    "A particular premise gives a **particular** conclusion."
   ]
  },
  {
   "t": [
    "«Alcuni A sono B. Alcuni B sono C.» Segue che alcuni A sono C?",
    "“Some A are B. Some B are C.” Does it follow that some A are C?"
   ],
   "r": [
    "No",
    "No"
   ],
   "i": [
    "Da due premesse **particolari** non segue nulla. Disegna: gli A dentro B possono essere fuori da C.",
    "From two **particular** premises nothing follows. Draw it: the A’s inside B may be outside C."
   ]
  },
  {
   "t": [
    "«Nessun A è B. Nessun B è C.» Segue che nessun A è C?",
    "“No A is B. No B is C.” Does it follow that no A is C?"
   ],
   "r": [
    "No",
    "No"
   ],
   "i": [
    "Da due premesse **negative** non segue nulla. Esempio: A = gatti, B = pesci, C = felini.",
    "From two **negative** premises nothing follows. Example: A = cats, B = fish, C = felines."
   ]
  },
  {
   "t": [
    "Tipi di proposizione: «Tutti gli S sono P» è di tipo…",
    "Proposition types: “All S are P” is type…"
   ],
   "r": "A",
   "i": [
    "Classificazione tradizionale: A universale affermativa, E universale negativa, I particolare affermativa, O particolare negativa.",
    "Traditional classes: A universal affirmative, E universal negative, I particular affirmative, O particular negative."
   ]
  },
  {
   "t": [
    "«Alcuni S non sono P» è di tipo…",
    "“Some S are not P” is type…"
   ],
   "r": "O",
   "i": [
    "O: particolare negativa.",
    "O: particular negative."
   ]
  },
  {
   "t": [
    "La contraddittoria di «Tutti i corvi sono neri» (A) è…",
    "The contradictory of “All crows are black” (A) is…"
   ],
   "r": [
    "«Alcuni corvi non sono neri» (O)",
    "“Some crows are not black” (O)"
   ],
   "i": [
    "**Quadrato delle opposizioni**: A e O sono contraddittorie, una vera e l’altra falsa.",
    "**Square of opposition**: A and O are contradictories, one true and one false."
   ]
  },
  {
   "t": [
    "«Tutti i corvi sono neri» e «Nessun corvo è nero» possono essere entrambe false?",
    "Can “All crows are black” and “No crow is black” both be false?"
   ],
   "r": [
    "Sì (contrarie)",
    "Yes (contraries)"
   ],
   "i": [
    "Tranello: **contrarie** non possono essere entrambe vere, ma sì entrambe false (corvi di vari colori).",
    "Trap: **contraries** can’t both be true, but can both be false (crows of various colours)."
   ]
  },
  {
   "t": [
    "Rappresenta «Tutti gli A sono B» con gli insiemi.",
    "Represent “All A are B” with sets."
   ],
   "r": "$A \\subseteq B$",
   "i": [
    "I diagrammi di Eulero-Venn rendono visibili i sillogismi.",
    "Euler-Venn diagrams make syllogisms visible."
   ]
  },
  {
   "t": [
    "E «Nessun A è B»?",
    "And “No A is B”?"
   ],
   "r": "$A \\cap B = \\varnothing$",
   "i": [
    "Insiemi disgiunti.",
    "Disjoint sets."
   ]
  },
  {
   "t": [
    "E «Alcuni A sono B»?",
    "And “Some A are B”?"
   ],
   "r": "$A \\cap B \\neq \\varnothing$",
   "i": [
    "Intersezione non vuota.",
    "Non-empty intersection."
   ]
  },
  {
   "t": [
    "«Tutti i quadrati sono rettangoli. Questa figura non è un rettangolo.» Conclusione?",
    "“All squares are rectangles. This shape isn’t a rectangle.” Conclusion?"
   ],
   "r": [
    "«Non è un quadrato»",
    "“It isn’t a square”"
   ],
   "i": [
    "Modus tollens in forma sillogistica.",
    "Modus tollens in syllogistic form."
   ]
  },
  {
   "t": [
    "«Tutti i quadrati sono rettangoli. Questa figura è un rettangolo.» È un quadrato?",
    "“All squares are rectangles. This shape is a rectangle.” Is it a square?"
   ],
   "r": [
    "Non si può dire",
    "Can’t tell"
   ],
   "i": [
    "Fallacia: affermazione del conseguente.",
    "Fallacy: affirming the consequent."
   ]
  },
  {
   "t": [
    "Valido o no: «Tutti i politici sono persone. Alcune persone sono oneste. Quindi alcuni politici sono onesti.»",
    "Valid or not: “All politicians are people. Some people are honest. So some politicians are honest.”"
   ],
   "r": [
    "Non valido (anche se la conclusione può essere vera)",
    "Invalid (even if the conclusion may be true)"
   ],
   "i": [
    "Tranello: **validità** riguarda la forma, non la verità della conclusione.",
    "Trap: **validity** is about form, not whether the conclusion is true."
   ]
  },
  {
   "t": [
    "Un sillogismo valido con premesse false può avere conclusione vera?",
    "Can a valid syllogism with false premises have a true conclusion?"
   ],
   "r": [
    "Sì",
    "Yes"
   ],
   "i": [
    "Es.: «Tutti i pesci sono mammiferi; tutti i mammiferi nuotano» ⇒ «tutti i pesci nuotano» (vera).",
    "E.g. “All fish are mammals; all mammals swim” ⇒ “all fish swim” (true)."
   ]
  },
  {
   "t": [
    "Valido con premesse vere può avere conclusione falsa?",
    "Can a valid argument with true premises have a false conclusion?"
   ],
   "r": [
    "No",
    "No"
   ],
   "i": [
    "È proprio la definizione di **validità**.",
    "That’s exactly the definition of **validity**."
   ]
  },
  {
   "t": [
    "«Ogni numero divisibile per 6 è pari. 18 è divisibile per 6.» Conclusione?",
    "“Every number divisible by 6 is even. 18 is divisible by 6.” Conclusion?"
   ],
   "r": [
    "«18 è pari»",
    "“18 is even”"
   ],
   "i": [
    "La matematica usa continuamente sillogismi.",
    "Maths uses syllogisms all the time."
   ]
  },
  {
   "t": [
    "Completa la premessa mancante: «… Quindi Fido è un mammifero. Fido è un cane.»",
    "Supply the missing premise: “… So Fido is a mammal. Fido is a dog.”"
   ],
   "r": [
    "«Tutti i cani sono mammiferi»",
    "“All dogs are mammals”"
   ],
   "i": [
    "**Entimema**: un sillogismo con una premessa sottintesa.",
    "**Enthymeme**: a syllogism with an unstated premise."
   ]
  },
  {
   "t": [
    "«Nessun rettile ha piume. Alcuni animali con piume volano.» Conclusione?",
    "“No reptile has feathers. Some feathered animals fly.” Conclusion?"
   ],
   "r": [
    "«Alcuni animali che volano non sono rettili»",
    "“Some flying animals aren’t reptiles”"
   ],
   "i": [
    "Premessa negativa ⇒ conclusione negativa.",
    "Negative premise ⇒ negative conclusion."
   ]
  },
  {
   "t": [
    "Trova l’errore: «Le cose rare sono costose. Un’auto a buon mercato è rara. Quindi un’auto a buon mercato è costosa.»",
    "Find the mistake: “Rare things are expensive. A cheap car is rare. So a cheap car is expensive.”"
   ],
   "r": [
    "Equivoco su «rara» (due significati)",
    "Equivocation on “rare” (two meanings)"
   ],
   "i": [
    "**Quaternio terminorum**: il medio cambia significato, quindi i termini sono quattro.",
    "**Four terms fallacy**: the middle term changes meaning, so there are four terms."
   ]
  },
  {
   "t": [
    "Quanti termini ha un sillogismo categorico corretto?",
    "How many terms does a correct categorical syllogism have?"
   ],
   "r": "3",
   "i": [
    "Maggiore, minore, medio.",
    "Major, minor, middle."
   ]
  },
  {
   "t": [
    "«Tutti gli A sono B. Tutti gli A sono C.» Segue «Alcuni B sono C»?",
    "“All A are B. All A are C.” Does “Some B are C” follow?"
   ],
   "r": [
    "Sì, se esiste almeno un A",
    "Yes, if at least one A exists"
   ],
   "i": [
    "Tranello: nella logica moderna «tutti gli A» non implica che gli A esistano (gli unicorni…).",
    "Trap: in modern logic “all A” doesn’t imply that A’s exist (unicorns…)."
   ]
  },
  {
   "t": [
    "«Tutti gli unicorni hanno un corno» è vera nella logica moderna?",
    "“All unicorns have a horn” — true in modern logic?"
   ],
   "r": [
    "Sì (vacuamente)",
    "Yes (vacuously)"
   ],
   "i": [
    "Non esiste alcun unicorno che la smentisca.",
    "No unicorn exists to refute it."
   ]
  },
  {
   "t": [
    "Traduci con i quantificatori: «Tutti gli S sono P».",
    "Translate with quantifiers: “All S are P”."
   ],
   "r": "$\\forall x\\, (S(x) \\Rightarrow P(x))$",
   "i": [
    "Un universale è un’implicazione per ogni $x$.",
    "A universal is an implication for every $x$."
   ]
  },
  {
   "t": [
    "E «Alcuni S sono P»?",
    "And “Some S are P”?"
   ],
   "r": "$\\exists x\\, (S(x) \\land P(x))$",
   "i": [
    "Tranello: con $\\exists$ si usa $\\land$, non $\\Rightarrow$.",
    "Trap: with $\\exists$ use $\\land$, not $\\Rightarrow$."
   ]
  },
  {
   "t": [
    "«Chi studia logica ragiona bene. Chi ragiona bene evita gli errori. Anna studia logica.» Conclusione?",
    "“Whoever studies logic reasons well. Whoever reasons well avoids errors. Anna studies logic.” Conclusion?"
   ],
   "r": [
    "«Anna evita gli errori»",
    "“Anna avoids errors”"
   ],
   "i": [
    "**Catena** di sillogismi (sorite).",
    "A **chain** of syllogisms (sorites)."
   ]
  }
 ],
 "problemi": [
  {
   "t": [
    "In un paese, tutti i barbieri sono baffuti e nessun baffuto è calvo. Luigi è calvo. È barbiere?",
    "In a village, all barbers have moustaches and no one with a moustache is bald. Luigi is bald. Is he a barber?"
   ],
   "r": [
    "No",
    "No"
   ],
   "s": [
    "calvo ⇒ non baffuto ⇒ non barbiere",
    "bald ⇒ no moustache ⇒ not a barber"
   ],
   "i": [
    "Due passaggi di contronominale.",
    "Two contrapositive steps."
   ],
   "l": 2
  },
  {
   "t": [
    "Pubblicità: «I campioni bevono Sprintx. Tu bevi Sprintx.» Che cosa vuole farti concludere? È valido?",
    "Ad: “Champions drink Sprintx. You drink Sprintx.” What does it want you to conclude? Valid?"
   ],
   "r": [
    "«Sei un campione»: non valido",
    "“You’re a champion”: invalid"
   ],
   "i": [
    "Affermazione del conseguente usata per persuadere.",
    "Affirming the consequent used to persuade."
   ],
   "l": 2
  },
  {
   "t": [
    "Usa Venn: «Tutti i musicisti sanno leggere. Alcuni sportivi non sanno leggere.» Cosa segue?",
    "Use Venn: “All musicians can read. Some athletes can’t read.” What follows?"
   ],
   "r": [
    "«Alcuni sportivi non sono musicisti»",
    "“Some athletes aren’t musicians”"
   ],
   "i": [
    "Chi non sa leggere è fuori dall’insieme dei musicisti.",
    "Non-readers lie outside the musicians set."
   ],
   "l": 3
  }
 ],
 "formulario": [
  {
   "f": [
    "A: tutti · E: nessuno · I: alcuni · O: alcuni non",
    "A: all · E: none · I: some · O: some not"
   ],
   "d": [
    "Tipi di proposizione.",
    "Proposition types."
   ]
  },
  {
   "f": [
    "A–O ed E–I contraddittorie · A–E contrarie",
    "A–O and E–I contradictory · A–E contrary"
   ],
   "d": [
    "Quadrato delle opposizioni.",
    "Square of opposition."
   ]
  },
  {
   "f": [
    "Barbara: $A \\subseteq B,\\ B \\subseteq C \\Rightarrow A \\subseteq C$",
    "Barbara: $A \\subseteq B,\\ B \\subseteq C \\Rightarrow A \\subseteq C$"
   ],
   "d": [
    "Inclusione transitiva.",
    "Transitive inclusion."
   ]
  },
  {
   "f": [
    "due premesse particolari o due negative: nessuna conclusione",
    "two particular or two negative premises: no conclusion"
   ],
   "d": [
    "Regole di validità.",
    "Validity rules."
   ]
  }
 ],
 "casi": [
  {
   "titolo": [
    "Verificare un sillogismo con Venn",
    "Checking a syllogism with Venn"
   ],
   "testo": [
    "«Nessun B è C. Tutti gli A sono B.» Segue «Nessun A è C»?",
    "“No B is C. All A are B.” Does “No A is C” follow?"
   ],
   "passi": [
    {
     "p": [
      "Disegno B e C disgiunti.",
      "Draw B and C disjoint."
     ],
     "perche": [
      "Prima premessa.",
      "First premise."
     ]
    },
    {
     "p": [
      "Disegno A tutto dentro B.",
      "Draw A entirely inside B."
     ],
     "perche": [
      "Seconda premessa.",
      "Second premise."
     ]
    },
    {
     "p": [
      "A, stando dentro B, non può toccare C.",
      "A, inside B, can’t touch C."
     ],
     "perche": [
      "Leggo la conclusione dal disegno.",
      "Read the conclusion from the picture."
     ]
    },
    {
     "p": [
      "Non ho fatto scelte arbitrarie nel disegno: la conclusione vale in ogni caso.",
      "The drawing involved no arbitrary choices: the conclusion holds in every case."
     ],
     "perche": [
      "Per la validità serve che **ogni** disegno compatibile la confermi.",
      "Validity needs **every** compatible drawing to confirm it."
     ]
    }
   ],
   "risultato": [
    "Sì, valido (Celarent)",
    "Yes, valid (Celarent)"
   ]
  }
 ],
 "dimostrazioni": [
  {
   "titolo": [
    "Barbara è valido",
    "Barbara is valid"
   ],
   "enunciato": [
    "Se $A \\subseteq B$ e $B \\subseteq C$, allora $A \\subseteq C$.",
    "If $A \\subseteq B$ and $B \\subseteq C$, then $A \\subseteq C$."
   ],
   "tipo": [
    "diretta",
    "direct"
   ],
   "passi": [
    [
     "Prendo un elemento qualsiasi $x \\in A$.",
     "Take any element $x \\in A$."
    ],
    [
     "Poiché $A \\subseteq B$, $x \\in B$.",
     "Since $A \\subseteq B$, $x \\in B$."
    ],
    [
     "Poiché $B \\subseteq C$, $x \\in C$.",
     "Since $B \\subseteq C$, $x \\in C$."
    ],
    [
     "Ogni elemento di $A$ sta in $C$: $A \\subseteq C$.",
     "Every element of $A$ is in $C$: $A \\subseteq C$."
    ]
   ]
  }
 ]
});
