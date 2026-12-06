import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: 'Metti in ordine dal più piccolo: $-3$, $5$, $-7$, $0$, $2$.', r: '$-7 < -3 < 0 < 2 < 5$' },
      { t: 'Calcola $-4 + 9$.', r: '5' },
      { t: 'Calcola $3 - 8$.', r: '$-5$' },
      { t: 'Calcola $-6 - 5$.', r: '$-11$' },
      { t: 'Calcola $-7 - (-10)$.', r: '3', s: 'Togliere un debito è come aggiungere: $-7 + 10$.' },
      { t: 'Calcola $(-4) \\times 6$.', r: '$-24$' },
      { t: 'Calcola $(-5) \\times (-3)$.', r: '15', s: 'Meno per meno fa più.' },
      { t: 'Calcola $(-36) : (-9)$.', r: '4' },
      { t: 'Calcola $(-2)^3$ e $(-2)^4$.', r: '$-8$ e $16$', s: 'Esponente dispari: segno meno; pari: segno più.' },
      { t: 'Calcola $-3 + 2 \\times (-4) - (-6)$.', r: '$-5$', s: 'Prima il prodotto: $-3 - 8 + 6$.' },
    ],
    problemi: [
      { t: 'Alle 7 il termometro segna $-4$ °C, alle 14 segna $+9$ °C. Di quanti gradi è salita la temperatura?', r: '13 °C', s: '$9 - (-4) = 13$.' },
      { t: 'Un sub è a $-18$ m. Risale di 7 m, poi scende di 12 m. A che profondità si trova?', r: '$-23$ m', s: '$-18 + 7 - 12 = -23$.' },
      { t: 'Il conto di Marta è a $-35$ €. Riceve 50 € e poi paga 22 €. Quanto ha ora?', r: '$-7$ €', s: '$-35 + 50 - 22 = -7$: ancora in rosso.' },
    ],
  },
  en: {
    esercizi: [
      { t: 'Put in order from smallest: $-3$, $5$, $-7$, $0$, $2$.', r: '$-7 < -3 < 0 < 2 < 5$' },
      { t: 'Work out $-4 + 9$.', r: '5' },
      { t: 'Work out $3 - 8$.', r: '$-5$' },
      { t: 'Work out $-6 - 5$.', r: '$-11$' },
      { t: 'Work out $-7 - (-10)$.', r: '3', s: 'Taking away a debt is like adding: $-7 + 10$.' },
      { t: 'Work out $(-4) \\times 6$.', r: '$-24$' },
      { t: 'Work out $(-5) \\times (-3)$.', r: '15', s: 'Minus times minus gives plus.' },
      { t: 'Work out $(-36) \\div (-9)$.', r: '4' },
      { t: 'Work out $(-2)^3$ and $(-2)^4$.', r: '$-8$ and $16$', s: 'Odd power: minus sign; even: plus sign.' },
      { t: 'Work out $-3 + 2 \\times (-4) - (-6)$.', r: '$-5$', s: 'Product first: $-3 - 8 + 6$.' },
    ],
    problemi: [
      { t: 'At 7 am the thermometer reads $-4$ °C, at 2 pm $+9$ °C. By how many degrees has the temperature risen?', r: '13 °C', s: '$9 - (-4) = 13$.' },
      { t: 'A diver is at $-18$ m. She rises 7 m, then goes down 12 m. What depth is she at?', r: '$-23$ m', s: '$-18 + 7 - 12 = -23$.' },
      { t: 'Marta’s account is at $-$€35. She receives €50 and then pays €22. How much does she have now?', r: '$-$€7', s: '$-35 + 50 - 22 = -7$: still overdrawn.' },
    ],
  },
} satisfies Scheda;
