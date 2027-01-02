# Diario #209 — passi datati coerenti al cambio di Comune

- Data: 28/12/2026
- Autore: ChatGPT
- Ramo / PR: `diario-incontri` / #209 (bozza, base della correzione `70e6f4b`)
- Classe della sola correzione: B. Nessun file protetto modificato in questo intervento. Il confronto dell'intera bozza con main rimane C per package.json e lo script di prova preesistenti.

## Cosa è cambiato
Riproduzione in anteprima #209 con soli dati fittizi: passo creato a Milano con data 05/01/2027; in San Giuliano Milanese il diario lo mostra, ma l'agenda no. Modificato due volte all'08/01/2027: l'agenda di Milano conserva il 05/01. Cancellato a San Giuliano: rimane il 05/01 a Milano. Date indipendenti inalterate.

- Una sola fonte per i passi, il diario già condiviso: l'agenda li ricava al momento della lettura. Non si persiste più alcuna copia per Comune. Eventuali vecchie copie dei passi in una precedente anteprima sono escluse dalla vista, dalle scritture delle date e dalle nuove copie di sicurezza. Le date indipendenti già esistenti non vengono migrate, cancellate o fuse; mantengono lo scope già in uso.
- La Home Riprendi, La mia pratica/Le mie scadenze, Il mio cassetto e i promemoria leggono la stessa vista; Preparo l'incontro e Il mio verbale scrivono soltanto date indipendenti. La rimozione dall'agenda di un passo ora modifica il diario stesso, con verifica dell'esito. Ripristinare una copia precedente non reintroduce le copie delle date derivate.
- I testi privati rimangono sul dispositivo. Nessuna nuova chiave, servizio di rete o pubblicazione. Non sono stati aggiunti, rimossi o modificati bonus, Comuni, associazioni o destinatari.

## Rimozioni
Nessuna voce di dati istituzionali rimossa.

## Controlli
- Riproduzione e regressione su storage fittizio con due Comuni, anche con duplicati legacy, salvataggi ripetuti, passo completato e riaperto, rimozione data, nota e intero diario, errore di scrittura, date indipendenti ed eventi calcolati: `node tests/diario/verifica-cambio-comune.mjs` PASS.
- `node frontend/scripts/prova-diario.mjs`: 9/9. `node tests/diario/verifica-agenda-condivisa.mjs`: 5 verifiche di logica e 5 controlli statici superati.
- `node frontend/scripts/controlla-dati.js --confronta origin/main`: zero errori e zero voci aggiunte o tolte. Rapporto completo zero errori strutturali; 119 bonus, 438 schede, 352 destinatari, 286 associazioni; 36 schermate ricerca.
- Controlli GitHub e nuova anteprima Netlify da verificare. Test UI e backup/restore su telefono ancora necessari; i test automatici non li sostituiscono.

## Cosa manca prima del rilascio
1. Collaudo della nuova anteprima con la stessa sequenza Milano/San Giuliano, ricarica e rimozione dall'agenda e dal diario; verificare il Cassetto e la Home. Non aggiungere dati di prova a calendari personali.
2. Coordinamento con #365: OggiHome deve leggere la vista `caricaAgendaConDiario` (non la chiave grezza); conservare il richiamo post-incontro e i passi con data. Le preview separate non attestano l'integrazione.
3. Verifica UI su telefono e con lettore di schermo, copia/ripristino con soli dati fittizi, e controllo .ics discreto in #365.
4. La migrazione di tutti gli appuntamenti indipendenti in un'unica agenda personale, se richiesta, è distinta dalla correzione dei passi: serve un piano conservativo e test delle vecchie agende di ogni Comune. Nessun merge su main.
