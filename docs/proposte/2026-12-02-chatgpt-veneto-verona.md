# Verona (023091) — verifica documentale di servizi, contributi e rete associativa

- Data: 02/12/2026
- Autore: ChatGPT
- Ramo: dati/2026-12-02-chatgpt-veneto-verona
- Stato: PARZIALE — proposta documentale, nessuna modifica applicativa
- Comune: Verona (VR), codice ISTAT 023091, slug \`verona\`

## Stato verificato su main

La scheda \`frontend/src/config/comuni/demo/verona.ts\` esiste ed è importata da \`frontend/src/config/comuni/demo/index.ts\`. Il file ha:
- Sportello Sì: Vicolo San Domenico 13B, numero verde 800 085 570, email \`sportelloinfosociale@comune.verona.it\`, PEC \`servizi.sociali@pec.comune.verona.it\`;
- orari telefonici lun–ven 9:00–13:00, mar e gio anche 14:00–17:00;
- Ambito VEN20 Verona e link \`https://ambitoven20.comune.verona.it\`;
- ULSS 9 Scaligera;
- collegamento regionale per l'esenzione ticket;
- \`daVerificare: true\` e \`dimostrativo: true\`.

La scheda è già più ricca di alcuni demo, ma il campo trasporto è generico e non include i servizi gratuiti specifici. Non contiene una ricognizione aggiornata delle misure comunali 2026 né la rete associativa.

**Ambito territoriale:** per le annualità 2025 e 2026 la DGR 836/2026 elenca ancora VEN20 Verona. Il nuovo assetto VEN26 Verona e VEN27 Est Veronese decorre dal 2027. Non sostituire VEN20 nella scheda 2026.

## 1. Servizi Sociali e recapiti

**Sportello Sì – Sportello Integrato Informativo del Sociale**
- Sede: Vicolo San Domenico 13/B, 37122 Verona.
- Numero verde: 800 085 570.
- Email: \`sportelloinfosociale@comune.verona.it\`.
- Orari in presenza: lunedì–venerdì 9:00–13:00.
- Orari telefonici: lunedì–venerdì 9:00–13:00; martedì e giovedì anche 14:00–17:00.
- Il servizio è gratuito e fornisce informazioni, orientamento e appuntamenti per le pratiche sociali.

Pagina comunale, ultimo aggiornamento 27/06/2025: https://www.comune.verona.it/Servizi/Sportello-Integrato-Informativo-del-Sociale

**Direzione Servizi Sociali**
- PEC del settore: \`servizi.sociali@pec.comune.verona.it\`.
- Email di settore riportata nelle schede dei servizi: \`servizi.sociali@comune.verona.it\`.
- La Direzione tratta interventi per famiglie e minori, adulti, anziani, persone con disabilità, stranieri e persone in condizioni di marginalità.

**URP – destinatario generale «Scrivi al tuo Comune»**
- Email ordinaria: \`urp@comune.verona.it\`.
- Telefono supporto specialistico: 045 8077500.
- Numero verde: 800 202 525.
- Sede: Via Adigetto 10, Verona.
- La PEC generale pubblicata nel footer comunale è \`protocollo.informatico@pec.comune.verona.it\`; il destinatario ordinario già presente in \`destinatari.ts\` può restare invariato.

Fonti:
- Sportello Sì: https://www.comune.verona.it/Servizi/Sportello-Integrato-Informativo-del-Sociale
- URP: https://www.comune.verona.it/Amministrazione/Uffici/Ufficio-URP

## 2. Servizi comunali per anziani e persone con disabilità

### Trasporto gratuito per persone con disabilità motoria

- Rivolto a persone con disabilità motoria certificata che non possono utilizzare il trasporto pubblico.
- Tragitti ammessi: casa–lavoro e/o casa–luogo di cura o terapia.
- Per terapie può essere richiesto un singolo viaggio o il trasporto necessario per l'intero piano terapeutico; per il lavoro il servizio è continuativo.
- Servizio gratuito.
- Attesa massima pubblicata: 5 giorni.
- Richiesta telefonica: 045 8079361 oppure 045 8079350.
- Invio documenti: \`traffico@comune.verona.it\`.
- Serve certificato ULSS che attesti la disabilità motoria, documento di identità e richiesta con percorso, giorni/orari, ausili e necessità di accompagnatore.

Pagina comunale aggiornata 07/04/2025: https://www.comune.verona.it/Servizi/Richiesta-servizio-di-trasporto-per-disabili

### Tessera gratuita per le piscine comunali

- Servizio attivo per residenti con disabilità per i quali il nuoto sia prescritto come pratica terapeutica.
- Accesso gratuito anche a un accompagnatore adulto se indicato nella richiesta; per minori di 14 anni l'accompagnatore è sempre obbligatorio.
- Occorrono certificazione sanitaria, verbale di invalidità/cecità/sordità e foto tessera.
- La richiesta si presenta su appuntamento all'URP, Via Adigetto 10.
- Servizio sospeso il 07/12/2026 e dal 24/12/2026 all'08/01/2027.
- Contatto Ufficio Manifestazioni e Promozione Sport: 045 8078688, \`sport@comune.verona.it\`.

Pagina comunale aggiornata 23/11/2026: https://www.comune.verona.it/Servizi/Richiesta-della-tessera-di-accesso-gratuito-alle-piscine-comunali-per-disabili

### Assistenza domiciliare (SAD)

- Rivolta a residenti con almeno 65 anni non autonomi nella cura personale o della casa.
- Comprende cura della persona, igiene, gestione della casa e sostegno alla vita quotidiana e alle relazioni.
- Domanda al Centro Sociale Territoriale con appuntamento dall'assistente sociale.
- ISEE richiesto per determinare l'eventuale quota; il servizio può essere gratuito o con compartecipazione.
- Tempo massimo pubblicato: 60 giorni.

Fonte: https://www.comune.verona.it/Servizi/Assistenza-domiciliare

### Consegna pasti a domicilio

- Rivolta a residenti con almeno 65 anni o adulti in comprovato disagio.
- Un pasto completo al giorno, preparato da strutture certificate e convenzionate.
- Domanda tramite Centro Sociale Territoriale e valutazione dell'assistente sociale.
- ISEE per l'eventuale quota; servizio gratuito o con compartecipazione.
- Tempo massimo pubblicato: 60 giorni.

Pagina comunale, ultimo aggiornamento 13/06/2025: https://www.comune.verona.it/Servizi/Consegna-pasti-a-domicilio

### Impegnativa di sollievo per centri diurni gravi e gravissimi

- Servizio attivo per residenti con più di 65 anni, non autosufficienti, che già frequentano centri diurni semiresidenziali ULSS 9.
- Valutazione SVaMA con punteggio minimo 60 in UVMD.
- ISEE sociosanitario inferiore a 16.700 euro per centri diurni gravi; inferiore a 50.000 euro per gravissimi.
- Contributo: 30 euro per ogni giorno di frequenza, per 12 mesi.
- La domanda viene raccolta dal Comune dopo la comunicazione ULSS dell'emissione della quota sanitaria; graduatoria e risorse disponibili.
- Il servizio online risulta al momento non disponibile: non indicare una procedura telematica aperta.

Pagina comunale aggiornata 08/05/2026: https://www.comune.verona.it/Servizi/Impegnativa-di-sollievo-per-la-frequenza-di-centri-diurni-semiresidenziali-gravi-e-gravissimi

### Bonus Energia Elettrica per Disagio Fisico

La Direzione Servizi Sociali indica che la richiesta del bonus nazionale per disagio fisico può essere presentata allo Sportello Sì. Non è un contributo comunale: evitare duplicazioni con l'eventuale voce nazionale già presente in \`bonus.ts\`.

Fonte: https://www.comune.verona.it/Amministrazione/Uffici/Ufficio-Adulti-e-Anziani-Servizi-Sociali

## 3. Contributo comunale 2026 aperto

### Soggiorni climatici per anziani con disabilità — scadenza 31/12/2026

- Residenti a Verona, almeno 65 anni alla data della domanda.
- Invalidità riconosciuta almeno al 74%.
- ISEE valido non superiore a 16.700 euro.
- Rimborso per spese sostenute dalla persona e da un eventuale accompagnatore, massimo 15 giorni.
- 20 euro al giorno per ISEE fino a 9.000 euro.
- 15 euro al giorno per ISEE da 9.001 a 16.700 euro.
- Scadenza domanda: 31/12/2026.

Avviso comunale pubblicato il 19/11/2026 e aggiornato lo stesso giorno: https://www.comune.verona.it/Novita/Notizie/Contributi-per-soggiorni-climatici-per-anziani-con-disabilita-anno-2026

Questa è una misura comunale attiva e specifica per anziani con disabilità; va valutato l'inserimento in \`bonus.ts\` dopo la chiusura delle PR che occupano il file.

## 4. Misure regionali e Ambito Territoriale

### Impegnative di cura domiciliare (ICD)

Riutilizzare i dati regionali già verificati nel dossier Padova, senza duplicare la ricerca:
https://github.com/appleila12-ai/demo-comuni-ok/blob/dati/2026-12-02-chatgpt-veneto-padova/docs/proposte/2026-12-02-chatgpt-veneto-padova.md

La DGR 836 del 28/07/2026 distingue le tipologie ICD e i tempi di gestione: per le funzioni ATS nel 2026 sono indicate ICDb, ICDb Plus, ICDm e ICDmgs; l'attribuzione della funzione ICDf agli ATS è prevista dal 2027. Le prestazioni richiedono valutazione multidimensionale e PAI/Progetto di Vita. Non creare un bonus Verona separato per una misura regionale.

Fonte: https://burv-be.regione.veneto.it/api/PublicAtti/588678/DownloadAttachmentAtto/Dgr_836_26_AllegatoA.pdf

### Progetto di Vita — riparto per ATS, non beneficio individuale

- DGR 1146 del 13/10/2026: Fondo per l'implementazione dei Progetti di Vita per l'annualità 2025.
- Allegato B: assegnati 143.949 euro all'ATS VEN_26 Verona.
- Si tratta di una dotazione dell'Ambito per prestazioni atipiche nell'ambito dei Progetti di Vita; non è un contributo individuale né un bando aperto per tutti i residenti.
- La DGR 836 indica per le progettualità 2025–2026 l'assetto a 21 Ambiti, con VEN_20 Verona; il nuovo ATS VEN_26 Verona e VEN_27 Est Veronese decorre dal 2027. Mantenere quindi VEN20 nella scheda 2026.

Fonti:
- DGR 1146, BUR Veneto n. 141 del 16/10/2026, Allegato B, pag. 94: https://burv-be.regione.veneto.it/api/PublicBollettini/141/16-10-2026/preview/pdf
- DGR 836/2026, Allegato A, pagg. 24–26: https://burv-be.regione.veneto.it/api/PublicAtti/588678/DownloadAttachmentAtto/Dgr_836_26_AllegatoA.pdf

### Barriere architettoniche

La voce \`verona-barriere-architettoniche\` esiste già in \`bonus.ts\`: non duplicare. Verificare la finestra e la disponibilità fondi dell'annualità 2026 prima di presentarla come aperta.

## 5. Esenzione ticket

La scheda \`verona.ts\` contiene già il collegamento regionale aggiornato per le esenzioni ticket. Riutilizzare la fonte regionale per C01/C02 e per le altre esenzioni. Non è stata verificata in questa esecuzione una pagina ULSS 9 con procedura locale aggiornata; non aggiungere recapiti o orari ULSS 9 non documentati.

Fonte regionale: https://salute.regione.veneto.it/organizzazione-sssr/attivit%C3%A0--del-servizio-socio-sanitario-veneto/assistenza-distrettuale/visite-ed-esami-ambulatoriali/ticket-ed-esenzioni

## 6. «Scrivi al tuo Comune»

In \`frontend/src/config/comuni/destinatari.ts\` è già presente \`urp@comune.verona.it\`, indicato in origine da Ilaria. La pagina ufficiale URP conferma l'indirizzo e il ruolo dell'ufficio. Mantenerlo come destinatario ordinario generale; la PEC generale comunale è \`protocollo.informatico@pec.comune.verona.it\`.

Il file \`destinatari.ts\` è occupato dalla PR #423: non modificarlo.

Fonte: https://www.comune.verona.it/Amministrazione/Uffici/Ufficio-URP

## 7. Associazioni locali

Il Comune pubblica l'elenco delle associazioni aderenti alla Consulta comunale della disabilità (PDF, edizione giugno 2025, 6 pagine). «Aderenti» si riferisce alla Consulta comunale, non a TutelApp. Le seguenti realtà sono candidate per la scheda; i recapiti sono quelli del PDF comunale e vanno ricontrollati prima dell'inserimento.

| Associazione | Ambito | Recapito pubblico nell'elenco comunale |
|---|---|---|
| A.G.b.D. – Associazione Sindrome di Down | Sindrome di Down e famiglie | 045 8700980 · agbdvr@agbdverona.org |
| A.I.A.S. Verona | Assistenza a persone con disabilità | 045 576507 · aias.verona@aias-verona.it |
| A.N.F.F.A.S. Onlus Verona | Disabilità intellettiva e relazionale | 045 8344379 · anffasvr@gmail.com |
| COFHAGRA | Famiglie di persone autistiche | 347 3234573 · cofhagra@hotmail.com |
| Amici senza Barriere Daniela Zamboni ODV | Inclusione e partecipazione | 045 916611 / 350 5694116 · segreteria@amicisenzabarriere.it |
| GALM | Lesioni midollari | 045 9251241 · info@galm.it |
| Alzheimer Verona | Persone con Alzheimer e familiari | 045 5547796 / 348 6373776 · info@alzheimerverona.org |
| UICI – Sezione Provinciale di Verona | Cecità e ipovisione | 045 8003172 · uicvr@uici.it |
| UILDM Verona | Distrofie muscolari | 045 8101650 · uildmverona.areasociale@gmail.com |
| AISM Verona | Sclerosi multipla | 045 8001272 · presidenteverona@aism.it |
| ANTS Onlus per l'Autismo | Autismo | 349 3998470 · info@ants-aps.it |
| Gruppo Asperger Veneto ODV | Sindrome di Asperger | 379 1076795 · segreteria@aspergerveneto.it |
| A Cavallo tra le Stelle ASD | Attività assistite con cavalli | 348 7269542 · info@acavallotralestelle.it |
| Associazione Sordi «Antonio Provolo» | Persone sorde | info@associazionesordiprovolo.it |

Fonte: elenco ufficiale del Comune di Verona, edizione giugno 2025: https://www.comune.verona.it/content/download/9903/210872/file/21_CH_elenco_associazioni_per_SITO_GIUGNO_2025.pdf

Il file \`associazioni.ts\` non è stato modificato: è un archivio ampio e lo strumento disponibile sostituisce file interi. Nessuna associazione è considerata aderente a TutelApp.

## 8. Proposta di integrazione, non applicata

1. Aggiornare in \`verona.ts\` il campo trasporto con il servizio comunale gratuito casa–lavoro/casa–terapia, i requisiti e il contatto dell'Ufficio Mobilità.
2. Aggiungere i servizi gratuiti per tessera piscina e il relativo avviso di sospensione temporanea (07/12/2026 e 24/12/2026–08/01/2027).
3. Aggiungere il contributo soggiorni climatici 2026 in \`bonus.ts\`, con scadenza 31/12/2026 e fasce ISEE.
4. Valutare la voce Impegnativa di sollievo come contributo legato alla frequenza di centri diurni, non come bando online aperto.
5. Riutilizzare l'oggetto regionale ICD aggiornato con DGR 836, senza creare duplicati locali.
6. Verificare i recapiti delle associazioni e i duplicati prima di inserirle in \`associazioni.ts\`.
7. Mantenere VEN20 per le schede 2026; aggiornare a VEN26 solo dal 2027, dopo verifica dei nuovi riferimenti operativi.
8. Mantenere il destinatario URP esistente; non toccare \`destinatari.ts\` finché la PR #423 è aperta.

Nessuna scheda, bonus, associazione, destinatario, anagrafica o interfaccia è stata modificata. Nessuna email è stata inviata.

## 9. Completezza e blocchi

- Servizi Sociali: **parzialmente verificati**; Sportello Sì e servizi domiciliari documentati.
- Bonus regionali: **parzialmente verificati**; ICD riutilizzate dal dossier Padova, percorso operativo da rispettare.
- Bonus comunali: **parzialmente verificati**; un contributo 2026 aperto e specifico per anziani con disabilità individuato.
- Esenzione ticket: **link regionale aggiornato presente**; procedura ULSS 9 locale non ricontrollata.
- Scrivi al tuo Comune: **URP ordinario presente e confermato da fonte ufficiale**.
- Associazioni: **candidati individuati**, recapiti da ricontrollare.
- UI issue #270: \`daVerificare\` è un promemoria interno non mostrato ai cittadini; \`dimostrativo\` mostra soltanto «Versione dimostrativa». Non è stata verificata a vista la presenza dell'avviso richiesto dall'issue #270.

La scheda resta **PARZIALE**. Nessuna sezione vuota viene interpretata come assenza di un diritto. Non usare «CHIUSO – IN ATTESA DI RISCONTRO»: non è stata inviata alcuna richiesta ufficiale.

## 10. Fonti e date

Fonti istituzionali: Comune di Verona, Regione Veneto/BUR, ULSS 9 e ISTAT. Controllo effettuato il 02/12/2026; quando disponibile è riportata la data di ultimo aggiornamento della pagina o dell'atto.
