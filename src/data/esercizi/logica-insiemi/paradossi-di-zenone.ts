import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: 'Calcola $\\tfrac{1}{2} + \\tfrac{1}{4} + \\tfrac{1}{8}$.', r: '$\\tfrac{7}{8}$' },
      { t: 'Quanto manca a 1 dopo i primi 5 termini di $\\tfrac{1}{2} + \\tfrac{1}{4} + \\dots$?', r: '$\\tfrac{1}{32}$', s: 'Dopo $n$ termini manca $\\tfrac{1}{2^n}$.' },
      { t: 'Quanto vale la somma infinita $\\tfrac{1}{2} + \\tfrac{1}{4} + \\tfrac{1}{8} + \\dots$?', r: '1' },
      { t: 'Scrivi $0{,}333\\ldots$ come frazione.', r: '$\\tfrac{1}{3}$' },
      { t: 'Dimostra che $0{,}999\\ldots = 1$ con il trucco del $10x$.', r: '$10x - x = 9$, quindi $x = 1$' },
      { t: 'Quanto vale $1 + \\tfrac{1}{10} + \\tfrac{1}{100} + \\dots$?', r: '$\\tfrac{10}{9} = 1{,}111\\ldots$' },
      { t: 'Achille corre a 9 m/s, la tartaruga a 1 m/s con 40 m di vantaggio. Dopo quanti secondi la raggiunge?', r: '5 s', s: 'Guadagna 8 m al secondo: $40 : 8$.' },
      { t: 'Nello stesso inseguimento, quanti metri ha percorso Achille?', r: '45 m', s: '$9 \\cdot 5$.' },
      { t: 'Vero o falso: una somma di infiniti numeri positivi è sempre infinita.', r: 'Falso', s: 'Se i pezzi diventano abbastanza piccoli, la somma può essere finita.' },
      { t: 'Quanto vale $3 + \\tfrac{3}{2} + \\tfrac{3}{4} + \\dots$?', r: '6', s: 'È $3 \\cdot (1 + \\tfrac{1}{2} + \\tfrac{1}{4} + \\dots) = 3 \\cdot 2$.' },
    ],
    problemi: [
      { t: 'Una palla cade da 2 m e ogni rimbalzo la riporta a metà dell’altezza precedente. Quanti metri percorre in tutto (salite e discese)?', r: '6 m', s: 'Discesa 2, poi salite e discese: $2 \\cdot (1 + \\tfrac{1}{2} + \\tfrac{1}{4} + \\dots) = 4$. Totale $2 + 4$.' },
      { t: 'Mangi metà di una torta, poi metà del resto, poi metà del resto… Quanta torta mangi «alla fine»?', r: 'tutta (1 torta)' },
      { t: 'Un ciclista a 20 km/h insegue un amico che va a 15 km/h e ha 2 km di vantaggio. Dopo quanti minuti lo raggiunge?', r: '24 minuti', s: 'Guadagna 5 km/h: $2 : 5 = 0{,}4$ h.' },
    ],
  },
  en: {
    esercizi: [
      { t: 'Work out $\\tfrac{1}{2} + \\tfrac{1}{4} + \\tfrac{1}{8}$.', r: '$\\tfrac{7}{8}$' },
      { t: 'How far short of 1 are the first 5 terms of $\\tfrac{1}{2} + \\tfrac{1}{4} + \\dots$?', r: '$\\tfrac{1}{32}$', s: 'After $n$ terms, $\\tfrac{1}{2^n}$ is missing.' },
      { t: 'What is the infinite sum $\\tfrac{1}{2} + \\tfrac{1}{4} + \\tfrac{1}{8} + \\dots$?', r: '1' },
      { t: 'Write $0.333\\ldots$ as a fraction.', r: '$\\tfrac{1}{3}$' },
      { t: 'Prove that $0.999\\ldots = 1$ with the $10x$ trick.', r: '$10x - x = 9$, so $x = 1$' },
      { t: 'What is $1 + \\tfrac{1}{10} + \\tfrac{1}{100} + \\dots$?', r: '$\\tfrac{10}{9} = 1.111\\ldots$' },
      { t: 'Achilles runs at 9 m/s, the tortoise at 1 m/s with a 40 m head start. After how many seconds does he catch her?', r: '5 s', s: 'He gains 8 m per second: $40 \\div 8$.' },
      { t: 'In the same chase, how many metres has Achilles run?', r: '45 m', s: '$9 \\cdot 5$.' },
      { t: 'True or false: a sum of infinitely many positive numbers is always infinite.', r: 'False', s: 'If the pieces get small enough, the sum can be finite.' },
      { t: 'What is $3 + \\tfrac{3}{2} + \\tfrac{3}{4} + \\dots$?', r: '6', s: 'It is $3 \\cdot (1 + \\tfrac{1}{2} + \\tfrac{1}{4} + \\dots) = 3 \\cdot 2$.' },
    ],
    problemi: [
      { t: 'A ball is dropped from 2 m and each bounce takes it back to half the previous height. How far does it travel in total (up and down)?', r: '6 m', s: 'Fall of 2, then ups and downs: $2 \\cdot (1 + \\tfrac{1}{2} + \\tfrac{1}{4} + \\dots) = 4$. Total $2 + 4$.' },
      { t: 'You eat half a cake, then half of what’s left, then half of what’s left… How much cake do you eat “in the end”?', r: 'all of it (1 cake)' },
      { t: 'A cyclist at 20 km/h chases a friend going at 15 km/h with a 2 km head start. After how many minutes does she catch him?', r: '24 minutes', s: 'She gains 5 km/h: $2 \\div 5 = 0.4$ h.' },
    ],
  },
} satisfies Scheda;
