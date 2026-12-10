# Codognè (TV) — ricognizione istituzionale per TutelApp

- Data verifica: 30/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Regione assegnata: Veneto
- ATS: VEN_07 – Conegliano
- Codice ISTAT: 026019
- Slug: `codogne`
- Stato anagrafica su main: presente, `ha_scheda=0`
- Stato scheda: **solo anagrafica; ricognizione documentale parziale**
- Nessuna modifica applicativa; nessuna email inviata.

## 1. Identificazione e assegnazione territoriale

Il file `frontend/src/content/comuni-istat.json` su `main` contiene la riga:

`["026019","Codognè","TV","Veneto",45.8668,12.4339,"codogne",0]`

Blob SHA del file verificato: `a8f5a455605b6e641cd83c80b730d97a389e232f`. Il file `frontend/src/config/comuni/demo/codogne.ts` e la relativa voce in `frontend/src/config/comuni/demo/index.ts` non risultano presenti su `main`.

Codognè è il Comune n. 3 dell'elenco dei 28 Comuni dell'ATS VEN_07 – Conegliano, secondo l'Allegato A al Decreto regionale n. 20219 del 20/10/2026 già documentato nel registro condiviso `docs/registro/2026-11-30-chatgpt-veneto-ats-ven07-aggiornamento.md`.

Fonte territoriale: Regione del Veneto, Allegato A al Decreto n. 20219 del 20/10/2026, pp. 32–34:
https://burv-be.regione.veneto.it/api/PublicAtti/594404/DownloadAttachmentAtto/ALLEGATO%20A.PDF
Consultata il 30/11/2026.

## 2. Servizi sociali comunali

La pagina istituzionale dell'Ufficio Servizi Sociali, aggiornata il 04/05/2026, attribuisce all'ufficio assistenza domiciliare, servizi all'infanzia e agli anziani e gestione delle prestazioni sociali locali. Riporta:
- sede: via Roma 2, 31013 Codognè (TV);
- telefono: 0438 793205;
- email ordinaria dell'ufficio: servizisociali@comune.codogne.tv.it;
- PEC: info.comune.codogne.tv@pecveneto.it;
- ricevimento solo su appuntamento.

Fonte:
https://www.comune.codogne.tv.it/amministrazione/unita_organizzativa/servizi-sociali/
Consultata il 30/11/2026; ultimo aggiornamento indicato 04/05/2026.

### Prestazioni documentate

**Assistenza domiciliare.** Rivolta a persone anziane, adulti non autosufficienti, minori, persone con disabilità e nuclei familiari a rischio di emarginazione, residenti o domiciliati nel Comune. Prevede interventi OSS a domicilio; accesso tramite colloquio con l'assistente sociale e visita domiciliare; modulo e ISEE; compartecipazione economica sulla base dell'ISEE. La pagina di dettaglio risulta aggiornata il 22/09/2023: requisiti e tariffe vanno riconfermati prima dell'inserimento applicativo.
https://www.comune.codogne.tv.it/servizio/assistenza-domiciliare/

**Pasti a domicilio.** Rivolti ad anziani, persone con disabilità o con parziale/totale non autosufficienza e a chi non riesce a preparare pasti adeguati. Il Comune valuta la richiesta e autorizza il servizio; è previsto un modulo; la tariffa dipende dal regolamento comunale dell'anno in corso. Pagina aggiornata il 22/09/2023.
https://www.comune.codogne.tv.it/servizio/pasti-a-domicilio/

**Trasporto sociale.** La scheda comunale indicizzata indica destinatari anziani, persone con disabilità o in disagio sociale, residenti o domiciliati a Codognè; colloquio e valutazione dell'assistente sociale; trasporti verso strutture di cura, riabilitazione e terapie; compartecipazione secondo il regolamento tariffario. Il tentativo di apertura diretta della pagina ha restituito timeout: prima dell'inserimento occorre riacquisire il testo completo e il regolamento.
https://www.comune.codogne.tv.it/servizio/servizio-di-trasporto-sociale/
Esito tecnico 30/11/2026: timeout del lettore web.

**Centri di sollievo.** La pagina comunale indica famiglie che assistono persone con deterioramento cognitivo lieve o moderato; accesso dopo valutazione geriatrica e autorizzazione del Centro per il Decadimento Cognitivo. Il servizio è gratuito, aperto due mattine a settimana; la scheda riporta mercoledì e venerdì 8:30–11:30, presso l'associazione L'Oasi – Centro Anziani Codognè, a cura dell'associazione di volontariato ESSERCI. Pagina aggiornata il 22/09/2023: orari e gestione da riconfermare.
https://www.comune.codogne.tv.it/servizio/i-centri-di-sollievo/

**Segretariato sociale.** Servizio gratuito di informazione, consulenza e orientamento per tutta la cittadinanza; la pagina indica lunedì pomeriggio o mercoledì mattina su appuntamento. Pagina aggiornata il 15/11/2023.
https://www.comune.codogne.tv.it/servizio/segretariato-sociale/

**Contributo per assistenza a familiare non autosufficiente.** La pagina comunale, marcata come servizio attivo e aggiornata il 17/03/2025, descrive la richiesta di contributi erogati annualmente dalla Regione e collegati all'Impegnativa di Cura Domiciliare. La domanda è online, con SPID/CIE, ISEE, documenti d'identità e SVAMA semplificata; il servizio indica fino a 30 giorni per l'esito e precisa che l'eventuale contributo dipende da requisiti, budget e impegnative disponibili. La pagina non identifica un importo 2026 né prova da sola la disponibilità di fondi per l'annualità corrente.
https://www.comune.codogne.tv.it/servizio/presentare-domanda-per-un-contributo/

**Telesoccorso e telecontrollo.** Il servizio compare nell'elenco collegato alla pagina ufficiale dei Servizi Sociali; il tentativo di apertura della pagina di dettaglio ha restituito timeout. Non inserire requisiti, tariffe o recapiti specifici finché la pagina non è acquisita.
https://www.comune.codogne.tv.it/servizio/servizio-di-telecontrollo-e-telesoccorso-domiciliare/
Esito tecnico 30/11/2026: timeout.

## 3. Misure economiche comunali e sovracomunali

### 3.1 Agevolazione idrica 2026 — scadenza 30 novembre

L'avviso comunale del 28/10/2026 riguarda esclusivamente residenti a Codognè con contratto di utenza idrica a uso domestico residente e ISEE valido non superiore a 16.000 euro. L'importo varia in base all'ISEE e al numero dei componenti del nucleo secondo il regolamento; la pagina non pubblica la tabella degli importi.

La pagina comunale indica:
- domanda all'Ufficio Servizi Sociali entro il 30/11/2026;
- attestazione ISEE;
- ultima bolletta oppure contratto Piave Servizi;
- documento d'identità;
- telefono per chiarimenti: 0438 793205.

Fonti:
- avviso comunale, 28/10/2026: https://www.comune.codogne.tv.it/novita/agevolazioni-economiche-per-la-spesa-del-servizio-idrico-integrato-per-gli-utenti-domestici-in-disagio-economico-anno-2026/
- informativa comunale, protocollo 12845/2026, 26/10/2026: https://www.comune.codogne.tv.it/wp-content/uploads/2026/10/AGEVOLAZIONI-ECONOMICHE-UTENZE-ACQUA-ANNO-2026.pdf
- modulo Piave Servizi, protocollo Piave Servizi (U) n. 0029805/2026 del 21/10/2026: https://www.comune.codogne.tv.it/wp-content/uploads/2026/10/Domanda.pdf
- delega per consegna tramite incaricato: https://www.comune.codogne.tv.it/wp-content/uploads/2026/10/Delega-per-la-consegna-della-domanda.pdf
- pagina generale Centralino–Protocollo (aggiornata 14/10/2026): https://www.comune.codogne.tv.it/amministrazione/unita_organizzativa/centralino-protocollo/

Il PDF principale `Domanda.pdf` non è stato acquisito (web: «Cache miss»; download: fallito). Il PDF di delega è stato letto: disciplina la consegna da parte di un incaricato e non prova l'accettazione di email, PEC, fax o posta per questa specifica misura.

**Incoerenza procedurale rilevante, non risolta.** La pagina comunale afferma che la domanda va presentata personalmente all'Ufficio Servizi Sociali. Il Comune collega anche un modulo di delega per la consegna, che permette a un incaricato di consegnare la domanda, ma non documenta un invio a distanza. Il PDF principale della domanda non è stato acquisito: l'apertura web ha restituito «Cache miss» e il download è fallito. Non è quindi verificato se quel modulo contenga ulteriori modalità di trasmissione. La pagina del Centralino–Protocollo descrive la ricezione generale della corrispondenza anche tramite email/PEC/fax, ma non prova che questa specifica domanda possa essere presentata con tali canali. Non attribuire una modalità remota alla misura senza una conferma specifica.

La stessa data di scadenza è interessata da un avviso comunale pubblicato il 18/11/2026: lunedì 30/11/2026 tutti gli uffici comunali restano chiusi al pubblico; la sola reperibilità dell'Anagrafe dalle 9:00 alle 11:00 è limitata alle denunce di morte in scadenza. La pagina di chiusura è stata trovata nella ricerca del sito istituzionale, ma l'apertura diretta ha restituito timeout.

Fonte chiusura:
https://www.comune.codogne.tv.it/novita/30-novembre-2026-chiusura-uffici-per-festa-patronale/
Data avviso: 18/11/2026. Esito apertura diretta 30/11/2026: timeout.

Alla verifica del 30/11/2026 alle ore 20:10, il termine è quello odierno e gli uffici risultano annunciati chiusi. **Non è stata acquisita una conferma comunale specifica di un canale alternativo** e il modulo principale non è stato leggibile. La sola delega non prova che la domanda possa essere inviata a distanza. Non affermare che la scadenza sia stata prorogata e non presentare come certo un canale diverso dalla consegna personale indicata nell'avviso. Questa criticità va segnalata e chiarita prima di riportare la procedura in app come univoca.

### 3.2 Agevolazione rifiuti 2026 — scaduta

L'avviso comunale del 28/08/2026 prevedeva una riduzione sulla quota fissa della tariffa rifiuti per residenti in disagio economico:
- ISEE da 9.796 a 15.000 euro: domanda entro il 15/11/2026;
- ISEE inferiore a 9.796 euro: bonus sociale automatico, senza domanda, tramite incrocio Sgate.
La scadenza della procedura comunale è trascorsa il 15/11/2026. La pagina non specifica l'importo individuale.
https://www.comune.codogne.tv.it/novita/agevolazioni-economiche-per-il-servizio-di-gestione-dei-rifiuti-anno-2026/
Fonte: Comune di Codognè, 28/08/2026; consultata il 30/11/2026.

### 3.4 Altre misure comunali per famiglie — istruzione

**Borse di studio comunali per merito 2025/2026.** Il Comune ha pubblicato il 05/10/2026 un bando per residenti che hanno concluso la scuola secondaria di primo grado con voto 10 e si sono iscritti al primo anno della secondaria di secondo grado, oppure che hanno concluso la secondaria di secondo grado con almeno 90/100 e si sono iscritti al primo anno universitario. Importi pubblicati: 125 euro per il primo caso e 250 euro per il secondo. La pagina dettagliata riporta scadenza 31/10/2026; la homepage comunale indicizzata riporta invece 09/11/2026. Entrambe le date sono trascorse al 30/11/2026; la discordanza va conservata nel registro, non presentare il bando come aperto.
https://www.comune.codogne.tv.it/novita/borse-di-studio-comunali-per-merito-anno-scolastico-2025-2026/
Fonte: Comune di Codognè, 05/10/2026; consultata il 30/11/2026.

**Contributo «Obiettivo istruzione» 2026/2027.** L'indice delle notizie del Comune (12/10/2026) elenca un contributo per tutte le famiglie residenti con studenti iscritti alla classe prima della scuola secondaria di primo grado di Codognè. La pagina di dettaglio non è stata recuperata e non sono noti importo, requisiti ulteriori, modalità e scadenza. È una misura da approfondire; non inserirla in app finché non è disponibile la fonte completa.
https://www.comune.codogne.tv.it/novita/
Fonte: indice ufficiale delle notizie, consultato il 30/11/2026.

### 3.3 Carta Dedicata a Te 2026–2027

Il Comune ha pubblicato il 05/11/2026 l'avviso relativo all'elenco dei beneficiari della Carta Dedicata a Te 2026. È una misura nazionale, non un bonus istituito dal Comune. L'INPS indica un contributo di **500 euro per ciascuna annualità** 2026 e 2027 (1.000 euro complessivi nel biennio), con prima ricarica dal 04/11/2026 e seconda tranche da aprile 2027; una sola lista dei beneficiari vale per entrambe le annualità. L'ISEE ordinario non deve superare 15.000 euro; i beneficiari sono individuati dall'INPS senza domanda e sono previste esclusioni per chi riceve altre misure di sostegno indicate dall'Istituto. Per conservare la quota 2026, il primo acquisto va effettuato entro il 16/12/2026.

Fonti:
- Comune di Codognè, elenco beneficiari pubblicato il 05/11/2026: https://www.comune.codogne.tv.it/novita/carta-dedicata-a-te-elenco-dei-beneficiari-2026/
- INPS, «Carta “Dedicata a te”: modalità operative per il 2026-2027», pubblicazione 24/09/2026: https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.09.carta-dedicata-a-te-modalit-operative-per-il-2026-2027.html
Consultate il 30/11/2026. Non copiare nell'archivio TutelApp nominativi o codici presenti nell'elenco dei beneficiari.

## 4. Misure regionali e ATS VEN_07

La DGR Veneto n. 1266 del 30/10/2026, pubblicata nel BUR n. 153 del 03/11/2026, assegna all'ATS VEN_07 una quota complessiva di 174.316,93 euro per le linee regionali a favore delle famiglie fragili. È una quota assegnata all'Ambito, non un importo individuale e non un avviso comunale automaticamente aperto.

La DGR n. 1421 del 26/11/2026, relativa alla distinta sperimentazione da 500 euro per nuclei con parti trigemellari o almeno quattro figli, non include VEN_07. Non attribuire quel contributo sperimentale a Codognè.

Fonti:
- DGR 1266/2026: https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=595534
- Allegato A: https://burv-be.regione.veneto.it/api/PublicAtti/595534/DownloadAttachmentAtto/Dgr_1266_26_AllegatoA.pdf
- Allegato B: https://burv-be.regione.veneto.it/api/PublicAtti/595534/DownloadAttachmentAtto/Dgr_1266_26_AllegatoB.pdf
- DGR 1421/2026: https://bur.regione.veneto.it/BurvServices/pubblica/DettaglioDgr.aspx?id=597705
Consultate il 30/11/2026.

**Dato mancante:** nelle pagine istituzionali consultate non è stato reperito l'avviso operativo 2026 dell'ATS VEN_07 con apertura, modulistica, criteri locali e scadenze. Il mancato reperimento non prova che l'intervento non sia attivo.

## 5. Esenzione ticket e servizi sanitari territoriali

### Procedure ULSS 2

Le pagine ufficiali ULSS 2 indicizzate descrivono:
- C01 e C02 per le specifiche condizioni di invalidità civile totale, con o senza indennità di accompagnamento;
- L01–L04 per invalidità da lavoro e infortunio, con le condizioni distinte per codice;
- richiesta online tramite SPID/CIE oppure presso gli sportelli amministrativi distrettuali, secondo la pagina della singola esenzione.

Le pagine C01/C02 e L01–L04 indicano aggiornamento 03/02/2026. L'apertura diretta del dominio ULSS 2 ha restituito HTTP 403 al lettore web; i contenuti sono stati acquisiti dai risultati indicizzati. La procedura per esenzione da patologia è distinta e la relativa pagina risulta aggiornata il 28/03/2024.

Fonti:
- https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-civile
- https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-e-infortunio-sul-lavoro
- https://www.aulss2.veneto.it/Richiedere-lesenzione-per-patologia

### Casa della Comunità di Codognè

La pagina ufficiale ULSS 2, aggiornata il 05/06/2026, elenca la Casa della Comunità di Codognè in via Giannino Ancillotto 20 e indica tra i servizi PUA/CUP, punto prelievi per pazienti fragili, ADI e altri servizi territoriali. I Comuni afferenti indicati sono Codognè, Gaiarine, Godega di Sant'Urbano, Mareno di Piave, Orsago, San Fior, San Vendemiano e Vazzola. Lo sportello PUA/CUP è indicato dal lunedì al venerdì 9:00–13:00.

La pagina ULSS 2 ha restituito HTTP 403 all'apertura diretta; il Comune ha comunque pubblicato il 21/09/2026 un avviso sull'incontro di presentazione della Casa della Comunità, e la homepage comunale ha riportato l'apertura della struttura nel novembre 2026.

Fonti:
- ULSS 2, Casa della Comunità di Codognè: https://www.aulss2.veneto.it/Casa-della-Comunita-di-Codogne
- Comune di Codognè, avviso 21/09/2026: https://www.comune.codogne.tv.it/novita/incontro-di-presentazione-della-casa-di-comunita-di-codogne/

**Limite:** non è documentato che il PUA/CUP della Casa della Comunità rilasci direttamente tutte le esenzioni ticket. Non attribuire questa competenza allo sportello senza una fonte ULSS esplicita. Per la scheda servono recapiti e sedi degli sportelli amministrativi distrettuali competenti per ciascun codice di esenzione.

## 6. Associazioni

La pagina comunale «Associazioni nel comune», consultata il 30/11/2026, elenca 34 voci. Tra quelle di interesse sociale o potenzialmente utili per la comunità compaiono:
- A.P.S. – Auser Oasi Codognè;
- Arthur's Club Cimavilla;
- Centro Italiano Femminile (CIF);
- Essenza;
- Musico A.P.S.;
- Roverbasso Club APS;
- Uomo Mondo Onlus;
- Amici della mela cotogna;
- Gruppo Alpini Codognè;
- AVIS sezione di Codognè.

La classificazione e le descrizioni del sito non dimostrano che ogni associazione eroghi servizi a persone con disabilità, anziani o caregiver. Non attribuire trasporti, assistenza o contributi senza verificare le singole schede. L'elenco pubblicato è una pagina comunale di associazioni, non una conferma di iscrizione al RUNTS o di convenzione con il Comune.

Fonte:
https://www.comune.codogne.tv.it/associazioni/
Consultata il 30/11/2026.

## 7. Destinatario «Scrivi al tuo Comune»

La pagina istituzionale dell'Area Demografici – Sociale, aggiornata il 21/01/2026, pubblica:
- email ordinaria generale: **comune@comune.codogne.tv.it**;
- PEC generale: **info.comune.codogne.tv@pecveneto.it**;
- telefono centralino: 0438 7931.

Per i quesiti specifici ai Servizi Sociali è pubblicata la casella ordinaria **servizisociali@comune.codogne.tv.it**, telefono 0438 793205.

Fonte:
https://www.comune.codogne.tv.it/amministrazione/unita_organizzativa/demografici-sociale/
Consultata il 30/11/2026.

La voce non è stata inserita in `destinatari.ts`: il file è già modificato dalla PR aperta #423 e non può essere toccato in questa esecuzione. La proposta di inserimento va ripresa dopo la chiusura/risoluzione del conflitto e una nuova lettura del file.

## 8. Verifica archivi e corrispondenza

- Ricerca Gmail per «Codognè» e verso le caselle istituzionali del Comune: nessuna conversazione restituita.
- Ricerca bozze Gmail per «Codognè»: nessuna bozza restituita.
- Files Library: ricerca e find nel file `comuni-email-servizi-sociali-verifica.csv` e nel documento `Prompt_Claude_risposte_enti_2026-11-11.md`: nessuna corrispondenza esatta per «Codognè»/«codogne».
- Non è disponibile in questa esecuzione un connettore Google Drive per consultare la cartella di corrispondenza classificata da Claude. La ricerca nella Library non equivale alla verifica completa della cartella Drive.

Nessuna richiesta inviata, nessuna email duplicata e nessuno stato «CHIUSO – IN ATTESA DI RISCONTRO».

## 9. Stato e dati mancanti

Codognè resta **solo anagrafica**. Non esiste una scheda comunale dedicata e non è stata eseguita alcuna scrittura applicativa.

Prima di creare la scheda occorre:
1. reperire l'avviso operativo ATS VEN_07 per DGR 1266/2026;
2. acquisire il PDF principale della domanda idrica e chiarire con fonte ufficiale se sia ammesso un canale diverso dalla consegna personale, dato che gli uffici risultano chiusi il 30/11/2026;
3. verificare importi e regolamento tariffario aggiornato per trasporto, assistenza domiciliare e pasti;
4. acquisire il testo completo del trasporto sociale e del telesoccorso/telecontrollo (timeout);
5. verificare l'annualità 2026 e la disponibilità finanziaria della misura regionale ICD;
6. ottenere i recapiti degli sportelli ULSS 2 per esenzioni ticket e chiarire se la Casa della Comunità gestisca anche tali pratiche;
7. verificare contatti e attività delle associazioni che potrebbero essere utili a persone con disabilità, anziani e caregiver;
8. verificare il contenuto dell'archivio Drive condiviso da Claude prima di inviare qualsiasi richiesta;
9. verificare a vista l'avviso UI richiesto dalla issue #270 sulla preview applicativa.

Non dichiarare la scheda completa, non usare «nessun bonus esistente» e non classificare l'intero Comune come in attesa di riscontro. La sola ricerca documentale non è un completamento.
