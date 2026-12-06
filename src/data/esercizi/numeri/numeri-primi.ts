import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: 'Elenca i numeri primi minori di 30.', r: '2, 3, 5, 7, 11, 13, 17, 19, 23, 29' },
      { t: '**51** è primo?', r: 'No: $51 = 3 \\times 17$', s: 'Somma delle cifre 6: divisibile per 3.' },
      { t: '**53** è primo?', r: 'Sì', s: 'Basta provare i primi fino a 7 ($7^2 = 49 < 53 < 64$): nessuno lo divide.' },
      { t: '**91** è primo?', r: 'No: $91 = 7 \\times 13$' },
      { t: 'Perché 1 non è considerato primo?', r: 'Ha un solo divisore', s: 'Un primo ha esattamente due divisori: 1 e sé stesso.' },
      { t: 'Qual è l’unico numero primo pari?', r: '2' },
      { t: 'Elenca tutti i divisori di **36**.', r: '1, 2, 3, 4, 6, 9, 12, 18, 36' },
      { t: 'Scomponi **126** in fattori primi.', r: '$2 \\cdot 3^2 \\cdot 7$' },
      { t: 'Usando i criteri: **2 340** è divisibile per 2, 3, 5, 9?', r: 'per tutti e quattro', s: 'Finisce con 0 (2 e 5); somma delle cifre 9 (3 e 9).' },
      { t: 'Trova due primi la cui somma è 20, in tutti i modi possibili.', r: '3 + 17 e 7 + 13' },
    ],
    problemi: [
      { t: 'Con 23 piastrelle quadrate vuoi formare un rettangolo pieno con almeno 2 file. Si può?', r: 'No', s: '23 è primo: l’unico rettangolo è una fila da 23.' },
      { t: 'Una caccia al tesoro usa come codice il più piccolo numero di 3 cifre che è primo. Qual è?', r: '101', s: '100 è pari; 101 non è divisibile per 2, 3, 5, 7.' },
      { t: 'Un lucchetto ha come codice il prodotto di tre primi diversi, il più piccolo possibile maggiore di 50. Quale?', r: '66 = 2 · 3 · 11', s: '$2 \\cdot 3 \\cdot 5 = 30$ e $2 \\cdot 3 \\cdot 7 = 42$ sono troppo piccoli; $2 \\cdot 5 \\cdot 7 = 70$ e $2 \\cdot 3 \\cdot 11 = 66$: vince 66.' },
    ],
  },
  en: {
    esercizi: [
      { t: 'List the prime numbers less than 30.', r: '2, 3, 5, 7, 11, 13, 17, 19, 23, 29' },
      { t: 'Is **51** prime?', r: 'No: $51 = 3 \\times 17$', s: 'Digit sum 6: divisible by 3.' },
      { t: 'Is **53** prime?', r: 'Yes', s: 'You only need to try primes up to 7 ($7^2 = 49 < 53 < 64$): none divides it.' },
      { t: 'Is **91** prime?', r: 'No: $91 = 7 \\times 13$' },
      { t: 'Why is 1 not considered prime?', r: 'It has only one divisor', s: 'A prime has exactly two divisors: 1 and itself.' },
      { t: 'What is the only even prime number?', r: '2' },
      { t: 'List all the divisors of **36**.', r: '1, 2, 3, 4, 6, 9, 12, 18, 36' },
      { t: 'Write **126** as a product of primes.', r: '$2 \\cdot 3^2 \\cdot 7$' },
      { t: 'Using the divisibility rules: is **2,340** divisible by 2, 3, 5, 9?', r: 'by all four', s: 'It ends in 0 (2 and 5); digit sum 9 (3 and 9).' },
      { t: 'Find two primes that add up to 20, in every possible way.', r: '3 + 17 and 7 + 13' },
    ],
    problemi: [
      { t: 'With 23 square tiles you want to make a solid rectangle with at least 2 rows. Can you?', r: 'No', s: '23 is prime: the only rectangle is one row of 23.' },
      { t: 'A treasure hunt uses as its code the smallest 3-digit prime number. What is it?', r: '101', s: '100 is even; 101 is not divisible by 2, 3, 5, 7.' },
      { t: 'A padlock code is the product of three different primes, the smallest possible above 50. What is it?', r: '66 = 2 · 3 · 11', s: '$2 \\cdot 3 \\cdot 5 = 30$ and $2 \\cdot 3 \\cdot 7 = 42$ are too small; $2 \\cdot 5 \\cdot 7 = 70$ and $2 \\cdot 3 \\cdot 11 = 66$: 66 wins.' },
    ],
  },
} satisfies Scheda;
