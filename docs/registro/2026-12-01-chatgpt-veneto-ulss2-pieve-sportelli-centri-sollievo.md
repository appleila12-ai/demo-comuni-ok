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
