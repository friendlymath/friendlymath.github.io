import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: '«Bolzano è in Trentino-Alto Adige» è una proposizione? È vera o falsa?', r: 'Sì, vera' },
      { t: '«Chiudi la finestra!» è una proposizione?', r: 'No: è un comando, non è né vera né falsa' },
      { t: '«$7 + 5 = 13$» è una proposizione?', r: 'Sì, falsa' },
      { t: '«Che ore sono?» è una proposizione?', r: 'No: è una domanda' },
      { t: '«$x + 2 = 5$» è una proposizione?', r: 'No finché non sai quanto vale $x$', s: 'È un enunciato aperto: diventa vero con $x = 3$.' },
      { t: '«Il gelato al pistacchio è il più buono» è una proposizione in senso logico?', r: 'No: dipende dai gusti' },
      { t: 'Scrivi la negazione di «Oggi piove».', r: '«Oggi non piove»' },
      { t: 'Se «A» è vera, com’è «non A»?', r: 'falsa' },
      { t: 'Quale regola viola chi dice «la lampada è accesa e spenta nello stesso momento»?', r: 'il principio di non contraddizione' },
      { t: '«Questa frase è falsa»: perché non è una proposizione?', r: 'Se fosse vera sarebbe falsa e viceversa', s: 'È il paradosso del mentitore.' },
    ],
    problemi: [
      { t: 'Su un’isola un abitante dice «Io mento sempre». Può essere un sincero (che dice sempre il vero)? E un bugiardo (che mente sempre)?', r: 'Né l’uno né l’altro', s: 'Un sincero non può dirlo (sarebbe falso); un bugiardo nemmeno (sarebbe vero).' },
      { t: 'Tre amici: Ada dice «Bea mente», Bea dice «Cleo mente», Cleo dice «Ada e Bea mentono». Uno solo dice il vero. Chi?', r: 'Bea', s: 'Se dice il vero solo Bea: Cleo mente (giusto, perché Bea non mente), Ada mente (giusto). Le altre ipotesi portano a contraddizioni.' },
      { t: 'Un cartello dice: «Questo cartello non contiene errori di ortografia». È una proposizione?', r: 'Sì: si può controllare se è vera', s: 'Parla di sé stesso, ma non si contraddice.' },
    ],
  },
  en: {
    esercizi: [
      { t: 'Is “Bolzano is in Trentino-Alto Adige” a proposition? True or false?', r: 'Yes, true' },
      { t: 'Is “Shut the window!” a proposition?', r: 'No: it’s a command, neither true nor false' },
      { t: 'Is “$7 + 5 = 13$” a proposition?', r: 'Yes, false' },
      { t: 'Is “What time is it?” a proposition?', r: 'No: it’s a question' },
      { t: 'Is “$x + 2 = 5$” a proposition?', r: 'Not until you know what $x$ is', s: 'It’s an open statement: it becomes true when $x = 3$.' },
      { t: 'Is “Pistachio ice cream is the best” a proposition in the logical sense?', r: 'No: it depends on taste' },
      { t: 'Write the negation of “It is raining today”.', r: '“It is not raining today”' },
      { t: 'If “A” is true, what is “not A”?', r: 'false' },
      { t: 'Which rule does someone break who says “the lamp is on and off at the same moment”?', r: 'the law of non-contradiction' },
      { t: '“This sentence is false”: why is it not a proposition?', r: 'If it were true it would be false and vice versa', s: 'It’s the liar paradox.' },
    ],
    problemi: [
      { t: 'On an island an inhabitant says “I always lie”. Can he be a truth-teller (always tells the truth)? A liar (always lies)?', r: 'Neither', s: 'A truth-teller can’t say it (it would be false); nor can a liar (it would be true).' },
      { t: 'Three friends: Ada says “Bea is lying”, Bea says “Cleo is lying”, Cleo says “Ada and Bea are both lying”. Only one tells the truth. Who?', r: 'Bea', s: 'If only Bea tells the truth: Cleo is lying (right, since Bea isn’t), Ada is lying (right). The other cases lead to contradictions.' },
      { t: 'A sign says: “This sign contains no spelling mistakes”. Is it a proposition?', r: 'Yes: you can check whether it’s true', s: 'It talks about itself, but doesn’t contradict itself.' },
    ],
  },
} satisfies Scheda;
