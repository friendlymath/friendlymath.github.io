import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: 'Calcola $\\sqrt{64}$.', r: '8' },
      { t: 'Calcola $\\sqrt{121}$.', r: '11' },
      { t: 'Calcola $\\sqrt{0{,}25}$.', r: '0,5', s: '$0{,}5 \\times 0{,}5 = 0{,}25$.' },
      { t: 'Fra quali due interi consecutivi si trova $\\sqrt{50}$?', r: 'fra 7 e 8', s: '$49 < 50 < 64$.' },
      { t: 'Stima $\\sqrt{30}$ con una cifra decimale.', r: 'circa 5,5', s: '$5{,}4^2 = 29{,}16$, $5{,}5^2 = 30{,}25$: più vicino a 5,5.' },
      { t: 'Calcola $\\sqrt{9 \\cdot 16}$ in due modi.', r: '12', s: '$\\sqrt{144} = 12$ oppure $3 \\cdot 4 = 12$.' },
      { t: 'Vero o falso: $\\sqrt{9 + 16} = 3 + 4$.', r: 'Falso', s: '$\\sqrt{25} = 5$, non 7: la radice non si distribuisce sulla somma.' },
      { t: 'Calcola $\\sqrt{\\tfrac{49}{100}}$.', r: '$\\tfrac{7}{10}$' },
      { t: 'Quale numero, elevato al quadrato, dà 225?', r: '15 (e anche −15)' },
      { t: 'Calcola $\\sqrt{2}$ con la calcolatrice e arrotonda ai centesimi.', r: '1,41' },
    ],
    problemi: [
      { t: 'Un orto quadrato ha area 81 m². Quanti metri di rete servono per recintarlo?', r: '36 m', s: 'Lato 9 m, perimetro $4 \\times 9$.' },
      { t: 'Vuoi disporre 196 sedie in un quadrato pieno. Quante file?', r: '14 file da 14' },
      { t: 'Un tappeto quadrato deve coprire circa 20 m². Il lato è più vicino a 4 m o a 5 m?', r: 'a 4 m (circa 4,47 m)', s: '$4^2 = 16$, $5^2 = 25$; $4{,}5^2 = 20{,}25$, quindi poco meno di 4,5.' },
    ],
  },
  en: {
    esercizi: [
      { t: 'Work out $\\sqrt{64}$.', r: '8' },
      { t: 'Work out $\\sqrt{121}$.', r: '11' },
      { t: 'Work out $\\sqrt{0.25}$.', r: '0.5', s: '$0.5 \\times 0.5 = 0.25$.' },
      { t: 'Between which two consecutive whole numbers is $\\sqrt{50}$?', r: 'between 7 and 8', s: '$49 < 50 < 64$.' },
      { t: 'Estimate $\\sqrt{30}$ to one decimal place.', r: 'about 5.5', s: '$5.4^2 = 29.16$, $5.5^2 = 30.25$: closer to 5.5.' },
      { t: 'Work out $\\sqrt{9 \\cdot 16}$ in two ways.', r: '12', s: '$\\sqrt{144} = 12$ or $3 \\cdot 4 = 12$.' },
      { t: 'True or false: $\\sqrt{9 + 16} = 3 + 4$.', r: 'False', s: '$\\sqrt{25} = 5$, not 7: the root doesn’t split over a sum.' },
      { t: 'Work out $\\sqrt{\\tfrac{49}{100}}$.', r: '$\\tfrac{7}{10}$' },
      { t: 'Which number, squared, gives 225?', r: '15 (and also −15)' },
      { t: 'Work out $\\sqrt{2}$ on a calculator and round to two decimal places.', r: '1.41' },
    ],
    problemi: [
      { t: 'A square vegetable plot has an area of 81 m². How many metres of fencing are needed to go round it?', r: '36 m', s: 'Side 9 m, perimeter $4 \\times 9$.' },
      { t: 'You want to arrange 196 chairs in a solid square. How many rows?', r: '14 rows of 14' },
      { t: 'A square rug must cover about 20 m². Is its side closer to 4 m or to 5 m?', r: 'to 4 m (about 4.47 m)', s: '$4^2 = 16$, $5^2 = 25$; $4.5^2 = 20.25$, so just under 4.5.' },
    ],
  },
} satisfies Scheda;
