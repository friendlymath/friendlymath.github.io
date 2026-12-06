import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: 'Lanci un dado. Probabilità di ottenere 4?', r: '$\\tfrac{1}{6}$' },
      { t: 'Lanci un dado. Probabilità di un numero pari?', r: '$\\tfrac{1}{2}$', s: '2, 4, 6: tre casi su sei.' },
      { t: 'Lanci un dado. Probabilità di un numero maggiore di 4?', r: '$\\tfrac{1}{3}$', s: '5 e 6.' },
      { t: 'Un’urna ha 3 palline rosse e 7 blu. Probabilità di estrarre una rossa?', r: '$\\tfrac{3}{10}$' },
      { t: 'Nella stessa urna, probabilità di **non** estrarre una rossa?', r: '$\\tfrac{7}{10}$', s: '$1 - \\tfrac{3}{10}$.' },
      { t: 'Probabilità di estrarre un asso da un mazzo di 40 carte.', r: '$\\tfrac{1}{10}$', s: '4 assi su 40.' },
      { t: 'Probabilità di ottenere 7 con un dado normale.', r: '0: evento impossibile' },
      { t: 'Lanci due monete. Probabilità di due teste?', r: '$\\tfrac{1}{4}$', s: 'TT, TC, CT, CC.' },
      { t: 'Lanci due dadi. Probabilità che la somma sia 7?', r: '$\\tfrac{1}{6}$', s: '6 coppie su 36: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1).' },
      { t: 'Scrivi come percentuale la probabilità $\\tfrac{3}{20}$.', r: '15%' },
    ],
    problemi: [
      { t: 'A una lotteria ci sono 500 biglietti e ne compri 4. Probabilità di vincere il primo premio?', r: '$\\tfrac{4}{500} = \\tfrac{1}{125}$ (0,8%)' },
      { t: 'In una classe 12 ragazze e 13 ragazzi. Si sorteggia un rappresentante. Probabilità che sia una ragazza?', r: '$\\tfrac{12}{25}$ (48%)' },
      { t: 'Hai già ottenuto testa 5 volte di fila con una moneta regolare. Probabilità di testa al sesto lancio?', r: '$\\tfrac{1}{2}$', s: 'La moneta non ha memoria: ogni lancio è indipendente.' },
    ],
  },
  en: {
    esercizi: [
      { t: 'You roll a dice. Probability of getting 4?', r: '$\\tfrac{1}{6}$' },
      { t: 'You roll a dice. Probability of an even number?', r: '$\\tfrac{1}{2}$', s: '2, 4, 6: three outcomes out of six.' },
      { t: 'You roll a dice. Probability of a number greater than 4?', r: '$\\tfrac{1}{3}$', s: '5 and 6.' },
      { t: 'A bag has 3 red balls and 7 blue. Probability of picking a red one?', r: '$\\tfrac{3}{10}$' },
      { t: 'In the same bag, probability of **not** picking a red one?', r: '$\\tfrac{7}{10}$', s: '$1 - \\tfrac{3}{10}$.' },
      { t: 'Probability of drawing an ace from a 40-card Italian deck.', r: '$\\tfrac{1}{10}$', s: '4 aces out of 40.' },
      { t: 'Probability of getting 7 with an ordinary dice.', r: '0: impossible event' },
      { t: 'You toss two coins. Probability of two heads?', r: '$\\tfrac{1}{4}$', s: 'HH, HT, TH, TT.' },
      { t: 'You roll two dice. Probability that the total is 7?', r: '$\\tfrac{1}{6}$', s: '6 pairs out of 36: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1).' },
      { t: 'Write the probability $\\tfrac{3}{20}$ as a percentage.', r: '15%' },
    ],
    problemi: [
      { t: 'A raffle has 500 tickets and you buy 4. Probability of winning first prize?', r: '$\\tfrac{4}{500} = \\tfrac{1}{125}$ (0.8%)' },
      { t: 'A class has 12 girls and 13 boys. A representative is drawn at random. Probability that it is a girl?', r: '$\\tfrac{12}{25}$ (48%)' },
      { t: 'You’ve already got heads 5 times in a row with a fair coin. Probability of heads on the sixth toss?', r: '$\\tfrac{1}{2}$', s: 'The coin has no memory: each toss is independent.' },
    ],
  },
} satisfies Scheda;
