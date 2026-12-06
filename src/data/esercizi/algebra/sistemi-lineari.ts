import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: 'Risolvi: $x + y = 10$, $x - y = 4$.', r: '$x = 7$, $y = 3$', s: 'Somma membro a membro: $2x = 14$.' },
      { t: 'Risolvi per sostituzione: $y = 2x$, $x + y = 12$.', r: '$x = 4$, $y = 8$' },
      { t: 'Risolvi: $2x + y = 11$, $x - y = 1$.', r: '$x = 4$, $y = 3$' },
      { t: 'Risolvi: $3x + 2y = 16$, $x + 2y = 8$.', r: '$x = 4$, $y = 2$', s: 'Sottrai: $2x = 8$.' },
      { t: 'Risolvi: $x = y + 3$, $2x + 3y = 21$.', r: '$x = 6$, $y = 3$', s: '$2y + 6 + 3y = 21$.' },
      { t: 'Risolvi: $4x - y = 7$, $2x + 3y = 7$.', r: '$x = 2$, $y = 1$' },
      { t: 'Risolvi: $x + y = 5$, $2x + 2y = 7$. Che cosa succede?', r: 'Impossibile', s: 'Il primo dice $2x + 2y = 10$: rette parallele.' },
      { t: 'Risolvi: $x - 2y = 3$, $2x - 4y = 6$. Che cosa succede?', r: 'Indeterminato: infinite soluzioni', s: 'È la stessa equazione moltiplicata per 2: rette coincidenti.' },
      { t: 'Il punto $(2, 5)$ è soluzione di $3x - y = 1$ e $x + y = 7$?', r: 'Sì', s: '$6 - 5 = 1$ e $2 + 5 = 7$.' },
      { t: 'Dove si incontrano le rette $y = x + 1$ e $y = -x + 5$?', r: 'nel punto $(2, 3)$' },
    ],
    problemi: [
      { t: '2 panini e 1 succo costano 7 €; 1 panino e 2 succhi costano 6,50 €. Quanto costa un panino?', r: '2,50 € (il succo 2 €)', s: '$2p + s = 7$, $p + 2s = 6{,}5$.' },
      { t: 'In un cortile ci sono galline e conigli: 20 teste e 56 zampe. Quanti conigli?', r: '8 conigli (e 12 galline)', s: '$g + c = 20$, $2g + 4c = 56$.' },
      { t: 'La palestra A costa 30 € d’iscrizione più 4 € a ingresso, la B 10 € più 6 € a ingresso. Dopo quanti ingressi spendi uguale?', r: '10 ingressi (70 €)', s: '$30 + 4n = 10 + 6n$.' },
    ],
  },
  en: {
    esercizi: [
      { t: 'Solve: $x + y = 10$, $x - y = 4$.', r: '$x = 7$, $y = 3$', s: 'Add the equations: $2x = 14$.' },
      { t: 'Solve by substitution: $y = 2x$, $x + y = 12$.', r: '$x = 4$, $y = 8$' },
      { t: 'Solve: $2x + y = 11$, $x - y = 1$.', r: '$x = 4$, $y = 3$' },
      { t: 'Solve: $3x + 2y = 16$, $x + 2y = 8$.', r: '$x = 4$, $y = 2$', s: 'Subtract: $2x = 8$.' },
      { t: 'Solve: $x = y + 3$, $2x + 3y = 21$.', r: '$x = 6$, $y = 3$', s: '$2y + 6 + 3y = 21$.' },
      { t: 'Solve: $4x - y = 7$, $2x + 3y = 7$.', r: '$x = 2$, $y = 1$' },
      { t: 'Solve: $x + y = 5$, $2x + 2y = 7$. What happens?', r: 'No solution', s: 'The first says $2x + 2y = 10$: parallel lines.' },
      { t: 'Solve: $x - 2y = 3$, $2x - 4y = 6$. What happens?', r: 'Infinitely many solutions', s: 'It is the same equation times 2: coinciding lines.' },
      { t: 'Is the point $(2, 5)$ a solution of $3x - y = 1$ and $x + y = 7$?', r: 'Yes', s: '$6 - 5 = 1$ and $2 + 5 = 7$.' },
      { t: 'Where do the lines $y = x + 1$ and $y = -x + 5$ meet?', r: 'at the point $(2, 3)$' },
    ],
    problemi: [
      { t: '2 sandwiches and 1 juice cost €7; 1 sandwich and 2 juices cost €6.50. How much is a sandwich?', r: '€2.50 (the juice €2)', s: '$2p + s = 7$, $p + 2s = 6.5$.' },
      { t: 'A yard has hens and rabbits: 20 heads and 56 legs. How many rabbits?', r: '8 rabbits (and 12 hens)', s: '$h + r = 20$, $2h + 4r = 56$.' },
      { t: 'Gym A costs €30 to join plus €4 a visit, gym B €10 plus €6 a visit. After how many visits do you spend the same?', r: '10 visits (€70)', s: '$30 + 4n = 10 + 6n$.' },
    ],
  },
} satisfies Scheda;
