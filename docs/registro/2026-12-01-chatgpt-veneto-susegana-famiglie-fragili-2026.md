# Registro — Susegana (TV), famiglie fragili 2026 / ATS VEN_07

- Data: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Classe prevista: A — soli documenti in `docs/`.
- Comune: Susegana, codice ISTAT 026083.
- ATS: VEN_07 – Conegliano.
- Stato app su main: solo anagrafica; ricognizione documentale parziale.
- Nessuna modifica applicativa, nessuna email inviata in questa esecuzione.

## Cosa è cambiato

| Archivio | Voce | Azione | Fonte (URL) | Data controllo | Stato |
|---|---|---|---|---|---|
| documentazione comunale | appartenenza ATS VEN_07 | collegato Susegana all'Ambito e al Comune capofila Conegliano | https://www.comune.susegana.tv.it/myportal/C_L014/api/content/download?id=69ca7cdb786d1d008a7d0343 | 01/12/2026 | verificato nell'avviso 30/03/2026 |
| misure regionali | DGR 1266/2026 | associata a VEN_07 la dotazione ATS di €174.316,93; chiarito che non è un importo individuale | https://burv-be.regione.veneto.it/api/PublicAtti/595534/DownloadAttachmentAtto/Dgr_1266_26_AllegatoB.pdf | 01/12/2026 | verificato, attuazione locale non individuata |
| misure regionali | DGR 1421/2026 | esclusa l'attribuzione a Susegana del contributo speciale da €500: VEN_07 non è tra i cinque ATS destinatari | https://burv-be.regione.veneto.it/api/PublicAtti/597705/pdfPreview | 01/12/2026 | esclusione territoriale verificata |
| richieste istituzionali | Servizi Sociali Susegana | controllato il thread della richiesta del 20/11: solo messaggio inviato, nessuna risposta successiva | Gmail, oggetto «TutelApp – Susegana: verifica delle informazioni mancanti per i cittadini» | 01/12/2026 | richiesta già inviata; non duplicare |

## Fonti e dettagli

- Regione Veneto, DGR 1266 del 30/10/2026, BUR n. 153 del 03/11/2026:
  https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=595534
- Allegato A DGR 1266:
  https://burv-be.regione.veneto.it/api/PublicAtti/595534/DownloadAttachmentAtto/Dgr_1266_26_AllegatoA.pdf
- Allegato B DGR 1266:
  https://burv-be.regione.veneto.it/api/PublicAtti/595534/DownloadAttachmentAtto/Dgr_1266_26_AllegatoB.pdf
- Regione Veneto, DGR 1421 del 26/11/2026, BUR n. 169 del 27/11/2026:
  https://burv-be.regione.veneto.it/api/PublicAtti/597705/pdfPreview
- Comune di Susegana, avviso prot. 6309 del 30/03/2026:
  https://www.comune.susegana.tv.it/myportal/C_L014/api/content/download?id=69ca7cdb786d1d008a7d0343

Consultate il 01/12/2026. Per il quadro completo regionale VEN_07 sono riutilizzati i registri già presenti:
- `docs/registro/2026-11-29-chatgpt-veneto-famiglie-fragili-2026-vittorio.md`
- `docs/registro/2026-11-30-chatgpt-veneto-correzione-riparto-dgr1266.md`
- `docs/proposte/2026-11-30-chatgpt-veneto-dgr1421-famiglie-numerose.md`

## Cosa manca

1. Avviso operativo 2026 dell'ATS VEN_07 con canale, documenti, termini e graduatoria: ricercare nelle fonti del Comune capofila e dell'Ambito.
2. Risposta ai quesiti già inviati ai Servizi Sociali di Susegana il 20/11/2026; nessun duplicato.
3. Sede, telefono e orari attuali dei Servizi Sociali, ticket, destinatario generale e rete associativa locale.
4. Verifica dell'avviso visibile richiesto dalla issue #270 prima di creare una scheda selezionabile.

## Controlli e stato

- Nessun file applicativo modificato.
- Nessuna rimozione.
- Nessun comando Node eseguito localmente; ambiente senza checkout.
- GitHub Actions / Netlify da verificare sul nuovo commit.
- Nessuna verifica visiva UI #270 dichiarata.
- Nessuna email inviata, nessuna pubblicazione, merge o deploy.

## Conteggio reale

- Comuni completati: 0.
- Comuni chiusi integralmente in attesa di riscontro: 0.
- Susegana: app solo anagrafica; ricognizione documentale parziale.
- Richiesta del 20/11: inviata e ancora senza risposta sui quesiti specifici.


## Addendum controlli tecnici — 01/12/2026

- Tentati localmente tutti e tre i comandi:
  - `node frontend/scripts/controlla-dati.js --confronta origin/main`
  - `node frontend/scripts/controlla-dati.js --classifica origin/main`
  - `node frontend/scripts/controlla-dati.js`
- Tutti falliscono con Node.js v22.16.0: `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'`. Il container parte da `/` e non contiene il checkout del repository. Nessun comando è stato dichiarato superato.
- `fetch_commit_workflow_runs` sul commit del registro `328410fea20e7ab44eb65173e5b2a6d9f6c39877`: nessun workflow run restituito.
- Il combined status GitHub espone il contesto `netlify/tutelappcomuni/deploy-preview` come success, ma la lettura del deploy Netlify `6b0eb88f89f1cb2ce01c23e7` mostra stato `error` con messaggio «Canceled build due to no content change». Non è una nuova preview pronta.
- La preview precedente `6b0dd8612b3c9b342a369183` risulta `ready`, ma i tentativi di apertura via browser della home e di `/conegliano` restituiscono URL non accessibile. La verifica visiva della UI e dell'avviso #270 non è quindi eseguita.
- PR #423 resta draft e mergeable; confronto ramo/main: 244 commit ahead, 2 behind. Il ramo non è stato ribasato né aggiornato forzatamente.


## Addendum controlli successivi — 01/12/2026

- GitHub Actions run 46644913973 sul commit PR `8432689572bd48392b52991e43caa39afa565f43`: **success**. Job `controlli` ha eseguito `--max 25`, `--confronta origin/main` e `--classifica origin/main`; il comando senza opzioni non è nel workflow.
- I tre tentativi locali restano non eseguibili per assenza del checkout: Node.js v22.16.0 restituisce `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'`.
- Netlify deploy preview `6b0ebb334fec55a44716d2db`: build annullata per «Canceled build due to no content change». La preview precedente è ready ma non accessibile dal browser usato; nessuna verifica visiva #270 dichiarata.
- PR #423: draft, mergeable, 249 commit ahead e 2 behind rispetto a main; nessun rebase o merge.
