import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: 'Una circonferenza ha raggio 5 cm. Quanto misura il diametro?', r: '10 cm' },
      { t: 'Lunghezza della circonferenza di raggio 5 cm (usa $\\pi \\approx 3{,}14$).', r: '31,4 cm', s: '$2 \\pi r$.' },
      { t: 'Area del cerchio di raggio 5 cm.', r: '78,5 cm²', s: '$\\pi r^2 = 3{,}14 \\cdot 25$.' },
      { t: 'Lunghezza della circonferenza di diametro 20 m.', r: '62,8 m' },
      { t: 'Area del cerchio di diametro 4 dm.', r: '12,56 dm²', s: 'Raggio 2: $3{,}14 \\cdot 4$.' },
      { t: 'Una circonferenza è lunga 18,84 cm. Quanto misura il raggio?', r: '3 cm', s: '$r = \\tfrac{18{,}84}{2 \\cdot 3{,}14}$.' },
      { t: 'Un cerchio ha area 113,04 m². Quanto misura il raggio?', r: '6 m', s: '$r^2 = 113{,}04 : 3{,}14 = 36$.' },
      { t: 'Area di un semicerchio di raggio 10 cm.', r: '157 cm²' },
      { t: 'Se raddoppi il raggio, la circonferenza raddoppia. E l’area?', r: 'quadruplica' },
      { t: 'Esprimi in forma esatta (con $\\pi$) l’area del cerchio di raggio 3.', r: '$9\\pi$' },
    ],
    problemi: [
      { t: 'La ruota di una bici ha diametro 70 cm. Quanta strada fa in 100 giri, in metri?', r: 'circa 219,8 m', s: 'Un giro: $3{,}14 \\cdot 70 = 219{,}8$ cm.' },
      { t: 'Una pizza di diametro 30 cm o due pizze di diametro 20 cm: dove c’è più pizza?', r: 'nella pizza grande', s: '$\\pi \\cdot 15^2 \\approx 706{,}5$ cm² contro $2 \\cdot \\pi \\cdot 10^2 \\approx 628$ cm².' },
      { t: 'Un’aiuola rotonda di raggio 4 m è circondata da un vialetto largo 1 m. Area del vialetto?', r: 'circa 28,26 m²', s: '$\\pi (5^2 - 4^2) = 9\\pi$.' },
    ],
  },
  en: {
    esercizi: [
      { t: 'A circle has radius 5 cm. What is its diameter?', r: '10 cm' },
      { t: 'Circumference of a circle with radius 5 cm (use $\\pi \\approx 3.14$).', r: '31.4 cm', s: '$2 \\pi r$.' },
      { t: 'Area of the circle with radius 5 cm.', r: '78.5 cm²', s: '$\\pi r^2 = 3.14 \\cdot 25$.' },
      { t: 'Circumference of a circle with diameter 20 m.', r: '62.8 m' },
      { t: 'Area of a circle with diameter 4 dm.', r: '12.56 dm²', s: 'Radius 2: $3.14 \\cdot 4$.' },
      { t: 'A circumference is 18.84 cm long. What is the radius?', r: '3 cm', s: '$r = \\tfrac{18.84}{2 \\cdot 3.14}$.' },
      { t: 'A circle has area 113.04 m². What is its radius?', r: '6 m', s: '$r^2 = 113.04 \\div 3.14 = 36$.' },
      { t: 'Area of a semicircle with radius 10 cm.', r: '157 cm²' },
      { t: 'If you double the radius, the circumference doubles. And the area?', r: 'it quadruples' },
      { t: 'Give in exact form (with $\\pi$) the area of the circle with radius 3.', r: '$9\\pi$' },
    ],
    problemi: [
      { t: 'A bike wheel has a diameter of 70 cm. How far does it travel in 100 turns, in metres?', r: 'about 219.8 m', s: 'One turn: $3.14 \\cdot 70 = 219.8$ cm.' },
      { t: 'One pizza 30 cm across or two pizzas 20 cm across: where is there more pizza?', r: 'in the big pizza', s: '$\\pi \\cdot 15^2 \\approx 706.5$ cm² against $2 \\cdot \\pi \\cdot 10^2 \\approx 628$ cm².' },
      { t: 'A round flower bed of radius 4 m is surrounded by a path 1 m wide. Area of the path?', r: 'about 28.26 m²', s: '$\\pi (5^2 - 4^2) = 9\\pi$.' },
    ],
  },
} satisfies Scheda;
