# Ricognizione documentale parziale — Oderzo

- Data: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: dati/2026-11-29-chatgpt-veneto-misure-vittorio / #423
- Classe (da `--classifica origin/main`): A prevista — soli documenti in `docs/`; da confermare nel controllo GitHub sul nuovo commit.

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| docs/proposte | Oderzo / 026051 | aggiunta proposta documentale, nessuna modifica app | https://www.istat.it/classificazione/codici-dei-comuni-delle-province-e-delle-regioni/ | 01/12/2026 | anagrafica verificata; scheda assente |
| docs/proposte | ATS VEN_09 | appartenenza territoriale e misure 2026 | https://www.comune.treviso.it/myportal/C_L407/api/content/download?id=68b16b23193f59008bf27174 | 01/12/2026 | verificato |
| docs/proposte | Servizi, ticket e associazioni | ricognizione fonti ufficiali | https://www.aulss2.veneto.it/Consultorio-Familiare-Treviso-Nord | 01/12/2026 | parziale; contatti sociali comunali da aggiornare |

## Rimozioni

nessuna

## Controlli

- `controlla-dati.js --confronta origin/main`: non eseguito localmente. Tentativo reale con Node v22.16.0 dalla directory `/`: errore `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'` (exit 1), perché il checkout del repository non è montato nell'ambiente.
- Controllo su GitHub: sul precedente head `eb3992294fac98370a6776f373d0843e2cfe2bba` il workflow della PR #423 risultava success; il nuovo commit documentale deve ancora completare il proprio workflow.
- Anteprima Netlify: l'ultimo deploy applicativo noto per la PR #423 era `ready`, alias https://deploy-preview-423--tutelappcomuni.netlify.app. La proposta non modifica pagine applicative; non è stata eseguita una nuova verifica visiva.

## Stato del Comune

- Schede app complete: 0 aggiunte.
- Schede app parziali: nessuna nuova scheda; Oderzo resta solo anagrafica nell'app.
- Ricognizioni documentali parziali: 1 nuova (Oderzo).
- Richieste ufficiali di dati inviate: 0.
- Email di presentazione già presente in Gmail il 29/11/2026: richiesta di incontro, non richiesta di dati; un solo messaggio in uscita e nessuna risposta.
- Stato “CHIUSO – IN ATTESA DI RISCONTRO”: non applicabile.

## Cosa manca

1. Recapito diretto e orari aggiornati dell'Ufficio Servizi alla Persona — cercare nel sito comunale e nell'Albo Pretorio, poi chiedere all'URP.
2. Avviso operativo ATS VEN_09 per DGR 1266/2026 e DGR 1421/2026 — cercare nel sito del Comune capofila e negli avvisi dell'Ambito.
3. Eventuali misure comunali 2026 — verificare Albo Pretorio e portale dei servizi, senza dedurre assenza da pagine vuote.
4. Sportello amministrativo ULSS 2 competente per i residenti di Oderzo — verificare nella pagina dei recapiti distrettuali.
5. Elenco associazioni e recapiti pubblici generici — selezionare dal file comunale del 30/03/2026 senza copiare contatti personali.
6. Archivio Drive delle richieste/risposte classificato da Claude — non disponibile tramite connettore in questa sessione; la ricerca nella Library non ha restituito un documento specifico per Oderzo. La ricerca Gmail ha individuato soltanto una richiesta di incontro del 29/11, senza risposta.

## Mail da inviare (bozze)

La bozza non inviata è contenuta in `docs/proposte/2026-12-01-chatgpt-veneto-oderzo.md`. Nessun invio autorizzato o effettuato.

Nessuna modifica applicativa, nessuna email inviata, nessun merge o deploy.
