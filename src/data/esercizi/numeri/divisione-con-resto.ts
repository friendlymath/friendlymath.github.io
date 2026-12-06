import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: 'Calcola $29 : 4$ con il resto.', r: 'quoziente 7, resto 1', s: '$4 \\times 7 = 28$, $29 - 28 = 1$.' },
      { t: 'Calcola $50 : 6$ con il resto.', r: 'quoziente 8, resto 2', s: '$6 \\times 8 = 48$.' },
      { t: 'Calcola $63 : 9$. C’è resto?', r: '7, resto 0', s: 'La divisione è esatta: 63 è multiplo di 9.' },
      { t: 'Calcola $100 : 7$ con il resto.', r: 'quoziente 14, resto 2', s: '$7 \\times 14 = 98$.' },
      { t: 'Verifica: in $38 : 5 = 7$ resto $3$, quanto fa $5 \\times 7 + 3$?', r: '38', s: 'Divisore × quoziente + resto = dividendo: la divisione è giusta.' },
      { t: 'Trova l’errore: «$45 : 6 = 6$ resto $9$».', r: 'Il resto 9 è più grande del divisore: giusto è 7 resto 3', s: 'Il resto deve essere sempre minore del divisore.' },
      { t: 'Dividendo una quantità per 5, quali resti sono possibili?', r: '0, 1, 2, 3, 4' },
      { t: 'Quale numero, diviso per 8, dà quoziente 6 e resto 5?', r: '53', s: '$8 \\times 6 + 5 = 53$.' },
      { t: 'Calcola $125 : 10$ con il resto.', r: 'quoziente 12, resto 5', s: 'Dividere per 10: le decine sono il quoziente, le unità il resto.' },
      { t: 'Oggi è martedì. Che giorno sarà fra 23 giorni?', r: 'giovedì', s: '$23 : 7 = 3$ resto 2: due giorni dopo martedì.' },
    ],
    problemi: [
      { t: 'In gita vanno 52 bambini. Ogni pulmino porta 9 persone. Quanti pulmini servono?', r: '6 pulmini', s: '$52 : 9 = 5$ resto 7: i 7 rimasti hanno bisogno di un sesto pulmino.' },
      { t: 'Si dividono 75 figurine fra 4 amici in parti uguali. Quante ne ha ognuno, e quante restano nel mazzo?', r: '18 a testa, ne restano 3', s: '$4 \\times 18 = 72$, $75 - 72 = 3$.' },
      { t: 'Un nastro di 230 cm viene tagliato in pezzi da 25 cm. Quanti pezzi interi si ottengono e quanto avanza?', r: '9 pezzi, avanzano 5 cm', s: '$25 \\times 9 = 225$.' },
    ],
  },
  en: {
    esercizi: [
      { t: 'Work out $29 \\div 4$ with remainder.', r: 'quotient 7, remainder 1', s: '$4 \\times 7 = 28$, $29 - 28 = 1$.' },
      { t: 'Work out $50 \\div 6$ with remainder.', r: 'quotient 8, remainder 2', s: '$6 \\times 8 = 48$.' },
      { t: 'Work out $63 \\div 9$. Is there a remainder?', r: '7, remainder 0', s: 'The division is exact: 63 is a multiple of 9.' },
      { t: 'Work out $100 \\div 7$ with remainder.', r: 'quotient 14, remainder 2', s: '$7 \\times 14 = 98$.' },
      { t: 'Check: in $38 \\div 5 = 7$ remainder $3$, what is $5 \\times 7 + 3$?', r: '38', s: 'Divisor × quotient + remainder = dividend: the division is right.' },
      { t: 'Find the mistake: “$45 \\div 6 = 6$ remainder $9$”.', r: 'The remainder 9 is bigger than the divisor: it should be 7 remainder 3', s: 'The remainder must always be smaller than the divisor.' },
      { t: 'When dividing a quantity by 5, which remainders are possible?', r: '0, 1, 2, 3, 4' },
      { t: 'Which number, divided by 8, gives quotient 6 and remainder 5?', r: '53', s: '$8 \\times 6 + 5 = 53$.' },
      { t: 'Work out $125 \\div 10$ with remainder.', r: 'quotient 12, remainder 5', s: 'Dividing by 10: the tens are the quotient, the ones the remainder.' },
      { t: 'Today is Tuesday. What day will it be in 23 days?', r: 'Thursday', s: '$23 \\div 7 = 3$ remainder 2: two days after Tuesday.' },
    ],
    problemi: [
      { t: '52 children go on a trip. Each minibus carries 9 people. How many minibuses are needed?', r: '6 minibuses', s: '$52 \\div 9 = 5$ remainder 7: the 7 left over need a sixth minibus.' },
      { t: '75 stickers are shared equally among 4 friends. How many does each get, and how many are left in the pile?', r: '18 each, 3 left', s: '$4 \\times 18 = 72$, $75 - 72 = 3$.' },
      { t: 'A 230 cm ribbon is cut into 25 cm pieces. How many whole pieces do you get and how much is left?', r: '9 pieces, 5 cm left', s: '$25 \\times 9 = 225$.' },
    ],
  },
} satisfies Scheda;
