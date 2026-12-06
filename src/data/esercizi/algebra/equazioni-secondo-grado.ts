import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: 'Risolvi $x^2 = 49$.', r: '$x = \\pm 7$' },
      { t: 'Risolvi $x^2 - 5x = 0$.', r: '$x = 0$ oppure $x = 5$', s: 'Raccogli: $x(x - 5) = 0$.' },
      { t: 'Risolvi $2x^2 - 18 = 0$.', r: '$x = \\pm 3$', s: '$x^2 = 9$.' },
      { t: 'Risolvi $x^2 + 4 = 0$.', r: 'Nessuna soluzione reale', s: 'Un quadrato non può valere $-4$.' },
      { t: 'Risolvi $x^2 - 7x + 10 = 0$.', r: '$x = 2$, $x = 5$', s: '$\\Delta = 49 - 40 = 9$.' },
      { t: 'Risolvi $x^2 + 2x - 15 = 0$.', r: '$x = 3$, $x = -5$', s: '$\\Delta = 4 + 60 = 64$.' },
      { t: 'Risolvi $x^2 - 6x + 9 = 0$.', r: '$x = 3$ (doppia)', s: '$\\Delta = 0$: è $(x - 3)^2$.' },
      { t: 'Risolvi $2x^2 - 3x - 2 = 0$.', r: '$x = 2$, $x = -\\tfrac{1}{2}$', s: '$\\Delta = 9 + 16 = 25$; $x = \\tfrac{3 \\pm 5}{4}$.' },
      { t: 'Quante soluzioni reali ha $x^2 + x + 1 = 0$?', r: 'Nessuna', s: '$\\Delta = 1 - 4 = -3 < 0$.' },
      { t: 'Scrivi un’equazione di secondo grado con soluzioni 4 e $-1$.', r: '$x^2 - 3x - 4 = 0$', s: '$(x - 4)(x + 1) = 0$: somma 3, prodotto $-4$.' },
    ],
    problemi: [
      { t: 'Un rettangolo ha un lato 3 cm più lungo dell’altro e area 40 cm². Quanto misurano i lati?', r: '5 cm e 8 cm', s: '$x(x + 3) = 40 \\Rightarrow x^2 + 3x - 40 = 0$, $x = 5$ (la soluzione $-8$ non va bene per una lunghezza).' },
      { t: 'Un sasso cade da 45 m. La distanza percorsa è circa $5t^2$ metri dopo $t$ secondi. Quando tocca terra?', r: 'dopo 3 s', s: '$5t^2 = 45 \\Rightarrow t^2 = 9$, $t = 3$.' },
      { t: 'Il prodotto di due numeri naturali consecutivi è 132. Quali sono?', r: '11 e 12', s: '$x(x + 1) = 132 \\Rightarrow x^2 + x - 132 = 0$, $x = 11$.' },
    ],
  },
  en: {
    esercizi: [
      { t: 'Solve $x^2 = 49$.', r: '$x = \\pm 7$' },
      { t: 'Solve $x^2 - 5x = 0$.', r: '$x = 0$ or $x = 5$', s: 'Factorise: $x(x - 5) = 0$.' },
      { t: 'Solve $2x^2 - 18 = 0$.', r: '$x = \\pm 3$', s: '$x^2 = 9$.' },
      { t: 'Solve $x^2 + 4 = 0$.', r: 'No real solution', s: 'A square cannot equal $-4$.' },
      { t: 'Solve $x^2 - 7x + 10 = 0$.', r: '$x = 2$, $x = 5$', s: '$\\Delta = 49 - 40 = 9$.' },
      { t: 'Solve $x^2 + 2x - 15 = 0$.', r: '$x = 3$, $x = -5$', s: '$\\Delta = 4 + 60 = 64$.' },
      { t: 'Solve $x^2 - 6x + 9 = 0$.', r: '$x = 3$ (repeated)', s: '$\\Delta = 0$: it is $(x - 3)^2$.' },
      { t: 'Solve $2x^2 - 3x - 2 = 0$.', r: '$x = 2$, $x = -\\tfrac{1}{2}$', s: '$\\Delta = 9 + 16 = 25$; $x = \\tfrac{3 \\pm 5}{4}$.' },
      { t: 'How many real solutions does $x^2 + x + 1 = 0$ have?', r: 'None', s: '$\\Delta = 1 - 4 = -3 < 0$.' },
      { t: 'Write a quadratic equation with solutions 4 and $-1$.', r: '$x^2 - 3x - 4 = 0$', s: '$(x - 4)(x + 1) = 0$: sum 3, product $-4$.' },
    ],
    problemi: [
      { t: 'A rectangle has one side 3 cm longer than the other and an area of 40 cm². How long are the sides?', r: '5 cm and 8 cm', s: '$x(x + 3) = 40 \\Rightarrow x^2 + 3x - 40 = 0$, $x = 5$ (the solution $-8$ makes no sense for a length).' },
      { t: 'A stone falls from 45 m. The distance fallen is about $5t^2$ metres after $t$ seconds. When does it hit the ground?', r: 'after 3 s', s: '$5t^2 = 45 \\Rightarrow t^2 = 9$, $t = 3$.' },
      { t: 'The product of two consecutive natural numbers is 132. What are they?', r: '11 and 12', s: '$x(x + 1) = 132 \\Rightarrow x^2 + x - 132 = 0$, $x = 11$.' },
    ],
  },
} satisfies Scheda;
