# Padova — registro della verifica documentale del 02/12/2026

- Data: 02/12/2026
- Autore: ChatGPT
- Ramo: \`dati/2026-12-02-chatgpt-veneto-padova\`
- PR: non aperta; la PR Veneto #423 è già aperta e in bozza.
- Classe: non calcolata; i tre comandi locali non sono riusciti per assenza del checkout.
- Comune: Padova (PD), codice ISTAT 028060, slug \`padova\`.
- Stato: PARZIALE. Nessun Comune completato in questa esecuzione.

## Cosa è cambiato

| Archivio / documento | Voce | Azione | Fonte (URL) | Data controllo | Stato |
|---|---|---|---|---|---|
| Proposta | Padova 028060 | Nuovo dossier documentale | https://github.com/appleila12-ai/demo-comuni-ok/blob/dati/2026-12-02-chatgpt-veneto-padova/docs/proposte/2026-12-02-chatgpt-veneto-padova.md | 02/12/2026 | Parziale |
| Servizi Sociali | Settore e CST 1–6 | Ricontrollo recapiti e fonti; nessuna modifica applicativa | https://padovaper.comune.padova.it/strutture/ente-pubblico/comune-di-padova-settore-servizi-sociali | 02/12/2026 | Parziale |
| Bonus comunale | Sostegni contro il caro vita | Verificato avviso aperto 26/11–28/12/2026 | https://www.comune.padova.it/sites/default/files/2026-11/Avviso%20contributi%20contro%20il%20carovita%20-%20affitto%20e%20mutuo.pdf | 02/12/2026 | Verificato |
| Bonus comunale | Centri estivi e attività socio-educative 2026 | Verificato rimborso 20/40 euro settimanali, domanda entro 31/12/2026 | https://padovaper.comune.padova.it/servizi/supporto-economico-e-agevolazioni/contributi-attivita-socio-educative-centri-estivi-e-doposcuola-minori-2026 | 02/12/2026 | Verificato |
| Mobilità | Liberi di andare | Verificati requisiti, 15 viaggi A/R annui, gratuità e contatti | https://padovaper.comune.padova.it/servizi/assistenza-e-protezione/trasporto-persone-anziane-e-con-disabilita-del-comune-di-padova-liberi-di-andare | 02/12/2026 | Verificato |
| Mobilità | Trasporto scolastico disabili | Verificati requisiti, calcolo chilometrico e contatti ULSS 6 | https://padovaper.comune.padova.it/servizi/supporto-economico-e-agevolazioni/supporto-al-trasporto-scolastico-studenti-con-disabilita | 02/12/2026 | Verificato |
| Ticket | C01/C02 e sportello ULSS 6 | Ricontrollata fonte regionale e procedura amministrativa | https://salute.regione.veneto.it/organizzazione-sssr/attivit%C3%A0--del-servizio-socio-sanitario-veneto/assistenza-distrettuale/visite-ed-esami-ambulatoriali/ticket-ed-esenzioni | 02/12/2026 | Verificato |
| Regione | ICD 2026 | Nuovi importi ICDb/ICDm e conferma ICDf/ICDp/ICDsla da DGR 836 | https://burv-be.regione.veneto.it/api/PublicAtti/588678/DownloadAttachmentAtto/Dgr_836_26_AllegatoA.pdf | 02/12/2026 | Verificato; aggiornamento bonus.ts bloccato da PR aperte |
| ATS | VEN_23 Padova | Verificato nuovo assetto ATS e riparto 108.615 euro DGR 1146 | https://burv-be.regione.veneto.it/api/PublicBollettini/141/16-10-2026/preview/pdf | 02/12/2026 | Verificato; non è un contributo individuale |
| Associazioni | Rete locale | Individuati candidati dal portale comunale; duplicati UILDM evitati | https://padovaper.comune.padova.it/strutture/associazionismo-e-privato-sociale/ | 02/12/2026 | Da ricontrollare prima dell'inserimento |
| Destinatario | Padova | Confermata PEC generale già presente in destinatari.ts | https://www.comune.padova.it/sites/default/files/2026-11/Avviso%20contributi%20contro%20il%20carovita%20-%20affitto%20e%20mutuo.pdf | 02/12/2026 | Verificato; file occupato da PR #423 |

## Rimozioni

Nessuna.

## Controlli

- \`node frontend/scripts/controlla-dati.js --confronta origin/main\`: tentato; fallito con \`MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'\`.
- \`node frontend/scripts/controlla-dati.js --classifica origin/main\`: tentato; stesso errore.
- \`node frontend/scripts/controlla-dati.js\`: tentato; stesso errore.
- Ambiente: Node v22.16.0, directory corrente \`/\`; il checkout del repository non è montato nel container.
- CI del nuovo ramo: non disponibile, perché non è stata aperta una PR. Nessuna modifica applicativa è stata fatta.
- PR Veneto #423: resta aperta, draft, mergeable; head \`2fa9b52a6a5b04395904d03d68501b94c03a702b\`, 118 file, 286 commit. GitHub Actions sul commit head: success. Stato Netlify Deploy Preview sullo stesso head: failure; nessuna anteprima di questo nuovo ramo è disponibile.
- Verifica visiva #270: non eseguita. Il tipo \`ComuneConfig\` dichiara che \`daVerificare\` è un promemoria interno non mostrato ai cittadini; \`dimostrativo\` mostra soltanto «Versione dimostrativa». Non dichiarare presente l'avviso accessibile richiesto dall'issue #270.
- Nessun controllo automatico o anteprima è stato simulato.

## Stato scheda secondo issue #270

- Servizi Sociali: parziale; CST e recapiti principali presenti, ma scheda da aggiornare con servizi e contatti verificati.
- Bonus regionali: parziale; la voce caregiver è già presente, ICD da aggiornare con DGR 836/2026.
- Bonus comunali: parziale; due misure 2026 individuate, non ancora inserite in app.
- Esenzione ticket: link regionale presente e aggiornato; procedura ULSS 6 documentata.
- Scrivi al tuo Comune: PEC generale già presente e verificata.
- Associazioni: candidati individuati, non ancora integrati; recapiti di molte schede hanno ultimo aggiornamento 2025.
- Avviso visibile #270: non verificato a vista. Il flag tecnico \`daVerificare\` non basta.

## Cosa manca

1. Integrare in modo chirurgico la scheda Padova con servizi e recapiti aggiornati; lo strumento disponibile sostituisce file interi, quindi non è stato usato su \`padova.ts\`.
2. Aggiornare l'oggetto regionale ICD in \`bonus.ts\` con ICDb/ICDm e la fonte DGR 836/2026, solo dopo la chiusura delle PR #427 e #433 che occupano il file.
3. Aggiungere le misure comunali 2026 in \`bonus.ts\`, dopo aver ricontrollato eventuali inserimenti nelle PR aperte.
4. Verificare i recapiti delle associazioni candidate e l'eventuale duplicazione con le voci nazionali; nessuna associazione è considerata aderente a TutelApp.
5. Verificare a vista il banner di aggiornamento richiesto dall'issue #270 e chiedere un intervento UI separato se assente. Nessuna modifica UI è stata fatta.
6. Verificare l'archivio Drive delle richieste/risposte prima di preparare qualsiasi email. In questa esecuzione non è stata inviata né preparata una richiesta all'ente.

## Contabilità

- Comuni completati: 0.
- Comuni chiusi integralmente in attesa di riscontro: 0.
- Comuni parziali: 1 dossier aggiornato (Padova); la scheda su main resta parziale.
- Obiettivo giornaliero: 0/20 Comuni completati.
- Nessuna email inviata, nessuna modifica applicativa, nessun merge, pubblicazione o deploy.

## Copertura ISTAT nazionale — ultimo checkpoint disponibile

Ultimo confronto documentato il 01/12/2026, non ricalcolato in questa esecuzione:
- 7.894 Comuni ISTAT;
- 7.857 record in \`comuni-istat.json\` su main;
- differenza numerica: 37 codici, localizzati nel checkpoint precedente in 12 Piemonte e 25 Trentino-Alto Adige;
- 424 record con \`ha_scheda=1\`, che non equivalgono a schede complete.

Il presente intervento non modifica né ricalcola l'anagrafica nazionale.



## Aggiornamento documentale — 02/12/2026

Lettura puntuale DGR 836/2026, allegato A, pagg. 19–20: oltre a ICDb e ICDm, è confermata **ICDb Plus: 400 euro mensili, ISEE sociosanitario inferiore a 50.000 euro**, con possibile voucher/buono e coordinamento con assistenza domiciliare e centri diurni. La proposta regionale deve includere anche questa tipologia nell'unico oggetto ICD condiviso, senza duplicare la misura per Padova.


## Correzione fonte ULSS 6 — 02/12/2026

Apertura diretta dei documenti AULSS6 iddoc 6748 e 5659: timeout. Il numero verde 800 201 301 e gli orari non sono considerati verificati e non vanno inseriti nell'app. La pagina indicizzata dello Sportello Amministrativo Distrettuale conferma le tipologie di esenzione gestibili online e l'accesso con SPID; l'accesso diretto resta un impedimento tecnico documentato.


## Aggiornamento rete associativa — 02/12/2026

Aggiunta tra le candidate **MIL – Muoversi in Libertà ODV** (telefono 353 4057899, email info@muoversinliberta.it; pagina comunale aggiornata 12/03/2025). Confermati inoltre Sport "In"... Veneto (pagina comunale aggiornata 27/04/2026), UICI Padova (telefono 049 8757211, email uicpd@uici.it) e l'email Down DADI tramite il sito ufficiale dell'associazione. Nessuna voce inserita in app e nessuna adesione a TutelApp presunta.


## Correzione annualità e assetto ATS — 02/12/2026

La DGR 836/2026 distingue chiaramente:
- annualità 2025 e 2026: 21 Ambiti, inclusi VEN_16 Padova e VEN_20 Verona;
- annualità 2027: 24 ATS, con VEN_16 Padova ripartito in VEN_23/24/25 e VEN_20 Verona ripartito in VEN_26/27.

La DGR 1146/2026 ripartisce invece il Fondo Progetti di Vita per l'annualità 2025; l'Allegato B assegna 108.615 euro a VEN_23 Padova. Non usare tale riparto per sostituire il codice operativo VEN_16 in una scheda riferita al 2026.

La DGR 836 distingue inoltre le tipologie ICD e i tempi di gestione: ICDb, ICDb Plus, ICDm e ICDmgs rientrano nelle funzioni ATS del 2026; ICDf è indicata in prospettiva dal 2027. ICDa e ICDsla hanno importi specifici nella DGR; per ICDp il percorso operativo va verificato prima di presentarla come domanda aperta. Tutte le erogazioni dipendono da valutazione e PAI/Progetto di Vita, non sono automatiche.
