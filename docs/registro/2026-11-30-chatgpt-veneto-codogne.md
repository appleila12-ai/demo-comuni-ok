# Registro — Codognè (TV), ricognizione istituzionale parziale

- Data: 30/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Comune: Codognè (TV)
- Codice ISTAT: 026019
- Slug: `codogne`
- ATS: VEN_07 – Conegliano
- Stato anagrafica su main: presente, `ha_scheda=0`
- Stato di lavoro: **solo anagrafica; ricognizione documentale parziale**
- File proposta: `docs/proposte/2026-11-30-chatgpt-veneto-codogne.md`
- Commit proposta: `3c98d8d2a2cc0646c84999afa444538d1b20ac8b`

## Avanzamento verificabile

| Area | Esito | Fonte principale | Lacuna |
|---|---|---|---|
| Anagrafica ISTAT | Presente, 026019, slug codogne, ha_scheda=0 | `frontend/src/content/comuni-istat.json`, blob a8f5a455605b6e641cd83c80b730d97a389e232f | Nessuna scheda dedicata |
| Servizi sociali | Ufficio e recapiti verificati; pagina aggiornata 04/05/2026 | https://www.comune.codogne.tv.it/amministrazione/unita_organizzativa/servizi-sociali/ | Ricevimento su appuntamento; alcune pagine di dettaglio risalgono al 2023 |
| Assistenza e cura | Assistenza domiciliare, pasti, centro sollievo e domanda ICD documentati | Pagine comunali collegate nella proposta | Tariffe, stato annualità ICD e alcuni dettagli da riconfermare |
| Trasporto sociale | Scheda indicizzata con destinatari e procedura | https://www.comune.codogne.tv.it/servizio/servizio-di-trasporto-sociale/ | Apertura diretta in timeout |
| Bonus idrico 2026 | Requisiti ISEE fino a 16.000 euro, documenti e scadenza 30/11 documentati | https://www.comune.codogne.tv.it/novita/agevolazioni-economiche-per-la-spesa-del-servizio-idrico-integrato-per-gli-utenti-domestici-in-disagio-economico-anno-2026/ | Pagina dice consegna personale; modulo ammette email/PEC/post; uffici annunciati chiusi il 30/11 |
| Bonus rifiuti 2026 | Requisiti e scadenza 15/11 documentati; procedura scaduta | https://www.comune.codogne.tv.it/novita/agevolazioni-economiche-per-il-servizio-di-gestione-dei-rifiuti-anno-2026/ | Importo individuale non indicato |
| Misure regionali | Quota ATS VEN_07 174.316,93 euro; sperimentazione 500 euro DGR 1421 non include VEN_07 | DGR 1266/2026 e DGR 1421/2026, già riportate nella proposta | Avviso operativo 2026 ATS non reperito |
| Ticket | Procedure ULSS 2 C01/C02 e L01–L04 indicizzate; Casa Comunità Codognè elencata | https://www.aulss2.veneto.it/Casa-della-Comunita-di-Codogne | ULSS 2 restituisce 403; non provato che PUA/CUP rilasci esenzioni |
| Associazioni | Pagina comunale consultata: 34 voci | https://www.comune.codogne.tv.it/associazioni/ | Contatti/attività delle singole realtà non verificati |
| Destinatario Comune | Email ordinaria generale e PEC pubblicate | https://www.comune.codogne.tv.it/amministrazione/unita_organizzativa/demografici-sociale/ | Non inserito in `destinatari.ts`, già modificato dalla PR #423 |

## Verifica archivi e richieste

- Gmail: nessuna conversazione per «Codognè» e nessuna bozza trovata con le ricerche eseguite.
- Library: nessuna corrispondenza esatta in `comuni-email-servizi-sociali-verifica.csv` e `Prompt_Claude_risposte_enti_2026-11-11.md`.
- Google Drive: non consultato perché il connettore non è disponibile in questa esecuzione. La ricerca Library non sostituisce la verifica della cartella condivisa.
- Nessuna email inviata; nessuna richiesta ufficiale inviata; nessun duplicato creato.
- Stato «CHIUSO – IN ATTESA DI RISCONTRO»: **non applicabile**.

## Modifiche e vincoli

- Aggiunta soltanto documentazione sotto `docs/proposte/` e `docs/registro/`.
- Nessun file applicativo modificato.
- Nessuna modifica a `destinatari.ts`, `bonus.ts`, `comuni-istat.json`, `demo/index.ts`, workflow o `docs/AUTORIZZAZIONI.md`.
- Nessuna scheda creata e nessun comando `segna-scheda.js --scrivi`.
- Nessuna modifica UI, merge, pubblicazione o deploy manuale.
- PR #423 resta l'unica draft ChatGPT aperta; non è stata creata una nuova PR.

## Test e anteprima

- La modifica è documentale; attendere la CI della PR #423 dopo il commit del registro.
- I comandi Node locali non sono eseguibili nel container privo di checkout; per questo lotto fa fede la GitHub Actions della PR, da ricontrollare dopo il commit.
- L'ultima preview applicativa pronta della PR #423 resta quella già annotata nel checkpoint condiviso. L'accesso browser alle pagine comunali e la verifica visiva dell'avviso #270 non sono riusciti nelle esecuzioni precedenti; questo aggiornamento documentale non risolve tale controllo.
- Nessuna nuova anteprima è dichiarata verificata.

## Conteggio reale PR #423 dopo l'aggiunta di Codognè

| Stato | Comuni |
|---|---:|
| Schede complete | 0 |
| Schede parziali | 3 — Belluno, Conegliano, Vittorio Veneto |
| Solo anagrafica | 7 — Susegana, San Vendemiano, Pieve di Soligo, Godega di Sant'Urbano, Farra di Soligo, Santa Lucia di Piave, Codognè |
| Comuni integralmente chiusi in attesa di riscontro | 0 |

I quesiti con richiesta Gmail già inviata e senza risposta restano limitati a Belluno, Conegliano e Susegana; non si estendono a tutta la scheda.

Comuni completati oggi: **0/20**. La ricerca e i due documenti non costituiscono completamento di un Comune.

## Prossimo passo

1. Recuperare la comunicazione operativa ATS VEN_07 2026 e il regolamento tariffario aggiornato.
2. Chiarire con fonte ufficiale la modalità valida per il bonus idrico quando la data di scadenza coincide con la chiusura degli uffici.
3. Verificare sportelli ULSS 2 e servizi associativi.
4. Consultare l'archivio Drive condiviso da Claude prima di qualsiasi richiesta.
5. Non modificare la scheda finché le lacune e il controllo UI #270 non sono risolti.
