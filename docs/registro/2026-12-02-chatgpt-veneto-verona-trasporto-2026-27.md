# Verona — agevolazioni ATV studenti 2026/2027

- Data: 02/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Classe: A — sola documentazione in `docs/proposte/`; nessuna modifica applicativa.

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| proposta documentale | Verona — agevolazioni ATV 2026/2027 | nuovo dossier mirato; nessuna card o voce bonus inserita nell'app | https://www.comune.verona.it/Novita/Avvisi/Agevolazioni-per-il-trasporto-pubblico-urbano-ATV-per-studenti-appartenenti-a-famiglie-numerose-e-su-base-Isee | 02/12/2026 | requisiti, moduli, canale e ufficio verificati; importo dello sconto e scadenza domanda non indicati |
| proposta documentale | percorso famiglie con almeno quattro figli | verificata la definizione di figlio fiscalmente a carico nel modulo 2026/2027 | https://www.comune.verona.it/ocmultibinary/download/23399/556557/2/55b27271efddedd2143ffdfb25009f1b.pdf/file/Modulo%2BAtv%2Bnuclei%2Bcon%2Balmeno%2B4%2Bfigli%2Ba%2Bcarico.pdf | 02/12/2026 | modulo ufficiale acquisito e letto |
| proposta documentale | percorso ISEE | verificata soglia ISEE e anno scolastico nel modulo | https://www.comune.verona.it/ocmultibinary/download/12662/279904/10/93c040f7a6a5c3bf5244629127616ebc.pdf/file/Modulo%2Bagevolazione%2BAtv%2Bsu%2Bbase%2BIsee.pdf | 02/12/2026 | modulo ufficiale acquisito e letto |
| ufficio comunale | Ufficio Trasporto Scolastico | verificati recapiti e competenza per nulla osta ATV | https://www.comune.verona.it/Amministrazione/Uffici/Ufficio-Trasporto-Scolastico | 02/12/2026 | pagina istituzionale consultata |

## Risultato verificato

Il Comune di Verona prevede per l'anno scolastico 2026/2027 due percorsi per un abbonamento ATV urbano a costo agevolato:
- studenti di primaria o secondaria di primo grado in scuole del Comune, con ISEE familiare non superiore a 10.632,94 euro;
- studenti di primaria, secondaria di primo o secondo grado in scuole del Comune, appartenenti a nuclei con almeno quattro figli fiscalmente a carico. Il modulo considera a carico i figli fino a 24 anni con reddito complessivo 2025 non superiore a 4.000 euro.

La domanda si invia all'Ufficio Trasporto Scolastico con il modulo specifico e documento d'identità. Il nulla osta è inviato entro quattro giorni lavorativi dalla ricezione. La pagina non indica la scadenza della domanda né l'importo o la percentuale dello sconto: tali campi restano non indicati.

La misura è una agevolazione tariffaria comunale, non un contributo in denaro e non coincide con la sperimentazione da 500 euro della DGR 1421/2026 per l'ATS VEN_26. La fonte comunale non chiarisce la cumulabilità con quest'ultima misura.

Proposta completa:
`docs/proposte/2026-12-02-chatgpt-veneto-verona-trasporto-2026-27.md`.

## Rimozioni

Nessuna.

## Controlli

- `node frontend/scripts/controlla-dati.js --confronta origin/main`: da verificare su GitHub Actions; checkout locale non disponibile in questa sessione.
- `node frontend/scripts/controlla-dati.js --classifica origin/main`: classe A prevista perché sono aggiunti solo documenti; classificazione automatica da confermare in Actions.
- `node frontend/scripts/controlla-dati.js`: da verificare su GitHub Actions.
- Verifica UI #270: nessuna scheda o UI modificata; questa proposta non rende completa la scheda di Verona.
- Anteprima Netlify: non attesa per una modifica esclusivamente documentale; da controllare l'esito del deploy del commit.

## Cosa manca

1. Confermare con una futura verifica ufficiale se la pagina 2026/2027 resta attiva e se viene pubblicata una data finale per le domande.
2. Acquisire l'importo effettivo dell'agevolazione ATV: non è indicato nell'avviso né nei moduli consultati.
3. Verificare eventuali condizioni aggiuntive e la cumulabilità con altre misure solo se pubblicate dal Comune o da ATV.
4. Completare separatamente tutti i campi obbligatori della scheda comunale Verona; questo dossier non vale come scheda completa.

## Conteggio reale

- Comuni completati grazie a questo intervento: **0**.
- Comuni chiusi in attesa di riscontro: **0**.
- Dossier documentale mirato aggiunto: **1** (Verona, agevolazione ATV 2026/2027).
- Email inviate: **0**.
- Modifiche applicative: **0**.
- Pubblicazioni, merge o deploy manuali: **0**.


## Aggiornamento controlli — 02/12/2026, head `fa3f1a8dc072d5fc84adad6703ff5cb2c180db98`

- GitHub Actions run [#46883629680](https://github.com/appleila12-ai/demo-comuni-ok/actions/runs/46883629680), job `controlli`: **success**. Il log conferma l'esecuzione di `node frontend/scripts/controlla-dati.js --max 25`, `--confronta origin/main` e `--classifica origin/main`. La classificazione automatica della modifica documentale è quindi passata; il comando senza opzioni non è eseguito dal workflow.
- Tentati localmente tutti e tre i comandi richiesti. Tutti falliscono con exit code 1 e Node v22.16.0: `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'`. Il container parte da `/` e non contiene il checkout.
- Netlify Deploy Preview `6b1011f5eb82929cacba3970` sul commit `fa3f1a8`: **building** all'ultima interrogazione. Alias previsto: https://deploy-preview-423--tutelappcomuni.netlify.app. L'apertura della preview restituisce «URL non accessibile via questo strumento»; nessuna verifica visiva certificata.
- Quattro deploy precedenti dello stesso ramo, tra le 12:16 e le 12:40 UTC, risultano **error** con messaggio «Build script returned non-zero exit code: 2». Il deploy più recente resta in costruzione; il dettaglio del log di build non è esposto dall'azione Netlify disponibile, quindi la causa non è attribuita a questo dossier.
- Nessuna modifica applicativa; nessuna verifica UI #270 di Verona perché la scheda non è stata modificata. Nessuna email, merge, pubblicazione o deploy manuale.
- PR #423 resta **open / draft**; confronto con main: 303 commit avanti, 0 indietro. I due file aggiunti in questo intervento sono presenti nella diff della PR.


## Verifica anagrafica e stato scheda — 02/12/2026

- `frontend/src/config/comuni/demo/verona.ts` è presente su `main` e risulta importato e registrato in `frontend/src/config/comuni/demo/index.ts` (import alla riga 375, voce nell'elenco alla riga 798): Verona è quindi già selezionabile come Comune dimostrativo.
- La scheda esistente mantiene `daVerificare: true` e `dimostrativo: true`. La presente ricerca non la rende completa e non cambia i conteggi dei Comuni completati.
- Nessuna modifica al file `verona.ts`: il dossier resta documentale. L'avviso visibile previsto dalla issue #270 non è stato verificato a vista perché la Deploy Preview non è accessibile via browser e il deploy corrente non è pronto.
