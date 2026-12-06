import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: 'Scrivi due frazioni equivalenti a $\\tfrac{2}{5}$.', r: 'per esempio $\\tfrac{4}{10}$ e $\\tfrac{6}{15}$', s: 'Moltiplica sopra e sotto per lo stesso numero.' },
      { t: 'Completa: $\\tfrac{3}{4} = \\tfrac{\\_\\_}{20}$.', r: '15', s: 'Da 4 a 20 si moltiplica per 5: $3 \\times 5 = 15$.' },
      { t: 'Riduci ai minimi termini $\\tfrac{18}{24}$.', r: '$\\tfrac{3}{4}$', s: 'MCD(18, 24) = 6.' },
      { t: 'Riduci ai minimi termini $\\tfrac{35}{49}$.', r: '$\\tfrac{5}{7}$', s: 'Dividi per 7.' },
      { t: 'Sono equivalenti $\\tfrac{4}{6}$ e $\\tfrac{10}{15}$?', r: 'Sì', s: 'Prodotto incrociato: $4 \\times 15 = 60 = 6 \\times 10$.' },
      { t: 'Sono equivalenti $\\tfrac{3}{8}$ e $\\tfrac{5}{12}$?', r: 'No', s: '$3 \\times 12 = 36$, $8 \\times 5 = 40$.' },
      { t: 'Qual è più grande: $\\tfrac{5}{6}$ o $\\tfrac{7}{9}$?', r: '$\\tfrac{5}{6}$', s: 'Denominatore 18: $\\tfrac{15}{18}$ contro $\\tfrac{14}{18}$.' },
      { t: 'Metti in ordine dal più piccolo: $\\tfrac{1}{2}$, $\\tfrac{2}{5}$, $\\tfrac{3}{4}$.', r: '$\\tfrac{2}{5} < \\tfrac{1}{2} < \\tfrac{3}{4}$', s: 'Denominatore 20: 8, 10, 15 ventesimi.' },
      { t: 'Trova l’errore: «$\\tfrac{2}{3} = \\tfrac{2+4}{3+4} = \\tfrac{6}{7}$».', r: 'Non si può aggiungere: si deve moltiplicare', s: 'Corretto: $\\tfrac{2 \\times 2}{3 \\times 2} = \\tfrac{4}{6}$.' },
      { t: 'Quale frazione con denominatore 100 equivale a $\\tfrac{7}{20}$?', r: '$\\tfrac{35}{100}$', s: 'Da 20 a 100 si moltiplica per 5.' },
    ],
    problemi: [
      { t: 'Luca ha mangiato $\\tfrac{2}{8}$ di una pizza, Sara $\\tfrac{1}{4}$ di una pizza uguale. Chi ne ha mangiata di più?', r: 'Uguale', s: '$\\tfrac{2}{8} = \\tfrac{1}{4}$.' },
      { t: 'In una classe 12 alunni su 30 portano gli occhiali. Che frazione è, ridotta ai minimi termini?', r: '$\\tfrac{2}{5}$', s: '$\\tfrac{12}{30}$, MCD = 6.' },
      { t: 'Una ricetta usa $\\tfrac{3}{4}$ di litro di latte, ma il misurino segna solo gli ottavi. Fino a quale tacca lo riempi?', r: '6 ottavi', s: '$\\tfrac{3}{4} = \\tfrac{6}{8}$.' },
    ],
  },
  en: {
    esercizi: [
      { t: 'Write two fractions equivalent to $\\tfrac{2}{5}$.', r: 'for example $\\tfrac{4}{10}$ and $\\tfrac{6}{15}$', s: 'Multiply top and bottom by the same number.' },
      { t: 'Fill in: $\\tfrac{3}{4} = \\tfrac{\\_\\_}{20}$.', r: '15', s: 'From 4 to 20 you multiply by 5: $3 \\times 5 = 15$.' },
      { t: 'Simplify $\\tfrac{18}{24}$ to its lowest terms.', r: '$\\tfrac{3}{4}$', s: 'HCF(18, 24) = 6.' },
      { t: 'Simplify $\\tfrac{35}{49}$ to its lowest terms.', r: '$\\tfrac{5}{7}$', s: 'Divide by 7.' },
      { t: 'Are $\\tfrac{4}{6}$ and $\\tfrac{10}{15}$ equivalent?', r: 'Yes', s: 'Cross product: $4 \\times 15 = 60 = 6 \\times 10$.' },
      { t: 'Are $\\tfrac{3}{8}$ and $\\tfrac{5}{12}$ equivalent?', r: 'No', s: '$3 \\times 12 = 36$, $8 \\times 5 = 40$.' },
      { t: 'Which is larger: $\\tfrac{5}{6}$ or $\\tfrac{7}{9}$?', r: '$\\tfrac{5}{6}$', s: 'Denominator 18: $\\tfrac{15}{18}$ against $\\tfrac{14}{18}$.' },
      { t: 'Put in order from smallest: $\\tfrac{1}{2}$, $\\tfrac{2}{5}$, $\\tfrac{3}{4}$.', r: '$\\tfrac{2}{5} < \\tfrac{1}{2} < \\tfrac{3}{4}$', s: 'Denominator 20: 8, 10, 15 twentieths.' },
      { t: 'Find the mistake: “$\\tfrac{2}{3} = \\tfrac{2+4}{3+4} = \\tfrac{6}{7}$”.', r: 'You can’t add: you must multiply', s: 'Correct: $\\tfrac{2 \\times 2}{3 \\times 2} = \\tfrac{4}{6}$.' },
      { t: 'Which fraction with denominator 100 is equivalent to $\\tfrac{7}{20}$?', r: '$\\tfrac{35}{100}$', s: 'From 20 to 100 you multiply by 5.' },
    ],
    problemi: [
      { t: 'Luca ate $\\tfrac{2}{8}$ of a pizza, Sara $\\tfrac{1}{4}$ of an identical pizza. Who ate more?', r: 'The same', s: '$\\tfrac{2}{8} = \\tfrac{1}{4}$.' },
      { t: 'In a class, 12 pupils out of 30 wear glasses. What fraction is that, in lowest terms?', r: '$\\tfrac{2}{5}$', s: '$\\tfrac{12}{30}$, HCF = 6.' },
      { t: 'A recipe uses $\\tfrac{3}{4}$ of a litre of milk, but the jug only shows eighths. Up to which mark do you fill it?', r: '6 eighths', s: '$\\tfrac{3}{4} = \\tfrac{6}{8}$.' },
    ],
  },
} satisfies Scheda;
