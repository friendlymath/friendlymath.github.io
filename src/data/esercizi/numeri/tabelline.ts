import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: 'Calcola $7 \\times 8$.', r: '56' },
      { t: 'Calcola $6 \\times 9$.', r: '54', s: 'Trucco del 9: $6 \\times 10 - 6 = 54$.' },
      { t: 'Completa: $4 \\times \\_\\_ = 36$.', r: '9', s: 'Quale numero nella tabellina del 4 dà 36?' },
      { t: 'Calcola $12 \\times 5$ usando $10 \\times 5$ e $2 \\times 5$.', r: '60', s: '$50 + 10 = 60$ (proprietà distributiva).' },
      { t: 'Vero o falso: $3 \\times 8 = 8 \\times 3$.', r: 'Vero', s: 'Proprietà commutativa: lo schieramento 3 per 8 girato diventa 8 per 3.' },
      { t: 'Calcola $9 \\times 9$.', r: '81' },
      { t: 'Quale prodotto della tabellina del 7 è più vicino a 50?', r: '49 = 7 × 7', s: '$7 \\times 7 = 49$, $7 \\times 8 = 56$.' },
      { t: 'Scrivi tutti i modi di ottenere 24 come prodotto di due numeri da 1 a 10.', r: '3 × 8, 4 × 6 (e girati)', s: 'Anche $8 \\times 3$ e $6 \\times 4$; $2 \\times 12$ esce dalle tabelline fino a 10.' },
      { t: 'Calcola $8 \\times 6 + 8 \\times 4$ senza fare due moltiplicazioni.', r: '80', s: '$8 \\times (6 + 4) = 8 \\times 10$.' },
      { t: 'Raddoppia la tabellina del 3: quanto fa $6 \\times 7$ sapendo che $3 \\times 7 = 21$?', r: '42', s: '6 è il doppio di 3, quindi il risultato raddoppia.' },
    ],
    problemi: [
      { t: 'Un cinema ha 8 file da 9 poltrone. Sono occupate 65 poltrone. Quante sono libere?', r: '7', s: '$8 \\times 9 = 72$, $72 - 65 = 7$.' },
      { t: 'Le uova si vendono in confezioni da 6. Ne servono 40 per una festa. Quante confezioni compri, e quante uova avanzano?', r: '7 confezioni, avanzano 2 uova', s: '$6 \\times 6 = 36$ non basta, $6 \\times 7 = 42$: avanzano $42 - 40 = 2$.' },
      { t: 'Una piastrella quadrata è formata da 7 file di 7 tessere. Quante tessere servono per 3 piastrelle?', r: '147', s: '$7 \\times 7 = 49$, $49 \\times 3 = 147$.' },
    ],
  },
  en: {
    esercizi: [
      { t: 'Work out $7 \\times 8$.', r: '56' },
      { t: 'Work out $6 \\times 9$.', r: '54', s: 'Nines trick: $6 \\times 10 - 6 = 54$.' },
      { t: 'Fill in: $4 \\times \\_\\_ = 36$.', r: '9', s: 'Which number in the 4 times table gives 36?' },
      { t: 'Work out $12 \\times 5$ using $10 \\times 5$ and $2 \\times 5$.', r: '60', s: '$50 + 10 = 60$ (distributive property).' },
      { t: 'True or false: $3 \\times 8 = 8 \\times 3$.', r: 'True', s: 'Commutative property: a 3-by-8 array turned round becomes 8 by 3.' },
      { t: 'Work out $9 \\times 9$.', r: '81' },
      { t: 'Which product in the 7 times table is closest to 50?', r: '49 = 7 × 7', s: '$7 \\times 7 = 49$, $7 \\times 8 = 56$.' },
      { t: 'Write every way of getting 24 as a product of two numbers from 1 to 10.', r: '3 × 8, 4 × 6 (and reversed)', s: 'Also $8 \\times 3$ and $6 \\times 4$; $2 \\times 12$ goes beyond the tables up to 10.' },
      { t: 'Work out $8 \\times 6 + 8 \\times 4$ without doing two multiplications.', r: '80', s: '$8 \\times (6 + 4) = 8 \\times 10$.' },
      { t: 'Double the 3 times table: what is $6 \\times 7$, knowing that $3 \\times 7 = 21$?', r: '42', s: '6 is double 3, so the result doubles.' },
    ],
    problemi: [
      { t: 'A cinema has 8 rows of 9 seats. 65 seats are taken. How many are free?', r: '7', s: '$8 \\times 9 = 72$, $72 - 65 = 7$.' },
      { t: 'Eggs are sold in boxes of 6. A party needs 40. How many boxes do you buy, and how many eggs are left over?', r: '7 boxes, 2 eggs left over', s: '$6 \\times 6 = 36$ is not enough, $6 \\times 7 = 42$: $42 - 40 = 2$ left over.' },
      { t: 'A square tile is made of 7 rows of 7 pieces. How many pieces do 3 tiles need?', r: '147', s: '$7 \\times 7 = 49$, $49 \\times 3 = 147$.' },
    ],
  },
} satisfies Scheda;
