# Padova (028060) — aggiornamento documentale dei servizi, contributi e recapiti

- Data: 02/12/2026
- Autore: ChatGPT
- Ramo: dati/2026-12-02-chatgpt-veneto-padova
- Stato: PARZIALE — proposta documentale, nessuna modifica applicativa
- Comune: Padova (PD), codice ISTAT 028060, slug \`padova\`

## Stato verificato su main

La scheda \`frontend/src/config/comuni/demo/padova.ts\` esiste già ed è registrata in \`frontend/src/config/comuni/demo/index.ts\`. Il file su main ha blob SHA \`efe94ddb04dfad9db59ba9578173d2f8d353f648\`.

La scheda contiene già:
- indirizzo e telefono del Settore Servizi Sociali;
- CST 1–6 e relativi recapiti;
- collegamento allo Sportello Amministrativo ULSS 6;
- collegamento regionale per le esenzioni ticket;
- email \`servizisociali@comune.padova.it\`;
- \`daVerificare: true\` e \`dimostrativo: true\`.

La scheda non contiene ancora una ricognizione comunale dei contributi 2026 né una rete associativa locale completa. Il testo iniziale del file è superato: dice che l'email non era leggibile e che PEC e orari non erano indicati. L'avviso comunale del 25/11/2026 ora conferma sia l'email del Settore sia la PEC del Settore.

La voce \`padova-sostegno-caregiver-familiare\` esiste già in \`frontend/src/lib/bonus.ts\`: non va duplicata. La voce regionale \`veneto-impegnative-cura-domiciliare\` esiste già, ma non comprende ICDb e ICDm e conserva una nota che chiedeva di verificare gli importi. La DGR 836/2026 fornisce ora i dati ufficiali per aggiornare quella voce condivisa.

## 1. Servizi Sociali e recapiti

**Settore Servizi Sociali**
- Sede: Via del Carmine 13, Padova.
- Telefono informazioni: 049 8205933.
- Email: \`servizisociali@comune.padova.it\`.
- PEC del Settore: \`servizi.sociali@pec.comune.padova.it\`.
- Email URP indicata nell'avviso Sostegni contro il caro vita: \`urp@comune-padova.it\` (usare per chiarimenti su quell'avviso, non sostituirla al destinatario generale).

Fonti:
- Portale Padova Per, struttura Settore Servizi Sociali, aggiornamento 13/02/2026: https://padovaper.comune.padova.it/strutture/ente-pubblico/comune-di-padova-settore-servizi-sociali
- Avviso comunale Sostegni contro il caro vita, prot. 0594197 del 25/11/2026, sezione 10–11: https://www.comune.padova.it/sites/default/files/2026-11/Avviso%20contributi%20contro%20il%20carovita%20-%20affitto%20e%20mutuo.pdf
- Contatti e riferimenti del Comune, aggiornamento 26/03/2026: https://www.comune.padova.it/contatti-e-riferimenti-del-comune-di-padova

I sei Centri Servizi Territoriali sono già riportati nella scheda. Le pagine comunali consultate indicano accesso su appuntamento; non è stata individuata una fascia oraria unica valida per tutti i CST. Non inserire un orario generale.

| Centro | Telefono | Sede indicata dal Comune |
|---|---:|---|
| CST 1 Centro | 049 8205982 | sede temporanea, Via Boccaccio 80 |
| CST 2 Nord | 049 8206720 | Viale dell'Arcella 23 |
| CST 3 Est | 049 8204223 | Via Boccaccio 80 |
| CST 4 Sud Est | 049 8205061 | Via Piovese 74, ingresso Via Vecchia 3/d |
| CST 5 Sud Ovest | 049 8205982 | sede temporanea, Via Boccaccio 80 |
| CST 6 Ovest | 049 8205064 | Via Dal Piaz 3 |

Le pagine CST riportano l'ultimo aggiornamento 19/02/2026 per CST 1, 2, 3 e 6; per CST 4 e 5 la data di aggiornamento non è esposta nella pagina consultata. Fonti puntuali già presenti nel file \`padova.ts\`.

Altri servizi comunali documentati:
- **Assistenza economica per disagio socio-economico:** il CST valuta la situazione familiare e definisce un progetto concordato; il contributo è personalizzato, senza importo fisso pubblicato. Pagina aggiornata 12/03/2025: https://padovaper.comune.padova.it/servizi/supporto-economico-e-agevolazioni/assistenza-economica-del-comune-di-padova-persone-condizione-di-disagio-socio-economico
- **Integrazione retta per persone adulte con disabilità in struttura residenziale:** possibile dopo verifica dei requisiti e previa disponibilità di bilancio; Ufficio Rette 049 8205952, email \`servizisociali@comune.padova.it\`. Pagina aggiornata 12/03/2025: https://padovaper.comune.padova.it/servizi/supporto-economico-e-agevolazioni/integrazione-retta-alberghiera-presso-strutture-residenziali-persone-con-disabilita
- **Integrazione retta per anziani non autosufficienti in struttura:** possibile dopo verifica dei requisiti e previa disponibilità di bilancio; domanda tramite CST. Pagina aggiornata 12/03/2025: https://padovaper.comune.padova.it/servizi/supporto-economico-e-agevolazioni/integrazione-retta-di-permanenza-centro-di-servizio-persone-anziane-non-autosufficienti
- **Assistenza domiciliare:** la pagina comunale descrive il servizio per anziani e persone fragili; requisiti economici e tariffe vanno verificati con il CST prima di riportare importi. Pagina comunale: https://padovaper.comune.padova.it/servizi/assistenza-e-protezione/assistenza-domiciliare-del-comune-di-padova

## 2. Misure comunali e familiari 2026

### Sostegni contro il caro vita — aperto

Avviso comunale prot. 0594197 del 25/11/2026:
- residenti a Padova nell'alloggio per cui si chiede il contributo;
- ISEE ordinario o corrente non superiore a 45.000 euro;
- contratto di locazione o mutuo con almeno 12 mesi residui; per ERP, assegnazione regolare e spese condominiali annue superiori a 2.000 euro;
- una domanda per nucleo, alloggio e tipologia;
- domanda esclusivamente online con SPID o CIE, dalle 09:00 del 26/11/2026 alle 14:00 del 28/12/2026;
- contributo una tantum: 1.000 euro per affitto, 500 euro per mutuo prima casa, 1.000 euro per spese condominiali ERP;
- risorse complessive: 5.000.000 euro, ripartite per fasce di età e tipologia; erogazione in ordine cronologico fino a esaurimento fondi.

La misura è rivolta ai nuclei familiari in generale, non soltanto a persone con disabilità. È comunque pertinente alla sezione famiglie. Per l'eventuale nota di esaurimento fondi usare esclusivamente la formulazione fissa approvata da Ilaria.

Fonti:
- scheda comunale aggiornata 27/11/2026: https://padovaper.comune.padova.it/servizi/supporto-economico-e-agevolazioni/contributo-affitto-del-comune-di-padova
- avviso integrale, prot. 0594197 del 25/11/2026: https://www.comune.padova.it/sites/default/files/2026-11/Avviso%20contributi%20contro%20il%20carovita%20-%20affitto%20e%20mutuo.pdf

### Contributi centri estivi, attività socio-educative e doposcuola — aperto

- Minori da 3 a 17 anni, residenti a Padova.
- ISEE in corso di validità da 0 a 15.748,78 euro.
- Attività frequentate nel periodo 07/06–31/12/2026.
- Rimborso: 20 euro settimanali senza mensa; 40 euro settimanali con mensa, sulla spesa documentata.
- Domanda dalle 09:00 del 07/07/2026 alle 13:00 del 31/12/2026, online con SPID o CIE.
- Allegare ricevute e, se pertinente, certificazione della disabilità del minore.

Fonte comunale, aggiornamento 01/07/2026: https://padovaper.comune.padova.it/servizi/supporto-economico-e-agevolazioni/contributi-attivita-socio-educative-centri-estivi-e-doposcuola-minori-2026

### Altre misure familiari

- **Carta Dedicata a te 2026/2027:** 500 euro per ciascuna annualità; selezione diretta INPS, numero di carte limitato, elenco comunale pubblicato. Non è prevista una domanda al Comune. Scheda aggiornata 05/11/2026: https://padovaper.comune.padova.it/servizi/supporto-economico-e-agevolazioni/carta-dedicata-te-20262027
- **Contributo mutuo Under45:** è collegato alla misura Sostegni contro il caro vita; non creare una seconda card separata senza verificare la scheda correlata e i requisiti dell'avviso.

## 3. Mobilità e accesso ai servizi

### Liberi di andare — servizio gratuito

Il Comune offre trasporto da casa ai centri sanitari nel territorio dell'ex ULSS 16:
- massimo 15 trasporti andata/ritorno per utente per anno solare;
- certificato di invalidità al 100% e/o certificato di disabilità grave;
- prescrizione del Servizio Sanitario Nazionale relativa alla prestazione;
- domanda via email \`liberidiandare@comune.padova.it\` o consegna al Settore Servizi Sociali;
- prenotazioni al numero 049 7355147.

Pagina comunale aggiornata 10/03/2026: https://padovaper.comune.padova.it/servizi/assistenza-e-protezione/trasporto-persone-anziane-e-con-disabilita-del-comune-di-padova-liberi-di-andare

### Agevolazioni trasporto pubblico 2026

Per residenti pensionati e persone con disabilità, mutilati o invalidi con grado non inferiore al 74% o equiparato, il Comune ha previsto abbonamenti annuali o trimestrali gratuiti in base al limite ISEE. La pagina non riporta il valore della soglia nel testo consultato: non inserirlo senza acquisire la tabella completa.

Pagina comunale aggiornata 19/01/2026: https://padovaper.comune.padova.it/servizi/supporto-economico-e-agevolazioni/trasporto-pubblico-agevolazioni-tariffarie-pensionatei-e-invalidei-anno-2026

### Trasporto scolastico per studenti con disabilità

ULSS 6 Euganea: supporto per residenti che non possono raggiungere autonomamente o con mezzi pubblici scuole secondarie superiori o centri di formazione professionale accreditati. La richiesta è annuale; l'importo dipende dai chilometri giornalieri e dai giorni di effettiva frequenza. Contatto: Ufficio Disabilità Sensoriale, Via dei Colli 4, Padova, 049 5494076, lunedì-venerdì 9:00–11:00.

Pagina comunale aggiornata 12/06/2026: https://padovaper.comune.padova.it/servizi/supporto-economico-e-agevolazioni/supporto-al-trasporto-scolastico-studenti-con-disabilita

## 4. Misure regionali e Ambito Territoriale

### Impegnative di cura domiciliare (ICD): aggiornamento regionale da riutilizzare in tutti i Comuni veneti

La DGR Veneto 836 del 28/07/2026 aggiorna la programmazione 2026–2028 e specifica le tipologie ICD. Per le tipologie riportate nell'allegato:
- ICDb: 120 euro al mese, ISEE sociosanitario inferiore a 16.700 euro; non soggetta a rendicontazione, possibile voucher/buono.
- ICDm: 400 euro al mese, ISEE sociosanitario inferiore a 16.700 euro; non soggetta a rendicontazione, possibile voucher/buono.
- ICDf: fino a 1.000 euro al mese, modulata sul progetto personalizzato, senza soglia ISEE e con rendicontazione.
- ICDp: fino a 706 euro al mese, modulata sul progetto personalizzato, senza soglia ISEE e senza rendicontazione.
- ICDsla: da 400 a 2.000 euro al mese, in base alla condizione economica, ISEE sociosanitario inferiore a 60.000 euro e rendicontazione.

L'attivazione avviene attraverso valutazione multidimensionale e progetto personalizzato/PAI; la gestione è condivisa tra ULSS e ATS. Non trasformare questi importi in un diritto automatico: dipendono da valutazione, tipologia e graduatoria.

Fonte primaria, DGR 836 del 28/07/2026, allegato A, in particolare pagg. 19–26: https://burv-be.regione.veneto.it/api/PublicAtti/588678/DownloadAttachmentAtto/Dgr_836_26_AllegatoA.pdf

**Proposta tecnica:** aggiornare l'oggetto regionale già esistente \`veneto-impegnative-cura-domiciliare\` in \`frontend/src/lib/bonus.ts\`, aggiungendo ICDb e ICDm e sostituendo la nota che segnala l'assenza di tali tipologie. Non creare un secondo bonus ICD. Il file è attualmente occupato dalle PR aperte #427 e #433: nessuna modifica eseguita.

### Nuovo assetto ATS e Progetto di Vita

La DGR 836/2026 stabilisce che l'ex ATS VEN_16 Padova è stato suddiviso, per il nuovo assetto 2026, in:
- ATS VEN_23 Padova;
- ATS VEN_24 Patriarcati-Saccisica;
- ATS VEN_25 Terme Colli.

La DGR 1146 del 13/10/2026 assegna all'ATS VEN_23 Padova 108.615,00 euro per la linea di finanziamento indicata nell'allegato B. È una dotazione dell'Ambito, non un contributo individuale né un importo attribuibile automaticamente ai residenti di Padova.

Fonti:
- DGR 836/2026, allegato A, pagg. 24–26: https://burv-be.regione.veneto.it/api/PublicAtti/588678/DownloadAttachmentAtto/Dgr_836_26_AllegatoA.pdf
- DGR 1146 del 13/10/2026, BUR Veneto n. 141 del 16/10/2026, allegato B, pag. 94: https://burv-be.regione.veneto.it/api/PublicBollettini/141/16-10-2026/preview/pdf

Non è stato trovato un avviso operativo individuale dell'ATS VEN_23 collegato a questa dotazione. Non presentarla come bonus aperto.

### Sostegno al caregiver familiare

La misura regionale è già presente in \`bonus.ts\` come \`padova-sostegno-caregiver-familiare\`. La pagina comunale, aggiornata 28/07/2026, conferma:
- caregiver di coniuge/parte di unione civile/convivente o familiare/affine entro il secondo grado non autosufficiente;
- domanda con ISEE sociosanitario della persona assistita;
- valutazione UVMD e graduatoria per gravità;
- cumulabilità con ICD previa valutazione specifica;
- nessun importo individuale indicato nella pagina.

Fonte: https://padovaper.comune.padova.it/servizi/supporto-economico-e-agevolazioni/sostegno-economico-al-caregiver-familiare-di-persone-con-disabilita

La voce esistente non va duplicata. I punti unici distrettuali riportati nella scheda sono: Bacchiglione 049 5494975/4093; Terme Colli 049 5496169; Piovese 049 5497212.

### Altri interventi regionali

- **Modifica degli strumenti di guida:** la Regione descrive un contributo pari al 20% per adattamenti di veicoli di persone con disabilità motoria o visiva, con patente speciale A/B/C e idoneità alla guida del veicolo adattato. Domanda dopo l'acquisto presso l'ULSS, con prescrizioni e fattura. La pagina non indica una finestra 2026 né la disponibilità residua: non dichiarare un bando aperto senza verifica ulteriore. Fonte: https://salute.regione.veneto.it/organizzazione-sssr/il-servizio-socio-sanitario-regionale/assistenza-distrettuale/assistenza-sociosanitaria/persone-con-disabilit%C3%A0/contributi-per-modifica-degli-strumenti-di-guida
- **Voucher prima infanzia 0–3, edizione 2026:** importo 900–1.500 euro, domanda 01/04–15/05/2026, graduatoria già approvata e liquidazione prevista entro 31/08/2026. È chiuso; la pagina comunale usa ancora il vecchio codice ATS VEN_16. Non attribuire tale codice al nuovo assetto 2026. Fonte: https://padovaper.comune.padova.it/servizi/supporto-economico-e-agevolazioni/voucher-la-frequenza-dei-servizi-alla-prima-infanzia-0-3-anni-ed-2026

## 5. Esenzione ticket

La scheda esistente collega già la pagina regionale aggiornata il 20/05/2026. La Regione conferma:
- per invalidità civile al 100% senza accompagnamento, codice C01;
- per invalidità civile al 100% con accompagnamento, codice C02;
- il vecchio codice 3C1 è stato convertito dal 01/10/2025;
- l'attestato, quando ricorrono le condizioni, è rilasciato dall'ULSS di assistenza.

Per le richieste amministrative, ULSS 6 mette a disposizione lo Sportello Amministrativo Distrettuale online, accessibile con SPID, con servizi per esenzioni da reddito, patologia, malattia rara, invalidità sul lavoro, invalidità di servizio e di guerra. Il documento del Distretto Padova Bacchiglione, revisione novembre 2025, indica inoltre il numero verde URP 800 201 301, lunedì-venerdì 8:30–14:00.

Fonti:
- Regione Veneto, Ticket ed Esenzioni, aggiornamento 20/05/2026: https://salute.regione.veneto.it/organizzazione-sssr/attivit%C3%A0--del-servizio-socio-sanitario-veneto/assistenza-distrettuale/visite-ed-esami-ambulatoriali/ticket-ed-esenzioni
- Regione Veneto, FAQ codice 3C1/C01/C02: https://salute.regione.veneto.it/lista-faq/perche-non-trovo-piu-lesenzione-con-codice-3c1
- ULSS 6, Sportello Amministrativo Distrettuale: https://www.aulss6.veneto.it/index.cfm?action=mys.apridoc&iddoc=5659
- ULSS 6, Distretto Padova Bacchiglione, rev. 4 novembre 2025: https://www.aulss6.veneto.it/index.cfm?action=mys.apridoc&iddoc=6748

## 6. «Scrivi al tuo Comune»

In \`frontend/src/config/comuni/destinatari.ts\` è già presente il destinatario generale PEC:
\`protocollo.generale@pec.comune.padova.it\`.

L'avviso comunale del 25/11/2026 riporta la stessa PEC e, separatamente, la PEC del Settore Servizi Sociali \`servizi.sociali@pec.comune.padova.it\`. La PEC generale può quindi restare il destinatario «Scrivi al tuo Comune»; non serve sostituirla con una casella personale o settoriale.

Il file \`destinatari.ts\` è già modificato dalla PR #423: non toccarlo finché la PR resta aperta.

## 7. Associazioni e attività sportive/ricreative

Il Portale Padova Per e il Registro comunale delle associazioni documentano le seguenti realtà. Sono candidate da valutare per la scheda e per l'archivio associativo; la presenza nel registro comunale non equivale ad adesione a TutelApp. I recapiti sono pubblicati dal Comune, ma molte schede associative hanno ultimo aggiornamento marzo/aprile 2025: ricontrollare i contatti prima di inserirli nell'app.

| Realtà | Attività documentata dal Comune | Contatto pubblico riportato |
|---|---|---|
| Associazione Famiglie delle Persone con Disabilità IRPEA | sostegno e consulenza alle famiglie | 349 8369826 · ass.famiglie.disabilita@irpea.it |
| Down DADI | sostegno alle famiglie, inclusione scolastica, autonomia e lavoro | 049 8756880 · info@associazionedadi.it |
| ARDA Santa Croce | trasporto per anziani e persone con disabilità, anche con mezzi attrezzati | 049 8808398 · info@ardasantacroce.it |
| Casa Dolce Casa ODV | progetti di autonomia per giovani con disabilità intellettiva | 375 7292847 · info@casadolcecasaodv.it |
| Ci siamo anche noi ODV | sensibilizzazione su disabilità fisiche, psichiche e relazionali | 049 611255 · cisiamoanchenoi.pd@libero.it |
| Avengers Padova ASD | powerchair hockey | 340 4850789 · avengers.padova@gmail.com |
| Sport "In"... Veneto ASD | attività sportive per persone con disabilità intellettiva e relazionale | 329 2052504 · info@sportinveneto.it |
| Ottavo Giorno ASD | danza inclusiva, DanceAbility e teatro | 333 6159290 · ottavogiorno@gmail.com |
| Life At Best ASD / Move4Free | personal training adattato e gratuito su prenotazione | 340 4808092 · lifeatbestasd@gmail.com |
| UICI Padova | supporto a persone cieche e ipovedenti, pratiche, ausili, orientamento, attività sportive e ricreative | 049 8757211 · pagina comunale UICI |

Fonti comunali puntuali:
- IRPEA: https://padovaper.comune.padova.it/strutture/associazionismo-e-privato-sociale/associazione-famiglie-delle-persone-con-disabilita-irpea-padova-associazione-di-volontariato
- Down DADI: https://padovaper.comune.padova.it/strutture/associazionismo-e-privato-sociale/down-dadi-associazione-di-volontariato
- ARDA: https://padovaper.comune.padova.it/strutture/associazionismo-e-privato-sociale/arda-santa-croce-associazione-di-volontariato
- Casa Dolce Casa: https://padovaper.comune.padova.it/strutture/associazionismo-e-privato-sociale/casa-dolce-casa-associazione-di-volontariato
- Ci siamo anche noi: https://padovaper.comune.padova.it/strutture/associazionismo-e-privato-sociale/ci-siamo-anche-noi-associazione-di-volontariato
- Avengers Padova: https://padovaper.comune.padova.it/strutture/associazionismo-e-privato-sociale/avengers-padova-onlus-associazione-sportiva-dilettantistica
- Sport "In"... Veneto: https://padovaper.comune.padova.it/strutture/associazionismo-e-privato-sociale/sport-veneto-associazione-sportiva-dilettantistica
- Ottavo Giorno: https://padovaper.comune.padova.it/strutture/associazionismo-e-privato-sociale/ottavo-giorno-associazione-sportiva-dilettantistica
- Move4Free: https://padovaper.comune.padova.it/servizi/attivita-motorie-e-sportive/move4free-attivita-motoria-persone-con-disabilita
- UICI Padova: https://padovaper.comune.padova.it/strutture/associazionismo-e-privato-sociale/unione-italiana-dei-ciechi-e-degli-ipovedenti-sezione-di-padova

**Duplicati evitati:** \`UILDM\` è già presente nell'archivio associativo come realtà nazionale con recapito a Padova; non creare una seconda voce senza chiarire la distinzione tra sezione locale e recapito nazionale.

L'archivio \`associazioni.ts\` non è stato modificato: è un file grande e lo strumento disponibile sostituisce file interi, mentre il workflow impone modifiche chirurgiche.

## 8. Proposta di integrazione, non applicata

1. Aggiornare il commento iniziale e i recapiti in \`frontend/src/config/comuni/demo/padova.ts\`: confermare email del Settore; aggiungere la PEC del Settore solo nel campo dedicato; lasciare vuoti gli orari generali non documentati.
2. Integrare i punti di supporto con «Liberi di andare», Ufficio Disabilità Sensoriale ULSS 6 e contatto del supporto trasporto scolastico.
3. Sostituire il testo generico del campo trasporto con i servizi comunali documentati, distinguendo il trasporto sanitario gratuito dal trasporto scolastico ULSS.
4. Aggiungere le due misure comunali 2026 (Sostegni contro il caro vita e contributo attività socio-educative/centri estivi) in \`bonus.ts\`, dopo aver liberato il file dalle PR #427 e #433 e verificato che non siano state già inserite.
5. Aggiornare l'oggetto regionale ICD esistente con i valori della DGR 836/2026, senza creare un duplicato.
6. Valutare l'inserimento delle associazioni candidate solo dopo controllo dei duplicati e verifica dei recapiti; non segnare alcuna realtà come aderente a TutelApp.
7. Lasciare invariato il destinatario generale PEC in \`destinatari.ts\`, già verificato e attualmente occupato dalla PR #423.

Non è stata modificata alcuna scheda, bonus, associazione, destinatario, anagrafica o interfaccia. Nessuna email è stata inviata.

## 9. Completezza e blocchi

- Servizi Sociali: **parzialmente verificati**, recapiti e CST documentati; da integrare servizi e orari puntuali.
- Bonus regionali: **parzialmente verificati**; caregiver già presente, ICD da aggiornare con DGR 836.
- Bonus comunali: **parzialmente verificati**; due misure 2026 aperte individuate, ma non inserite in app.
- Esenzione ticket: **link regionale aggiornato presente**; procedura ULSS 6 documentata.
- Scrivi al tuo Comune: **destinatario PEC generale già presente e verificato**.
- Associazioni: **candidati individuati**, contatti da ricontrollare e voci da integrare.
- UI issue #270: il tipo \`ComuneConfig\` dichiara che \`daVerificare\` è un promemoria interno non mostrato ai cittadini; \`dimostrativo\` mostra soltanto l'avviso «Versione dimostrativa». Non è stata verificata a vista la presenza dell'avviso richiesto dall'issue #270. Nessuna modifica UI è autorizzata o proposta in questo intervento documentale.

La scheda resta **PARZIALE**. Non dichiarare assenza di servizi o diritti in base alle sezioni vuote e non usare «CHIUSO – IN ATTESA DI RISCONTRO»: non è stata inviata alcuna richiesta ufficiale.

## 10. Fonti e date

Tutte le fonti sopra sono istituzionali (Comune di Padova/Portale Padova Per, Regione Veneto/BUR, ULSS 6, ISTAT). Controllo effettuato il 02/12/2026; quando indicato, è riportata anche la data di ultimo aggiornamento della pagina o dell'atto.



## Aggiornamento documentale — 02/12/2026, dettaglio ICDb Plus

La lettura puntuale dell'allegato A della DGR 836/2026 (pagg. 19–20) conferma anche:
- **ICDb Plus:** assegno mensile di 400 euro, subordinato a ISEE sociosanitario inferiore a 50.000 euro; può essere erogato anche come voucher/buono e si coordina con centri diurni e assistenza domiciliare.

Questa tipologia va aggiunta, insieme a ICDb e ICDm, all'oggetto regionale già esistente \`veneto-impegnative-cura-domiciliare\`, dopo la chiusura delle PR #427 e #433. Non creare un bonus separato per Padova: la misura è regionale e va riutilizzata per tutti i Comuni veneti.


## Correzione fonte ULSS 6 — 02/12/2026

Il collegamento diretto al documento distrettuale ULSS 6 con iddoc 6748 ha restituito un timeout all'apertura. Di conseguenza il numero verde 800 201 301 e gli orari riportati nel paragrafo Esenzione ticket **non sono considerati verificati in questa esecuzione e non devono essere copiati nell'app**. La fonte utilizzabile è la pagina ufficiale indicizzata dello Sportello Amministrativo Distrettuale online (iddoc 5659), che elenca le tipologie di esenzione gestibili e l'accesso con SPID; l'apertura diretta della pagina ha anch'essa restituito timeout, quindi il testo va limitato a quanto riportato nel risultato ufficiale indicizzato. Link: https://www.aulss6.veneto.it/index.cfm?action=mys.apridoc&iddoc=5659


## Aggiornamento rete associativa — 02/12/2026

Ulteriori controlli puntuali sul Portale Padova Per hanno confermato:
- **Sport "In"... Veneto ASD:** pagina aggiornata 27/04/2026; attività sportive per persone con disabilità intellettiva e relazionale; telefono 329 2052504, email info@sportinveneto.it. URL esatto: https://padovaper.comune.padova.it/strutture/associazionismo-e-privato-sociale/sport-veneto-associazione-sportiva-dilettantistica
- **MIL – Muoversi in Libertà ODV:** pagina aggiornata 12/03/2025; iniziative di sensibilizzazione, inclusione lavorativa, formazione e sostegno psicologico a distanza; telefono 353 4057899, email info@muoversinliberta.it. URL esatto: https://padovaper.comune.padova.it/strutture/associazionismo-e-privato-sociale/muoversi-liberta-mil-associazione-di-volontariato
- **UICI Padova:** pagina comunale aggiornata 12/03/2025; telefono 049 8757211, email uicpd@uici.it, sede Via San Gregorio Barbarigo 74. URL esatto: https://padovaper.comune.padova.it/strutture/associazionismo-e-privato-sociale/unione-italiana-dei-ciechi-e-degli-ipovedenti-sezione-di-padova
- **Down DADI:** l'email info@associazionedadi.it è confermata anche dalla pagina contatti ufficiale dell'associazione: https://www.associazionedadi.it/contact/

Le nuove voci restano candidate da integrare dopo verifica dei duplicati e controllo dei recapiti; non indicano adesione a TutelApp.


## Correzione annualità e assetto ATS — 02/12/2026

La lettura puntuale delle pagine 24–26 della DGR 836 del 28/07/2026 corregge la formulazione precedente:
- per le progettualità di Vita Indipendente le annualità **2025 e 2026** fanno riferimento a 21 Ambiti, tra cui **VEN_16 Padova** e **VEN_20 Verona**;
- il nuovo assetto a 24 ATS, con ex VEN_16 Padova suddiviso in **VEN_23 Padova, VEN_24 Patriarcati-Saccisica e VEN_25 Terme Colli**, e ex VEN_20 Verona suddiviso in **VEN_26 Verona e VEN_27 Est Veronese**, decorre dall'annualità **2027**;
- quindi per una scheda comunale riferita al 2026 non sostituire ancora VEN_16 con VEN_23. La nuova mappatura va applicata dal 2027 quando saranno disponibili i riferimenti operativi aggiornati.

La DGR 1146 del 13/10/2026, invece, ripartisce il **Fondo per l'implementazione dei Progetti di Vita per l'annualità 2025**. Il suo Allegato B usa già i nuovi codici territoriali e assegna 108.615 euro a VEN_23 Padova. Questo importo è una dotazione dell'ATS per prestazioni atipiche riferite all'annualità 2025; non è un bonus individuale né la prova che VEN_23 sia già il codice operativo ordinario del 2026.

### Ulteriore precisazione sulle ICD

La DGR 836 descrive le seguenti tipologie e importi, ma distingue le funzioni gestite dagli ATS nel 2026 da quelle previste dal 2027:
- ICDb: 120 euro/mese, ISEE sociosanitario sotto 16.700 euro.
- ICDm: 400 euro/mese, ISEE sociosanitario sotto 16.700 euro.
- ICDb Plus: 400 euro/mese, ISEE sociosanitario sotto 50.000 euro.
- ICDmgs: 400 euro/mese, ISEE sociosanitario sotto 50.000 euro.
- ICDa: 800 euro/mese, ISEE sociosanitario sotto 60.000 euro per maggiorenni e 65.000 euro per minorenni.
- ICDsla: 400–2.000 euro/mese, ISEE sociosanitario sotto 60.000 euro.
- ICDf: 400–1.000 euro/mese, senza soglia ISEE; la DGR precisa che l'attribuzione della funzione agli ATS è prevista dal 2027.
- ICDp: 400–706 euro/mese, senza soglia ISEE; la DGR descrive la tipologia, ma il percorso operativo 2026 va verificato con ULSS/ATS prima di presentarla come domanda aperta.

Tutte le tipologie dipendono da valutazione multidimensionale e inserimento nel PAI/Progetto personalizzato o Progetto di Vita; gli importi non costituiscono un'erogazione automatica. Prima di aggiornare l'oggetto regionale esistente in \`bonus.ts\`, distinguere la gestione 2026 da quella 2027 e non trasformare le tipologie non ancora operative in avvisi aperti.
