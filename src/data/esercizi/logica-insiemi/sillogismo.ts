import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: 'Tutti i gatti sono felini. Tutti i felini sono carnivori. Quindi…', r: 'tutti i gatti sono carnivori' },
      { t: 'Tutti i quadrati sono rombi. Nessun rombo ha 3 lati. Quindi…', r: 'nessun quadrato ha 3 lati' },
      { t: 'Tutti i multipli di 6 sono pari. 18 è multiplo di 6. Quindi…', r: '18 è pari' },
      { t: 'Tutti gli uccelli hanno le piume. Il pinguino è un uccello. Quindi…', r: 'il pinguino ha le piume' },
      { t: 'Tutti i pesci nuotano. Il cane nuota. Si può concludere che il cane è un pesce?', r: 'No', s: 'Il cerchio «nuotano» contiene anche altro oltre ai pesci.' },
      { t: 'Alcuni studenti sono musicisti. Tutti i musicisti amano il ritmo. Quindi…', r: 'alcuni studenti amano il ritmo' },
      { t: 'Nessun rettile ha le piume. Il serpente è un rettile. Quindi…', r: 'il serpente non ha le piume' },
      { t: 'Che cosa significa «alcuni» in logica?', r: '«almeno uno»' },
      { t: 'Qual è la negazione di «Tutti i ragazzi giocano a calcio»?', r: '«Almeno un ragazzo non gioca a calcio»', s: 'Non è «nessun ragazzo gioca a calcio».' },
      { t: 'Qual è la negazione di «Nessuno è perfetto»?', r: '«Qualcuno è perfetto»' },
    ],
    problemi: [
      { t: 'Tutti i dipendenti della ditta hanno il badge. Marco non ha il badge. Che cosa si può concludere?', r: 'Marco non è un dipendente della ditta', s: 'Chi è fuori dal cerchio grande è fuori anche dal piccolo.' },
      { t: 'Tutti i biglietti del treno regionale valgono 90 minuti. Il biglietto di Luca vale 90 minuti. Si può dire che è un biglietto del regionale?', r: 'No', s: 'Anche altri biglietti possono valere 90 minuti.' },
      { t: 'In una classe alcuni studenti fanno sport e alcuni studenti suonano. Si può concludere che qualcuno fa sport **e** suona?', r: 'No', s: 'I due gruppi potrebbero non sovrapporsi.' },
    ],
  },
  en: {
    esercizi: [
      { t: 'All cats are felines. All felines are carnivores. So…', r: 'all cats are carnivores' },
      { t: 'All squares are rhombuses. No rhombus has 3 sides. So…', r: 'no square has 3 sides' },
      { t: 'All multiples of 6 are even. 18 is a multiple of 6. So…', r: '18 is even' },
      { t: 'All birds have feathers. The penguin is a bird. So…', r: 'the penguin has feathers' },
      { t: 'All fish swim. The dog swims. Can we conclude the dog is a fish?', r: 'No', s: 'The “swims” circle holds other things besides fish.' },
      { t: 'Some students are musicians. All musicians love rhythm. So…', r: 'some students love rhythm' },
      { t: 'No reptile has feathers. The snake is a reptile. So…', r: 'the snake has no feathers' },
      { t: 'What does “some” mean in logic?', r: '“at least one”' },
      { t: 'What is the negation of “All the boys play football”?', r: '“At least one boy doesn’t play football”', s: 'It isn’t “no boy plays football”.' },
      { t: 'What is the negation of “Nobody is perfect”?', r: '“Somebody is perfect”' },
    ],
    problemi: [
      { t: 'All the firm’s employees have a badge. Marco has no badge. What can you conclude?', r: 'Marco is not an employee of the firm', s: 'Anyone outside the big circle is outside the small one too.' },
      { t: 'All regional train tickets are valid for 90 minutes. Luca’s ticket is valid for 90 minutes. Can we say it’s a regional train ticket?', r: 'No', s: 'Other tickets may be valid for 90 minutes too.' },
      { t: 'In a class some students do sport and some students play an instrument. Can we conclude that someone does sport **and** plays?', r: 'No', s: 'The two groups might not overlap.' },
    ],
  },
} satisfies Scheda;
