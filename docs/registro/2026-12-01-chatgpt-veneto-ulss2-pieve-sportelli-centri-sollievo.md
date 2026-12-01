# Registro — ULSS 2 Pieve di Soligo: sportelli amministrativi e Centri Sollievo

- Data: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Classe prevista: A — sola documentazione in `docs/proposte/`; nessuna modifica applicativa.

## Cosa è cambiato

| Archivio | Voce (Comune / servizio) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| documentazione ULSS 2 | Distretto Pieve di Soligo: Cordignano, Fregona, Gaiarine, Susegana | nuova ricognizione territoriale; riuso per i quattro Comuni | https://www.aulss2.veneto.it/index.cfm?action=mys.apridirectdoc&iddoc=1320 | 01/12/2026 | elenco dei distretti e dei Comuni pubblicato nell'Atto aziendale |
| ticket | sportelli amministrativi Pieve di Soligo | documentate tre sedi, recapiti, orari e attività di registrazione esenzioni patologia/reddito | https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo | 01/12/2026 | pagina aggiornata 20/03/2026; non assegna una sede specifica a ciascun Comune |
| ticket | invalidità civile C01/C02 | riuso procedura aziendale online o presso sportelli distrettuali | https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-civile | 01/12/2026 | pagina aggiornata 03/02/2026 |
| ticket | invalidità/infortunio sul lavoro L01–L04 | riuso procedura aziendale online o presso sportelli distrettuali | https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-e-infortunio-sul-lavoro | 01/12/2026 | pagina aggiornata 03/02/2026 |
| associazioni/servizi | Cordignano — Centro Sollievo Esserci ODV | nuova evidenza documentale, non applicata; contatti e orari da riconfermare | https://www.aulss2.veneto.it/Centri-Sollievo-Pieve-di-Soligo | 01/12/2026 | directory aggiornata 12/08/2024; sede e orario pubblicati, attualità non confermata |
| associazioni/servizi | Susegana — Centro Sollievo Famigliari Alzheimer ODV | nuova evidenza documentale, non applicata; contatti e orari da riconfermare | https://www.aulss2.veneto.it/Centri-Sollievo-Pieve-di-Soligo | 01/12/2026 | directory aggiornata 12/08/2024; sede e orari pubblicati, attualità non confermata |
| contesto rete | Centri Sollievo ULSS 2 | conferma dell'attività complessiva della rete nel 2025 | https://www.aulss2.veneto.it/Centri-Sollievo-rete-che-cresce-pi-servizi-e-supporto | 01/12/2026 | notizia ULSS 2 n. 88/2026; non certifica le singole sedi locali |

Proposta documentale collegata:
`docs/proposte/2026-12-01-chatgpt-veneto-ulss2-pieve-sportelli-centri-sollievo.md`.

## Rimozioni

Nessuna.

## Controlli

- PR #423 era draft e il ramo risultava 151 commit ahead / 0 behind rispetto a `main` prima di questo addendum.
- Ultimo controllo GitHub Actions precedente ai due nuovi documenti: run **#46543290122**, commit `468c9b829976ed54b0a595ea49d69e4ac78d4af0`, **success**. Il controllo va ripetuto sul nuovo head.
- I tre comandi Node non sono stati eseguiti localmente: il container non contiene il checkout del repository. Non dichiarare i controlli locali superati.
- La preview applicativa precedente non è stata aperta visivamente; l'avviso UI #270 resta non verificato. Questo addendum è solo documentale.
- Nessuna modifica a file applicativi o protetti.

## Cosa manca

1. Confermare con ULSS 2 quale sportello amministrativo sia da indicare ai residenti di Cordignano, Fregona, Gaiarine e Susegana; la pagina pubblica non assegna una sede a ogni Comune.
2. Riconfermare l'attività attuale, gli orari e i contatti pubblicabili dei Centri Sollievo di Cordignano e Susegana. Non copiare in app contatti mobili o email della directory 2024 senza verifica.
3. Proseguire la verifica dei cinque campi obbligatori per ogni Comune; questa ricognizione non rende completa alcuna scheda.
4. Per Susegana, la richiesta ai Servizi Sociali del 20/11/2026 già documentata nella proposta comunale resta pendente limitatamente alle informazioni chieste. Nessun nuovo invio.
5. Verificare l'avviso UI accessibile #270 su una preview effettivamente apribile.

## Conteggio reale al 01/12/2026

- Comuni completati: **0**.
- Comuni interamente chiusi in attesa di riscontro con prova di invio: **0**.
- Schede parziali documentate nel lotto #423: **3** (Gaiarine, Cordignano, Fregona).
- Comuni solo anagrafica nel lotto #423: **7**, incluso Susegana.
- Richiesta ufficiale già inviata e senza risposta per informazioni specifiche: **Susegana**, non equivale a chiusura dell'intera scheda.
- Obiettivo giornaliero: **0/20 Comuni completati**.

Nessuna email inviata, nessuna richiesta duplicata, nessun merge, pubblicazione o deploy manuale.


## Aggiornamento verificato — 01/12/2026, ore 02:05 CET

### Correzione del conteggio anagrafico
La voce «7 Comuni solo anagrafica» sopra si riferiva a un sottoinsieme precedente e non al totale del gruppo documentale. Verifica diretta su `main` con `fetch_file` dei percorsi `frontend/src/config/comuni/demo/<slug>.ts`: **11 file assenti** per Susegana, San Vendemiano, Pieve di Soligo, Godega di Sant'Urbano, Farra di Soligo, Santa Lucia di Piave, Codognè, Gaiarine, Cordignano, Fregona e Monselice. L'assenza del file non certifica l'assenza di diritti. Restano presenti su `main` i file scheda di Belluno, Conegliano, Vittorio Veneto e Treviso; i checkpoint precedenti li classificano come quattro schede parziali.

### Controlli sul nuovo head
- Head: `9e5d58a796b37951ba6d157831116110a12e22d1`; confronto `main...branch`: **153 ahead / 0 behind**; PR #423 open/draft, 68 file.
- GitHub Actions [run #46549991582](https://github.com/appleila12-ai/demo-comuni-ok/actions/runs/46549991582): **completed / success** sul nuovo head. Il workflow `.github/workflows/controlli-dati.yml` conferma rapporto `--max 25`, `--confronta origin/main` e `--classifica origin/main`.
- I comandi locali restano non eseguiti: checkout assente nel container.
- Netlify ha annullato il deploy documentale `6b0e1c68201e7ee74fa1c3ea` («Canceled build due to no content change»). La preview applicativa pronta resta quella del commit `c5fa51d`; apertura browser di home, `/cordignano` e `/susegana` non accessibile, quindi verifica visiva e avviso UI #270 non eseguiti.

### Conteggio reale aggiornato
- Comuni completati oggi: **0/20**.
- Comuni interamente chiusi in attesa di riscontro: **0**.
- Schede app parziali già censite: **4** (Belluno, Conegliano, Vittorio Veneto, Treviso).
- Comuni del gruppo documentale senza file scheda su main: **11** (elenco sopra).
- Ricognizioni documentali parziali aggiunte oggi prima di questo addendum: **3** (Gaiarine, Cordignano, Fregona).
- Susegana mantiene una richiesta già inviata il 20/11, limitata ai dati chiesti; non è una chiusura dell'intera scheda.

Nessuna email, nessuna modifica applicativa, nessun merge, pubblicazione o deploy manuale.
