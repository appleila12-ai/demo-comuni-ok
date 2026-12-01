# Miane — integrazione associazioni e servizi sociali

- Data: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423
- Classe (da `--classifica origin/main`): A — soli documenti in `docs/`.

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| docs/proposte | Miane / 026042 — directory associazioni | aggiunta integrazione documentale | https://www.comune.miane.tv.it/home/vivere/Associazioni.html | 01/12/2026 | directory pubblicata dal Comune; attività attuale da riconfermare |
| docs/proposte | Miane / Ufficio Servizi Sociali | aggiunta dettaglio servizi | https://www.comune.miane.tv.it/home/amministrazione/uffici/Ufficio-6.html | 01/12/2026 | pagina aggiornata 23/06/2026 |
| docs/proposte | Miane / pasti a domicilio | aggiunta dettaglio con avvertenza sulla data | https://www.comune.miane.tv.it/home/vivere/Servizi-Sociali/Servizio-domiciliare--consegna-pasti-a-domicilio.html | 01/12/2026 | pagina specifica aggiornata 09/10/2023; condizioni non considerate attuali |
| docs/proposte | Miane / Carta Dedicata a Te 2026–2027 | aggiunta evidenza della pubblicazione locale | https://www.comune.miane.tv.it/notizie/CARTA-DEDICATA-A-TE1.html | 01/12/2026 | misura nazionale; pubblicazione comunale verificata |
| docs/proposte | Miane / contributi ordinari 2026 a enti e associazioni | aggiunta distinzione da bonus individuali | https://www.comune.miane.tv.it/notizie/contributiassociazioni2026.html | 01/12/2026 | termine ordinario 31/10/2026 trascorso; destinatari enti/associazioni |

## Rimozioni

nessuna

## Controlli

- `controlla-dati.js --confronta origin/main`: non eseguibile localmente. Tentativo reale con Node v22.16.0 dalla directory `/`: `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'` (exit 1), checkout assente.
- Controllo su GitHub: [run 46627450950](https://github.com/appleila12-ai/demo-comuni-ok/actions/runs/46627450950) — success. Il job ha eseguito il rapporto `--max 25`, il confronto con `origin/main` e la classificazione.
- Anteprima Netlify: i deploy documentali più recenti sono stati annullati per “Canceled build due to no content change”. La preview precedente è ready sul commit applicativo `c5fa51d`: https://deploy-preview-423--tutelappcomuni.netlify.app/ . Tentativo di apertura browser non riuscito; nessuna verifica visiva né dell'avviso UI #270.

## Cosa manca

1. Miane — regolamenti, tariffe e modulistica attuali per assistenza domiciliare, contributi per non autosufficienza, disagio economico, trasporto e contributo affitto — sito comunale, Albo e Servizi Sociali.
2. Miane — avviso operativo ATS VEN_07 per DGR 1266/2026 e stato attuativo DGR 830/2026 — Comune capofila/ATS e Regione Veneto.
3. Miane — attualità delle associazioni e recapiti pubblici — directory comunale e conferma delle singole realtà; nessuna adesione a TutelApp è presunta.
4. Miane — sportello ULSS 2 competente per esenzioni ticket — ULSS 2 Distretto Pieve di Soligo.
5. Miane — verifica dell'avviso visibile UI richiesto dall'issue #270 prima di creare una scheda selezionabile.

## Mail da inviare (bozze)

Nessuna bozza predisposta in questo intervento; nessuna richiesta ufficiale inviata e nessuna email inviata.

**Esito:** Miane resta PARZIALE. Comuni completati 0; chiusi integralmente in attesa di riscontro 0; dossier comunali aggiornati con nuove evidenze 1; schede applicative modificate 0.
