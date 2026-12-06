// Scheda generata da una sorgente bilingue: testi originali.
import { bilingue } from '../../../lib/esercizi-bilingue';
export default bilingue({
 "esercizi": [
  {
   "t": [
    "Pendenza media di $f(x) = x^2$ tra $x = 1$ e $x = 3$.",
    "Average slope of $f(x) = x^2$ between $x = 1$ and $x = 3$."
   ],
   "r": "4",
   "s": "$\\frac{9 - 1}{3 - 1}$",
   "i": [
    "**Rapporto incrementale**: $\\frac{f(b) - f(a)}{b - a}$, pendenza della **secante**.",
    "**Difference quotient**: $\\frac{f(b) - f(a)}{b - a}$, slope of the **secant**."
   ]
  },
  {
   "t": [
    "Stesso calcolo tra 1 e 2, poi tra 1 e 1,1.",
    "Same between 1 and 2, then between 1 and 1.1."
   ],
   "r": [
    "3 e $2{,}1$",
    "3 and $2.1$"
   ],
   "i": [
    "Avvicinando il secondo punto, la secante tende alla **tangente**: qui verso 2.",
    "As the second point gets closer, the secant tends to the **tangent**: here towards 2."
   ]
  },
  {
   "t": [
    "Deriva $f(x) = 5$.",
    "Differentiate $f(x) = 5$."
   ],
   "r": "$0$",
   "i": [
    "Una costante non cambia: derivata 0.",
    "A constant doesn’t change: derivative 0."
   ]
  },
  {
   "t": [
    "Deriva $f(x) = 3x$.",
    "Differentiate $f(x) = 3x$."
   ],
   "r": "$3$",
   "i": [
    "Una retta ha pendenza costante: la derivata è $m$.",
    "A line has constant slope: the derivative is $m$."
   ]
  },
  {
   "t": [
    "Deriva $f(x) = x^2$.",
    "Differentiate $f(x) = x^2$."
   ],
   "r": "$2x$",
   "i": [
    "**Regola della potenza**: $(x^n)' = n x^{n - 1}$.",
    "**Power rule**: $(x^n)' = n x^{n - 1}$."
   ]
  },
  {
   "t": [
    "Deriva $f(x) = x^5$.",
    "Differentiate $f(x) = x^5$."
   ],
   "r": "$5x^4$",
   "i": [
    "L’esponente scende come coefficiente e cala di 1.",
    "The exponent comes down as a coefficient and drops by 1."
   ]
  },
  {
   "t": [
    "Deriva $f(x) = 4x^3 - 2x^2 + 7x - 9$.",
    "Differentiate $f(x) = 4x^3 - 2x^2 + 7x - 9$."
   ],
   "r": "$12x^2 - 4x + 7$",
   "i": [
    "Derivata di una somma = somma delle derivate; le costanti moltiplicative restano.",
    "Derivative of a sum = sum of derivatives; constant factors stay."
   ]
  },
  {
   "t": [
    "Deriva $f(x) = \\dfrac{1}{x}$.",
    "Differentiate $f(x) = \\dfrac{1}{x}$."
   ],
   "r": "$-\\dfrac{1}{x^2}$",
   "s": "$x^{-1} \\to -x^{-2}$",
   "i": [
    "Riscrivi $\\frac1x$ come $x^{-1}$ (elevare alla $-1$ = frazione) e applica la regola della potenza.",
    "Rewrite $\\frac1x$ as $x^{-1}$ (power $-1$ = fraction) and use the power rule."
   ]
  },
  {
   "t": [
    "Deriva $f(x) = \\sqrt{x}$.",
    "Differentiate $f(x) = \\sqrt{x}$."
   ],
   "r": "$\\dfrac{1}{2\\sqrt x}$",
   "s": "$x^{\\frac12} \\to \\frac12 x^{-\\frac12}$",
   "i": [
    "Le radici sono potenze con esponente frazionario.",
    "Roots are powers with fractional exponents."
   ]
  },
  {
   "t": [
    "Trova l’errore: «$(x^3)' = 3x^3$».",
    "Find the mistake: “$(x^3)' = 3x^3$”."
   ],
   "r": "$3x^2$",
   "i": [
    "L’esponente va **diminuito** di 1.",
    "The exponent must be **lowered** by 1."
   ]
  },
  {
   "t": [
    "Pendenza della tangente a $y = x^2$ in $x = 3$.",
    "Slope of the tangent to $y = x^2$ at $x = 3$."
   ],
   "r": "6",
   "s": "$f'(3) = 2 \\cdot 3$",
   "i": [
    "La derivata in un punto è la pendenza della tangente lì.",
    "The derivative at a point is the tangent’s slope there."
   ]
  },
  {
   "t": [
    "Retta tangente a $y = x^2$ in $x = 3$.",
    "Tangent line to $y = x^2$ at $x = 3$."
   ],
   "r": "$y = 6x - 9$",
   "s": "$y - 9 = 6(x - 3)$",
   "i": [
    "Tranello: serve anche il **punto** $(3, f(3)) = (3, 9)$, non solo la pendenza.",
    "Trap: you also need the **point** $(3, f(3)) = (3, 9)$, not just the slope."
   ]
  },
  {
   "t": [
    "Dove la tangente a $y = x^2 - 4x$ è orizzontale?",
    "Where is the tangent to $y = x^2 - 4x$ horizontal?"
   ],
   "r": "$x = 2$",
   "s": "$2x - 4 = 0$",
   "i": [
    "Tangente orizzontale: $f'(x) = 0$.",
    "Horizontal tangent: $f'(x) = 0$."
   ]
  },
  {
   "t": [
    "Dove $f(x) = x^2 - 4x$ è crescente?",
    "Where is $f(x) = x^2 - 4x$ increasing?"
   ],
   "r": "$x > 2$",
   "i": [
    "$f' > 0$: crescente; $f' < 0$: decrescente.",
    "$f' > 0$: increasing; $f' < 0$: decreasing."
   ]
  },
  {
   "t": [
    "Massimi e minimi di $f(x) = x^3 - 3x$.",
    "Maxima and minima of $f(x) = x^3 - 3x$."
   ],
   "r": [
    "max in $x = -1$ ($f = 2$), min in $x = 1$ ($f = -2$)",
    "max at $x = -1$ ($f = 2$), min at $x = 1$ ($f = -2$)"
   ],
   "s": "$3x^2 - 3 = 0$",
   "i": [
    "Dove $f' = 0$ guarda il **cambio di segno** di $f'$.",
    "Where $f' = 0$ check the **sign change** of $f'$."
   ]
  },
  {
   "t": [
    "$f(x) = x^3$: in $x = 0$ c’è un massimo o un minimo?",
    "$f(x) = x^3$: is there a max or min at $x = 0$?"
   ],
   "r": [
    "Nessuno dei due (flesso)",
    "Neither (inflection)"
   ],
   "s": [
    "$f'(0) = 0$ ma $f' \\ge 0$ ovunque",
    "$f'(0) = 0$ but $f' \\ge 0$ everywhere"
   ],
   "i": [
    "Tranello: $f' = 0$ è necessario ma **non sufficiente** per un estremo.",
    "Trap: $f' = 0$ is necessary but **not sufficient** for an extremum."
   ]
  },
  {
   "t": [
    "Deriva $f(x) = (2x + 1)^2$.",
    "Differentiate $f(x) = (2x + 1)^2$."
   ],
   "r": "$4(2x + 1)$",
   "s": [
    "**regola della catena**: $2(2x + 1) \\cdot 2$",
    "**chain rule**: $2(2x + 1) \\cdot 2$"
   ],
   "i": [
    "**Funzione composta**: derivata esterna per derivata interna.",
    "**Composite function**: outer derivative times inner derivative."
   ]
  },
  {
   "t": [
    "Trova l’errore: «$((3x)^2)' = 2 \\cdot 3x$».",
    "Find the mistake: “$((3x)^2)' = 2 \\cdot 3x$”."
   ],
   "r": "$18x$",
   "s": "$2 \\cdot 3x \\cdot 3$",
   "i": [
    "Si dimentica la derivata interna (3).",
    "The inner derivative (3) is forgotten."
   ]
  },
  {
   "t": [
    "Deriva $f(x) = x \\cdot (x + 1)$.",
    "Differentiate $f(x) = x \\cdot (x + 1)$."
   ],
   "r": "$2x + 1$",
   "s": "$x^2 + x$",
   "i": [
    "Puoi sviluppare prima, oppure usare la **regola del prodotto** $(fg)' = f'g + fg'$.",
    "You can expand first, or use the **product rule** $(fg)' = f'g + fg'$."
   ]
  },
  {
   "t": [
    "Trova l’errore: «$(fg)' = f' \\cdot g'$». Prova con $f = g = x$.",
    "Find the mistake: “$(fg)' = f' \\cdot g'$”. Try $f = g = x$."
   ],
   "r": [
    "$(x^2)' = 2x \\neq 1 \\cdot 1$",
    "$(x^2)' = 2x \\neq 1 \\cdot 1$"
   ],
   "i": [
    "La derivata di un prodotto **non** è il prodotto delle derivate.",
    "The derivative of a product is **not** the product of derivatives."
   ]
  },
  {
   "t": [
    "Deriva $f(x) = \\dfrac{x}{x + 1}$.",
    "Differentiate $f(x) = \\dfrac{x}{x + 1}$."
   ],
   "r": "$\\dfrac{1}{(x + 1)^2}$",
   "s": "$\\frac{(x + 1) - x}{(x + 1)^2}$",
   "i": [
    "**Quoziente**: $\\left(\\frac fg\\right)' = \\frac{f'g - fg'}{g^2}$.",
    "**Quotient rule**: $\\left(\\frac fg\\right)' = \\frac{f'g - fg'}{g^2}$."
   ]
  },
  {
   "t": [
    "Deriva $f(x) = e^x$.",
    "Differentiate $f(x) = e^x$."
   ],
   "r": "$e^x$",
   "i": [
    "$e^x$ è la funzione uguale alla propria derivata.",
    "$e^x$ is the function equal to its own derivative."
   ]
  },
  {
   "t": [
    "Deriva $f(x) = \\sin x$.",
    "Differentiate $f(x) = \\sin x$."
   ],
   "r": "$\\cos x$",
   "i": [
    "E $(\\cos x)' = -\\sin x$ (con $x$ in radianti).",
    "And $(\\cos x)' = -\\sin x$ (with $x$ in radians)."
   ]
  },
  {
   "t": [
    "Posizione $s(t) = 5t^2$ (m). Velocità a $t = 3$ s?",
    "Position $s(t) = 5t^2$ (m). Velocity at $t = 3$ s?"
   ],
   "r": "30 m/s",
   "s": "$s'(t) = 10t$",
   "i": [
    "La velocità è la derivata della posizione.",
    "Velocity is the derivative of position."
   ]
  },
  {
   "t": [
    "E l’accelerazione?",
    "And the acceleration?"
   ],
   "r": "10 m/s²",
   "s": "$s''(t) = 10$",
   "i": [
    "Accelerazione = derivata seconda della posizione.",
    "Acceleration = second derivative of position."
   ]
  },
  {
   "t": [
    "$f$ derivabile in un punto è anche continua lì?",
    "If $f$ is differentiable at a point, is it continuous there?"
   ],
   "r": [
    "Sì",
    "Yes"
   ],
   "i": [
    "Derivabile ⇒ continua; il contrario no.",
    "Differentiable ⇒ continuous; not conversely."
   ]
  },
  {
   "t": [
    "$f(x) = |x|$ è derivabile in 0?",
    "Is $f(x) = |x|$ differentiable at 0?"
   ],
   "r": [
    "No (punto angoloso)",
    "No (corner)"
   ],
   "s": [
    "pendenza $-1$ a sinistra, $+1$ a destra",
    "slope $-1$ on the left, $+1$ on the right"
   ],
   "i": [
    "Continua ma non derivabile: la tangente non è unica.",
    "Continuous but not differentiable: no unique tangent."
   ]
  },
  {
   "t": [
    "Lagrange: $f(x) = x^2$ su $[0, 2]$. Dove la tangente è parallela alla secante?",
    "Mean value theorem: $f(x) = x^2$ on $[0, 2]$. Where is the tangent parallel to the secant?"
   ],
   "r": "$x = 1$",
   "s": [
    "secante: $\\frac{4 - 0}{2} = 2$; $2c = 2$",
    "secant: $\\frac{4 - 0}{2} = 2$; $2c = 2$"
   ],
   "i": [
    "**Teorema di Lagrange**: esiste $c$ con $f'(c)$ uguale alla pendenza media.",
    "**Mean value theorem**: some $c$ has $f'(c)$ equal to the average slope."
   ]
  },
  {
   "t": [
    "Calcola con la definizione: $f(x) = x^2$, $\\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}$.",
    "Use the definition: $f(x) = x^2$, $\\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}$."
   ],
   "r": "$2x$",
   "s": "$\\frac{2xh + h^2}{h} = 2x + h$",
   "i": [
    "Semplifica $h$ **prima** del limite: non si può porre $h = 0$ subito (darebbe $\\frac00$).",
    "Cancel $h$ **before** the limit: setting $h = 0$ immediately gives $\\frac00$."
   ]
  },
  {
   "t": [
    "Un rettangolo ha perimetro 20. Che lati massimizzano l’area?",
    "A rectangle has perimeter 20. Which sides maximise the area?"
   ],
   "r": "5 × 5",
   "s": [
    "$A(x) = x(10 - x)$, $A' = 10 - 2x = 0$",
    "$A(x) = x(10 - x)$, $A' = 10 - 2x = 0$"
   ],
   "i": [
    "**Ottimizzazione**: scrivi la grandezza come funzione di una variabile e annulla la derivata.",
    "**Optimisation**: write the quantity as a function of one variable and set the derivative to zero."
   ]
  }
 ],
 "problemi": [
  {
   "t": [
    "Il costo di produzione è $C(x) = x^2 - 20x + 150$ (migliaia di €), $x$ in migliaia di pezzi. Produzione con costo minimo?",
    "Production cost is $C(x) = x^2 - 20x + 150$ (thousand €), $x$ in thousand units. Output with minimum cost?"
   ],
   "r": [
    "10 000 pezzi (costo 50 000 €)",
    "10,000 units (cost €50,000)"
   ],
   "s": "$2x - 20 = 0$",
   "i": [
    "Minimo dove la derivata si annulla e passa da negativa a positiva.",
    "Minimum where the derivative is zero and turns from negative to positive."
   ],
   "l": 2
  },
  {
   "t": [
    "Da un cartone 12 × 12 cm si tagliano quadrati di lato $x$ agli angoli per fare una scatola. Volume massimo?",
    "From a 12 × 12 cm card cut squares of side $x$ at the corners to fold a box. Maximum volume?"
   ],
   "r": [
    "$x = 2$, volume 128 cm³",
    "$x = 2$, volume 128 cm³"
   ],
   "s": [
    "$V = x(12 - 2x)^2$, $V' = (12 - 2x)(12 - 6x)$",
    "$V = x(12 - 2x)^2$, $V' = (12 - 2x)(12 - 6x)$"
   ],
   "i": [
    "Scarta $x = 6$: la scatola sparirebbe.",
    "Discard $x = 6$: the box would vanish."
   ],
   "l": 3
  },
  {
   "t": [
    "Un’auto percorre $s(t) = 20t - t^2$ m mentre frena. Quando si ferma e dopo quanti metri?",
    "A braking car travels $s(t) = 20t - t^2$ m. When does it stop and after how many metres?"
   ],
   "r": [
    "$t = 10$ s, 100 m",
    "$t = 10$ s, 100 m"
   ],
   "s": "$v(t) = 20 - 2t = 0$",
   "i": [
    "Si ferma quando la velocità è zero.",
    "It stops when the velocity is zero."
   ],
   "l": 2
  }
 ],
 "formulario": [
  {
   "f": "$f'(x) = \\lim_{h \\to 0} \\dfrac{f(x + h) - f(x)}{h}$",
   "d": [
    "Definizione.",
    "Definition."
   ]
  },
  {
   "f": "$(x^n)' = nx^{n - 1}$ · $(e^x)' = e^x$ · $(\\sin x)' = \\cos x$",
   "d": [
    "Derivate fondamentali.",
    "Basic derivatives."
   ]
  },
  {
   "f": "$(fg)' = f'g + fg'$ · $\\left(\\frac fg\\right)' = \\frac{f'g - fg'}{g^2}$",
   "d": [
    "Prodotto e quoziente.",
    "Product and quotient."
   ]
  },
  {
   "f": "$(f(g(x)))' = f'(g(x)) \\cdot g'(x)$",
   "d": [
    "Funzione composta.",
    "Chain rule."
   ]
  },
  {
   "f": "$y - f(x_0) = f'(x_0)(x - x_0)$",
   "d": [
    "Retta tangente.",
    "Tangent line."
   ]
  }
 ],
 "casi": [
  {
   "titolo": [
    "Studio con la derivata",
    "A study with the derivative"
   ],
   "testo": "$f(x) = x^3 - 6x^2 + 9x$",
   "passi": [
    {
     "p": "$f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3)$",
     "perche": [
      "Derivo e scompongo.",
      "Differentiate and factorise."
     ]
    },
    {
     "p": [
      "$f' > 0$ per $x < 1$ o $x > 3$; $f' < 0$ tra 1 e 3.",
      "$f' > 0$ for $x < 1$ or $x > 3$; $f' < 0$ between 1 and 3."
     ],
     "perche": [
      "Segno di un prodotto.",
      "Sign of a product."
     ]
    },
    {
     "p": [
      "Massimo in $x = 1$: $f(1) = 4$. Minimo in $x = 3$: $f(3) = 0$.",
      "Maximum at $x = 1$: $f(1) = 4$. Minimum at $x = 3$: $f(3) = 0$."
     ],
     "perche": [
      "Cresce, decresce, cresce.",
      "Up, down, up."
     ]
    },
    {
     "p": [
      "Controllo: $f(x) = x(x - 3)^2$, che è zero (e tocca l’asse) in 3 ✔",
      "Check: $f(x) = x(x - 3)^2$, zero (touching the axis) at 3 ✔"
     ]
    }
   ],
   "risultato": [
    "max $(1, 4)$, min $(3, 0)$",
    "max $(1, 4)$, min $(3, 0)$"
   ]
  }
 ],
 "dimostrazioni": [
  {
   "titolo": [
    "La derivata di $x^2$",
    "The derivative of $x^2$"
   ],
   "enunciato": [
    "Per $f(x) = x^2$ vale $f'(x) = 2x$.",
    "For $f(x) = x^2$, $f'(x) = 2x$."
   ],
   "tipo": [
    "diretta (dalla definizione)",
    "direct (from the definition)"
   ],
   "passi": [
    [
     "$f(x + h) - f(x) = x^2 + 2xh + h^2 - x^2 = 2xh + h^2$.",
     "$f(x + h) - f(x) = x^2 + 2xh + h^2 - x^2 = 2xh + h^2$."
    ],
    [
     "Divido per $h \\neq 0$: $2x + h$.",
     "Divide by $h \\neq 0$: $2x + h$."
    ],
    [
     "Per $h \\to 0$ il rapporto tende a $2x$.",
     "As $h \\to 0$ the quotient tends to $2x$."
    ]
   ]
  }
 ]
});
