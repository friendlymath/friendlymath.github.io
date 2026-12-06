import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: 'Calcola $1 \\cdot 1$ e $1 \\cdot 0$ in algebra di Boole.', r: '1 e 0' },
      { t: 'Calcola $1 - A$ per $A = 0$ e per $A = 1$.', r: '1 e 0', s: 'È il «non».' },
      { t: 'Calcola l’«o» $A + B - A \\cdot B$ per $A = 1$, $B = 0$.', r: '1' },
      { t: 'Calcola l’«o» per $A = 0$, $B = 0$.', r: '0' },
      { t: 'Semplifica $x \\cdot x$.', r: '$x$' },
      { t: 'Semplifica $x \\cdot (1 - x)$.', r: '0', s: '«x e non x» è sempre falso.' },
      { t: 'Con $A = 1$, $B = 0$, $C = 1$, calcola $A \\cdot (1 - B) \\cdot C$.', r: '1' },
      { t: 'Due interruttori in serie: A chiuso, B aperto. La lampadina si accende?', r: 'No', s: 'In serie servono entrambi: $1 \\cdot 0 = 0$.' },
      { t: 'Due interruttori in parallelo: A chiuso, B aperto. La lampadina si accende?', r: 'Sì', s: 'In parallelo ne basta uno.' },
      { t: 'Quante combinazioni di ingressi ha un circuito con 4 interruttori?', r: '16', s: '$2^4$.' },
    ],
    problemi: [
      { t: 'Una caldaia si accende se fa freddo ($F$) **e** è giorno ($G$), **oppure** se attivi il pulsante manuale ($M$). Scrivi la condizione e calcolala per $F = 1$, $G = 0$, $M = 1$.', r: '$(F \\cdot G)$ o $M$; vale 1', s: '$F \\cdot G = 0$, ma $M = 1$.' },
      { t: 'Un’app mostra un annuncio se è in offerta ($O$) e non è esaurito ($E$): $O \\cdot (1 - E)$. Con $O = 1$ ed $E = 1$, l’annuncio compare?', r: 'No', s: '$1 \\cdot 0 = 0$.' },
      { t: 'Una cassaforte si apre solo con due chiavi girate insieme. Che collegamento fra due interruttori la rappresenta?', r: 'in serie (porta AND)' },
    ],
  },
  en: {
    esercizi: [
      { t: 'Work out $1 \\cdot 1$ and $1 \\cdot 0$ in Boolean algebra.', r: '1 and 0' },
      { t: 'Work out $1 - A$ for $A = 0$ and for $A = 1$.', r: '1 and 0', s: 'It’s the “not”.' },
      { t: 'Work out the “or” $A + B - A \\cdot B$ for $A = 1$, $B = 0$.', r: '1' },
      { t: 'Work out the “or” for $A = 0$, $B = 0$.', r: '0' },
      { t: 'Simplify $x \\cdot x$.', r: '$x$' },
      { t: 'Simplify $x \\cdot (1 - x)$.', r: '0', s: '“x and not x” is always false.' },
      { t: 'With $A = 1$, $B = 0$, $C = 1$, work out $A \\cdot (1 - B) \\cdot C$.', r: '1' },
      { t: 'Two switches in series: A closed, B open. Does the bulb light up?', r: 'No', s: 'In series you need both: $1 \\cdot 0 = 0$.' },
      { t: 'Two switches in parallel: A closed, B open. Does the bulb light up?', r: 'Yes', s: 'In parallel one is enough.' },
      { t: 'How many input combinations does a circuit with 4 switches have?', r: '16', s: '$2^4$.' },
    ],
    problemi: [
      { t: 'A boiler switches on if it is cold ($F$) **and** daytime ($G$), **or** if you press the manual button ($M$). Write the condition and work it out for $F = 1$, $G = 0$, $M = 1$.', r: '$(F \\cdot G)$ or $M$; it equals 1', s: '$F \\cdot G = 0$, but $M = 1$.' },
      { t: 'An app shows an ad if the item is on offer ($O$) and not sold out ($E$): $O \\cdot (1 - E)$. With $O = 1$ and $E = 1$, does the ad appear?', r: 'No', s: '$1 \\cdot 0 = 0$.' },
      { t: 'A safe opens only when two keys are turned together. Which connection between two switches represents it?', r: 'in series (AND gate)' },
    ],
  },
} satisfies Scheda;
