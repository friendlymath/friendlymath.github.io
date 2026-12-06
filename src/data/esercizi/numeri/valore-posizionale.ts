import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: 'Nel numero **4 725**, quanto vale la cifra 7?', r: '700 (7 centinaia)', s: 'Il 7 è al posto delle centinaia: $7 \\times 100 = 700$.' },
      { t: 'Scrivi in cifre: tre migliaia, zero centinaia, cinque decine e due unità.', r: '3 052', s: 'Lo zero tiene il posto delle centinaia vuote.' },
      { t: 'Scomponi **6 408** in migliaia, centinaia, decine e unità.', r: '6 k + 4 h + 0 da + 8 u', s: '$6000 + 400 + 8 = 6408$.' },
      { t: 'Qual è il numero più grande che puoi scrivere con le cifre 3, 9, 1 e 6, usandole una volta sola?', r: '9 631', s: 'Metti la cifra più grande al posto che vale di più.' },
      { t: 'E il più piccolo con le stesse cifre?', r: '1 369' },
      { t: 'Metti in ordine dal più piccolo: 2 091, 2 910, 2 019, 2 109.', r: '2 019 < 2 091 < 2 109 < 2 910', s: 'Stesse migliaia: confronta le centinaia, poi le decine.' },
      { t: 'Aggiungi 1 decina a **3 495**.', r: '3 505', s: '9 decine + 1 decina = 10 decine = 1 centinaio in più: 3 400 + 100 + 5.' },
      { t: 'Quante decine ci sono in tutto in **580**?', r: '58 decine', s: '$580 : 10 = 58$.' },
      { t: 'Arrotonda **7 463** alle centinaia.', r: '7 500', s: 'La cifra delle decine è 6 (≥ 5): si arrotonda per eccesso.' },
      { t: 'Vero o falso: in **5 055** i due 5 esterni valgono lo stesso.', r: 'Falso', s: 'Quello a sinistra vale 5 000, quello a destra 5.' },
    ],
    problemi: [
      { t: 'Un pacco contiene 10 quaderni, una scatola 10 pacchi, un bancale 10 scatole. Il magazzino ha 2 bancali, 7 scatole, 4 pacchi e 9 quaderni sciolti. Quanti quaderni in tutto?', r: '2 749', s: 'Bancale = 1 000, scatola = 100, pacco = 10: $2000 + 700 + 40 + 9$.' },
      { t: 'Una gara ha 1 038 iscritti. Le magliette si comprano a scatole da 100. Quante scatole servono come minimo?', r: '11 scatole', s: '10 scatole fanno 1 000: per gli altri 38 serve un’altra scatola.' },
      { t: 'Il contachilometri di un’auto segna **09 998**. Che cosa segnerà dopo 5 km?', r: '10 003', s: '$9998 + 5 = 10003$: cambiano tutte le cifre, come una catena di riporti.' },
    ],
  },
  en: {
    esercizi: [
      { t: 'In the number **4,725**, what is the digit 7 worth?', r: '700 (7 hundreds)', s: 'The 7 is in the hundreds place: $7 \\times 100 = 700$.' },
      { t: 'Write in digits: three thousands, zero hundreds, five tens and two ones.', r: '3,052', s: 'The zero holds the place of the empty hundreds.' },
      { t: 'Split **6,408** into thousands, hundreds, tens and ones.', r: '6 Th + 4 H + 0 T + 8 O', s: '$6000 + 400 + 8 = 6408$.' },
      { t: 'What is the largest number you can write with the digits 3, 9, 1 and 6, using each once?', r: '9,631', s: 'Put the largest digit in the place worth the most.' },
      { t: 'And the smallest with the same digits?', r: '1,369' },
      { t: 'Put in order from smallest: 2,091, 2,910, 2,019, 2,109.', r: '2,019 < 2,091 < 2,109 < 2,910', s: 'Same thousands: compare the hundreds, then the tens.' },
      { t: 'Add 1 ten to **3,495**.', r: '3,505', s: '9 tens + 1 ten = 10 tens = one more hundred: 3,400 + 100 + 5.' },
      { t: 'How many tens are there altogether in **580**?', r: '58 tens', s: '$580 \\div 10 = 58$.' },
      { t: 'Round **7,463** to the nearest hundred.', r: '7,500', s: 'The tens digit is 6 (≥ 5): round up.' },
      { t: 'True or false: in **5,055** the two outer 5s are worth the same.', r: 'False', s: 'The left one is worth 5,000, the right one 5.' },
    ],
    problemi: [
      { t: 'A pack holds 10 exercise books, a box 10 packs, a pallet 10 boxes. The warehouse has 2 pallets, 7 boxes, 4 packs and 9 loose books. How many books altogether?', r: '2,749', s: 'Pallet = 1,000, box = 100, pack = 10: $2000 + 700 + 40 + 9$.' },
      { t: 'A race has 1,038 entrants. T-shirts come in boxes of 100. What is the least number of boxes needed?', r: '11 boxes', s: '10 boxes make 1,000: the other 38 need one more box.' },
      { t: 'A car’s odometer shows **09,998**. What will it show after 5 km?', r: '10,003', s: '$9998 + 5 = 10003$: every digit changes, like a chain of carries.' },
    ],
  },
} satisfies Scheda;
