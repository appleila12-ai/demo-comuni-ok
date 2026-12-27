# Cordignano (TV) — ricognizione istituzionale per TutelApp

- Data verifica: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Regione assegnata: Veneto
- ATS: VEN_07 – Conegliano
- Codice ISTAT: 026022
- Slug: `cordignano`
- Stato anagrafica su main: presente, `ha_scheda=0`
- Stato: **solo anagrafica; ricognizione documentale parziale**
- Nessuna modifica applicativa; nessuna email inviata.

## 1. Identificazione e assegnazione territoriale

Il JSON `frontend/src/content/comuni-istat.json` su `main` contiene:

`["026022","Cordignano","TV","Veneto",45.949,12.416,"cordignano",0]`

Blob SHA: `a8f5a455605b6e641cd83c80b730d97a389e232f`. Il Comune non compare in `frontend/src/config/comuni/demo/index.ts` e non ha una voce in `frontend/src/config/comuni/destinatari.ts` su `main`.

Cordignano è nell'elenco dei 28 Comuni dell'ATS VEN_07 – Conegliano, secondo l'Allegato A al Decreto regionale n. 20219 del 20/10/2026, già documentato nel registro condiviso del lotto.

Fonte territoriale:
https://burv-be.regione.veneto.it/api/PublicAtti/594404/DownloadAttachmentAtto/ALLEGATO%20A.PDF
Consultata il 01/12/2026.

## 2. Servizi Sociali comunali

La pagina istituzionale «Servizi Sociali» indica assistenza e supporto sociale, gestione dei servizi per persone anziane, persone con disabilità e persone in difficoltà.

- Sede: Via Vittorio Veneto, 2, 31016 Cordignano (TV).
- Telefono Servizi Sociali: 0438 779780.
- Email ordinaria: sociale@comune.cordignano.tv.it.
- PEC: comune.cordignano@halleycert.it.
- Orari pubblicati: martedì 10:30–12:30 e 17:00–18:00; mercoledì 08:30–12:30; venerdì 10:30–12:30; sabato 08:30–12:00; lunedì e giovedì chiuso.

Fonte:
https://www.comune.cordignano.tv.it/amministrazione/unita_organizzativa/servizi-sociali/
Ultimo aggiornamento indicato: 30/10/2024; consultata il 01/12/2026. I recapiti sono quindi pubblicati, ma la loro attualità va riconfermata prima dell'inserimento.

La pagina del Consiglio Comunale, aggiornata il 20/08/2026, mostra anche la casella ordinaria posta@comune.cordignano.tv.it e la PEC dell'ente. La casella ordinaria è un candidato per il destinatario generico, ma la pagina non è quella del Protocollo: non inserirla come recapito «Scrivi al tuo Comune» senza una conferma nella pagina specifica del Protocollo/URP.

Fonte:
https://www.comune.cordignano.tv.it/amministrazione/unita_organizzativa/consiglio-comunale/
Consultata il 01/12/2026.

## 3. Misure comunali 2026

### 3.1 Contributo per trasporto scolastico di studenti con disabilità

Il Comune ha pubblicato il 22/10/2026 un avviso per un contributo economico alle famiglie residenti a Cordignano per la gestione del trasporto scolastico di studenti con disabilità che frequentano scuola dell'infanzia, primaria o secondaria di primo grado.

La pagina ufficiale elenca:
- avviso: file DOC;
- modulo di domanda: file DOCX.

Fonti:
- pagina comunale: https://www.comune.cordignano.tv.it/novita/contributo-per-trasporto-scolastico-di-studenti-con-disabilita-2/
- avviso DOC: https://www.comune.cordignano.tv.it/wp-content/uploads/2026/10/Avviso-per-Contributo-trasporto-studenti-con-disabilita-10-2026.doc
- modulo DOCX: https://www.comune.cordignano.tv.it/wp-content/uploads/2026/10/Modulo-Domanda-Contrib-trasporto-scolas-stud-disabili-2026.docx

**Limite tecnico verificato:** l'apertura dei due allegati tramite il lettore web ha restituito HTTP 400 «Unsupported content-type» (rispettivamente `application/msword` e `application/vnd.openxmlformats-officedocument.wordprocessingml.document`). Il tentativo di download del DOC nel container è fallito. Non sono quindi verificati importo, scadenza, spese ammissibili, documenti, canale e criteri dettagliati. Non inserire in app dettagli oltre all'esistenza dell'avviso e alla platea generale descritta dalla pagina.

### 3.2 Contributi scolastici per famiglie — edizioni scadute

**Contributo prima media 2026/2027.** Il Comune ha pubblicato il 04/08/2026 un contributo fisso di 100 euro per studenti residenti iscritti alla classe prima della scuola secondaria di primo grado presso il plesso di Cordignano. La domanda doveva essere inviata al Protocollo entro il 31/10/2026. Termine trascorso.

Fonte:
https://www.comune.cordignano.tv.it/novita/assegnazione-contributo-economico-alle-famiglie-degli-studenti-residenti-a-cordignano-ed-iscritti-alla-classe-1-della-scuola-secondaria-di-primo-grado-i-nievo-a-s-2025-26-copy/
Pubblicata il 04/08/2026; consultata il 01/12/2026.

**Contributo centri estivi 2026.** Il Comune prevedeva per minori residenti di 3–14 anni iscritti a un centro estivo nel territorio comunale di almeno sette settimane: 50% della quota settimanale per il secondo figlio; 100% dal terzo figlio; per il primo figlio, fino al 30% della quota se ISEE fino a 15.000 euro, nei limiti del budget. Termine domande: 12/09/2026. Termine trascorso.

Fonte:
https://www.comune.cordignano.tv.it/novita/contributo-economico-per-favorire-e-promuovere-la-frequenza-dei-centri-estivi-2025-per-bambini-e-ragazzi-dai-3-ai-14-anni-copy/
Pubblicata il 23/06/2026; consultata il 01/12/2026.

**Altre scadenze 2026 individuate.** L'indice ufficiale delle novità comunali mostra:
- bonus SAVNO 2026, ISEE 9.796–15.000 euro, termine 16/11/2026 ore 12:00;
- liberalità Piave Servizi 2026, termine 30/11/2026.
Entrambi i termini sono trascorsi al 01/12/2026. Non sono state trasferite in app condizioni o importi non acquisiti integralmente.

Fonte indice:
https://www.comune.cordignano.tv.it/novita/?tipo=comunicato-stampa
Consultata il 01/12/2026.

### 3.3 Sostegno ad anziani non autosufficienti — fonte 2025/2026 da aggiornare

La pagina comunale del 12/06/2025 descrive il progetto DGR Veneto 564/2025 per persone anziane non autosufficienti, di norma ultrasessantacinquenni, assistite a domicilio. Riporta requisiti, tra cui valutazione SVaMa almeno 70 e ISEE sociosanitario non superiore a 40.000 euro, e domanda telematica o tramite sportelli distrettuali. La pagina è relativa all'annualità 2025/2026 e non prova l'apertura di una nuova finestra al 01/12/2026. Non presentare la misura come aperta senza avviso aggiornato.

Fonte:
https://www.comune.cordignano.tv.it/novita/dgr-564-2025-sostegno-nella-gestione-dei-carichi-assistenziali-della-persona-anziana-non-autosufficiente/
Pagina pubblicata il 12/06/2025, aggiornata il 13/06/2025; consultata il 01/12/2026.

## 4. Misure regionali e ATS VEN_07

Cordignano appartiene all'ATS VEN_07. La DGR n. 1266 del 30/10/2026 assegna all'Ambito una quota complessiva di 174.316,93 euro per le linee regionali a favore delle famiglie fragili; non è un importo individuale né un bando comunale automaticamente aperto. Non è stato acquisito l'avviso operativo locale 2026.

La DGR n. 1421 del 26/11/2026 sulla distinta sperimentazione da 500 euro non include VEN_07. Non attribuire quel contributo a Cordignano.

Fonti già verificate nel lotto:
- DGR 1266/2026: https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=595534
- DGR 1421/2026: https://bur.regione.veneto.it/BurvServices/pubblica/DettaglioDgr.aspx?id=597705
Consultate il 30/11/2026.

## 5. Esenzione ticket

Cordignano ricade nell'ULSS 2. Le procedure ULSS 2 per le esenzioni da invalidità civile e da invalidità/infortunio sul lavoro sono già documentate nel lotto Veneto. In questa ricognizione non è stato verificato lo sportello amministrativo distrettuale competente per i residenti di Cordignano, né sono state acquisite tutte le condizioni dei singoli codici.

## 6. Associazioni

Non è stata completata la verifica dell'elenco comunale delle associazioni e delle attività effettivamente utili a persone con disabilità, anziani e caregiver. Nessuna associazione è proposta per l'app.

## 7. Stato reale e prossimi passi

- Comune: solo anagrafica, non scheda parziale.
- Campi documentati: Servizi Sociali (pagina non recente); esistenza di un avviso 2026 per trasporto scolastico di studenti con disabilità; misure familiari scolastiche con termini scaduti; appartenenza all'ATS VEN_07.
- Campi mancanti: dettagli dell'avviso trasporto disabili; associazioni; sportello ULSS 2 competente; destinatario generico Protocollo/URP; avviso operativo locale DGR 1266.
- Prima di ogni eventuale richiesta, controllare l'archivio Drive classificato e le email già inviate. In questa esecuzione non è stato consultato il registro Drive delle corrispondenze.
- Nessuna richiesta istituzionale inviata; non applicare lo stato «CHIUSO – IN ATTESA DI RISCONTRO».
- Nessuna scheda creata e nessuna modifica a `bonus.ts`, `destinatari.ts`, anagrafica o UI.
