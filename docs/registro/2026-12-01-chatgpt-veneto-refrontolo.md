# Veneto — ricognizione documentale Refrontolo (TV)

- Data: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Classe prevista: A — sola documentazione; da confermare con i controlli automatici.
- Comune: Refrontolo, codice ISTAT 026065, slug `refrontolo`.
- Nessuna modifica applicativa, nessuna email inviata, nessuna pubblicazione o merge.

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| anagrafica | 026065 / refrontolo | verificato record esistente, `ha_scheda=0`; file demo assente e nessun import in `demo/index.ts` | `frontend/src/content/comuni-istat.json` e tree main | 01/12/2026 | verificato |
| ATS | Refrontolo / VEN_07 | verificata appartenenza ai 28 Comuni dell'ATS VEN_07 | https://burv-be.regione.veneto.it/api/PublicAtti/594404/DownloadAttachmentAtto/ALLEGATO%20A.PDF | 01/12/2026 | verificato |
| ULSS | Refrontolo / Distretto Pieve di Soligo | verificata appartenenza al Distretto e riutilizzata la mappatura comune | https://www.aulss2.veneto.it/index.cfm?action=mys.apridoc&iddoc=11022 | 01/12/2026 | verificato |
| Servizi Sociali | Refrontolo | registrati servizi elencati, email ordinaria, PEC e accesso su appuntamento; pagina aggiornata 16/01/2025 | https://www.comune.refrontolo.tv.it/amministrazione/unita_organizzativa/servizi-sociali/ | 01/12/2026 | fonte ufficiale; aggiornamento da riconfermare |
| Bonus economici | Refrontolo | verificata presenza della scheda di servizio; pagina di dettaglio non caricata (timeout), nessun requisito o importo acquisito | https://www.comune.refrontolo.tv.it/servizio/presentare-domanda-per-bonus-economici/ | 01/12/2026 | contenuto non raggiungibile |
| Buono Libri | Refrontolo / 2026-2027 | registrata misura regionale e scadenza 09/10/2026 già trascorsa | https://www.comune.refrontolo.tv.it/novita/buono-libri-regionale-a-s-2026-2027/ | 01/12/2026 | scaduto |
| Meriti scolastici | Refrontolo / a.s. e a.a. 2025-2026 | registrata DGC 28/2026 e bando con termine 30/09/2026 già trascorso | https://www.comune.refrontolo.tv.it/novita/contributi-economici-per-meriti-scolastici-2-copy/ | 01/12/2026 | scaduto |
| Ticket | Distretto Pieve di Soligo | registrate procedure ULSS 2 per invalidità civile e lavoro; sede fisica competente per Refrontolo non specificata | https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo | 01/12/2026 | procedura generale verificata; sede da chiarire |
| Associazioni | Refrontolo | registrati i nomi pubblicati nell'elenco comunale; contatti e stato attuale da verificare | https://www.comune.refrontolo.tv.it/argomento/associazioni/ | 01/12/2026 | directory ufficiale, non completa |
| destinatario | refrontolo | verificata email diretta Servizi Sociali e PEC; non inserite nel file occupato | https://www.comune.refrontolo.tv.it/amministrazione/unita_organizzativa/servizi-sociali/ | 01/12/2026 | fonte ufficiale verificata |

## Rimozioni

Nessuna.

## Controlli

- `node frontend/scripts/controlla-dati.js --confronta origin/main`: non eseguito localmente; il checkout non è montato nell'ambiente. Da leggere la CI dopo i commit.
- `node frontend/scripts/controlla-dati.js --classifica origin/main`: non eseguito localmente; il checkout non è montato nell'ambiente.
- `node frontend/scripts/controlla-dati.js`: non eseguito localmente; il checkout non è montato nell'ambiente.
- Nessun file applicativo o protetto modificato.
- Preview Netlify: nessuna nuova pagina applicativa aggiunta; la verifica visiva della UI e dell'avviso #270 resta non eseguita.
- Nessun merge, pubblicazione o deploy manuale.

## Stato scheda secondo issue #262 e #270

- Refrontolo resta **solo anagrafica** su main.
- La ricognizione documentale è **parziale**; non è una scheda app e non è completa.
- La mail di presentazione del 23/09/2026 a ced@comunedirefrontolo.it non era una richiesta di dati; non autorizza lo stato «CHIUSO – IN ATTESA DI RISCONTRO».
- Nessuna richiesta ufficiale di dati inviata; nessun Comune chiuso in attesa.

## Cosa manca

1. Servizi Sociali: riconferma di pagina, orari e recapiti; dettagli di contributi economici e sostegno alla natalità.
2. Bonus comunali: acquisire eventuali avvisi 2026 e i dettagli della procedura «Presentare domanda per bonus economici».
3. ATS VEN_07: avviso attuativo DGR 1266/2026.
4. Trasporto sociale e residenzialità disabili: recuperare i documenti ufficiali che hanno restituito timeout.
5. Ticket: confermare con ULSS 2 il punto fisico per residenti di Refrontolo.
6. Associazioni: verificare le singole schede e i recapiti correnti.
7. Archivio Drive: consultare l'archivio classificato da Claude prima di un eventuale contatto; nessuna email inviata.

## Conteggio reale

- Comuni completati in questa esecuzione: **0**.
- Comuni chiusi integralmente in attesa di riscontro: **0**.
- Comuni con ricognizione documentale parziale aggiunta in questa esecuzione: **1** (Refrontolo).
- Comuni solo anagrafica su main: **1** (Refrontolo).
- Refrontolo non incrementa il conteggio dei Comuni completi.
- Obiettivo giornaliero: **0/20 Comuni completati**.

Proposta dettagliata: `docs/proposte/2026-12-01-chatgpt-veneto-refrontolo.md`.
