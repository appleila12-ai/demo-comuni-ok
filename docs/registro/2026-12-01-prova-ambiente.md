# Prova ambiente — 01/12/2026

- Autore: ChatGPT
- Repository: `appleila12-ai/demo-comuni-ok`
- Ramo di registrazione: `dati/2026-11-29-chatgpt-veneto-misure-vittorio`
- PR di riferimento: [#423](https://github.com/appleila12-ai/demo-comuni-ok/pull/423), draft
- Esito generale: lettura e scrittura documentale via GitHub riuscite; esecuzione Node locale bloccata dall'assenza del checkout; nessuna modifica applicativa.

## Prove richieste

| Prova | Esito | Evidenza |
|---|---|---|
| 1. Leggere `docs/INDICE-ARCHIVI.md` e `frontend/src/lib/bonus.ts`; contare le voci | **Sì** | File letti da `main`; individuata la dichiarazione `export const BONUS` e contate **120 voci** nella relativa matrice. `bonus.ts` non è stato modificato. |
| 2. Eseguire `node frontend/scripts/controlla-dati.js --bloccante` | **No** | Node 22.16.0 è disponibile, ma il container parte da `/` e non contiene il repository. Errore: `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'`. |
| 3. Creare un ramo di prova separato | **Non tentato** | Sono già aperte 8 PR, incluse due bozze ChatGPT (#423 e #429). Per rispettare il limite di una sola bozza operativa per volta non è stato creato un ramo/PR di test separato. |
| 4. Creare e registrare un intervento documentale | **Sì** | Due file nuovi creati con GitHub Contents API sul ramo esistente #423: proposta e registro Sarmede. La scrittura ha prodotto commit GitHub verificabili. |
| 5. Aprire una nuova PR draft | **No** | Non aperta: confliggerebbe con il vincolo sulle bozze e con le PR già aperte. |
| 6. Aprire una pagina istituzionale | **Sì** | Consultate pagine del Comune di Sarmede, ULSS 2, INPS e allegati ufficiali della Regione Veneto. |
| 7. Modificare una riga di un file grande senza riscriverlo | **No** | Non è stato eseguito alcun test distruttivo. `bonus.ts` è modificato dalla PR #427 e `destinatari.ts` dalla PR #423; non sono stati toccati. Nessun altro file grande è stato scelto per un test non necessario. |

## Prove locali richieste

Tentati tutti e tre i comandi:

- `node frontend/scripts/controlla-dati.js --confronta origin/main`
- `node frontend/scripts/controlla-dati.js --classifica origin/main`
- `node frontend/scripts/controlla-dati.js`

Tutti restituiscono lo stesso errore `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'`. Anche `--bloccante` restituisce lo stesso errore. La cartella di lavoro del container è `/`; non è presente un checkout Git. Non è stato tentato un clone perché non è disponibile un ambiente locale collegato al repository e i controlli CI GitHub sono il percorso già usato dal progetto.

## Limiti e cautele

- La PR #423 è stata aggiornata solo con documentazione; nessun file dell'app, nessun workflow, nessuna autorizzazione o file protetto è stato modificato.
- La PR #423 risulta mergeable ma il suo ramo è un commit indietro rispetto a `main`; non è stato eseguito rebase o merge.
- Nessuna nuova PR, nessuna pubblicazione, nessun merge, nessuna email.
- La prova di modifica chirurgica a file grande resta non eseguita; per interventi futuri usare una patch Git controllata e non riscrivere il file.
- La verifica visiva UI e l'avviso dell'issue #270 non sono stati eseguiti perché non è stata modificata la UI.

## Stato

- Lettura GitHub: riuscita.
- Scrittura documentale su ramo esistente: riuscita.
- Test Node locale: bloccato per assenza del checkout.
- GitHub Actions run **46624092215** (run 746), sul commit finale `d6f9453da00b2dc22d324f6cc496f818958ce31d`: job `controlli` concluso con `success`; log conferma `--max 25`, `--confronta origin/main` e `--classifica origin/main`. Il comando senza opzioni e `--bloccante` non sono eseguiti nel job; i tentativi locali falliscono per assenza del checkout.
- Netlify Deploy Preview `6b0e9d5710dcdd7aef68bcd4`: annullata per `Canceled build due to no content change`; nessun URL di anteprima e nessuna verifica visiva.
