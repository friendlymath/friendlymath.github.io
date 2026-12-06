import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: 'Risolvi $x + 7 = 15$.', r: '$x = 8$' },
      { t: 'Risolvi $4x = 28$.', r: '$x = 7$' },
      { t: 'Risolvi $3x - 5 = 16$.', r: '$x = 7$', s: '$3x = 21$.' },
      { t: 'Risolvi $\\dfrac{x}{5} + 2 = 6$.', r: '$x = 20$' },
      { t: 'Risolvi $6x + 4 = 2x + 20$.', r: '$x = 4$', s: '$4x = 16$.' },
      { t: 'Risolvi $5(x - 2) = 3x + 4$.', r: '$x = 7$', s: '$5x - 10 = 3x + 4 \\Rightarrow 2x = 14$.' },
      { t: 'Risolvi $2(3 - x) = 4(x + 3)$.', r: '$x = -1$', s: '$6 - 2x = 4x + 12 \\Rightarrow -6x = 6$.' },
      { t: 'Risolvi $\\dfrac{x + 1}{3} = \\dfrac{x - 1}{2}$.', r: '$x = 5$', s: 'Moltiplica per 6: $2x + 2 = 3x - 3$.' },
      { t: 'Risolvi $3x + 2 = 3(x + 1)$. Che cosa succede?', r: 'Impossibile: nessuna soluzione', s: 'Si arriva a $2 = 3$.' },
      { t: 'Risolvi $2(x + 4) = 2x + 8$. Che cosa succede?', r: 'Indeterminata: ogni $x$ va bene', s: 'Si arriva a $8 = 8$.' },
    ],
    problemi: [
      { t: 'La somma di tre numeri consecutivi è 72. Quali sono?', r: '23, 24, 25', s: '$x + (x+1) + (x+2) = 72 \\Rightarrow 3x = 69$.' },
      { t: 'Anna ha 3 volte gli anni di suo figlio. Fra 12 anni ne avrà il doppio. Quanti anni hanno oggi?', r: 'figlio 12, Anna 36', s: '$3x + 12 = 2(x + 12) \\Rightarrow x = 12$.' },
      { t: 'Un noleggio bici costa 4 € fissi più 2,50 € l’ora. Hai speso 19 €. Per quante ore l’hai noleggiata?', r: '6 ore', s: '$4 + 2{,}5x = 19 \\Rightarrow x = 6$.' },
    ],
  },
  en: {
    esercizi: [
      { t: 'Solve $x + 7 = 15$.', r: '$x = 8$' },
      { t: 'Solve $4x = 28$.', r: '$x = 7$' },
      { t: 'Solve $3x - 5 = 16$.', r: '$x = 7$', s: '$3x = 21$.' },
      { t: 'Solve $\\dfrac{x}{5} + 2 = 6$.', r: '$x = 20$' },
      { t: 'Solve $6x + 4 = 2x + 20$.', r: '$x = 4$', s: '$4x = 16$.' },
      { t: 'Solve $5(x - 2) = 3x + 4$.', r: '$x = 7$', s: '$5x - 10 = 3x + 4 \\Rightarrow 2x = 14$.' },
      { t: 'Solve $2(3 - x) = 4(x + 3)$.', r: '$x = -1$', s: '$6 - 2x = 4x + 12 \\Rightarrow -6x = 6$.' },
      { t: 'Solve $\\dfrac{x + 1}{3} = \\dfrac{x - 1}{2}$.', r: '$x = 5$', s: 'Multiply by 6: $2x + 2 = 3x - 3$.' },
      { t: 'Solve $3x + 2 = 3(x + 1)$. What happens?', r: 'Impossible: no solution', s: 'You end up with $2 = 3$.' },
      { t: 'Solve $2(x + 4) = 2x + 8$. What happens?', r: 'Identity: every $x$ works', s: 'You end up with $8 = 8$.' },
    ],
    problemi: [
      { t: 'Three consecutive numbers add up to 72. What are they?', r: '23, 24, 25', s: '$x + (x+1) + (x+2) = 72 \\Rightarrow 3x = 69$.' },
      { t: 'Anna is 3 times as old as her son. In 12 years she will be twice his age. How old are they today?', r: 'son 12, Anna 36', s: '$3x + 12 = 2(x + 12) \\Rightarrow x = 12$.' },
      { t: 'Bike hire costs €4 fixed plus €2.50 an hour. You spent €19. For how many hours did you hire it?', r: '6 hours', s: '$4 + 2.5x = 19 \\Rightarrow x = 6$.' },
    ],
  },
} satisfies Scheda;
