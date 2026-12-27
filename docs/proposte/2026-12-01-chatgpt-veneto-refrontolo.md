# Refrontolo (TV) — ricognizione documentale per nuova scheda

- Data controllo: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Comune: Refrontolo (TV)
- Codice ISTAT: 026065
- Slug anagrafico: `refrontolo`
- Stato su `main`: presente in `comuni-istat.json` con `ha_scheda=0`; file demo assente, nessuna voce in `demo/index.ts`, nessun destinatario dedicato in `destinatari.ts`.
- Stato della ricerca: **parziale**. Non è una scheda comunale completa.
- Nessuna modifica applicativa, nessuna email inviata, nessuna richiesta dichiarata in attesa di risposta.

## 1. Anagrafica, ATS e distretto

Il record letto direttamente da `frontend/src/content/comuni-istat.json` su `main` è:

`["026065","Refrontolo","TV","Veneto",45.9249,12.2078,"refrontolo",0]`

Refrontolo appartiene all'ATS VEN_07 – Conegliano: è compreso nell'elenco dei 28 Comuni dell'Allegato A al Decreto regionale n. 20219 del 20/10/2026. È inoltre elencato nel Distretto Pieve di Soligo dell'Azienda ULSS 2.

La mappatura ATS e quella distrettuale sono due perimetri distinti; nessuna delle due, da sola, prova che una specifica misura sia aperta o che il Comune abbia una scheda completa.

Fonti:
- Regione del Veneto, Allegato A al Decreto n. 20219 del 20/10/2026, elenco Comuni/ATS: https://burv-be.regione.veneto.it/api/PublicAtti/594404/DownloadAttachmentAtto/ALLEGATO%20A.PDF
- ULSS 2, avviso «Turismo sociale e inclusivo nel Veneto», elenco dei Comuni del Distretto Pieve di Soligo: https://www.aulss2.veneto.it/index.cfm?action=mys.apridoc&iddoc=11022
- Consultate il 01/12/2026.

## 2. Servizi Sociali comunali

La pagina ufficiale dei Servizi Sociali elenca:
- assistenza domiciliare;
- telesoccorso;
- impegnativa di cura domiciliare;
- contributi economici;
- inserimento in centri di servizio e centri diurni;
- integrazione della retta di strutture residenziali o semiresidenziali;
- eliminazione delle barriere architettoniche;
- attività ricreative, sociali e culturali;
- sostegno alla natalità.

La pagina specifica che i servizi sono gratuiti oppure prevedono compartecipazione economica in base all'ISEE. Non riporta soglie, importi, documenti o finestre di domanda per i singoli interventi.

Contatti pubblicati:
- telefono 0438 978103, interno 5;
- email ordinaria sociali@comunedirefrontolo.it;
- PEC protocollo.comune.refrontolo.tv@pecveneto.it;
- accesso solo su appuntamento.

La pagina risulta aggiornata il 16/01/2025: recapiti e modalità vanno riconfermati prima dell'inserimento in una scheda cittadino. Sono elencati anche documenti per contributi statali e regionali per l'eliminazione delle barriere architettoniche, ma non ne sono stati acquisiti contenuto, scadenze o condizioni correnti.

La pagina comunale dei servizi elenca «Presentare domanda per bonus economici». Il collegamento alla scheda di dettaglio è stato aperto, ma ha restituito timeout; non sono quindi verificabili requisiti, importi, documenti o modalità. Anche il documento «Servizio di Trasporto Sociale» e il regolamento di accesso alla residenzialità per persone con disabilità sono presenti tra i documenti collegati, ma i relativi collegamenti hanno restituito timeout. Non attribuire condizioni o disponibilità non lette.

Fonti:
- Comune di Refrontolo, Servizi Sociali: https://www.comune.refrontolo.tv.it/amministrazione/unita_organizzativa/servizi-sociali/
- Comune di Refrontolo, categoria Salute, benessere e assistenza: https://www.comune.refrontolo.tv.it/servizi-categoria/salute-benessere-e-assistenza/
- Scheda «Presentare domanda per bonus economici»: https://www.comune.refrontolo.tv.it/servizio/presentare-domanda-per-bonus-economici/
- Consultate il 01/12/2026. Esito tecnico del collegamento di dettaglio: timeout.

## 3. Bonus comunali e regionali

### Misure comunali pubblicate nel 2026, ma con termine trascorso

- **Contributi economici per meriti scolastici 2025/2026:** la notizia comunale del 23/07/2026 richiama la DGC n. 28 del 19/03/2026 e i bandi per studenti residenti. La pagina indica come termine di pubblicazione/scadenza il 30/09/2026; il termine è trascorso. Gli allegati contengono i bandi, ma non sono stati estratti importi o graduatorie. Non è una misura attualmente aperta.
- **Buono Libri 2026/2027:** domanda regionale online dal 14/09/2026 ore 9:00 al 09/10/2026 ore 14:00. Termine trascorso. Per l'annualità 2026/2027 la Regione indica ISEE fino a 15.748,78 euro e importi massimi di 200 euro (fascia fino a 10.632,94) e 150 euro (fascia 10.632,95–15.748,78). Non è un bonus comunale autonomo.

### Altri elementi comunali da non trasformare in bonus attivi

La pagina dei Servizi Sociali elenca contributi economici, sostegno alla natalità e misure per barriere architettoniche, ma non pubblica in quella pagina un avviso 2026 con requisiti, importi e scadenza. La presenza di un servizio o di un regolamento non dimostra l'apertura di una finestra di domanda.

La pagina «Assistenza sociale» segnala anche la possibilità di destinare il 5 per mille alle attività sociali del Comune: si tratta di una scelta fiscale del contribuente, non di un contributo comunale da richiedere.

### ATS VEN_07

La DGR Veneto n. 1266 del 30/10/2026 assegna all'ATS VEN_07 una quota complessiva di 174.316,93 euro, articolata tra tre tipologie di famiglie fragili. È una quota assegnata all'Ambito, non un importo individuale. Alla data del controllo non è stato acquisito un avviso operativo VEN_07 che definisca domanda, documenti, scadenza e soggetto attuatore.

La sperimentazione separata da 500 euro della DGR 1421/2026 riguarda cinque ATS diversi e **non include VEN_07**. Non attribuire a Refrontolo quel contributo.

Fonti:
- Comune di Refrontolo, contributi per meriti scolastici: https://www.comune.refrontolo.tv.it/novita/contributi-economici-per-meriti-scolastici-2-copy/
- Comune di Refrontolo, Buono Libri 2026/2027: https://www.comune.refrontolo.tv.it/novita/buono-libri-regionale-a-s-2026-2027/
- Regione Veneto, DGR n. 888 del 19/08/2026: https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=590245
- Regione Veneto, DGR n. 1266 del 30/10/2026: https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=595534
- Regione Veneto, Allegato B DGR 1266/2026: https://burv-be.regione.veneto.it/api/PublicAtti/595534/DownloadAttachmentAtto/Dgr_1266_26_AllegatoB.pdf
- Regione Veneto, DGR n. 1421 del 26/11/2026: https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=597705
- Consultate il 01/12/2026.

Nelle fonti ufficiali consultate non è stato individuato un bonus comunale specifico attualmente aperto per persone con disabilità, anziani, caregiver o famiglie. La ricerca non è esaustiva e **non prova che altri aiuti non esistano**.

## 4. Esenzione ticket — ULSS 2, Distretto Pieve di Soligo

Refrontolo è compreso nel Distretto Pieve di Soligo. Le pagine ULSS 2 consultate documentano:
- esenzione per invalidità civile C01/C02 nei casi di invalidità civile al 100% descritti dalla pagina ULSS 2;
- esenzioni L01–L04 per invalidità/infortunio sul lavoro secondo le condizioni indicate dall'Azienda;
- richiesta online tramite SPID/CIE oppure presso gli sportelli amministrativi distrettuali, con verbale/certificazione richiesti dalla specifica procedura;
- registrazione delle esenzioni per patologia e reddito tra le attività degli sportelli amministrativi.

La pagina degli sportelli Pieve di Soligo elenca sedi a Farra di Soligo, Conegliano e Vittorio Veneto, ma non associa esplicitamente Refrontolo a una sede fisica. Non indicare una sede come sportello competente per il residente senza conferma ULSS 2.

Fonti:
- ULSS 2, Sportelli Amministrativi Distretto Pieve di Soligo: https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo
- ULSS 2, esenzione per invalidità civile: https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-civile
- ULSS 2, esenzione per invalidità e infortunio sul lavoro: https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-e-infortunio-sul-lavoro
- Consultate il 01/12/2026.

## 5. Associazioni

La pagina comunale delle associazioni elenca:
- ASD Refrontolo Calcio;
- Legambiente del Vittoriese;
- Associazioni Due Cuori per la Vita.

La pagina «Vivere il Comune» presenta inoltre Associazione Lyra, AVIS – Sezione di Pieve di Soligo e Refrontolo e Associazione Animalista Mici Felici. La directory è utile come punto di partenza, ma le pagine consultate non consentono di certificare adesione a TutelApp né la disponibilità attuale dei recapiti. Prima di inserire i contatti nell'app occorre aprire le singole schede e verificare i dati pubblici aggiornati. Non attribuire alle associazioni servizi di assistenza o trasporto non dichiarati dalle loro pagine.

Fonti:
- Comune di Refrontolo, Associazioni: https://www.comune.refrontolo.tv.it/argomento/associazioni/
- Comune di Refrontolo, Vivere il Comune: https://www.comune.refrontolo.tv.it/vivere-il-comune/
- Consultate il 01/12/2026.

## 6. Destinatario «Scrivi al tuo Comune»

La pagina ufficiale dei Servizi Sociali riporta l'indirizzo ordinario **sociali@comunedirefrontolo.it** e la PEC generale **protocollo.comune.refrontolo.tv@pecveneto.it**. Per un contatto relativo a servizi e aiuti, l'indirizzo ordinario dei Servizi Sociali è il recapito più specifico; la PEC resta un canale distinto.

La proposta del destinatario non è stata inserita in `destinatari.ts`, file già modificato dalla PR #423. Nessuna modifica al file occupato.

Fonte:
- Comune di Refrontolo, Servizi Sociali: https://www.comune.refrontolo.tv.it/amministrazione/unita_organizzativa/servizi-sociali/
- Consultata il 01/12/2026.

## 7. Richieste già inviate e archivio

La ricerca Gmail per «Refrontolo» ha restituito una sola conversazione: email di presentazione/candidatura Comune pilota del 23/09/2026, inviata a ced@comunedirefrontolo.it. Non è una richiesta di dati sui servizi o sui bonus e non contiene una risposta. Non la considero prova per lo stato «CHIUSO – IN ATTESA DI RISCONTRO».

Non risultano conversazioni Gmail per Tarzo o Revine Lago nelle ricerche eseguite. La Library è stata interrogata per l'archivio di richieste/risposte, ma non è stato trovato l'archivio classificato di Claude. Non è disponibile in questa sessione un connettore Google Drive: il contenuto della cartella Drive non è dichiarato verificato.

Nessuna nuova email inviata.

## 8. Dati mancanti e stato

1. **Servizi Sociali:** riconfermare pagina, orari e recapiti aggiornati; acquisire contenuto del servizio «bonus economici», del trasporto sociale e del regolamento di residenzialità disabili.
2. **Bonus comunali:** acquisire eventuali avvisi 2026 per contributi economici, natalità, barriere architettoniche e altre misure, senza inferire l'assenza dal mancato reperimento.
3. **ATS VEN_07:** reperire l'avviso operativo della DGR 1266/2026 e la procedura locale.
4. **Ticket:** confermare con ULSS 2 quale sportello fisico indicare ai residenti di Refrontolo.
5. **Associazioni:** verificare le singole schede, i recapiti aggiornati e la presenza di realtà di volontariato, sport, cultura e tempo libero.
6. **Archivio email:** consultare la cartella Drive classificata da Claude prima di un eventuale contatto.

- Stato su main: **solo anagrafica**.
- Ricognizione documentale: **parziale**.
- Comune completo: **no**.
- Comune chiuso integralmente in attesa di riscontro: **no**.
- Nessuna modifica applicativa, nessuna richiesta inviata, nessuna pubblicazione.
