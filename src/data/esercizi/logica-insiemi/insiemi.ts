import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: 'Scrivi per elencazione l’insieme dei numeri pari fra 1 e 11.', r: '$\\{2, 4, 6, 8, 10\\}$' },
      { t: 'Scrivi con una proprietà l’insieme $\\{5, 10, 15, 20\\}$.', r: 'multipli di 5 compresi fra 1 e 20' },
      { t: '$A = \\{1, 3, 5, 7\\}$. Vero o falso: $3 \\in A$, $4 \\in A$.', r: 'vero, falso' },
      { t: '$A = \\{1, 2, 3, 4\\}$, $B = \\{3, 4, 5\\}$. Calcola $A \\cup B$.', r: '$\\{1, 2, 3, 4, 5\\}$' },
      { t: 'Con gli stessi $A$ e $B$, calcola $A \\cap B$.', r: '$\\{3, 4\\}$' },
      { t: 'Con gli stessi $A$ e $B$, calcola $A \\setminus B$ e $B \\setminus A$.', r: '$\\{1, 2\\}$ e $\\{5\\}$' },
      { t: '$\\{2, 4\\} \\subseteq \\{1, 2, 3, 4\\}$?', r: 'Sì' },
      { t: 'Quanti sottoinsiemi ha $\\{a, b, c\\}$?', r: '8', s: '$\\emptyset$, $\\{a\\}$, $\\{b\\}$, $\\{c\\}$, $\\{a,b\\}$, $\\{a,c\\}$, $\\{b,c\\}$, $\\{a,b,c\\}$: in generale $2^n$.' },
      { t: 'Calcola $A \\times B$ con $A = \\{1, 2\\}$, $B = \\{x, y\\}$.', r: '$\\{(1,x), (1,y), (2,x), (2,y)\\}$', s: 'Prodotto cartesiano: tutte le coppie ordinate.' },
      { t: '$A$ ha 7 elementi, $B$ ne ha 5, $A \\cap B$ ne ha 2. Quanti ne ha $A \\cup B$?', r: '10', s: '$7 + 5 - 2$.' },
    ],
    problemi: [
      { t: 'In un gruppo di 40 turisti, 25 parlano inglese, 18 tedesco e 8 entrambe le lingue. Quanti non parlano né inglese né tedesco?', r: '5', s: '$25 + 18 - 8 = 35$; $40 - 35$.' },
      { t: 'In una classe di 28 alunni, 15 hanno un cane, 10 un gatto, 6 nessuno dei due. Quanti hanno sia un cane sia un gatto?', r: '3', s: 'Almeno un animale: 22. $15 + 10 - x = 22$.' },
      { t: 'Ad una festa 20 persone mangiano vegetariano, 12 senza glutine, 5 entrambe le cose. Quanti piatti speciali «vegetariani e senza glutine» servono, e quanti piatti solo vegetariani?', r: '5 vegetariani e senza glutine, 15 solo vegetariani', s: '$20 - 5 = 15$.' },
    ],
  },
  en: {
    esercizi: [
      { t: 'List the set of even numbers between 1 and 11.', r: '$\\{2, 4, 6, 8, 10\\}$' },
      { t: 'Describe the set $\\{5, 10, 15, 20\\}$ by a property.', r: 'multiples of 5 between 1 and 20' },
      { t: '$A = \\{1, 3, 5, 7\\}$. True or false: $3 \\in A$, $4 \\in A$.', r: 'true, false' },
      { t: '$A = \\{1, 2, 3, 4\\}$, $B = \\{3, 4, 5\\}$. Find $A \\cup B$.', r: '$\\{1, 2, 3, 4, 5\\}$' },
      { t: 'With the same $A$ and $B$, find $A \\cap B$.', r: '$\\{3, 4\\}$' },
      { t: 'With the same $A$ and $B$, find $A \\setminus B$ and $B \\setminus A$.', r: '$\\{1, 2\\}$ and $\\{5\\}$' },
      { t: 'Is $\\{2, 4\\} \\subseteq \\{1, 2, 3, 4\\}$?', r: 'Yes' },
      { t: 'How many subsets does $\\{a, b, c\\}$ have?', r: '8', s: '$\\emptyset$, $\\{a\\}$, $\\{b\\}$, $\\{c\\}$, $\\{a,b\\}$, $\\{a,c\\}$, $\\{b,c\\}$, $\\{a,b,c\\}$: in general $2^n$.' },
      { t: 'Find $A \\times B$ with $A = \\{1, 2\\}$, $B = \\{x, y\\}$.', r: '$\\{(1,x), (1,y), (2,x), (2,y)\\}$', s: 'Cartesian product: every ordered pair.' },
      { t: '$A$ has 7 elements, $B$ has 5, $A \\cap B$ has 2. How many does $A \\cup B$ have?', r: '10', s: '$7 + 5 - 2$.' },
    ],
    problemi: [
      { t: 'In a group of 40 tourists, 25 speak English, 18 German and 8 both languages. How many speak neither English nor German?', r: '5', s: '$25 + 18 - 8 = 35$; $40 - 35$.' },
      { t: 'In a class of 28 pupils, 15 have a dog, 10 a cat, 6 neither. How many have both a dog and a cat?', r: '3', s: 'At least one pet: 22. $15 + 10 - x = 22$.' },
      { t: 'At a party 20 people eat vegetarian, 12 gluten-free, 5 both. How many special “vegetarian and gluten-free” dishes are needed, and how many vegetarian-only dishes?', r: '5 vegetarian and gluten-free, 15 vegetarian only', s: '$20 - 5 = 15$.' },
    ],
  },
} satisfies Scheda;
