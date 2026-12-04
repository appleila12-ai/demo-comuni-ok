# Proposta documentale — Oderzo (TV)

- Data verifica: 01/12/2026
- Codice ISTAT: 026051
- Codice catastale: F999
- Regione / provincia: Veneto, Treviso
- Ambito: ATS VEN_09 — Treviso
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Stato: **PARZIALE — informazioni mancanti/non documentate; nessuna richiesta ufficiale di dati inviata**
- Modifiche applicative: nessuna. Questa proposta non rende il Comune selezionabile e non certifica la completezza della scheda.

## 1. Presenza anagrafica e stato della scheda

Il record ISTAT 026051 — Oderzo è presente in `frontend/src/content/comuni-istat.json` su `main`, con `ha_scheda=0`. Sul ramo della PR #423:
- non esiste `frontend/src/config/comuni/demo/oderzo.ts`;
- `oderzo` non compare in `frontend/src/config/comuni/demo/index.ts`;
- `oderzo` non compare in `frontend/src/config/comuni/destinatari.ts`.

Il file `destinatari.ts` è già modificato dalla PR aperta: non viene toccato. Non è stato eseguito `segna-scheda.js --scrivi`; non sono state modificate l'anagrafica o le coordinate.

Fonte anagrafica: ISTAT, “Codici delle unità amministrative”, pagina consultata il 01/12/2026:
https://www.istat.it/classificazione/codici-dei-comuni-delle-province-e-delle-regioni/

### Appartenenza all'ATS VEN_09

Oderzo è incluso nell'ATS VEN_09 — Treviso, il cui Comune capofila è Treviso. L'elenco dei 37 Comuni è riportato nell'avviso del Comune di Treviso capofila, protocollo GE/2025/0128464 del 29/08/2025; Oderzo compare al n. 19.

Fonte:
https://www.comune.treviso.it/myportal/C_L407/api/content/download?id=68b16b23193f59008bf27174
Consultata il 01/12/2026.

## 2. Servizi sociali e primo accesso

Un avviso comunale del 2025 identifica il settore come **Servizi alla Persona — Ufficio Assistenza**. Per informazioni sul bando 2025 riportava i numeri 0422/812209 e 0422/812235, dal lunedì al venerdì 9:00–12:00. Questi recapiti sono documentati in un atto del 2025 e non sono trasferiti in app come contatti correnti senza una nuova verifica.

Il portale comunale attuale riporta invece i recapiti generali:
- Comune di Oderzo, via Giuseppe Garibaldi 14, 31046 Oderzo (TV);
- telefono 0422 8121;
- email ordinaria URP: urp@comune.oderzo.tv.it;
- PEC: protocollo.comune.oderzo.tv@pecveneto.it.

Fonti:
- Bando comunale centri estivi 2025, intestazione “Servizi alla Persona — Ufficio Assistenza” e recapiti del servizio:
  https://www.comune.oderzo.tv.it/myportal/C_F999/api/content/download?id=683ead9d79eb09008dcb8de5
- Portale comunale, sezione Tributi, finanze e contravvenzioni, con recapiti generali:
  https://pagamentipa.comune.oderzo.tv.it/it/page/tributi-finanze-e-contravvenzioni
Consultate il 01/12/2026.

### Servizio sociosanitario territoriale documentato

L'ULSS 2 pubblica il Consultorio Familiare Treviso Nord e indica la sede di Oderzo in via Manin 46, telefono 0422 715667, email iafc.trevisonord@aulss2.veneto.it. Il servizio offre assistenza, sostegno e consulenza al singolo, alla coppia e alla famiglia; le prestazioni consultoriali sono gratuite e si accede previo appuntamento. Ultimo aggiornamento indicato: 17/03/2026.

Fonte:
https://www.aulss2.veneto.it/Consultorio-Familiare-Treviso-Nord
Consultata il 01/12/2026.

## 3. Misure regionali e dell'ATS pertinenti

Le quote indicate di seguito sono risorse assegnate all'ATS o all'ULSS, non importi automaticamente spettanti a ciascun residente di Oderzo.

### Famiglie fragili — DGR 1266/2026

La DGR 1266 del 30/10/2026 assegna all'ATS VEN_09 — Treviso **350.247,89 euro** per l'attuazione degli interventi 2026 a favore delle famiglie fragili. Le fattispecie regionali comprendono famiglie con figli minori rimasti orfani, famiglie monoparentali e genitori separati/divorziati, famiglie con parti trigemellari o almeno quattro figli. Le linee di indirizzo prevedono, per gli interventi ordinari, un ISEE non superiore a 20.000 euro; gli ATS definiscono l'attuazione territoriale e valutano le situazioni. La quota ATS non è un contributo individuale.

Non è stato individuato un avviso operativo 2026 dell'ATS VEN_09 con calendario e modalità di domanda per i residenti di Oderzo. Non presentare la misura come domanda aperta sulla sola base del riparto.

Fonti:
- DGR 1266/2026, Allegato B — riparto ATS:
  https://burv-be.regione.veneto.it/api/PublicAtti/595534/DownloadAttachmentAtto/Dgr_1266_26_AllegatoB.pdf
- DGR 1266/2026, Allegato A — linee di indirizzo:
  https://burv-be.regione.veneto.it/api/PublicAtti/595534/DownloadAttachmentAtto/Dgr_1266_26_AllegatoA.pdf
Consultati il 01/12/2026.

### Contributo sperimentale di 500 euro — DGR 1421/2026

La DGR 1421 del 26/11/2026 introduce per il 2026 una sperimentazione in cinque ATS, fra cui VEN_09 — Treviso, per nuclei con parti trigemellari o almeno quattro figli e ISEE non superiore a 40.000 euro. Il contributo è forfettario di **500 euro per nucleo familiare** e sostiene spese scolastiche, educative, sportive e di trasporto. All'ATS VEN_09 sono assegnate **50 quote, pari a 25.000 euro**. L'ATS deve predisporre la graduatoria e riconoscere i contributi fino a esaurimento delle quote.

Non è stato individuato un avviso locale con apertura delle domande, modulo e calendario. La misura è approvata, ma non è ancora pronta per essere presentata in app come domanda aperta.

Fonti:
- DGR 1421/2026:
  https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=597705
- Allegato B, riparto quote ATS:
  https://burv-be.regione.veneto.it/api/PublicAtti/597705/DownloadAttachmentAtto/Dgr_1421_26_AllegatoB.pdf
Consultati il 01/12/2026.

### Fondo per il Progetto di Vita — DGR 1146/2026

La DGR 1146 del 13/10/2026 assegna all'ATS VEN_09 — Treviso **183.421 euro** per l'annualità 2025 del Fondo per l'implementazione dei Progetti di Vita individuali, personalizzati e partecipati. Il Fondo è integrativo del budget del Progetto di Vita e sostiene prestazioni personalizzate e non standardizzabili, ad esempio inclusione sociale, accompagnamento nei contesti culturali/sportivi, supporti alla vita indipendente e trasporti connessi a lavoro o cure. Non è un bonus in denaro autonomo né una domanda standardizzata: l'utilizzo è valutato nell'ambito del Progetto di Vita e dell'UVM.

Fonte: BUR Veneto n. 141 del 16/10/2026, DGR 1146 e Allegato B:
https://burv-be.regione.veneto.it/api/PublicBollettini/141/16-10-2026/preview/pdf#page=95
Consultata il 01/12/2026.

### Modifica degli strumenti di guida — DGR 1121/2026

La DGR 1121 del 07/10/2026 ripartisce alle Aziende ULSS il contributo previsto dall'art. 27 della Legge 104/1992 per la modifica degli strumenti di guida delle vetture condotte da titolari di patente speciale A, B o C con incapacità motorie permanenti. Il contributo è pari al 20% del costo delle modifiche ammissibili; l'Azienda ULSS verifica la coerenza con le prescrizioni della patente e provvede all'erogazione. Non è stato verificato il canale operativo locale ULSS 2 né un eventuale modulo aggiornato: non indicare un termine o un importo individuale non pubblicato.

Fonte:
https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=593704
Consultata il 01/12/2026.

### Voucher prima infanzia 2026/2027

La misura regionale DGR 830/2026 è già oggetto della proposta condivisa nella PR #423:
`docs/proposte/2026-12-01-chatgpt-veneto-voucher-prima-infanzia-2026-27.md`.
Per Oderzo manca ancora l'avviso operativo dell'ATS VEN_09; non riutilizzare requisiti e importi del ciclo precedente.

## 4. Misure comunali: storico e stato della ricerca 2026

### Contributo centri estivi 2025 — scaduto

Il Comune ha pubblicato un contributo per le famiglie residenti con minori da 0 a 17 anni che frequentavano i centri estivi nell'estate 2025. Le domande erano presentabili dal 03/06/2025 al 30/09/2025. Il contributo copriva fino a otto settimane, con un tetto massimo di 650 euro per nucleo familiare; il bando indicava copertura totale o parziale in base all'ISEE 2025 e copertura totale per minori con disabilità ai sensi dell'art. 3, commi 1 e 3, della Legge 104/1992, senza richiesta di ISEE. La finestra è chiusa: non trasferire requisiti o importi come misura attiva nel 2026.

Fonte:
https://www.comune.oderzo.tv.it/myportal/C_F999/api/content/download?id=683ead9d79eb09008dcb8de5
Consultata il 01/12/2026.

### Voucher prima infanzia 2024 — scaduto

L'avviso comunale relativo alla DGR 1312/2024 prevedeva un voucher da 900 a 1.300 euro per minore per la frequenza di servizi 0–3 anni nel periodo 01/09/2024–31/08/2025, con scadenza delle domande il 15/05/2025 e risorse gestite dall'ATS VEN_09. La misura è storica e non prova l'apertura del ciclo 2026/2027.

Fonte:
https://www.comune.oderzo.tv.it/myportal/C_F999/api/content/download?id=67e54d3a9cb84f008f25c219
Consultata il 01/12/2026.

### Ricerca di misure 2026

Sono state cercate nel portale comunale e nelle pagine/notizie istituzionali le misure 2026 per famiglie, disabilità, anziani, centri estivi, servizi 0–3 anni e agevolazioni locali. Non è stato trovato un avviso comunale 2026 con requisiti, importo e scadenza per un bonus specifico.

Formula corretta: **nessun bonus comunale specifico individuato nelle fonti ufficiali consultate**. Non affermare che il Comune non abbia bonus o servizi: resta da verificare l'Albo Pretorio e l'eventuale programmazione dell'ATS VEN_09.

## 5. Esenzione ticket — ULSS 2 Marca trevigiana

Per i residenti di Oderzo, l'azienda sanitaria di riferimento è ULSS 2 Marca trevigiana. Le pagine ufficiali aggiornate nel 2026 descrivono le esenzioni per reddito e invalidità civile.

### Esenzioni per reddito

La pagina ULSS 2, aggiornata il 31/03/2026, descrive i codici E01, E02, E03, E04, 7RQ e 6R0, con i relativi requisiti reddituali e anagrafici. Per E01/E03/E04 è indicato l'accesso online al Sistema Tessera Sanitaria con SPID o l'invio del modulo e del documento identificativo a esenzioni.reddito@aulss2.veneto.it. Per E02/7RQ sono indicati SPID, CIE o TS/CNS e la stessa casella email. Per il codice 6R0 la pagina indica il ricorso allo sportello amministrativo distrettuale.

Fonte:
https://www.aulss2.veneto.it/Richiedere-lesenzione-per-reddito
Consultata il 01/12/2026.

### Esenzione per invalidità civile

La pagina ULSS 2, aggiornata il 03/02/2026, descrive le esenzioni C01 e C02 per invalidità civile al 100%, con e senza indennità di accompagnamento. La richiesta può essere effettuata online con SPID/CIE allegando il verbale della commissione medico-legale, oppure agli sportelli amministrativi distrettuali.

Fonte:
https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-civile
Consultata il 01/12/2026.

La pagina generale dei contatti ULSS 2 indica un URP a Oderzo in via Luigi Luzzatti 45, dal lunedì al venerdì 9:00–12:00; questo è un recapito URP, non va confuso con lo sportello amministrativo per le esenzioni. Non è stato verificato quale sportello amministrativo distrettuale sia assegnato ai residenti di Oderzo per tutte le pratiche ticket.

Fonte:
https://www.aulss2.veneto.it/Contatti
Ultimo aggiornamento indicato: 01/06/2026. Consultata il 01/12/2026.

## 6. Associazioni — elenco comunale ufficiale

Il Comune rende disponibile un file denominato “Alboassociazioni 30marzo2026.xls”. Il file distingue associazioni di volontariato, culturali, sportive e altre categorie. Tra i nomi presenti figurano, a titolo di ricognizione:
- Auser Università Popolare di Oderzo;
- A.V.I.S. — Associazione Volontari Italiani Sangue;
- AVO — Associazione Volontari Ospedalieri;
- ADVAR;
- AITSAM;
- Aiutodonna — Oderzo;
- Associazione Parkinsoniani di Treviso ODV;
- A.R.C.A. S.S.D. A R.L.;
- A.S.D. Judo Okinawa Oderzo;
- Arcieri del Torresin;
- Arcieri Franchi Oderzo;
- ASD Piavon;
- Fratta Unita Culturale Sportiva;
- Atl-Etica Impresa Sociale SSD.

Il file contiene anche recapiti riferiti a persone fisiche: non sono copiati in questa proposta né in app. Prima di inserire associazioni occorre selezionare quelle pertinenti e verificare un recapito pubblico generico o un sito istituzionale dell'associazione.

Fonte:
https://www.comune.oderzo.tv.it/myportal/C_F999/api/content/download?id=68c2a0696a6884008b29fb71
File intestato “Alboassociazioni 30marzo2026.xls”; consultato il 01/12/2026.

## 7. Destinatario “Scrivi al tuo Comune”

Il recapito generale attualmente pubblicato dal portale comunale è:
- email ordinaria: urp@comune.oderzo.tv.it;
- PEC: protocollo.comune.oderzo.tv@pecveneto.it;
- telefono: 0422 8121;
- indirizzo: via Giuseppe Garibaldi 14, 31046 Oderzo (TV).

La casella URP è un destinatario generico dell'ente ed è la candidata per “Scrivi al tuo Comune”. Non viene inserita in `destinatari.ts`, già modificato dalla PR #423.

Fonte:
https://pagamentipa.comune.oderzo.tv.it/it/page/tributi-finanze-e-contravvenzioni
Consultata il 01/12/2026.

## 8. Archivio email e richieste già presenti

La ricerca Gmail ha individuato un thread del 29/11/2026 con oggetto “Richiesta di incontro – presentazione di TutelApp al Comune di Oderzo”, inviato a una casella del servizio comunale e con il Comune capofila dell'ATS in copia. Il thread contiene un solo messaggio in uscita e nessuna risposta. Si tratta di una richiesta di incontro/presentazione, non di una richiesta ufficiale di dati sui servizi o sui bonus.

Quindi:
- non esiste, sulla base di quel thread, una richiesta di informazioni mancanti realmente inviata;
- non usare “CHIUSO – IN ATTESA DI RISCONTRO” per le lacune di questa scheda;
- non inviare un nuovo messaggio senza autorizzazione.

La ricerca nella Library non ha individuato un documento classificato di richieste/risposte specifico per Oderzo. In questa sessione non è disponibile un connettore Google Drive: ciò non certifica che non esistano risposte nell'archivio Drive.

## 9. Informazioni mancanti e prossimi passi

1. Confermare con una fonte comunale aggiornata il recapito diretto e gli orari attuali dell'Ufficio Servizi alla Persona / Ufficio Assistenza.
2. Acquisire dall'ATS VEN_09 l'avviso operativo 2026 per DGR 1266 e DGR 1421, con procedura, finestra, documenti, criteri di priorità e quota residua.
3. Verificare eventuali misure comunali 2026 nell'Albo Pretorio e nei servizi online, senza dedurre l'assenza da una pagina vuota.
4. Verificare lo sportello amministrativo ULSS 2 competente per le esenzioni ticket dei residenti di Oderzo.
5. Curare l'elenco delle associazioni del 30/03/2026 e individuare recapiti pubblici generici, senza trasferire dati personali di referenti.
6. Verificare l'archivio Drive classificato da Claude prima di inviare una richiesta ufficiale.

### Bozza non inviata — richiesta dati al Comune

Oggetto: Aggiornamento informazioni sui Servizi alla Persona e sulle misure comunali 2026

Gentili,

stiamo aggiornando la scheda del Comune di Oderzo in TutelApp, per offrire ai cittadini informazioni semplici e verificabili sui Servizi alla Persona, sulle agevolazioni comunali e sui servizi di supporto.

Vi chiediamo cortesemente di indicarci il recapito e gli orari attuali dell'Ufficio Servizi alla Persona / Ufficio Assistenza, le eventuali misure comunali attive nel 2026 e il riferimento corretto per le procedure dell'ATS VEN_09 relative agli interventi regionali per le famiglie fragili e numerose.

Se disponibile, sarebbe utile anche un collegamento all'elenco aggiornato delle associazioni locali e ai relativi recapiti pubblici.

Grazie di cuore per la risposta completa, sono informazioni molto utili per i cittadini. Le inseriremo in TutelApp indicando la vostra risposta come fonte. Se qualcosa cambia o notate un'imprecisione, ci scriva e correggiamo subito.

Trovi gli indirizzi nella firma.

Dott.ssa Ilaria Baudone
Fondatrice di TutelApp

La bozza non è stata inviata.

## 10. Esito

La ricognizione documenta l'appartenenza all'ATS VEN_09, i recapiti generali comunali, il Consultorio ULSS 2, le esenzioni ticket, misure regionali 2026 pertinenti e due bandi comunali storici ormai scaduti. La scheda resta **PARZIALE**: mancano conferme operative e non esiste un file demo.

Nessuna modifica applicativa, nessuna email inviata, nessuna richiesta classificata come in attesa di riscontro, nessun merge o deploy.
