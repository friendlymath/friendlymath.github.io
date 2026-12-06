import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: 'Calcola il rapporto fra 12 e 18, ridotto ai minimi termini.', r: '$\\tfrac{2}{3}$' },
      { t: 'È una proporzione $4 : 6 = 10 : 15$?', r: 'Sì', s: 'Medi $6 \\cdot 10 = 60$, estremi $4 \\cdot 15 = 60$.' },
      { t: 'È una proporzione $3 : 7 = 9 : 20$?', r: 'No', s: '$7 \\cdot 9 = 63 \\ne 60 = 3 \\cdot 20$.' },
      { t: 'Trova $x$: $5 : 8 = 15 : x$.', r: '24' },
      { t: 'Trova $x$: $x : 12 = 3 : 4$.', r: '9' },
      { t: 'Trova $x$: $6 : x = x : 24$.', r: '12', s: '$x^2 = 144$ (medio proporzionale).' },
      { t: 'Trova $x$: $2{,}5 : 10 = x : 6$.', r: '1,5' },
      { t: 'Su una mappa in scala 1 : 50 000, 4 cm quanti km sono?', r: '2 km', s: '$4 \\times 50\\,000 = 200\\,000$ cm.' },
      { t: 'Dividi 120 in due parti proporzionali a 3 e 5.', r: '45 e 75', s: '120 : 8 = 15 per parte.' },
      { t: 'Vero o falso: se raddoppi i quaderni comprati, raddoppia la spesa.', r: 'Vero', s: 'Grandezze direttamente proporzionali.' },
    ],
    problemi: [
      { t: 'Per 4 persone servono 300 g di pasta. Quanti grammi per 6 persone?', r: '450 g', s: '$4 : 300 = 6 : x$.' },
      { t: 'In un’auto si consumano 5 litri ogni 80 km. Quanti litri per 200 km?', r: '12,5 litri' },
      { t: '3 imbianchini dipingono una casa in 8 giorni. Quanti giorni impiegano 6 imbianchini allo stesso ritmo?', r: '4 giorni', s: 'Proporzionalità inversa: il doppio delle persone, la metà del tempo.' },
    ],
  },
  en: {
    esercizi: [
      { t: 'Find the ratio of 12 to 18, in lowest terms.', r: '$\\tfrac{2}{3}$' },
      { t: 'Is $4 : 6 = 10 : 15$ a proportion?', r: 'Yes', s: 'Means $6 \\cdot 10 = 60$, extremes $4 \\cdot 15 = 60$.' },
      { t: 'Is $3 : 7 = 9 : 20$ a proportion?', r: 'No', s: '$7 \\cdot 9 = 63 \\ne 60 = 3 \\cdot 20$.' },
      { t: 'Find $x$: $5 : 8 = 15 : x$.', r: '24' },
      { t: 'Find $x$: $x : 12 = 3 : 4$.', r: '9' },
      { t: 'Find $x$: $6 : x = x : 24$.', r: '12', s: '$x^2 = 144$ (mean proportional).' },
      { t: 'Find $x$: $2.5 : 10 = x : 6$.', r: '1.5' },
      { t: 'On a 1 : 50,000 scale map, how many km are 4 cm?', r: '2 km', s: '$4 \\times 50{,}000 = 200{,}000$ cm.' },
      { t: 'Split 120 into two parts in the ratio 3 : 5.', r: '45 and 75', s: '120 ÷ 8 = 15 per part.' },
      { t: 'True or false: if you buy twice as many exercise books, you spend twice as much.', r: 'True', s: 'Directly proportional quantities.' },
    ],
    problemi: [
      { t: '4 people need 300 g of pasta. How many grams for 6 people?', r: '450 g', s: '$4 : 300 = 6 : x$.' },
      { t: 'A car uses 5 litres every 80 km. How many litres for 200 km?', r: '12.5 litres' },
      { t: '3 painters paint a house in 8 days. How many days do 6 painters take at the same rate?', r: '4 days', s: 'Inverse proportion: twice the people, half the time.' },
    ],
  },
} satisfies Scheda;
