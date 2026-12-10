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

- Tentativi locali con Node v22.16.0 dalla directory `/`: `node frontend/scripts/controlla-dati.js --confronta origin/main`, `--classifica origin/main` e senza opzioni. Tutti e tre falliscono con `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'` (exit 1), perché il checkout non è presente nel container.
- Controllo su GitHub: [run 46629241072](https://github.com/appleila12-ai/demo-comuni-ok/actions/runs/46629241072) — success. Il job ha eseguito il rapporto completo e il confronto con il ramo di destinazione. **Non** contiene uno step `--classifica`; la classificazione è stata solo tentata localmente ed è fallita per l'assenza del checkout.
- Anteprima Netlify: deploy documentale [6b0ea3c2c5c654f27badf57a](https://app.netlify.com/sites/769d1855-67d1-4812-935e-f7a53992b0cb/deploys/6b0ea3c2c5c654f27badf57a) annullato con “Canceled build due to no content change”. La preview precedente è ready sul commit applicativo `c5fa51d`, ma il browser non ha aperto l'URL; nessuna verifica visiva né dell'avviso UI #270.

## Cosa manca

1. Miane, Follina e Cison — brochure intercomunale completa e calendario generale — Comune di Miane, capofila del programma.
2. Cison — disponibilità effettiva dei posti per gli incontri del 18/12/2026 e 15/01/2027 — organizzatori dell'iniziativa; la pagina non indica posti residui.
3. Follina e Cison — attività locali specifiche, destinatari, costi e modalità d'iscrizione — siti e avvisi ufficiali dei rispettivi Comuni.
4. Tutti e tre i Comuni — verifiche separate dei cinque requisiti della issue #270 (Servizi Sociali, bonus regionali, bonus comunali, esenzione ticket, destinatario “Scrivi al tuo Comune”); CambiaMente non certifica la completezza.

## Mail da inviare (bozze)

Nessuna bozza predisposta in questo intervento; nessuna richiesta ufficiale inviata e nessuna email inviata.

**Esito:** nuova evidenza intercomunale per 3 Comuni, ma nessuna scheda comunale completa. Comuni completati 0; chiusi integralmente in attesa di riscontro 0; dossier con evidenza intercomunale nuova 3; schede applicative modificate 0.
