import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: 'Area di un rettangolo di base 9 cm e altezza 4 cm.', r: '36 cm²' },
      { t: 'Area di un quadrato di lato 7 m.', r: '49 m²' },
      { t: 'Area di un triangolo di base 10 cm e altezza 6 cm.', r: '30 cm²', s: '$\\tfrac{10 \\cdot 6}{2}$.' },
      { t: 'Area di un parallelogramma di base 12 dm e altezza 5 dm.', r: '60 dm²' },
      { t: 'Area di un trapezio con basi 8 cm e 4 cm e altezza 5 cm.', r: '30 cm²', s: '$\\tfrac{(8 + 4) \\cdot 5}{2}$.' },
      { t: 'Area di un rombo con diagonali 10 cm e 6 cm.', r: '30 cm²', s: '$\\tfrac{10 \\cdot 6}{2}$.' },
      { t: 'Un rettangolo ha area 72 cm² e base 9 cm. Quanto è alto?', r: '8 cm' },
      { t: 'Un triangolo ha area 24 m² e base 8 m. Quanto è l’altezza?', r: '6 m', s: '$h = \\tfrac{2 \\cdot 24}{8}$.' },
      { t: 'Converti 3 m² in cm².', r: '30 000 cm²', s: '1 m² = 100 × 100 cm².' },
      { t: 'Se raddoppi il lato di un quadrato, l’area…', r: 'diventa 4 volte più grande', s: '$(2l)^2 = 4l^2$.' },
    ],
    problemi: [
      { t: 'Una stanza di 5 m × 4 m va piastrellata. Le piastrelle costano 25 € al m². Quanto si spende?', r: '500 €', s: '20 m² × 25 €.' },
      { t: 'Un campo a forma di L è formato da un rettangolo 10 m × 6 m e uno 4 m × 3 m attaccati. Area totale?', r: '72 m²', s: '60 + 12.' },
      { t: 'Una vela triangolare ha base 3 m e altezza 4,5 m. Quanti m² di tela servono, aggiungendo il 10% per gli orli?', r: '7,425 m²', s: 'Area $\\tfrac{3 \\cdot 4{,}5}{2} = 6{,}75$; $6{,}75 \\times 1{,}1 = 7{,}425$.' },
    ],
  },
  en: {
    esercizi: [
      { t: 'Area of a rectangle with base 9 cm and height 4 cm.', r: '36 cm²' },
      { t: 'Area of a square with side 7 m.', r: '49 m²' },
      { t: 'Area of a triangle with base 10 cm and height 6 cm.', r: '30 cm²', s: '$\\tfrac{10 \\cdot 6}{2}$.' },
      { t: 'Area of a parallelogram with base 12 dm and height 5 dm.', r: '60 dm²' },
      { t: 'Area of a trapezium with parallel sides 8 cm and 4 cm and height 5 cm.', r: '30 cm²', s: '$\\tfrac{(8 + 4) \\cdot 5}{2}$.' },
      { t: 'Area of a rhombus with diagonals 10 cm and 6 cm.', r: '30 cm²', s: '$\\tfrac{10 \\cdot 6}{2}$.' },
      { t: 'A rectangle has area 72 cm² and base 9 cm. How tall is it?', r: '8 cm' },
      { t: 'A triangle has area 24 m² and base 8 m. What is its height?', r: '6 m', s: '$h = \\tfrac{2 \\cdot 24}{8}$.' },
      { t: 'Convert 3 m² to cm².', r: '30,000 cm²', s: '1 m² = 100 × 100 cm².' },
      { t: 'If you double the side of a square, its area…', r: 'becomes 4 times larger', s: '$(2l)^2 = 4l^2$.' },
    ],
    problemi: [
      { t: 'A 5 m × 4 m room is to be tiled. Tiles cost €25 per m². How much will it cost?', r: '€500', s: '20 m² × €25.' },
      { t: 'An L-shaped field is made of a 10 m × 6 m rectangle and a 4 m × 3 m one joined together. Total area?', r: '72 m²', s: '60 + 12.' },
      { t: 'A triangular sail has base 3 m and height 4.5 m. How many m² of cloth are needed, adding 10% for the hems?', r: '7.425 m²', s: 'Area $\\tfrac{3 \\cdot 4.5}{2} = 6.75$; $6.75 \\times 1.1 = 7.425$.' },
    ],
  },
} satisfies Scheda;
