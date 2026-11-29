# Veneto: esenzione ticket per invalidità civile e da lavoro — ULSS 2

- Data verifica: 29/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Ambito: procedura ULSS 2, riutilizzabile per gli assistiti dell'azienda; sportelli locali già documentati nel registro ULSS 2 per Conegliano e Vittorio Veneto.
- Stato: verifica documentale; nessuna modifica applicativa.

## Esenzione per invalidità civile

La pagina ufficiale ULSS 2 «Richiedere l'esenzione per invalidità civile», aggiornata il 03/02/2026, conferma l'esenzione per prestazioni di specialistica ambulatoriale e assistenza farmaceutica agli assistiti con invalidità civile al 100%, accertata dalla commissione medico-legale:
- C01: invalidi civili al 100% senza indennità di accompagnamento.
- C02: invalidi civili al 100% con indennità di accompagnamento.

La richiesta della Tessera Sanitaria Regionale con esenzione può essere presentata online tramite SPID/CIE, allegando il verbale, oppure agli sportelli amministrativi distrettuali portando il verbale. Il medico prescrittore deve riportare il codice sull'impegnativa: non può aggiungerlo dopo l'emissione.

Fonte istituzionale: https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-civile — aggiornamento indicato 03/02/2026; consultata il 29/11/2026.

## Esenzione per invalidità e infortunio sul lavoro

La pagina ufficiale ULSS 2 «Richiedere l'esenzione per invalidità e infortunio sul lavoro», aggiornata il 03/02/2026, conferma le seguenti codifiche:
- L01: grandi invalidi del lavoro, invalidità dall'80% al 100%.
- L02: invalidi del lavoro con riduzione della capacità lavorativa superiore a 2/3, dal 67% al 79%.
- L03: invalidi del lavoro con riduzione della capacità lavorativa inferiore a 2/3, dall'1% al 66%.
- L04: esenzione temporanea, limitata al periodo dell'infortunio o della malattia professionale; il certificato INAIL va presentato al medico di famiglia o allo specialista, che riporta «INAIL» sulla ricetta.

La pagina indica che la Tessera Sanitaria Regionale con esenzione può essere richiesta online tramite SPID/CIE oppure di persona agli sportelli amministrativi distrettuali, portando il certificato della commissione INAIL e un documento di riconoscimento.

Fonte istituzionale: https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-e-infortunio-sul-lavoro — aggiornamento indicato 03/02/2026; consultata il 29/11/2026.

## Sportelli locali già verificati

I recapiti e gli orari dei distretti di Conegliano e Vittorio Veneto sono riportati nel registro:
`docs/registro/2026-11-29-chatgpt-veneto-ticket-ulss2.md`.

La pagina ULSS 2 dei recapiti distrettuali indica:
https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo — consultata il 29/11/2026.

Questa verifica descrive la procedura aziendale ULSS 2. Non attribuisce uno sportello locale a Susegana: prima di associare un recapito specifico a quel Comune occorre verificare il distretto competente.

## Limiti

- La verifica riguarda le categorie C01/C02 e L01–L04; non certifica tutte le possibili esenzioni per reddito, patologia, servizio o altre condizioni.
- La presenza della procedura ULSS 2 non rende complete le schede comunali: restano da verificare servizi sociali, bonus regionali e comunali, destinatario «Scrivi al tuo Comune» e avviso visibile previsto dalla issue #270.
- Conegliano e Vittorio Veneto restano parziali; Susegana resta solo anagrafica.
- Nessuna email inviata e nessun dato applicativo modificato.

## Controlli e prossimo passo

- Documento aggiunto alla PR #423, sola documentazione (classe A prevista).
- Verificare GitHub Actions sul nuovo commit.
- Nessuna anteprima Netlify disponibile/visivamente verificata al momento della stesura.
- Prossimo passo: acquisire e leggere l'avviso e il modulo 2026 del contributo trasporto scolastico disabili di Vittorio Veneto; completare i campi comunali mancanti senza attribuzioni non documentate.

## Conteggio reale

- Comuni completati in questa esecuzione: 0.
- Schede parziali: 3 (Belluno, Conegliano, Vittorio Veneto).
- Solo anagrafica: 1 (Susegana).
- Richieste senza risposta per informazioni specifiche: 3 (Belluno, Conegliano, Susegana); non equivalgono a schede complete.
- Obiettivo giornaliero: 0/20 Comuni completati.


## Esito controlli successivo — 29/11/2026, ore 18:55

- GitHub Actions run **#566** sul commit `3181c5cea3719300af6f78b6b786d6159870b4fd`: **success**. Il job `controlli` ha completato `--max 25`, `--confronta origin/main` e `--classifica origin/main`.
- Netlify Deploy Preview: **canceled** (deploy `6b0c6419a9f61a6ff8fe8d88`); nessuna anteprima verificabile e nessuna prova visiva dell'avviso #270.
- La PR #423 resta draft, 13 ahead / 0 behind; nessuna modifica applicativa, nessun merge o deploy.


## Esito finale controlli PR #423 — 29/11/2026, ore 19:05

- Head PR: `0acf79b7d8a2a17f7e7b3095b3ccb56f3e6f339a`; **15 ahead / 0 behind** rispetto a main.
- GitHub Actions run **#567**: **success**; log conferma `--max 25`, `--confronta origin/main` e `--classifica origin/main`.
- Netlify Deploy Preview: **canceled** (deploy `6b0c6920746c2bad7a3376f8`); nessuna anteprima visiva disponibile.
- Il comando locale senza opzioni non è stato eseguito perché il repository non è montato nell'ambiente locale.
- PR #423 resta draft; nessuna modifica applicativa, nessun merge o deploy.
