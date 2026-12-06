// Scheda generata da una sorgente bilingue: testi originali.
import { bilingue } from '../../../lib/esercizi-bilingue';
export default bilingue({
 "esercizi": [
  {
   "t": [
    "«Roma è la capitale d’Italia» è una proposizione?",
    "“Rome is the capital of Italy” — is it a proposition?"
   ],
   "r": [
    "Sì (vera)",
    "Yes (true)"
   ],
   "i": [
    "**Proposizione**: frase di cui ha senso dire se è vera o falsa.",
    "**Proposition**: a sentence that is either true or false."
   ]
  },
  {
   "t": [
    "«Chiudi la porta!» è una proposizione?",
    "“Close the door!” — a proposition?"
   ],
   "r": [
    "No: è un ordine",
    "No: it’s a command"
   ],
   "i": [
    "Ordini, domande ed esclamazioni non sono né veri né falsi.",
    "Commands, questions and exclamations are neither true nor false."
   ]
  },
  {
   "t": [
    "«Che ore sono?»",
    "“What time is it?”"
   ],
   "r": [
    "No: è una domanda",
    "No: it’s a question"
   ],
   "i": [
    "Una domanda non afferma nulla.",
    "A question asserts nothing."
   ]
  },
  {
   "t": [
    "«$7$ è pari» è una proposizione?",
    "“$7$ is even” — a proposition?"
   ],
   "r": [
    "Sì (falsa)",
    "Yes (false)"
   ],
   "i": [
    "Tranello: anche una frase **falsa** è una proposizione.",
    "Trap: a **false** sentence is still a proposition."
   ]
  },
  {
   "t": [
    "«$x + 2 = 5$» è una proposizione?",
    "“$x + 2 = 5$” — a proposition?"
   ],
   "r": [
    "No: è un predicato (dipende da $x$)",
    "No: a predicate (depends on $x$)"
   ],
   "i": [
    "Con una variabile libera la verità dipende dal valore: è un **enunciato aperto**.",
    "With a free variable the truth depends on the value: an **open sentence**."
   ]
  },
  {
   "t": [
    "«Questo film è bello» è una proposizione in senso logico?",
    "“This film is good” — a proposition in the logical sense?"
   ],
   "r": [
    "No: è un giudizio soggettivo",
    "No: a subjective judgement"
   ],
   "i": [
    "Serve un criterio oggettivo di verità.",
    "It needs an objective truth criterion."
   ]
  },
  {
   "t": [
    "«Esiste un numero primo pari»: vera o falsa?",
    "“There is an even prime”: true or false?"
   ],
   "r": [
    "Vera (2)",
    "True (2)"
   ],
   "i": [
    "Un **esempio** basta per un’esistenziale.",
    "One **example** suffices for an existential."
   ]
  },
  {
   "t": [
    "«Tutti i primi sono dispari»: vera o falsa?",
    "“All primes are odd”: true or false?"
   ],
   "r": [
    "Falsa (2)",
    "False (2)"
   ],
   "i": [
    "Un **controesempio** basta a smentire un universale.",
    "One **counterexample** refutes a universal."
   ]
  },
  {
   "t": [
    "Negazione di «piove».",
    "Negation of “it’s raining”."
   ],
   "r": [
    "«Non piove»",
    "“It isn’t raining”"
   ],
   "i": [
    "La **negazione** $\\lnot p$ è vera quando $p$ è falsa.",
    "The **negation** $\\lnot p$ is true when $p$ is false."
   ]
  },
  {
   "t": [
    "Negazione di «Tutti gli studenti sono presenti».",
    "Negation of “All students are present”."
   ],
   "r": [
    "«Almeno uno studente è assente»",
    "“At least one student is absent”"
   ],
   "i": [
    "Tranello: **non** è «tutti sono assenti». Negare «tutti» dà «qualcuno non».",
    "Trap: it is **not** “all are absent”. Negating “all” gives “some are not”."
   ]
  },
  {
   "t": [
    "Negazione di «Qualche gatto è nero».",
    "Negation of “Some cat is black”."
   ],
   "r": [
    "«Nessun gatto è nero»",
    "“No cat is black”"
   ],
   "i": [
    "Negare «esiste» dà «per ogni… non».",
    "Negating “exists” gives “for all… not”."
   ]
  },
  {
   "t": [
    "Negazione di «$x > 3$».",
    "Negation of “$x > 3$”."
   ],
   "r": "$x \\le 3$",
   "i": [
    "Tranello: non è $x < 3$: manca il caso uguale.",
    "Trap: not $x < 3$: the equal case is missing."
   ]
  },
  {
   "t": [
    "Doppia negazione: «non è vero che non piove».",
    "Double negation: “it isn’t true that it isn’t raining”."
   ],
   "r": [
    "«Piove»",
    "“It’s raining”"
   ],
   "i": [
    "$\\lnot\\lnot p \\equiv p$.",
    "$\\lnot\\lnot p \\equiv p$."
   ]
  },
  {
   "t": [
    "$p$: «$4$ è pari», $q$: «$4 > 5$». Valore di $p \\land q$?",
    "$p$: “$4$ is even”, $q$: “$4 > 5$”. Value of $p \\land q$?"
   ],
   "r": [
    "Falso",
    "False"
   ],
   "i": [
    "**Congiunzione** («e»): vera solo se entrambe vere.",
    "**Conjunction** (“and”): true only if both are true."
   ]
  },
  {
   "t": [
    "Stessi $p$, $q$: $p \\lor q$?",
    "Same $p$, $q$: $p \\lor q$?"
   ],
   "r": [
    "Vero",
    "True"
   ],
   "i": [
    "**Disgiunzione** («o» inclusivo): vera se almeno una è vera.",
    "**Disjunction** (inclusive “or”): true if at least one is true."
   ]
  },
  {
   "t": [
    "«Prendi la pasta o il riso» (al ristorante, uno solo). Che «o» è?",
    "“Pasta or rice” (at a restaurant, just one). Which “or”?"
   ],
   "r": [
    "Esclusivo (aut)",
    "Exclusive (xor)"
   ],
   "i": [
    "Tranello: in logica «o» è **inclusivo** salvo indicazione; nel parlato spesso è esclusivo.",
    "Trap: in logic “or” is **inclusive** unless stated; in speech it’s often exclusive."
   ]
  },
  {
   "t": [
    "Il **principio di non contraddizione** dice che…",
    "The **law of non-contradiction** says…"
   ],
   "r": [
    "$p$ e $\\lnot p$ non sono entrambe vere",
    "$p$ and $\\lnot p$ aren’t both true"
   ],
   "i": [
    "$\\lnot(p \\land \\lnot p)$ è sempre vera.",
    "$\\lnot(p \\land \\lnot p)$ is always true."
   ]
  },
  {
   "t": [
    "Il **terzo escluso** dice che…",
    "The **excluded middle** says…"
   ],
   "r": [
    "$p \\lor \\lnot p$ è sempre vera",
    "$p \\lor \\lnot p$ is always true"
   ],
   "i": [
    "Una proposizione è vera o falsa: non c’è una terza possibilità (nella logica classica).",
    "A proposition is true or false: no third option (in classical logic)."
   ]
  },
  {
   "t": [
    "«Questa frase è falsa» è una proposizione?",
    "“This sentence is false” — a proposition?"
   ],
   "r": [
    "No: paradosso del mentitore",
    "No: the liar paradox"
   ],
   "i": [
    "Se fosse vera sarebbe falsa e viceversa: non le si può dare un valore.",
    "If true it would be false and vice versa: no value can be assigned."
   ]
  },
  {
   "t": [
    "Traduci: «non è vero che piove e fa freddo» con $p$ = piove, $q$ = fa freddo.",
    "Translate: “it isn’t true that it rains and it’s cold” with $p$ = rains, $q$ = cold."
   ],
   "r": "$\\lnot(p \\land q)$",
   "i": [
    "Le parentesi indicano a cosa si applica «non».",
    "Brackets show what “not” applies to."
   ]
  },
  {
   "t": [
    "$\\lnot(p \\land q)$ equivale a…",
    "$\\lnot(p \\land q)$ is equivalent to…"
   ],
   "r": "$\\lnot p \\lor \\lnot q$",
   "i": [
    "**De Morgan**: negando, «e» diventa «o» e viceversa.",
    "**De Morgan**: negating turns “and” into “or” and vice versa."
   ]
  },
  {
   "t": [
    "Negazione di «studio e ascolto musica».",
    "Negation of “I study and listen to music”."
   ],
   "r": [
    "«Non studio o non ascolto musica»",
    "“I don’t study or I don’t listen to music”"
   ],
   "i": [
    "Tranello: non è «non studio e non ascolto».",
    "Trap: not “I don’t study and don’t listen”."
   ]
  },
  {
   "t": [
    "Quante righe ha la tavola di verità con 3 proposizioni?",
    "How many rows does a truth table with 3 propositions have?"
   ],
   "r": "8",
   "s": "$2^3$",
   "i": [
    "Ogni proposizione: 2 valori. Raddoppiano a ogni variabile.",
    "Each proposition: 2 values. They double with each variable."
   ]
  },
  {
   "t": [
    "$p \\lor \\lnot p$ è…",
    "$p \\lor \\lnot p$ is…"
   ],
   "r": [
    "una tautologia",
    "a tautology"
   ],
   "i": [
    "**Tautologia**: vera in ogni riga.",
    "**Tautology**: true in every row."
   ]
  },
  {
   "t": [
    "$p \\land \\lnot p$ è…",
    "$p \\land \\lnot p$ is…"
   ],
   "r": [
    "una contraddizione",
    "a contradiction"
   ],
   "i": [
    "Falsa in ogni riga.",
    "False in every row."
   ]
  },
  {
   "t": [
    "Simbolizza: «ogni numero naturale ha un successivo».",
    "Symbolise: “every natural number has a successor”."
   ],
   "r": "$\\forall n \\in \\mathbb{N}\\ \\exists m : m = n + 1$",
   "i": [
    "$\\forall$ «per ogni», $\\exists$ «esiste».",
    "$\\forall$ “for all”, $\\exists$ “there exists”."
   ]
  },
  {
   "t": [
    "$\\forall x\\ \\exists y : y > x$ e $\\exists y\\ \\forall x : y > x$ dicono la stessa cosa?",
    "Do $\\forall x\\ \\exists y : y > x$ and $\\exists y\\ \\forall x : y > x$ say the same?"
   ],
   "r": [
    "No",
    "No"
   ],
   "s": [
    "la seconda dice che c’è un numero più grande di tutti",
    "the second says some number beats all"
   ],
   "i": [
    "Tranello: l’**ordine dei quantificatori** cambia il significato.",
    "Trap: the **order of quantifiers** changes the meaning."
   ]
  },
  {
   "t": [
    "Negazione di $\\forall x : P(x)$.",
    "Negation of $\\forall x : P(x)$."
   ],
   "r": "$\\exists x : \\lnot P(x)$",
   "i": [
    "Si scambia il quantificatore e si nega il predicato.",
    "Swap the quantifier and negate the predicate."
   ]
  },
  {
   "t": [
    "Negazione di «ogni studente ha letto almeno un libro».",
    "Negation of “every student has read at least one book”."
   ],
   "r": [
    "«Qualche studente non ha letto nessun libro»",
    "“Some student hasn’t read any book”"
   ],
   "i": [
    "Due quantificatori: si negano entrambi, in ordine.",
    "Two quantifiers: negate both, in order."
   ]
  },
  {
   "t": [
    "Per quali $x$ reali è vera «$x^2 > x$»?",
    "For which real $x$ is “$x^2 > x$” true?"
   ],
   "r": [
    "$x < 0$ o $x > 1$",
    "$x < 0$ or $x > 1$"
   ],
   "s": "$x(x - 1) > 0$",
   "i": [
    "L’**insieme di verità** di un predicato.",
    "The **truth set** of a predicate."
   ]
  }
 ],
 "problemi": [
  {
   "t": [
    "Un cartello: «Vietato fumare e usare il cellulare». Chi usa solo il cellulare viola il divieto?",
    "A sign: “No smoking and using phones”. Does someone only using a phone break the rule?"
   ],
   "r": [
    "Dipende dall’interpretazione: «vietato (A e B)» o «vietato A e vietato B»",
    "It depends: “forbidden (A and B)” or “A forbidden and B forbidden”"
   ],
   "i": [
    "La lingua è ambigua; la logica la rende precisa con le parentesi.",
    "Language is ambiguous; logic makes it precise with brackets."
   ],
   "l": 2
  },
  {
   "t": [
    "Un politico dice: «Tutti i miei avversari mentono». Basta trovarne uno sincero per smentirlo?",
    "A politician says: “All my opponents lie”. Is one honest opponent enough to refute it?"
   ],
   "r": [
    "Sì",
    "Yes"
   ],
   "i": [
    "Un controesempio confuta un universale.",
    "A counterexample refutes a universal."
   ],
   "l": 1
  },
  {
   "t": [
    "Su un’isola, i cavalieri dicono sempre il vero, i furfanti mai. A dice: «Io sono un furfante». Chi è A?",
    "On an island, knights always tell the truth, knaves never. A says: “I am a knave”. Who is A?"
   ],
   "r": [
    "Nessuno dei due: la frase è impossibile sull’isola",
    "Neither: the statement can’t be made there"
   ],
   "i": [
    "Un cavaliere non può dirlo (mentirebbe), un furfante neppure (direbbe il vero).",
    "A knight can’t say it (it’d be a lie), nor can a knave (it’d be true)."
   ],
   "l": 3
  }
 ],
 "formulario": [
  {
   "f": "$\\lnot$ · $\\land$ · $\\lor$",
   "d": [
    "Non, e, o.",
    "Not, and, or."
   ]
  },
  {
   "f": "$\\lnot(p \\land q) \\equiv \\lnot p \\lor \\lnot q$ · $\\lnot(p \\lor q) \\equiv \\lnot p \\land \\lnot q$",
   "d": [
    "De Morgan.",
    "De Morgan."
   ]
  },
  {
   "f": "$\\lnot \\forall x\\, P(x) \\equiv \\exists x\\, \\lnot P(x)$",
   "d": [
    "Negare i quantificatori.",
    "Negating quantifiers."
   ]
  },
  {
   "f": [
    "$n$ proposizioni → $2^n$ righe",
    "$n$ propositions → $2^n$ rows"
   ],
   "d": [
    "Tavole di verità.",
    "Truth tables."
   ]
  }
 ],
 "casi": [
  {
   "titolo": [
    "Negare una frase complessa",
    "Negating a complex sentence"
   ],
   "testo": [
    "«Ogni giorno qualcuno arriva in ritardo o dimentica il libro.»",
    "“Every day someone is late or forgets their book.”"
   ],
   "passi": [
    {
     "p": [
      "Struttura: $\\forall g\\ \\exists s : R(s, g) \\lor D(s, g)$.",
      "Structure: $\\forall d\\ \\exists s : L(s, d) \\lor F(s, d)$."
     ],
     "perche": [
      "Prima formalizzo.",
      "Formalise first."
     ]
    },
    {
     "p": [
      "Nego: $\\exists g\\ \\forall s : \\lnot(R \\lor D)$.",
      "Negate: $\\exists d\\ \\forall s : \\lnot(L \\lor F)$."
     ],
     "perche": [
      "Scambio i quantificatori.",
      "Swap the quantifiers."
     ]
    },
    {
     "p": [
      "De Morgan: $\\lnot R \\land \\lnot D$.",
      "De Morgan: $\\lnot L \\land \\lnot F$."
     ],
     "perche": [
      "«o» diventa «e».",
      "“or” becomes “and”."
     ]
    },
    {
     "p": [
      "In italiano: «C’è un giorno in cui nessuno arriva in ritardo e nessuno dimentica il libro.»",
      "In words: “There’s a day when nobody is late and nobody forgets their book.”"
     ]
    }
   ],
   "risultato": [
    "«C’è un giorno in cui tutti arrivano puntuali e hanno il libro»",
    "“There’s a day when everyone is on time and has their book”"
   ]
  }
 ],
 "dimostrazioni": [
  {
   "titolo": [
    "Prima legge di De Morgan",
    "First De Morgan law"
   ],
   "enunciato": [
    "$\\lnot(p \\land q) \\equiv \\lnot p \\lor \\lnot q$.",
    "$\\lnot(p \\land q) \\equiv \\lnot p \\lor \\lnot q$."
   ],
   "tipo": [
    "per casi (tavola di verità)",
    "by cases (truth table)"
   ],
   "passi": [
    [
     "Se $p$ e $q$ sono vere: $p \\land q$ vera, quindi il primo membro è falso; $\\lnot p$, $\\lnot q$ false, il secondo è falso.",
     "If $p$ and $q$ are true: $p \\land q$ true, so the left is false; $\\lnot p$, $\\lnot q$ false, so the right is false."
    ],
    [
     "In ogni altro caso almeno una tra $p$, $q$ è falsa.",
     "In every other case at least one of $p$, $q$ is false."
    ],
    [
     "Allora $p \\land q$ è falsa (primo membro vero) e almeno una negazione è vera (secondo membro vero).",
     "Then $p \\land q$ is false (left true) and at least one negation is true (right true)."
    ],
    [
     "I due membri coincidono in tutte le 4 righe.",
     "The two sides agree in all 4 rows."
    ]
   ]
  }
 ]
});
