import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: 'Cateti 3 cm e 4 cm: quanto misura l’ipotenusa?', r: '5 cm' },
      { t: 'Cateti 6 m e 8 m: ipotenusa?', r: '10 m' },
      { t: 'Cateti 5 e 12: ipotenusa?', r: '13' },
      { t: 'Ipotenusa 17 cm, un cateto 8 cm: l’altro cateto?', r: '15 cm', s: '$\\sqrt{289 - 64} = \\sqrt{225}$.' },
      { t: 'Ipotenusa 25, un cateto 7: l’altro?', r: '24' },
      { t: 'Cateti 1 e 1: ipotenusa?', r: '$\\sqrt{2} \\approx 1{,}41$' },
      { t: 'Un triangolo con lati 9, 12, 15 è rettangolo?', r: 'Sì', s: '$81 + 144 = 225 = 15^2$.' },
      { t: 'Un triangolo con lati 4, 5, 7 è rettangolo?', r: 'No', s: '$16 + 25 = 41 \\ne 49$.' },
      { t: 'Diagonale di un rettangolo 8 cm × 15 cm.', r: '17 cm' },
      { t: 'Diagonale di un quadrato di lato 10 cm.', r: '$10\\sqrt{2} \\approx 14{,}14$ cm' },
    ],
    problemi: [
      { t: 'Una scala lunga 5 m è appoggiata a un muro con il piede a 1,4 m dal muro. A che altezza arriva?', r: '4,8 m', s: '$\\sqrt{25 - 1{,}96} = \\sqrt{23{,}04}$.' },
      { t: 'Un televisore «da 50 pollici» ha diagonale 50″ e base 40″. Quanto è alto lo schermo?', r: '30 pollici', s: '$\\sqrt{2500 - 1600} = 30$.' },
      { t: 'Per attraversare un parco rettangolare 60 m × 80 m prendi la diagonale invece di fare due lati. Quanti metri risparmi?', r: '40 m', s: 'Diagonale 100 m contro $60 + 80 = 140$ m.' },
    ],
  },
  en: {
    esercizi: [
      { t: 'Legs 3 cm and 4 cm: how long is the hypotenuse?', r: '5 cm' },
      { t: 'Legs 6 m and 8 m: hypotenuse?', r: '10 m' },
      { t: 'Legs 5 and 12: hypotenuse?', r: '13' },
      { t: 'Hypotenuse 17 cm, one leg 8 cm: the other leg?', r: '15 cm', s: '$\\sqrt{289 - 64} = \\sqrt{225}$.' },
      { t: 'Hypotenuse 25, one leg 7: the other?', r: '24' },
      { t: 'Legs 1 and 1: hypotenuse?', r: '$\\sqrt{2} \\approx 1.41$' },
      { t: 'Is a triangle with sides 9, 12, 15 right-angled?', r: 'Yes', s: '$81 + 144 = 225 = 15^2$.' },
      { t: 'Is a triangle with sides 4, 5, 7 right-angled?', r: 'No', s: '$16 + 25 = 41 \\ne 49$.' },
      { t: 'Diagonal of an 8 cm × 15 cm rectangle.', r: '17 cm' },
      { t: 'Diagonal of a square with side 10 cm.', r: '$10\\sqrt{2} \\approx 14.14$ cm' },
    ],
    problemi: [
      { t: 'A 5 m ladder leans against a wall with its foot 1.4 m from the wall. How high does it reach?', r: '4.8 m', s: '$\\sqrt{25 - 1.96} = \\sqrt{23.04}$.' },
      { t: 'A “50-inch” TV has a 50″ diagonal and a 40″ base. How tall is the screen?', r: '30 inches', s: '$\\sqrt{2500 - 1600} = 30$.' },
      { t: 'To cross a 60 m × 80 m rectangular park you take the diagonal instead of two sides. How many metres do you save?', r: '40 m', s: 'Diagonal 100 m against $60 + 80 = 140$ m.' },
    ],
  },
} satisfies Scheda;
