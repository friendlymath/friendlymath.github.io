import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: 'Calcola $2^5$.', r: '32' },
      { t: 'Calcola $3^4$.', r: '81' },
      { t: 'Calcola $10^6$. Quanti zeri ha?', r: '1 000 000, sei zeri' },
      { t: 'Quanto valgono $7^1$ e $7^0$?', r: '7 e 1' },
      { t: 'Scrivi come un’unica potenza: $2^3 \\cdot 2^4$.', r: '$2^7$', s: 'Stessa base: si sommano gli esponenti.' },
      { t: 'Scrivi come un’unica potenza: $5^8 : 5^3$.', r: '$5^5$', s: 'Si sottraggono gli esponenti.' },
      { t: 'Scrivi come un’unica potenza: $(3^2)^3$.', r: '$3^6$', s: 'Potenza di potenza: si moltiplicano.' },
      { t: 'Calcola $2^3 \\cdot 5^3$ nel modo più furbo.', r: '1 000', s: '$(2 \\cdot 5)^3 = 10^3$.' },
      { t: 'Trova l’errore: «$2^3 \\cdot 3^2 = 6^5$».', r: 'Le basi sono diverse: non si sommano gli esponenti', s: 'Si calcola: $8 \\cdot 9 = 72$.' },
      { t: 'Calcola $4 + 3 \\cdot 2^3$.', r: '28', s: 'Prima la potenza (8), poi il prodotto (24), poi la somma.' },
    ],
    problemi: [
      { t: 'Una catena di messaggi: ognuno lo inoltra a 3 persone nuove. Al primo giro lo ricevono 3 persone, al secondo 9. Quante al quinto giro?', r: '243', s: '$3^5$.' },
      { t: 'Un cubo ha spigolo 6 cm. Qual è il suo volume?', r: '216 cm³', s: '$6^3$.' },
      { t: 'Un batterio si divide in 2 ogni 20 minuti. Partendo da uno, quanti batteri ci sono dopo 2 ore?', r: '64', s: '2 ore = 6 divisioni: $2^6$.' },
    ],
  },
  en: {
    esercizi: [
      { t: 'Work out $2^5$.', r: '32' },
      { t: 'Work out $3^4$.', r: '81' },
      { t: 'Work out $10^6$. How many zeros does it have?', r: '1,000,000, six zeros' },
      { t: 'What are $7^1$ and $7^0$?', r: '7 and 1' },
      { t: 'Write as a single power: $2^3 \\cdot 2^4$.', r: '$2^7$', s: 'Same base: add the exponents.' },
      { t: 'Write as a single power: $5^8 \\div 5^3$.', r: '$5^5$', s: 'Subtract the exponents.' },
      { t: 'Write as a single power: $(3^2)^3$.', r: '$3^6$', s: 'Power of a power: multiply them.' },
      { t: 'Work out $2^3 \\cdot 5^3$ the clever way.', r: '1,000', s: '$(2 \\cdot 5)^3 = 10^3$.' },
      { t: 'Find the mistake: “$2^3 \\cdot 3^2 = 6^5$”.', r: 'The bases are different: you can’t add the exponents', s: 'Work it out: $8 \\cdot 9 = 72$.' },
      { t: 'Work out $4 + 3 \\cdot 2^3$.', r: '28', s: 'Power first (8), then the product (24), then the sum.' },
    ],
    problemi: [
      { t: 'A chain message: everyone forwards it to 3 new people. In the first round 3 people get it, in the second 9. How many in the fifth round?', r: '243', s: '$3^5$.' },
      { t: 'A cube has 6 cm edges. What is its volume?', r: '216 cm³', s: '$6^3$.' },
      { t: 'A bacterium splits in two every 20 minutes. Starting from one, how many bacteria are there after 2 hours?', r: '64', s: '2 hours = 6 splits: $2^6$.' },
    ],
  },
} satisfies Scheda;
