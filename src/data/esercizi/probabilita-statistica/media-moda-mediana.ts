import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: 'Media di 4, 7, 9, 10.', r: '7,5', s: '$30 : 4$.' },
      { t: 'Media di 12, 15, 15, 18, 20.', r: '16', s: '$80 : 5$.' },
      { t: 'Moda di 3, 5, 5, 6, 8, 5, 6.', r: '5', s: 'Compare tre volte.' },
      { t: 'Mediana di 7, 2, 9, 4, 5.', r: '5', s: 'In ordine: 2, 4, **5**, 7, 9.' },
      { t: 'Mediana di 3, 8, 1, 6.', r: '4,5', s: 'In ordine 1, 3, 6, 8: media di 3 e 6.' },
      { t: 'I voti 6, 7, 5, 8 hanno media 6,5. Che voto serve al quinto compito per avere media 7?', r: '9', s: 'Somma necessaria $7 \\cdot 5 = 35$; ora è 26.' },
      { t: 'Dati: 2, 3, 3, 4, 100. Quale fra media e mediana descrive meglio i dati?', r: 'la mediana (3)', s: 'La media (22,4) è trascinata dal 100.' },
      { t: 'La moda di 1, 2, 2, 3, 3, 4 è…', r: 'ci sono due mode: 2 e 3' },
      { t: 'Se aggiungi 10 a ogni dato, che cosa succede alla media?', r: 'aumenta di 10' },
      { t: 'Campo di variazione di 15, 22, 9, 31, 18.', r: '22', s: '$31 - 9$.' },
    ],
    problemi: [
      { t: 'In 5 giorni hai camminato 4, 6, 3, 7 e 5 km. Media giornaliera?', r: '5 km' },
      { t: 'Gli stipendi di un’azienda: 1 500, 1 600, 1 600, 1 700 e 9 000 €. Calcola media e mediana. Quale useresti per descrivere lo stipendio tipico?', r: 'media 3 080 €, mediana 1 600 €: meglio la mediana', s: 'La media è gonfiata dallo stipendio più alto.' },
      { t: 'Un negozio vende scarpe di numero 38, 40, 40, 41, 40, 39, 42. Che numero conviene tenere di più in magazzino?', r: '40 (la moda)' },
    ],
  },
  en: {
    esercizi: [
      { t: 'Mean of 4, 7, 9, 10.', r: '7.5', s: '$30 \\div 4$.' },
      { t: 'Mean of 12, 15, 15, 18, 20.', r: '16', s: '$80 \\div 5$.' },
      { t: 'Mode of 3, 5, 5, 6, 8, 5, 6.', r: '5', s: 'It appears three times.' },
      { t: 'Median of 7, 2, 9, 4, 5.', r: '5', s: 'In order: 2, 4, **5**, 7, 9.' },
      { t: 'Median of 3, 8, 1, 6.', r: '4.5', s: 'In order 1, 3, 6, 8: mean of 3 and 6.' },
      { t: 'The marks 6, 7, 5, 8 have a mean of 6.5. What mark is needed on the fifth test to get a mean of 7?', r: '9', s: 'Required total $7 \\cdot 5 = 35$; it is 26 now.' },
      { t: 'Data: 2, 3, 3, 4, 100. Which describes the data better, the mean or the median?', r: 'the median (3)', s: 'The mean (22.4) is dragged up by the 100.' },
      { t: 'The mode of 1, 2, 2, 3, 3, 4 is…', r: 'there are two modes: 2 and 3' },
      { t: 'If you add 10 to every value, what happens to the mean?', r: 'it goes up by 10' },
      { t: 'Range of 15, 22, 9, 31, 18.', r: '22', s: '$31 - 9$.' },
    ],
    problemi: [
      { t: 'Over 5 days you walked 4, 6, 3, 7 and 5 km. Daily mean?', r: '5 km' },
      { t: 'A company’s salaries: €1,500, €1,600, €1,600, €1,700 and €9,000. Find the mean and the median. Which would you use to describe a typical salary?', r: 'mean €3,080, median €1,600: the median is better', s: 'The mean is inflated by the highest salary.' },
      { t: 'A shop sells shoes in sizes 38, 40, 40, 41, 40, 39, 42. Which size should it keep most of in stock?', r: '40 (the mode)' },
    ],
  },
} satisfies Scheda;
