import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: 'Scomponi in fattori primi **60**.', r: '$2^2 \\cdot 3 \\cdot 5$' },
      { t: 'Scomponi in fattori primi **84**.', r: '$2^2 \\cdot 3 \\cdot 7$' },
      { t: 'Calcola MCD(12, 18).', r: '6', s: '$12 = 2^2 \\cdot 3$, $18 = 2 \\cdot 3^2$: fattori comuni col minimo esponente, $2 \\cdot 3$.' },
      { t: 'Calcola mcm(12, 18).', r: '36', s: 'Tutti i fattori col massimo esponente: $2^2 \\cdot 3^2$.' },
      { t: 'Calcola MCD(45, 75).', r: '15' },
      { t: 'Calcola mcm(8, 14).', r: '56', s: '$2^3 \\cdot 7$.' },
      { t: 'Calcola MCD(9, 16). Che cosa noti?', r: '1: sono primi fra loro', s: 'Non hanno fattori primi in comune.' },
      { t: 'Calcola mcm(4, 6, 10).', r: '60', s: '$2^2 \\cdot 3 \\cdot 5$.' },
      { t: 'Verifica su 12 e 18 che MCD × mcm = prodotto dei due numeri.', r: '$6 \\times 36 = 216 = 12 \\times 18$' },
      { t: 'Vero o falso: il mcm di due numeri è sempre maggiore o uguale al più grande dei due.', r: 'Vero', s: 'Deve esserne un multiplo.' },
    ],
    problemi: [
      { t: 'Hai 24 cioccolatini e 36 caramelle. Vuoi fare sacchetti tutti uguali, usando tutto. Quanti sacchetti al massimo? Cosa c’è in ognuno?', r: '12 sacchetti: 2 cioccolatini e 3 caramelle', s: 'MCD(24, 36) = 12.' },
      { t: 'Un autobus passa ogni 12 minuti, un tram ogni 20. Sono partiti insieme alle 8:00. Quando ripartono di nuovo insieme?', r: 'alle 9:00', s: 'mcm(12, 20) = 60 minuti.' },
      { t: 'Un pavimento di 180 cm × 240 cm va coperto con piastrelle quadrate tutte uguali, le più grandi possibile, senza tagliarle. Che lato hanno e quante ne servono?', r: 'lato 60 cm, 12 piastrelle', s: 'MCD(180, 240) = 60; $3 \\times 4 = 12$.' },
    ],
  },
  en: {
    esercizi: [
      { t: 'Write **60** as a product of prime factors.', r: '$2^2 \\cdot 3 \\cdot 5$' },
      { t: 'Write **84** as a product of prime factors.', r: '$2^2 \\cdot 3 \\cdot 7$' },
      { t: 'Find HCF(12, 18).', r: '6', s: '$12 = 2^2 \\cdot 3$, $18 = 2 \\cdot 3^2$: common factors with the lowest power, $2 \\cdot 3$.' },
      { t: 'Find LCM(12, 18).', r: '36', s: 'Every factor with the highest power: $2^2 \\cdot 3^2$.' },
      { t: 'Find HCF(45, 75).', r: '15' },
      { t: 'Find LCM(8, 14).', r: '56', s: '$2^3 \\cdot 7$.' },
      { t: 'Find HCF(9, 16). What do you notice?', r: '1: they are coprime', s: 'They share no prime factors.' },
      { t: 'Find LCM(4, 6, 10).', r: '60', s: '$2^2 \\cdot 3 \\cdot 5$.' },
      { t: 'Check with 12 and 18 that HCF × LCM = the product of the two numbers.', r: '$6 \\times 36 = 216 = 12 \\times 18$' },
      { t: 'True or false: the LCM of two numbers is always greater than or equal to the larger of the two.', r: 'True', s: 'It has to be a multiple of it.' },
    ],
    problemi: [
      { t: 'You have 24 chocolates and 36 sweets. You want identical bags, using everything. What is the largest number of bags? What goes in each?', r: '12 bags: 2 chocolates and 3 sweets', s: 'HCF(24, 36) = 12.' },
      { t: 'A bus comes every 12 minutes, a tram every 20. They left together at 8:00. When do they next leave together?', r: 'at 9:00', s: 'LCM(12, 20) = 60 minutes.' },
      { t: 'A 180 cm × 240 cm floor must be covered with identical square tiles, as large as possible, without cutting them. What is their side and how many are needed?', r: 'side 60 cm, 12 tiles', s: 'HCF(180, 240) = 60; $3 \\times 4 = 12$.' },
    ],
  },
} satisfies Scheda;
