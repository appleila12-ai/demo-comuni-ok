# Gaiarine (TV) — ricognizione istituzionale per TutelApp

- Data verifica: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Regione assegnata: Veneto
- ATS: VEN_07 – Conegliano
- Codice ISTAT: 026031
- Slug: `gaiarine`
- Stato anagrafica su main: presente, `ha_scheda=0`
- Stato: **solo anagrafica; ricognizione documentale parziale**
- Nessuna modifica applicativa; nessuna email inviata.

## 1. Identificazione e assegnazione territoriale

Il JSON `frontend/src/content/comuni-istat.json` su `main` contiene:

`["026031","Gaiarine","TV","Veneto",45.8805,12.4816,"gaiarine",0]`

Blob SHA del file: `a8f5a455605b6e641cd83c80b730d97a389e232f`. Il Comune non compare in `frontend/src/config/comuni/demo/index.ts` e non ha una voce in `frontend/src/config/comuni/destinatari.ts` su `main`.

Gaiarine è nell'elenco dei 28 Comuni dell'ATS VEN_07 – Conegliano, secondo l'Allegato A al Decreto regionale n. 20219 del 20/10/2026 (elenco già documentato nel registro condiviso `docs/registro/2026-11-30-chatgpt-veneto-ats-ven07-aggiornamento.md`).

Fonte territoriale: Regione del Veneto, Allegato A al Decreto n. 20219 del 20/10/2026, pp. 32–34:
https://burv-be.regione.veneto.it/api/PublicAtti/594404/DownloadAttachmentAtto/ALLEGATO%20A.PDF
Consultata il 01/12/2026.

## 2. Servizi Sociali comunali

La pagina istituzionale dell'Assistenza sociale, aggiornata il 30/06/2026, attribuisce all'Area Sociale servizi sociali, assistenza domiciliare e interventi per persone anziane, minorenni, immigrati e cittadini in condizioni di fragilità.

- Sede: Palazzo Municipale, Piazza Vittorio Emanuele II, 9, 31018 Gaiarine (TV).
- Telefono dell'ufficio: 347 011 3751.
- Email dell'ufficio: assistenza@comune.gaiarine.tv.it.
- Ricevimento: lunedì 9:00–13:00; martedì 9:00–13:00 e pomeriggio su appuntamento; mercoledì 9:00–13:00 su appuntamento; giovedì 11:00–13:00 e 16:00–18:30; venerdì 10:00–13:00.
- La pagina invita a contattare sempre preventivamente l'ufficio.

Fonte:
https://www.comune.gaiarine.tv.it/home/amministrazione/uffici/Ufficio-10.html
Ultima modifica indicata: 30/06/2026; consultata il 01/12/2026.

La pagina generale del Comune indica inoltre:
- telefono centralino 0434 756511;
- email ordinaria info@comune.gaiarine.tv.it;
- PEC gaiarine.tv@legalmail.it.

Fonte: https://www.comune.gaiarine.tv.it/
Consultata il 01/12/2026.

## 3. Misure comunali per le famiglie

### 3.1 Contributo rette asili nido e nidi in famiglia — anno educativo 2026/2027

La pagina comunale pubblicata il 01/11/2026 e aggiornata il 10/11/2026 descrive un contributo per famiglie residenti a Gaiarine con figli iscritti ad asili nido o nidi in famiglia situati nel territorio comunale.

Requisiti e condizioni pubblicati:
- residenza a Gaiarine del nucleo, compreso il minore, per il periodo richiesto;
- per cittadini stranieri, soggiorno regolare;
- ISEE ordinario valido non superiore a 60.000 euro;
- spese ammesse: rette, non iscrizione, materiale didattico, segreteria o marche da bollo;
- massimo 11 mensilità nell'anno educativo 2026/2027, escluso agosto;
- contributo mensile per figlio: 60 euro per frequenza solo mattino; 90 euro per tempo pieno fino alle 16:00; 100 euro per tempo prolungato oltre le 16:00. Se la retta è ridotta, il contributo è riproporzionato alla spesa effettivamente pagata;
- domanda bimestrale per ciascun figlio tramite istanza online con SPID/CIE;
- documentazione di pagamento della retta; assenza di posizioni debitorie verso il Comune;
- termine: entro il giorno 15 del mese successivo al bimestre di riferimento; per luglio, entro il 15 agosto.

Fonti:
- pagina comunale: https://www.comune.gaiarine.tv.it/notizie/Bonus-nido-2025.html
- avviso allegato: https://www.comune.gaiarine.tv.it/dam/jcr%3A750c81d1-1434-496f-914f-26d46f065617/AVVISO%20ALLEGATO%20A%29%20BONUS%20ASILO%20NIDO%20A.S.%2026-27.pdf
- istanza online: https://servizi.comune.gaiarine.tv.it/ServiziOnLine/Istanze/landingIstanza?Id=25

Pagina pubblicata il 01/11/2026, aggiornata il 10/11/2026; avviso consultato il 01/12/2026. Nel PDF la delibera di approvazione è indicata con campi segnaposto (`n. XX del XX/11/2026`): il portale comunale dichiara il bando approvato, ma il riferimento dell'atto non è acquisito. Non inventare numero o data della delibera.

**Valutazione:** misura documentata e con procedura periodica pubblicata; candidata all'inserimento in app, da integrare con le altre sezioni obbligatorie prima di creare una scheda comunale.

### 3.2 Contributo centri estivi 2026 — scadenza imminente e discordanza interna

La pagina comunale pubblicata il 30/10/2026 indica domande dal 02/11/2026 al **02/12/2026**. Alla data del controllo (01/12/2026) la scadenza è il giorno successivo; la pagina non indica un'ora limite.

La misura riguarda famiglie residenti a Gaiarine con minori che hanno frequentato, tra giugno e settembre 2026, centri estivi situati nel territorio comunale. Il bando ammette minori da 0 a 17 anni. L'ISEE ordinario 2026 deve essere valido e non superiore a 30.000 euro; per minori con disabilità certificata ai sensi della Legge 104/1992, da 0 a 17 anni, il bando prevede l'ammissione indipendentemente dal valore ISEE, purché il minore appartenga al nucleo anagrafico del richiedente.

Contributo calcolato sulla spesa documentata:
- ISEE 0–10.000 euro: fino al 70%;
- ISEE 10.001–20.000 euro: fino al 60%;
- ISEE 20.001–30.000 euro: fino al 50%;
- massimo 280 euro per minore.

La domanda è individuale per ciascun minore. Il modulo, con documenti d'identità, ISEE e ricevute/fatture, può essere consegnato al Protocollo oppure inviato a info@comune.gaiarine.tv.it. Il bando dà priorità alle domande dei minori con disabilità certificata; seguono i criteri ISEE e gli altri criteri di graduatoria.

Fonti:
- pagina comunale: https://www.comune.gaiarine.tv.it/notizie/BANDO-PER-L-ASSEGNAZIONE-DI-CONTRIBUTO-ALLE-FAMIGLIE-PER-LA-FREQUENZA-AI-CENTRI-ESTIVI-ANNO-2026.html
- bando, protocollo comunale n. 0009512/2026 del 30/10/2026: https://www.comune.gaiarine.tv.it/dam/jcr:497f2e90-f0e1-435a-b908-03af6a5c02eb/Allegato%20A)%20-%20Bando%20per%20l%26%23039;assegnazione%20contributo%20centro%20estivi%202026.pdf
- modulo: https://www.comune.gaiarine.tv.it/dam/jcr%3A9b4a489a-4ae5-47ce-b2e6-95fb08f05d2a/Allegato%20B%29%20-%20Modulo%20domanda%20di%20contributo%202026.pdf

**Discordanza da risolvere prima dell'inserimento:** la pagina web e l'art. 3 del bando riportano entrambi il termine 02/12/2026; l'art. 4, invece, definisce il 31/10/2026 «ultimo giorno utile per la presentazione della domanda» nel criterio relativo alle posizioni debitorie. Non è coerente con la finestra indicata nella stessa pagina e nell'art. 3. Non ignorare la discordanza e non riportare la misura in app come procedura univoca finché il Comune non la chiarisce. Non è stato inviato alcun quesito al Comune.

## 4. Misure regionali e ATS VEN_07

La DGR Veneto n. 1266 del 30/10/2026 assegna all'ATS VEN_07 una quota complessiva di 174.316,93 euro per le linee regionali a favore delle famiglie fragili. La quota è assegnata all'Ambito, non è un importo individuale né un bando comunale automaticamente aperto. Per l'attuazione locale non è ancora stato acquisito un avviso operativo con modalità, modulistica e scadenze.

La distinta sperimentazione da 500 euro della DGR n. 1421 del 26/11/2026 non include l'ATS VEN_07: non attribuire questa misura a Gaiarine.

Fonti già registrate nel lotto:
- DGR 1266/2026: https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=595534
- DGR 1421/2026: https://bur.regione.veneto.it/BurvServices/pubblica/DettaglioDgr.aspx?id=597705
Consultate il 30/11/2026; riuso territoriale verificato il 01/12/2026.

## 5. Esenzione ticket

Gaiarine ricade nell'ULSS 2. Le procedure regionali ULSS 2 per esenzioni da invalidità civile e da invalidità/infortunio sul lavoro sono già documentate nel lotto Veneto. Non è stato verificato in questo passaggio lo sportello amministrativo locale competente per Gaiarine né la procedura completa per tutte le categorie di esenzione.

Non associare automaticamente alla Casa della Comunità di Codognè la competenza di rilascio di ogni esenzione: serve la pagina ULSS 2 specifica per lo sportello e per il codice interessato.

## 6. Associazioni

Non è stata ancora completata la verifica dell'elenco comunale delle associazioni e delle singole attività. Nessuna associazione è proposta per l'app in questa ricognizione.

## 7. Destinatario «Scrivi al tuo Comune»

Il sito comunale pubblica info@comune.gaiarine.tv.it come contatto generale e gaiarine.tv@legalmail.it come PEC. La casella ordinaria è un candidato per il destinatario generico, ma non è stata inserita in `destinatari.ts`; il Comune resta senza scheda e senza voce destinatario su `main`.

## 8. Stato reale e prossimi passi

- Comune: solo anagrafica, non scheda parziale.
- Campi documentati: Servizi Sociali; due misure comunali per famiglie (una periodica, una con discordanza sul termine); appartenenza ad ATS VEN_07.
- Campi mancanti: associazioni; sportello ULSS 2 locale e dettagli delle esenzioni; conferma del destinatario generico; avviso operativo locale DGR 1266; chiarimento sulla discordanza dell'art. 4 del bando centri estivi.
- Nessuna richiesta istituzionale inviata; non applicare lo stato «CHIUSO – IN ATTESA DI RISCONTRO».
- Nessuna modifica a schede, `bonus.ts`, `destinatari.ts`, anagrafica o UI.
- Nessun Comune completato.


## Aggiornamento documentale — 01/12/2026

### Borse di studio comunali 2026 — annualità chiusa

Il Comune ha pubblicato il 18/11/2026 un bando di borse di studio per merito riferito all'anno scolastico 2025/2026, riservato a studenti residenti a Gaiarine almeno dal 01/09/2025:
- €200 per diploma di scuola secondaria di primo grado con voto finale 10/10 o superiore;
- €200 per studenti della secondaria di secondo grado promossi con media almeno 8,5/10, escluso il voto di religione;
- €300 per diploma di scuola secondaria di secondo grado con voto finale 100/100 o superiore.
Domanda e documenti potevano essere inviati all'Ufficio Scolastico, Cultura e Biblioteca via email a info@comune.gaiarine.tv.it o consegnati al Protocollo dal 20/11 al 30/11/2026. La scadenza è trascorsa il 30/11/2026: la misura non va mostrata come aperta. L'erogazione era subordinata all'assenza di debiti verso il Comune e, se le richieste avessero superato lo stanziamento, gli importi sarebbero stati riproporzionati.

Fonte: Comune di Gaiarine, «Borse di studio comunali 2026», pubblicata e aggiornata il 18/11/2026:
https://www.comune.gaiarine.tv.it/notizie/BORSE-DI-STUDIO-COMUNALI-2026.html
Consultata il 01/12/2026.

### Iniziativa distrettuale «Tessiamo Legami» — non è un servizio comunale di Gaiarine

Il Comune ha rilanciato il 26/11/2026 il programma della U.O.C. Disabilità e Non Autosufficienza ULSS 2, realizzato con associazioni di familiari, ETS e Fondazione di Comunità, per la settimana 27/11–04/12/2026 nel Distretto di Pieve di Soligo. Il calendario pubblicato comprende eventi a Orsago, Santa Lucia di Piave, Conegliano, Vittorio Veneto e Susegana, oltre a una staffetta nelle strutture residenziali del Distretto. Non è indicato un evento a Gaiarine né una modalità di accesso a servizi continuativi: si registra come iniziativa distrettuale temporanea, non come servizio o contributo attribuibile al Comune.

Fonte: Comune di Gaiarine, «Tessiamo Legami», pubblicata il 26/11/2026 e aggiornata il 27/11/2026:
https://www.comune.gaiarine.tv.it/notizie/TESSIAMO-LEGAMI.html
Consultata il 01/12/2026.

### Associazioni e Card Over 65 — stato delle fonti

- La pagina comunale delle associazioni rinvia a un documento «Lista e contatti associazioni attive nel territorio», PDF di 76,8 KB, con ultima modifica indicata al 15/10/2026. Il contenuto del PDF non è stato acquisito in questa verifica: non copiare nomi o recapiti da elenchi precedenti e non dichiarare completata la rete associativa.
  Fonte: https://www.comune.gaiarine.tv.it/home/vivere/Associazioni~Associazione-14~.html
- La pagina «Card Over 65» descrive una tessera nominativa per residenti che hanno compiuto 65 anni e sconti presso esercizi aderenti, ma risulta aggiornata al 25/07/2024. Non è stata trovata una conferma 2026 degli esercizi aderenti o della continuità dell'iniziativa: non presentarla come attiva senza un aggiornamento ufficiale.
  Fonte: https://www.comune.gaiarine.tv.it/home/vivere/card-over-65.html

Consultate il 01/12/2026. Nessuna modifica applicativa proposta sulla base di queste sole pagine.
