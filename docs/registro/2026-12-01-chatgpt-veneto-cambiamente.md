# Programma CambiaMente — Miane, Follina e Cison di Valmarino

- Data: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423
- Classe (da `--classifica origin/main`): A — soli documenti in `docs/`.

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| docs/proposte | Miane, Follina, Cison / programma CambiaMente | aggiunta ricognizione intercomunale | https://www.comune.miane.tv.it/notizie/cambiamente.html | 01/12/2026 | pagina pubblicata 23/09/2026 e aggiornata 02/11/2026; programma generale in fase di pubblicazione |
| docs/proposte | Cison di Valmarino / laboratorio “Dentro la Storia” | aggiunta attività specifica collegata | https://www.comune.cisondivalmarino.tv.it/notizie/Laboratorio-Teatrale---Dentro-La-Storia.html | 01/12/2026 | avviso pubblicato 06/10/2026; due incontri futuri, posti residui non indicati |

## Rimozioni

nessuna

## Controlli

- `controlla-dati.js --confronta origin/main`: non eseguibile localmente. Tentativo reale con Node v22.16.0 dalla directory `/`: `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'` (exit 1), checkout assente.
- Controllo su GitHub: [run 46627450950](https://github.com/appleila12-ai/demo-comuni-ok/actions/runs/46627450950) — success. Il job ha eseguito il rapporto `--max 25`, il confronto con `origin/main` e la classificazione.
- Anteprima Netlify: i deploy documentali più recenti sono stati annullati per “Canceled build due to no content change”. La preview precedente è ready sul commit applicativo `c5fa51d`: https://deploy-preview-423--tutelappcomuni.netlify.app/ . Tentativo di apertura browser non riuscito; nessuna verifica visiva né dell'avviso UI #270.

## Cosa manca

1. Miane, Follina e Cison — brochure intercomunale completa e calendario generale — Comune di Miane, capofila del programma.
2. Cison — disponibilità effettiva dei posti per gli incontri del 18/12/2026 e 15/01/2027 — organizzatori dell'iniziativa; la pagina non indica posti residui.
3. Follina e Cison — attività locali specifiche, destinatari, costi e modalità d'iscrizione — siti e avvisi ufficiali dei rispettivi Comuni.
4. Tutti e tre i Comuni — verifiche separate dei cinque requisiti della issue #270 (Servizi Sociali, bonus regionali, bonus comunali, esenzione ticket, destinatario “Scrivi al tuo Comune”); CambiaMente non certifica la completezza.

## Mail da inviare (bozze)

Nessuna bozza predisposta in questo intervento; nessuna richiesta ufficiale inviata e nessuna email inviata.

**Esito:** nuova evidenza intercomunale per 3 Comuni, ma nessuna scheda comunale completa. Comuni completati 0; chiusi integralmente in attesa di riscontro 0; dossier con evidenza intercomunale nuova 3; schede applicative modificate 0.
