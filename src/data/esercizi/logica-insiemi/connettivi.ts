import type { Scheda } from '../../../lib/esercizi';
export default {
  it: {
    esercizi: [
      { t: 'A = «2 è pari» (V), B = «5 è pari» (F). «A e B» è…', r: 'falsa' },
      { t: 'Con gli stessi A e B, «A o B» è…', r: 'vera' },
      { t: 'Con gli stessi A e B, «se A allora B» è…', r: 'falsa', s: 'Premessa vera e conseguenza falsa: l’unico caso falso.' },
      { t: 'Con gli stessi A e B, «se B allora A» è…', r: 'vera', s: 'Premessa falsa: l’implicazione è vera.' },
      { t: 'Completa la tavola di verità di «non (A e B)» per A = V, B = F.', r: 'V' },
      { t: 'Quante righe ha la tavola di verità con 3 proposizioni?', r: '8', s: '$2^3$.' },
      { t: 'Scrivi la negazione di «Studio e ascolto musica» (De Morgan).', r: '«Non studio o non ascolto musica»' },
      { t: 'Scrivi la negazione di «Prendo il bus o la bici».', r: '«Non prendo il bus e non prendo la bici»' },
      { t: '«A o non A» è sempre vera, sempre falsa o dipende?', r: 'sempre vera (tautologia)' },
      { t: '«A e non A» è…', r: 'sempre falsa (contraddizione)' },
    ],
    problemi: [
      { t: 'La mamma promette: «Se finisci i compiti, andiamo al cinema». Non hai finito i compiti e non andate al cinema. La mamma ha mantenuto la promessa?', r: 'Sì', s: 'Premessa falsa: la promessa non è stata infranta.' },
      { t: 'Un allarme suona se «la porta è aperta o la finestra è aperta» e «l’impianto è acceso». Porta chiusa, finestra aperta, impianto spento: suona?', r: 'No', s: '(F o V) e F = V e F = F.' },
      { t: 'Un annuncio dice «Ingresso gratuito per under 12 o over 65». Hai 40 anni. Il cartello ti dà diritto all’ingresso gratuito?', r: 'No', s: 'Entrambe le condizioni sono false.' },
    ],
  },
  en: {
    esercizi: [
      { t: 'A = “2 is even” (T), B = “5 is even” (F). “A and B” is…', r: 'false' },
      { t: 'With the same A and B, “A or B” is…', r: 'true' },
      { t: 'With the same A and B, “if A then B” is…', r: 'false', s: 'True premise and false conclusion: the only false case.' },
      { t: 'With the same A and B, “if B then A” is…', r: 'true', s: 'False premise: the implication is true.' },
      { t: 'Fill in the truth table of “not (A and B)” for A = T, B = F.', r: 'T' },
      { t: 'How many rows does the truth table have with 3 propositions?', r: '8', s: '$2^3$.' },
      { t: 'Write the negation of “I study and I listen to music” (De Morgan).', r: '“I don’t study or I don’t listen to music”' },
      { t: 'Write the negation of “I take the bus or the bike”.', r: '“I don’t take the bus and I don’t take the bike”' },
      { t: 'Is “A or not A” always true, always false, or does it depend?', r: 'always true (tautology)' },
      { t: '“A and not A” is…', r: 'always false (contradiction)' },
    ],
    problemi: [
      { t: 'Mum promises: “If you finish your homework, we’ll go to the cinema”. You didn’t finish your homework and you don’t go to the cinema. Did Mum keep her promise?', r: 'Yes', s: 'False premise: the promise wasn’t broken.' },
      { t: 'An alarm sounds if “the door is open or the window is open” and “the system is on”. Door shut, window open, system off: does it sound?', r: 'No', s: '(F or T) and F = T and F = F.' },
      { t: 'A sign says “Free entry for under-12s or over-65s”. You are 40. Does the sign entitle you to free entry?', r: 'No', s: 'Both conditions are false.' },
    ],
  },
} satisfies Scheda;
