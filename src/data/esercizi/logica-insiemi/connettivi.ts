// Scheda generata da una sorgente bilingue: testi originali.
import { bilingue } from '../../../lib/esercizi-bilingue';
export default bilingue({
 "esercizi": [
  {
   "t": [
    "$p$ vera, $q$ falsa: valore di $p \\Rightarrow q$?",
    "$p$ true, $q$ false: value of $p \\Rightarrow q$?"
   ],
   "r": [
    "Falso",
    "False"
   ],
   "i": [
    "L’**implicazione** è falsa **solo** quando la premessa è vera e la conclusione falsa.",
    "The **implication** is false **only** when the premise is true and the conclusion false."
   ]
  },
  {
   "t": [
    "$p$ falsa, $q$ falsa: $p \\Rightarrow q$?",
    "$p$ false, $q$ false: $p \\Rightarrow q$?"
   ],
   "r": [
    "Vero",
    "True"
   ],
   "i": [
    "Tranello: da una premessa falsa l’implicazione è sempre vera («se piove porto l’ombrello»: se non piove, non ho mentito).",
    "Trap: with a false premise the implication is always true (“if it rains I take an umbrella”: if it doesn’t rain, I didn’t lie)."
   ]
  },
  {
   "t": [
    "$p$ falsa, $q$ vera: $p \\Rightarrow q$?",
    "$p$ false, $q$ true: $p \\Rightarrow q$?"
   ],
   "r": [
    "Vero",
    "True"
   ],
   "i": [
    "Stesso principio.",
    "Same principle."
   ]
  },
  {
   "t": [
    "«Se $2 + 2 = 5$, allora la Luna è di formaggio». Vera o falsa?",
    "“If $2 + 2 = 5$, then the Moon is cheese.” True or false?"
   ],
   "r": [
    "Vera",
    "True"
   ],
   "i": [
    "Premessa falsa: implicazione vera, anche se il contenuto è assurdo.",
    "False premise: the implication is true, even if absurd."
   ]
  },
  {
   "t": [
    "$p \\Leftrightarrow q$ con $p$ e $q$ entrambe false.",
    "$p \\Leftrightarrow q$ with $p$ and $q$ both false."
   ],
   "r": [
    "Vero",
    "True"
   ],
   "i": [
    "**Bicondizionale**: vero quando $p$ e $q$ hanno lo **stesso** valore.",
    "**Biconditional**: true when $p$ and $q$ have the **same** value."
   ]
  },
  {
   "t": [
    "Inversa (conversa) di «se piove, la strada è bagnata».",
    "Converse of “if it rains, the road is wet”."
   ],
   "r": [
    "«Se la strada è bagnata, piove»",
    "“If the road is wet, it rains”"
   ],
   "i": [
    "La **conversa** $q \\Rightarrow p$ non è equivalente: la strada può essere bagnata per altri motivi.",
    "The **converse** $q \\Rightarrow p$ isn’t equivalent: the road may be wet for other reasons."
   ]
  },
  {
   "t": [
    "Contronominale di «se piove, la strada è bagnata».",
    "Contrapositive of “if it rains, the road is wet”."
   ],
   "r": [
    "«Se la strada non è bagnata, non piove»",
    "“If the road isn’t wet, it isn’t raining”"
   ],
   "i": [
    "$\\lnot q \\Rightarrow \\lnot p$ è **equivalente** a $p \\Rightarrow q$.",
    "$\\lnot q \\Rightarrow \\lnot p$ is **equivalent** to $p \\Rightarrow q$."
   ]
  },
  {
   "t": [
    "Trova l’errore: «Se studio passo. Non ho studiato, quindi non passo».",
    "Find the mistake: “If I study I pass. I didn’t study, so I don’t pass.”"
   ],
   "r": [
    "Negazione dell’antecedente: non segue",
    "Denying the antecedent: doesn’t follow"
   ],
   "i": [
    "Si può passare anche senza studiare (fortuna): la regola non lo esclude.",
    "You could pass without studying (luck): the rule doesn’t exclude it."
   ]
  },
  {
   "t": [
    "«Se studio passo. Ho passato, quindi ho studiato.» Valido?",
    "“If I study I pass. I passed, so I studied.” Valid?"
   ],
   "r": [
    "No: affermazione del conseguente",
    "No: affirming the consequent"
   ],
   "i": [
    "Errore speculare: confonde $p \\Rightarrow q$ con la sua conversa.",
    "The mirror error: confuses $p \\Rightarrow q$ with its converse."
   ]
  },
  {
   "t": [
    "«Se studio passo. Non ho passato, quindi non ho studiato.» Valido?",
    "“If I study I pass. I didn’t pass, so I didn’t study.” Valid?"
   ],
   "r": [
    "Sì: modus tollens",
    "Yes: modus tollens"
   ],
   "i": [
    "Da $p \\Rightarrow q$ e $\\lnot q$ segue $\\lnot p$.",
    "From $p \\Rightarrow q$ and $\\lnot q$ follows $\\lnot p$."
   ]
  },
  {
   "t": [
    "«Se piove esco con l’ombrello. Piove.» Conclusione?",
    "“If it rains I take an umbrella. It rains.” Conclusion?"
   ],
   "r": [
    "«Esco con l’ombrello» (modus ponens)",
    "“I take an umbrella” (modus ponens)"
   ],
   "i": [
    "Da $p \\Rightarrow q$ e $p$ segue $q$.",
    "From $p \\Rightarrow q$ and $p$ follows $q$."
   ]
  },
  {
   "t": [
    "$p \\Rightarrow q$ equivale a…",
    "$p \\Rightarrow q$ is equivalent to…"
   ],
   "r": "$\\lnot p \\lor q$",
   "i": [
    "Falso solo con $p$ vera e $q$ falsa, proprio come $\\lnot p \\lor q$.",
    "False only with $p$ true and $q$ false, just like $\\lnot p \\lor q$."
   ]
  },
  {
   "t": [
    "Negazione di $p \\Rightarrow q$.",
    "Negation of $p \\Rightarrow q$."
   ],
   "r": "$p \\land \\lnot q$",
   "i": [
    "Tranello: **non** è $\\lnot p \\Rightarrow \\lnot q$. Smentire «se… allora» vuol dire trovare $p$ vero e $q$ falso.",
    "Trap: it is **not** $\\lnot p \\Rightarrow \\lnot q$. Refuting “if… then” means finding $p$ true and $q$ false."
   ]
  },
  {
   "t": [
    "Negazione di «se un numero è pari, è divisibile per 4».",
    "Negation of “if a number is even, it’s divisible by 4”."
   ],
   "r": [
    "«Esiste un pari non divisibile per 4» (es. 6)",
    "“There’s an even number not divisible by 4” (e.g. 6)"
   ],
   "i": [
    "Il controesempio realizza $p \\land \\lnot q$.",
    "The counterexample realises $p \\land \\lnot q$."
   ]
  },
  {
   "t": [
    "«Condizione necessaria» per $q$ in $p \\Rightarrow q$: chi è?",
    "In $p \\Rightarrow q$, which is the “necessary condition”?"
   ],
   "r": "$q$",
   "i": [
    "$p$ è **sufficiente** per $q$; $q$ è **necessaria** per $p$.",
    "$p$ is **sufficient** for $q$; $q$ is **necessary** for $p$."
   ]
  },
  {
   "t": [
    "«Essere maggiorenni è necessario per votare». Scrivila come implicazione.",
    "“Being an adult is necessary to vote.” Write it as an implication."
   ],
   "r": [
    "Vota $\\Rightarrow$ maggiorenne",
    "Votes $\\Rightarrow$ adult"
   ],
   "i": [
    "Tranello: la condizione necessaria va **dopo** la freccia.",
    "Trap: the necessary condition goes **after** the arrow."
   ]
  },
  {
   "t": [
    "«Solo se» : «$p$ solo se $q$» significa…",
    "“Only if”: “$p$ only if $q$” means…"
   ],
   "r": "$p \\Rightarrow q$",
   "i": [
    "«Solo se» introduce la condizione **necessaria**.",
    "“Only if” introduces the **necessary** condition."
   ]
  },
  {
   "t": [
    "«$p$ se $q$» significa…",
    "“$p$ if $q$” means…"
   ],
   "r": "$q \\Rightarrow p$",
   "i": [
    "Tranello: «se» e «solo se» invertono la freccia.",
    "Trap: “if” and “only if” point the arrow in opposite directions."
   ]
  },
  {
   "t": [
    "«Un triangolo è equilatero se e solo se ha tre angoli uguali». Che connettivo?",
    "“A triangle is equilateral if and only if it has three equal angles.” Which connective?"
   ],
   "r": "$\\Leftrightarrow$",
   "i": [
    "«Se e solo se»: condizione necessaria **e** sufficiente.",
    "“If and only if”: necessary **and** sufficient."
   ]
  },
  {
   "t": [
    "Tavola di $p \\oplus q$ (o esclusivo): quando è vera?",
    "Truth table of $p \\oplus q$ (exclusive or): when is it true?"
   ],
   "r": [
    "Quando i valori sono diversi",
    "When the values differ"
   ],
   "i": [
    "XOR è la negazione del bicondizionale.",
    "XOR is the negation of the biconditional."
   ]
  },
  {
   "t": [
    "Valuta $(p \\land q) \\Rightarrow p$.",
    "Evaluate $(p \\land q) \\Rightarrow p$."
   ],
   "r": [
    "Tautologia",
    "Tautology"
   ],
   "i": [
    "Se $p \\land q$ è vera, allora $p$ è vera: non c’è riga che la falsifica.",
    "If $p \\land q$ is true then $p$ is true: no row falsifies it."
   ]
  },
  {
   "t": [
    "$p \\Rightarrow (q \\Rightarrow p)$ è una tautologia?",
    "Is $p \\Rightarrow (q \\Rightarrow p)$ a tautology?"
   ],
   "r": [
    "Sì",
    "Yes"
   ],
   "i": [
    "Prova a renderla falsa: servirebbe $p$ vera e $q \\Rightarrow p$ falsa, cioè $p$ falsa. Impossibile.",
    "Try to falsify it: you’d need $p$ true and $q \\Rightarrow p$ false, i.e. $p$ false. Impossible."
   ]
  },
  {
   "t": [
    "$(p \\Rightarrow q) \\land (q \\Rightarrow r)$ implica…",
    "$(p \\Rightarrow q) \\land (q \\Rightarrow r)$ implies…"
   ],
   "r": "$p \\Rightarrow r$",
   "i": [
    "**Transitività** (sillogismo ipotetico).",
    "**Transitivity** (hypothetical syllogism)."
   ]
  },
  {
   "t": [
    "$p \\lor q$ e $\\lnot p$. Cosa segue?",
    "$p \\lor q$ and $\\lnot p$. What follows?"
   ],
   "r": "$q$",
   "i": [
    "**Sillogismo disgiuntivo**: eliminato un caso, resta l’altro.",
    "**Disjunctive syllogism**: rule one out, the other remains."
   ]
  },
  {
   "t": [
    "Valuta $\\lnot p \\land (p \\lor q)$ con $p$ falsa, $q$ vera.",
    "Evaluate $\\lnot p \\land (p \\lor q)$ with $p$ false, $q$ true."
   ],
   "r": [
    "Vero",
    "True"
   ],
   "i": [
    "Calcola dall’interno: $p \\lor q$ vera, $\\lnot p$ vera.",
    "Work inside out: $p \\lor q$ true, $\\lnot p$ true."
   ]
  },
  {
   "t": [
    "Ordine di precedenza: $\\lnot p \\land q$ si legge…",
    "Precedence: $\\lnot p \\land q$ reads as…"
   ],
   "r": "$(\\lnot p) \\land q$",
   "i": [
    "La negazione lega più forte: si applica solo a $p$.",
    "Negation binds tightest: it applies only to $p$."
   ]
  },
  {
   "t": [
    "Quanti connettivi binari diversi esistono (tavole possibili per 2 variabili)?",
    "How many different binary connectives exist (possible tables for 2 variables)?"
   ],
   "r": "16",
   "s": "$2^4$",
   "i": [
    "4 righe, ognuna V o F.",
    "4 rows, each T or F."
   ]
  },
  {
   "t": [
    "Con solo $\\lnot$ e $\\land$ si possono esprimere tutti i connettivi?",
    "Can all connectives be expressed with only $\\lnot$ and $\\land$?"
   ],
   "r": [
    "Sì",
    "Yes"
   ],
   "s": [
    "$p \\lor q \\equiv \\lnot(\\lnot p \\land \\lnot q)$",
    "$p \\lor q \\equiv \\lnot(\\lnot p \\land \\lnot q)$"
   ],
   "i": [
    "Un insieme di connettivi **funzionalmente completo**. Anche il solo NAND lo è.",
    "A **functionally complete** set. NAND alone is too."
   ]
  },
  {
   "t": [
    "$p \\Leftrightarrow q$ equivale a…",
    "$p \\Leftrightarrow q$ is equivalent to…"
   ],
   "r": "$(p \\Rightarrow q) \\land (q \\Rightarrow p)$",
   "i": [
    "Per dimostrare un «se e solo se» si provano **due** direzioni.",
    "To prove an “iff” you prove **two** directions."
   ]
  },
  {
   "t": [
    "«Se $x^2 = 4$ allora $x = 2$». Vera per tutti gli $x$ reali?",
    "“If $x^2 = 4$ then $x = 2$.” True for all real $x$?"
   ],
   "r": [
    "No: $x = -2$",
    "No: $x = -2$"
   ],
   "i": [
    "Il controesempio rende vera la premessa e falsa la conclusione.",
    "The counterexample makes the premise true and the conclusion false."
   ]
  }
 ],
 "problemi": [
  {
   "t": [
    "Regola: «Se una carta ha una vocale su un lato, ha un numero pari sull’altro». Carte: E, K, 4, 7. Quali giri per verificarla?",
    "Rule: “If a card has a vowel on one side, it has an even number on the other.” Cards: E, K, 4, 7. Which do you turn?"
   ],
   "r": [
    "E e 7",
    "E and 7"
   ],
   "i": [
    "**Compito di Wason**: cerca i casi $p \\land \\lnot q$. Il 4 non serve: la regola non dice nulla sulle consonanti.",
    "**Wason task**: look for $p \\land \\lnot q$ cases. The 4 is useless: the rule says nothing about consonants."
   ],
   "l": 3
  },
  {
   "t": [
    "Un genitore: «Se finisci i compiti, vai al parco». Il figlio non finisce e va al parco. Il genitore ha mentito?",
    "A parent: “If you finish your homework, you go to the park.” The child doesn’t finish and goes. Did the parent lie?"
   ],
   "r": [
    "No (in logica); premessa falsa",
    "No (logically); false premise"
   ],
   "i": [
    "Nel parlato si intende spesso «se e solo se».",
    "In speech people often mean “if and only if”."
   ],
   "l": 2
  },
  {
   "t": [
    "Un allarme suona se c’è fumo o calore, ma non se è in manutenzione. Scrivi la formula.",
    "An alarm rings if there’s smoke or heat, but not during maintenance. Write the formula."
   ],
   "r": "$(F \\lor C) \\land \\lnot M$",
   "i": [
    "Ogni condizione è una proposizione; le parentesi raggruppano.",
    "Each condition is a proposition; brackets group them."
   ],
   "l": 2
  }
 ],
 "formulario": [
  {
   "f": [
    "$p \\Rightarrow q$ falsa solo con $p$ V e $q$ F",
    "$p \\Rightarrow q$ false only with $p$ T and $q$ F"
   ],
   "d": [
    "Implicazione.",
    "Implication."
   ]
  },
  {
   "f": "$p \\Rightarrow q \\equiv \\lnot q \\Rightarrow \\lnot p \\equiv \\lnot p \\lor q$",
   "d": [
    "Contronominale.",
    "Contrapositive."
   ]
  },
  {
   "f": "$\\lnot(p \\Rightarrow q) \\equiv p \\land \\lnot q$",
   "d": [
    "Negazione dell’implicazione.",
    "Negating an implication."
   ]
  },
  {
   "f": [
    "modus ponens: $p,\\ p \\Rightarrow q \\vdash q$ · modus tollens: $\\lnot q,\\ p \\Rightarrow q \\vdash \\lnot p$",
    "modus ponens: $p,\\ p \\Rightarrow q \\vdash q$ · modus tollens: $\\lnot q,\\ p \\Rightarrow q \\vdash \\lnot p$"
   ],
   "d": [
    "Regole di deduzione.",
    "Inference rules."
   ]
  }
 ],
 "casi": [
  {
   "titolo": [
    "Tavola di verità completa",
    "A full truth table"
   ],
   "testo": "$(p \\Rightarrow q) \\Leftrightarrow (\\lnot q \\Rightarrow \\lnot p)$",
   "passi": [
    {
     "p": [
      "Righe: VV, VF, FV, FF.",
      "Rows: TT, TF, FT, FF."
     ],
     "perche": [
      "$2^2 = 4$.",
      "$2^2 = 4$."
     ]
    },
    {
     "p": [
      "$p \\Rightarrow q$: V, F, V, V.",
      "$p \\Rightarrow q$: T, F, T, T."
     ],
     "perche": [
      "Falsa solo in VF.",
      "False only in TF."
     ]
    },
    {
     "p": [
      "$\\lnot q \\Rightarrow \\lnot p$: righe di $\\lnot q, \\lnot p$: FF, VF, FV, VV → V, F, V, V.",
      "$\\lnot q \\Rightarrow \\lnot p$: rows of $\\lnot q, \\lnot p$: FF, TF, FT, TT → T, F, T, T."
     ],
     "perche": [
      "Falsa solo quando $\\lnot q$ V e $\\lnot p$ F.",
      "False only when $\\lnot q$ T and $\\lnot p$ F."
     ]
    },
    {
     "p": [
      "Le colonne coincidono: il bicondizionale vale V in ogni riga.",
      "The columns match: the biconditional is T in every row."
     ]
    }
   ],
   "risultato": [
    "Tautologia",
    "Tautology"
   ]
  }
 ],
 "dimostrazioni": [
  {
   "titolo": [
    "Il modus tollens è valido",
    "Modus tollens is valid"
   ],
   "enunciato": [
    "Da $p \\Rightarrow q$ e $\\lnot q$ segue $\\lnot p$.",
    "From $p \\Rightarrow q$ and $\\lnot q$ follows $\\lnot p$."
   ],
   "tipo": [
    "per assurdo",
    "by contradiction"
   ],
   "passi": [
    [
     "Supponiamo che $p$ sia vera.",
     "Suppose $p$ is true."
    ],
    [
     "Con $p \\Rightarrow q$ (modus ponens) segue $q$ vera.",
     "With $p \\Rightarrow q$ (modus ponens), $q$ is true."
    ],
    [
     "Ma $\\lnot q$ è vera: $q$ e $\\lnot q$ insieme violano la non contraddizione.",
     "But $\\lnot q$ is true: $q$ and $\\lnot q$ together break non-contradiction."
    ],
    [
     "Quindi $p$ è falsa: $\\lnot p$.",
     "So $p$ is false: $\\lnot p$."
    ]
   ]
  }
 ]
});
