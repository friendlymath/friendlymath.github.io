import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: 'Nel numero **3,47**, quanto vale la cifra 4?', r: '4 decimi (0,4)' },
      { t: 'Scrivi come numero decimale: 7 unità, 0 decimi, 5 centesimi.', r: '7,05' },
      { t: 'Qual è il più grande fra 0,8 e 0,75?', r: '0,8', s: 'Scrivi 0,8 come 0,80: 80 centesimi contro 75.' },
      { t: 'Metti in ordine dal più piccolo: 2,3; 2,03; 2,33; 2,303.', r: '2,03 < 2,3 < 2,303 < 2,33', s: 'Allinea le cifre: 2,030; 2,300; 2,303; 2,330.' },
      { t: 'Calcola $4{,}6 + 2{,}75$.', r: '7,35', s: 'Incolonna le virgole: 4,60 + 2,75.' },
      { t: 'Calcola $10 - 3{,}48$.', r: '6,52' },
      { t: 'Calcola $2{,}5 \\times 10$ e $2{,}5 \\times 100$.', r: '25 e 250', s: 'Moltiplicare per 10 sposta la virgola di un posto a destra.' },
      { t: 'Calcola $36{,}8 : 10$.', r: '3,68' },
      { t: 'Trasforma in decimale la frazione $\\tfrac{3}{4}$.', r: '0,75', s: '$3 : 4 = 0{,}75$.' },
      { t: 'Arrotonda **5,968** ai decimi.', r: '6,0', s: 'La cifra dei centesimi è 6: 5,9 diventa 6,0.' },
    ],
    problemi: [
      { t: 'Compri un quaderno da 2,35 € e una penna da 1,80 €. Paghi con 5 €. Quanto resto ricevi?', r: '0,85 €', s: '$2{,}35 + 1{,}80 = 4{,}15$; $5 - 4{,}15 = 0{,}85$.' },
      { t: 'Un salto in lungo misura 3,48 m, il successivo 3,5 m. Di quanto è più lungo il secondo?', r: '0,02 m (2 cm)', s: '$3{,}50 - 3{,}48 = 0{,}02$.' },
      { t: 'Una bottiglia contiene 1,5 litri. Quanti litri ci sono in una confezione da 6 bottiglie?', r: '9 litri', s: '$1{,}5 \\times 6 = 9$.' },
    ],
  },
  en: {
    esercizi: [
      { t: 'In the number **3.47**, what is the digit 4 worth?', r: '4 tenths (0.4)' },
      { t: 'Write as a decimal: 7 ones, 0 tenths, 5 hundredths.', r: '7.05' },
      { t: 'Which is larger, 0.8 or 0.75?', r: '0.8', s: 'Write 0.8 as 0.80: 80 hundredths against 75.' },
      { t: 'Put in order from smallest: 2.3; 2.03; 2.33; 2.303.', r: '2.03 < 2.3 < 2.303 < 2.33', s: 'Line up the digits: 2.030; 2.300; 2.303; 2.330.' },
      { t: 'Work out $4.6 + 2.75$.', r: '7.35', s: 'Line up the decimal points: 4.60 + 2.75.' },
      { t: 'Work out $10 - 3.48$.', r: '6.52' },
      { t: 'Work out $2.5 \\times 10$ and $2.5 \\times 100$.', r: '25 and 250', s: 'Multiplying by 10 moves the digits one place to the left.' },
      { t: 'Work out $36.8 \\div 10$.', r: '3.68' },
      { t: 'Write the fraction $\\tfrac{3}{4}$ as a decimal.', r: '0.75', s: '$3 \\div 4 = 0.75$.' },
      { t: 'Round **5.968** to the nearest tenth.', r: '6.0', s: 'The hundredths digit is 6: 5.9 becomes 6.0.' },
    ],
    problemi: [
      { t: 'You buy an exercise book for €2.35 and a pen for €1.80. You pay with €5. How much change do you get?', r: '€0.85', s: '$2.35 + 1.80 = 4.15$; $5 - 4.15 = 0.85$.' },
      { t: 'A long jump measures 3.48 m, the next one 3.5 m. How much longer is the second?', r: '0.02 m (2 cm)', s: '$3.50 - 3.48 = 0.02$.' },
      { t: 'A bottle holds 1.5 litres. How many litres are in a pack of 6 bottles?', r: '9 litres', s: '$1.5 \\times 6 = 9$.' },
    ],
  },
} satisfies Scheda;
