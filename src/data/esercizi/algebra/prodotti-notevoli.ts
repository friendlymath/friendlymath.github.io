import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: 'Sviluppa $(x + 5)^2$.', r: '$x^2 + 10x + 25$' },
      { t: 'Sviluppa $(a - 3)^2$.', r: '$a^2 - 6a + 9$' },
      { t: 'Sviluppa $(2x + 1)^2$.', r: '$4x^2 + 4x + 1$', s: 'Il doppio prodotto è $2 \\cdot 2x \\cdot 1$.' },
      { t: 'Sviluppa $(x + 4)(x - 4)$.', r: '$x^2 - 16$' },
      { t: 'Sviluppa $(3a - 2b)(3a + 2b)$.', r: '$9a^2 - 4b^2$' },
      { t: 'Sviluppa $(x + 1)^3$.', r: '$x^3 + 3x^2 + 3x + 1$', s: 'Coefficienti 1, 3, 3, 1 dal triangolo di Tartaglia.' },
      { t: 'Scomponi $x^2 - 25$.', r: '$(x - 5)(x + 5)$' },
      { t: 'Scomponi $x^2 + 6x + 9$.', r: '$(x + 3)^2$' },
      { t: 'Trova l’errore: «$(x + 3)^2 = x^2 + 9$».', r: 'Manca il doppio prodotto $6x$' },
      { t: 'Calcola a mente $41 \\cdot 39$.', r: '1 599', s: '$(40 + 1)(40 - 1) = 1600 - 1$.' },
    ],
    problemi: [
      { t: 'Un quadrato di lato $x$ viene allargato di 2 cm su ogni lato. Di quanto cresce l’area?', r: '$4x + 4$ cm²', s: '$(x + 2)^2 - x^2 = 4x + 4$.' },
      { t: 'Calcola a mente $99^2$.', r: '9 801', s: '$(100 - 1)^2 = 10000 - 200 + 1$.' },
      { t: 'Da una piastrella quadrata di lato 15 cm si ritaglia un quadrato di lato 5 cm. Quanta area resta? Usa la differenza di quadrati.', r: '200 cm²', s: '$15^2 - 5^2 = (15 - 5)(15 + 5) = 10 \\cdot 20$.' },
    ],
  },
  en: {
    esercizi: [
      { t: 'Expand $(x + 5)^2$.', r: '$x^2 + 10x + 25$' },
      { t: 'Expand $(a - 3)^2$.', r: '$a^2 - 6a + 9$' },
      { t: 'Expand $(2x + 1)^2$.', r: '$4x^2 + 4x + 1$', s: 'The double product is $2 \\cdot 2x \\cdot 1$.' },
      { t: 'Expand $(x + 4)(x - 4)$.', r: '$x^2 - 16$' },
      { t: 'Expand $(3a - 2b)(3a + 2b)$.', r: '$9a^2 - 4b^2$' },
      { t: 'Expand $(x + 1)^3$.', r: '$x^3 + 3x^2 + 3x + 1$', s: 'Coefficients 1, 3, 3, 1 from Pascal’s triangle.' },
      { t: 'Factorise $x^2 - 25$.', r: '$(x - 5)(x + 5)$' },
      { t: 'Factorise $x^2 + 6x + 9$.', r: '$(x + 3)^2$' },
      { t: 'Find the mistake: “$(x + 3)^2 = x^2 + 9$”.', r: 'The double product $6x$ is missing' },
      { t: 'Work out $41 \\cdot 39$ in your head.', r: '1,599', s: '$(40 + 1)(40 - 1) = 1600 - 1$.' },
    ],
    problemi: [
      { t: 'A square of side $x$ is enlarged by 2 cm on each side. By how much does its area grow?', r: '$4x + 4$ cm²', s: '$(x + 2)^2 - x^2 = 4x + 4$.' },
      { t: 'Work out $99^2$ in your head.', r: '9,801', s: '$(100 - 1)^2 = 10000 - 200 + 1$.' },
      { t: 'A 5 cm square is cut out of a 15 cm square tile. How much area is left? Use the difference of squares.', r: '200 cm²', s: '$15^2 - 5^2 = (15 - 5)(15 + 5) = 10 \\cdot 20$.' },
    ],
  },
} satisfies Scheda;
