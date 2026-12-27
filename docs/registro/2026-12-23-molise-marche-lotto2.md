# Molise e Marche — secondo lotto: sportelli e PUA

- Data: 23/12/2026
- Autore: ChatGPT
- Ramo: dati/2026-12-23-molise-marche-lotto2
- Classe: A (dati delle schede esistenti, documentazione)

## Modifiche alle schede esistenti

| Comune | Aggiornamento | Fonte istituzionale | Data pagina / consultazione | Stato |
|---|---|---|---|---|
| San Martino in Pensilis (CB) | Sostituito riferimento generale a Termoli con Ufficio Servizi Sociali locale, Largo Baronale 15, 0875 604243 int. 4, sociale@comune.sanmartinoinpensilis.cb.it, PEC comunale, orari su prenotazione. Aggiornati percorso e trasporto. | [Ufficio Servizi Sociali](https://www.comune.sanmartinoinpensilis.cb.it/amministrazione/uffici/ufficio_11.html); [Iscrizione mensa](https://www.comune.sanmartinoinpensilis.cb.it/servizi/educazione_e_formazione/servizio_11.html) | 05/11/2025 e 06/08/2026 / 23/12/2026 | CONFERMATO recapito locale; attribuzione all'ATS da chiarire |
| Pesaro (PU) | Distinto segretariato sociale professionale e recapiti di ATS 1 per disabilità (0721 387562) e anziani/non autosufficienza (0721 387449). Inseriti nei punti di supporto e passi 4–5 del percorso. | [Assistenti sociali](https://www.comune.pesaro.pu.it/servizisociali/assistenti-sociali/); [Contatti Servizi Sociali](https://www.comune.pesaro.pu.it/servizisociali/contatti/); [Contatti ATS 1](https://www.comune.pesaro.pu.it/ambitoterritorialesociale/contatti/) | s.d. / 23/12/2026 | CONFERMATO recapiti; modalità effettiva dei colloqui da riconfermare |
| Ancona (AN) | Inserito PUA sociosanitario, tel. 071 8705698, pua.ancona.ast.an@sanita.marche.it; collegato ai passi 4–5. Non modificato UPS comunale. | [Comune, avviso assegno di cura 2026](https://comune.ancona.it/it/news/136314/bando-per-l-assegno-di-cura-per-persone-anziane-non-autosufficienti-per-l-anno-2026); [Guida ai servizi ASUR/AST, PUA](https://serviziweb.asur.marche.it/GASASUR/gas.php?mod=ORARI) | 05/08/2026 e s.d. / 23/12/2026 | CONFERMATO per i recapiti; orari e sede del PUA non aggiunti |

San Martino: la pagina comunale indica «in collaborazione con l'Ambito Territoriale Sociale (ATS) di Larino»; [Larino, Ufficio di Piano](https://www.comune.larino.cb.it/amministrazione/uffici/ufficio_10.html) (05/11/2025) include il Comune. Il [progetto CUP G21F26000030006](https://www.opencup.gov.it/portale/web/opencup/home/progetto/-/cup/G21F26000030006) (2026) comprende San Martino e Larino nel progetto ATS Basso Molise. Non inferire la competenza esclusiva da nessuna delle due fonti: adottato il contatto comunale diretto. La scheda non afferma più un'attribuzione esclusiva a Termoli.

Pesaro: ATS 1 distingue «Anziani e non Autosufficienza - tel. 0721/387449» e «Disabilità - tel. 0721/387562». Nel contatto generale l'organizzazione dei colloqui risale alle disposizioni Covid: invitare a telefonare prima di andare.

Ancona: il Comune nell'avviso 2026 indica «Punto Unico di Accesso (PUA)» fra i contatti. La Guida ai Servizi associa al PUA il numero 0718705698 e l'indirizzo istituzionale indicato. L'avviso è scaduto, non inserito tra i bonus.

## Proposta nuovi Comuni

12 Comuni ulteriori senza file demo, istruiti sui recapiti verificabili: Venafro, Larino, Bojano, Montenero di Bisaccia, Porto Recanati, Potenza Picena, Recanati, Montelupone, Montecosaro, Monte San Giusto, Montefano, Morrovalle. Vedi [proposta e fonti](../proposte/2026-12-23-molise-marche-lotto2.md). Non conteggiarli come inseriti, nessuna dichiarazione di scheda completa. La PR #471 modifica i file condivisi necessari (demo/index, destinatari, ISTAT/coordinate): non interferire. L'email per Scrivi al tuo Comune di San Martino deve essere sincronizzata in destinatari.ts una volta libero; la scheda ha già l'email diretta.

## Rimozioni

Nessuna voce di archivio rimossa. Sostituito il riferimento generico a Termoli in San Martino con quello comunale e conservata la segnalazione della diversa attribuzione ATS in questo registro.

## Cosa manca

- Confermare modalità di ricevimento a Pesaro, orario e sede PUA ad Ancona e assetto ATS di San Martino; chiedere agli uffici competenti.
- Prima della creazione dei 12 nuovi Comuni completare i campi indicati nella proposta, bonus, associazioni e coordinate. Per gli otto sportelli ATS 14 predisporre un'unica richiesta di conferma; non inviare senza autorizzazione.
- Nessun bonus inserito e nessuna nuova associazione: le schede mantengono daVerificare=true e dimostrativo=true.

## Controlli

- `controlla-dati.js --confronta origin/main`: zero errori strutturali; 0 voci aggiunte o tolte negli archivi; tre schede esistenti modificate.
- `controlla-dati.js --classifica origin/main`: A, solo dati e documentazione.
- `controlla-dati.js`: zero errori strutturali; copertura invariata Marche 16 schede, Molise 7 schede; ciascuna regione ha una sola misura regionale.
- GitHub Actions e anteprima Netlify: da verificare dopo apertura PR.

## Bozze da inviare (non inviate)

**Destinatario:** ambito@comune.civitanova.mc.it (ATS 14, pagina PUA istituzionale).
**Oggetto:** TutelApp – conferma recapiti sportelli sociali ATS 14

Buongiorno,

sto completando le schede di TutelApp, una guida gratuita per persone con disabilità, anziani e famiglie, già in sperimentazione in diversi Comuni, tra cui Sarzana.

Per gli sportelli di Porto Recanati, Potenza Picena, Recanati, Montelupone, Montecosaro, Monte San Giusto, Montefano e Morrovalle, vi chiedo gentilmente di confermare indirizzi, recapiti telefonici, email e orari di accesso del segretariato sociale; in particolare l'abbinamento delle due sedi di Potenza Picena e gli orari di Recanati. Sarebbe utile sapere anche a chi rivolgersi per trasporto sociale, assistenza domiciliare e contributi attivi per persone con disabilità e anziani.

Grazie di cuore per la risposta completa, sono informazioni molto utili per i cittadini. Le inseriremo in TutelApp indicando la vostra risposta come fonte. Se qualcosa cambia o notate un'imprecisione, ci scriva e correggiamo subito. Trovi gli indirizzi nella firma.

Dott.ssa Ilaria Baudone
Fondatrice di TutelApp

**Bozza riutilizzabile per gli uffici del Molise (contatti istituzionali dalla proposta; destinatario da selezionare e verificare prima dell'invio):**
**Oggetto:** TutelApp – verifica dei servizi sociali e dello sportello per i cittadini

Buongiorno,

sto completando le schede locali di TutelApp, una guida gratuita per persone con disabilità, anziani e famiglie, già in sperimentazione in diversi Comuni, tra cui Sarzana.

Vi chiedo gentilmente di indicarmi i recapiti ordinari, la sede esatta e gli orari di accesso al servizio sociale o allo sportello di primo ascolto del vostro Comune. Vorrei anche sapere a chi può rivolgersi un cittadino per il trasporto sociale, l'assistenza domiciliare e i contributi attualmente accessibili. 

Grazie di cuore per la risposta completa, sono informazioni molto utili per i cittadini. Le inseriremo in TutelApp indicando la vostra risposta come fonte. Se qualcosa cambia o notate un'imprecisione, ci scriva e correggiamo subito. Trovi gli indirizzi nella firma.

Dott.ssa Ilaria Baudone
Fondatrice di TutelApp

Per San Martino, aggiungere richiesta esplicita sul corretto riferimento ATS; per Larino, chiedere se Ufficio di Piano è il contatto di primo ascolto; per Bojano e Montenero, chiedere l'email ordinaria di servizio; per Venafro, sede e orari attuali.
