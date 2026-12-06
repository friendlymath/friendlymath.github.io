import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: 'Per dimostrare per assurdo «non esiste il numero pari più grande», che cosa supponi all’inizio?', r: 'che esista un numero pari più grande di tutti' },
      { t: 'Completa la dimostrazione: se $P$ fosse il pari più grande, che numero pari più grande trovi?', r: '$P + 2$', s: 'Contraddizione: $P$ non era il più grande.' },
      { t: 'Vero o falso: se $n^2$ è dispari, allora $n$ è dispari.', r: 'Vero', s: 'Per assurdo: se $n$ fosse pari, $n^2$ sarebbe pari.' },
      { t: 'Qual è l’ipotesi «contraria» di «$\\sqrt{3}$ è irrazionale»?', r: '«$\\sqrt{3}$ è una frazione $\\tfrac{a}{b}$»' },
      { t: 'In 13 persone, almeno due sono nate nello stesso mese. Che cosa supponi per dimostrarlo per assurdo?', r: 'che siano nate tutte in mesi diversi', s: 'Ma i mesi sono 12: impossibile.' },
      { t: 'Vero o falso: se $a \\cdot b = 0$ con $a \\ne 0$, allora $b = 0$.', r: 'Vero', s: 'Se fosse $b \\ne 0$, il prodotto di due numeri non nulli non sarebbe zero.' },
      { t: 'Dimostra per assurdo che 0 non ha inverso: se $0 \\cdot x = 1$…', r: 'ma $0 \\cdot x = 0 \\ne 1$: contraddizione' },
      { t: 'Che cosa ti dice una contraddizione in una dimostrazione per assurdo?', r: 'che l’ipotesi iniziale era falsa' },
      { t: 'La somma di un razionale e di un irrazionale è razionale o irrazionale?', r: 'irrazionale', s: 'Se $q + i = r$ razionale, allora $i = r - q$ sarebbe razionale: assurdo.' },
      { t: 'Trova l’errore: «Ho trovato una contraddizione, quindi ho sbagliato i calcoli»', r: 'Non per forza: in un ragionamento corretto, la contraddizione smentisce l’ipotesi' },
    ],
    problemi: [
      { t: 'In un cassetto ci sono calzini bianchi e neri, al buio. Quanti ne devi prendere per essere sicuro di averne due dello stesso colore? Spiega per assurdo.', r: '3', s: 'Con 3 calzini tutti di colore diverso servirebbero 3 colori: ce ne sono solo 2.' },
      { t: 'Una scuola ha 400 studenti. Dimostra che almeno due festeggiano il compleanno lo stesso giorno.', r: 'I giorni sono al massimo 366: 400 compleanni tutti diversi sono impossibili' },
      { t: 'Un ladro dice: «Ero al cinema dalle 20 alle 22». Il biglietto risulta comprato alle 21:30 e il film iniziava alle 20. Ragiona per assurdo.', r: 'Mente', s: 'Se fosse entrato alle 20, avrebbe già avuto il biglietto prima delle 21:30.' },
    ],
  },
  en: {
    esercizi: [
      { t: 'To prove by contradiction “there is no largest even number”, what do you assume at the start?', r: 'that there is an even number larger than all the others' },
      { t: 'Finish the proof: if $P$ were the largest even number, which larger even number can you find?', r: '$P + 2$', s: 'Contradiction: $P$ wasn’t the largest.' },
      { t: 'True or false: if $n^2$ is odd, then $n$ is odd.', r: 'True', s: 'By contradiction: if $n$ were even, $n^2$ would be even.' },
      { t: 'What is the “opposite” assumption to “$\\sqrt{3}$ is irrational”?', r: '“$\\sqrt{3}$ is a fraction $\\tfrac{a}{b}$”' },
      { t: 'Among 13 people, at least two were born in the same month. What do you assume to prove it by contradiction?', r: 'that they were all born in different months', s: 'But there are only 12 months: impossible.' },
      { t: 'True or false: if $a \\cdot b = 0$ with $a \\ne 0$, then $b = 0$.', r: 'True', s: 'If $b \\ne 0$, the product of two non-zero numbers wouldn’t be zero.' },
      { t: 'Prove by contradiction that 0 has no inverse: if $0 \\cdot x = 1$…', r: 'but $0 \\cdot x = 0 \\ne 1$: contradiction' },
      { t: 'What does a contradiction tell you in a proof by contradiction?', r: 'that the starting assumption was false' },
      { t: 'Is the sum of a rational and an irrational number rational or irrational?', r: 'irrational', s: 'If $q + i = r$ were rational, then $i = r - q$ would be rational: contradiction.' },
      { t: 'Find the mistake: “I found a contradiction, so I got my sums wrong”', r: 'Not necessarily: in correct reasoning, the contradiction disproves the assumption' },
    ],
    problemi: [
      { t: 'A drawer holds white and black socks, in the dark. How many must you take to be sure of two the same colour? Explain by contradiction.', r: '3', s: '3 socks all of different colours would need 3 colours: there are only 2.' },
      { t: 'A school has 400 students. Prove that at least two share a birthday.', r: 'There are at most 366 days: 400 all-different birthdays are impossible' },
      { t: 'A thief says: “I was at the cinema from 8 to 10 pm”. His ticket was bought at 9:30 pm and the film began at 8. Reason by contradiction.', r: 'He’s lying', s: 'If he had gone in at 8, he would have had his ticket before 9:30.' },
    ],
  },
} satisfies Scheda;
