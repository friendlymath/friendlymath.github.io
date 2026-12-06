import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: 'In quale quadrante si trova il punto $(-3, 2)$?', r: 'secondo quadrante' },
      { t: 'Distanza fra $A(1, 2)$ e $B(4, 6)$.', r: '5', s: '$\\sqrt{3^2 + 4^2}$.' },
      { t: 'Punto medio fra $A(2, 8)$ e $B(6, -2)$.', r: '$(4, 3)$' },
      { t: 'Pendenza della retta per $(1, 1)$ e $(3, 7)$.', r: '3', s: '$m = \\tfrac{7 - 1}{3 - 1}$.' },
      { t: 'Equazione della retta con pendenza 2 che passa per $(0, -1)$.', r: '$y = 2x - 1$' },
      { t: 'Equazione della retta per $(1, 3)$ e $(3, 7)$.', r: '$y = 2x + 1$', s: '$m = 2$; $3 = 2 \\cdot 1 + q \\Rightarrow q = 1$.' },
      { t: 'Il punto $(2, 5)$ sta sulla retta $y = 3x - 1$?', r: 'Sì', s: '$3 \\cdot 2 - 1 = 5$.' },
      { t: 'Dove la retta $y = -2x + 6$ taglia l’asse $x$?', r: 'in $(3, 0)$', s: 'Poni $y = 0$.' },
      { t: 'Una retta parallela a $y = 4x + 1$ che passa per l’origine.', r: '$y = 4x$', s: 'Rette parallele: stessa pendenza.' },
      { t: 'Una retta perpendicolare a $y = 2x$ che passa per l’origine.', r: '$y = -\\tfrac{1}{2}x$', s: 'Pendenze antireciproche: $m_1 \\cdot m_2 = -1$.' },
    ],
    problemi: [
      { t: 'Un taxi costa 3 € alla partenza più 1,50 € al km. Scrivi il costo $y$ in funzione dei km $x$ e calcola il prezzo di 8 km.', r: '$y = 1{,}5x + 3$; 15 €' },
      { t: 'Una candela alta 20 cm si accorcia di 2 cm all’ora. Dopo quante ore è finita?', r: '10 ore', s: '$h = 20 - 2t = 0$.' },
      { t: 'Le città A e B sono nei punti $(0, 0)$ e $(6, 8)$ di una mappa in km. A metà strada c’è un rifugio: dove, e quanto dista da A?', r: 'in $(3, 4)$, a 5 km da A', s: 'Punto medio; distanza $\\sqrt{9 + 16}$.' },
    ],
  },
  en: {
    esercizi: [
      { t: 'In which quadrant is the point $(-3, 2)$?', r: 'second quadrant' },
      { t: 'Distance between $A(1, 2)$ and $B(4, 6)$.', r: '5', s: '$\\sqrt{3^2 + 4^2}$.' },
      { t: 'Midpoint of $A(2, 8)$ and $B(6, -2)$.', r: '$(4, 3)$' },
      { t: 'Gradient of the line through $(1, 1)$ and $(3, 7)$.', r: '3', s: '$m = \\tfrac{7 - 1}{3 - 1}$.' },
      { t: 'Equation of the line with gradient 2 through $(0, -1)$.', r: '$y = 2x - 1$' },
      { t: 'Equation of the line through $(1, 3)$ and $(3, 7)$.', r: '$y = 2x + 1$', s: '$m = 2$; $3 = 2 \\cdot 1 + q \\Rightarrow q = 1$.' },
      { t: 'Is the point $(2, 5)$ on the line $y = 3x - 1$?', r: 'Yes', s: '$3 \\cdot 2 - 1 = 5$.' },
      { t: 'Where does the line $y = -2x + 6$ cross the $x$-axis?', r: 'at $(3, 0)$', s: 'Set $y = 0$.' },
      { t: 'A line parallel to $y = 4x + 1$ through the origin.', r: '$y = 4x$', s: 'Parallel lines: same gradient.' },
      { t: 'A line perpendicular to $y = 2x$ through the origin.', r: '$y = -\\tfrac{1}{2}x$', s: 'Negative reciprocal gradients: $m_1 \\cdot m_2 = -1$.' },
    ],
    problemi: [
      { t: 'A taxi costs €3 to start plus €1.50 per km. Write the cost $y$ in terms of the km $x$ and find the price of 8 km.', r: '$y = 1.5x + 3$; €15' },
      { t: 'A 20 cm candle gets 2 cm shorter every hour. After how many hours has it burnt out?', r: '10 hours', s: '$h = 20 - 2t = 0$.' },
      { t: 'Towns A and B are at the points $(0, 0)$ and $(6, 8)$ on a map in km. Halfway there is a hut: where, and how far from A?', r: 'at $(3, 4)$, 5 km from A', s: 'Midpoint; distance $\\sqrt{9 + 16}$.' },
    ],
  },
} satisfies Scheda;
