import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: 'Calcola il 10% di 340.', r: '34' },
      { t: 'Calcola il 25% di 80.', r: '20', s: '25% = un quarto.' },
      { t: 'Calcola il 15% di 60.', r: '9', s: '10% = 6, 5% = 3.' },
      { t: 'Scrivi 0,35 come percentuale.', r: '35%' },
      { t: 'Scrivi $\\tfrac{3}{5}$ come percentuale.', r: '60%', s: '$\\tfrac{3}{5} = \\tfrac{60}{100}$.' },
      { t: 'Che percentuale è 18 su 72?', r: '25%', s: '$18 : 72 = 0{,}25$.' },
      { t: 'Il 20% di un numero è 14. Qual è il numero?', r: '70', s: '1% = 0,7; 100% = 70.' },
      { t: 'Un prezzo di 50 € aumenta del 12%. Nuovo prezzo?', r: '56 €', s: '$50 \\times 1{,}12$.' },
      { t: 'Un prezzo di 120 € cala del 30%. Nuovo prezzo?', r: '84 €', s: '$120 \\times 0{,}70$.' },
      { t: 'Vero o falso: aumentare del 10% e poi diminuire del 10% riporta al prezzo iniziale.', r: 'Falso', s: '$100 \\to 110 \\to 99$: il secondo 10% è calcolato su una base più grande.' },
    ],
    problemi: [
      { t: 'Una felpa costa 45 € ed è scontata del 20%. Quanto paghi?', r: '36 €', s: 'Sconto 9 €.' },
      { t: 'In un sondaggio 240 ragazzi su 400 preferiscono la montagna al mare. Che percentuale?', r: '60%', s: '$240 : 400 = 0{,}6$.' },
      { t: 'Un telefono, dopo uno sconto del 25%, costa 225 €. Quanto costava prima?', r: '300 €', s: '225 € è il 75% del prezzo: $225 : 0{,}75 = 300$.' },
    ],
  },
  en: {
    esercizi: [
      { t: 'Find 10% of 340.', r: '34' },
      { t: 'Find 25% of 80.', r: '20', s: '25% = a quarter.' },
      { t: 'Find 15% of 60.', r: '9', s: '10% = 6, 5% = 3.' },
      { t: 'Write 0.35 as a percentage.', r: '35%' },
      { t: 'Write $\\tfrac{3}{5}$ as a percentage.', r: '60%', s: '$\\tfrac{3}{5} = \\tfrac{60}{100}$.' },
      { t: 'What percentage is 18 out of 72?', r: '25%', s: '$18 \\div 72 = 0.25$.' },
      { t: '20% of a number is 14. What is the number?', r: '70', s: '1% = 0.7; 100% = 70.' },
      { t: 'A price of €50 goes up by 12%. New price?', r: '€56', s: '$50 \\times 1.12$.' },
      { t: 'A price of €120 goes down by 30%. New price?', r: '€84', s: '$120 \\times 0.70$.' },
      { t: 'True or false: increasing by 10% and then decreasing by 10% brings you back to the starting price.', r: 'False', s: '$100 \\to 110 \\to 99$: the second 10% is taken of a larger amount.' },
    ],
    problemi: [
      { t: 'A sweatshirt costs €45 and has a 20% discount. How much do you pay?', r: '€36', s: 'Discount €9.' },
      { t: 'In a survey, 240 young people out of 400 prefer the mountains to the sea. What percentage?', r: '60%', s: '$240 \\div 400 = 0.6$.' },
      { t: 'After a 25% discount, a phone costs €225. How much did it cost before?', r: '€300', s: '€225 is 75% of the price: $225 \\div 0.75 = 300$.' },
    ],
  },
} satisfies Scheda;
