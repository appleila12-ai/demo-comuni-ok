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



## Aggiornamento — esenzioni per reddito e odontostomatologia ULSS 2 (30/11/2026)

La pagina ufficiale ULSS 2 «Richiedere l'esenzione per reddito», aggiornata il 31/03/2026, amplia il quadro oltre alle categorie C01/C02 e L01–L04 già documentate. Elenca:

- **E01** (ex 7R2): bambini sotto i 6 anni e persone oltre i 65 anni con reddito complessivo lordo familiare dell'anno precedente non superiore a 36.151,98 euro.
- **E02** (ex 7R3): persone disoccupate che hanno già lavorato, iscritte al Centro per l'impiego e in cerca di nuova occupazione; reddito lordo fino a 8.263,32 euro, con maggiorazioni indicate dalla pagina per coniuge e figli a carico. L'esenzione si estende ai familiari fiscalmente a carico.
- **E03** (ex 7R4): persone oltre i 65 anni titolari di assegno sociale e familiari fiscalmente a carico.
- **E04** (ex 7R5): titolari di pensione minima oltre i 60 anni e familiari a carico, con reddito lordo familiare fino a 8.263,32 euro e maggiorazioni indicate dalla pagina.
- **7RQ**: codice per l'accesso a prestazioni odontostomatologiche; la pagina indica reddito familiare lordo inferiore a 29.000 euro.
- **6R0**: accesso a prestazioni odontoiatriche per vulnerabilità sociale, per residenti in Veneto tra 7 e 64 anni con reddito lordo familiare entro 8.263,32 euro, aumentabile secondo la composizione familiare. Per questa voce la pagina indica la consegna dell'autocertificazione allo sportello amministrativo distrettuale.

Per E01, E03 ed E04 la pagina indica il portale Sistema Tessera Sanitaria con SPID oppure l'invio del modulo di autocertificazione e del documento identificativo a **esenzioni.reddito@aulss2.veneto.it**. Per E02 e 7RQ indica il portale con SPID, CIE o TS/CNS oppure lo stesso invio email. Il certificato deve essere presentato al medico prescrittore al momento della prescrizione; la pagina ricorda che va rinnovato alla scadenza riportata.

La notizia ULSS 2 del 31/03/2026 conferma che dal 01/04/2026 i vecchi codici 7R2, 7R4 e 7R5 sono sostituiti rispettivamente da E01, E03 ed E04; i certificati 7RQ sono indicati come validi fino al 31/03/2027.

**Limiti:** queste categorie da reddito/status sono distinte dalle esenzioni per invalidità civile C01/C02 e per invalidità/infortunio sul lavoro L01–L04. Non sono tutte le esenzioni esistenti e non rendono completa alcuna scheda comunale. L'apertura diretta della pagina ULSS 2 ha restituito HTTP 403 nell'ambiente di consultazione; il testo è stato acquisito dal risultato indicizzato del dominio istituzionale. Nessun dato è stato inserito nell'app.

Fonti istituzionali consultate il 30/11/2026:
- ULSS 2, «Richiedere l'esenzione per reddito» (ultimo aggiornamento 31/03/2026): https://www.aulss2.veneto.it/Richiedere-lesenzione-per-reddito
- ULSS 2, «I nuovi certificati di esenzione per reddito scaricabili da domani», notizia del 31/03/2026: https://www.aulss2.veneto.it/I-nuovi-certificati-per-esenzione-per-reddito-scaricabili-da-domani

Esito operativo: procedura ticket ULSS 2 più ampia e aggiornata documentata per il Veneto; nessun Comune completato.


## Rettifica URL e soglia 6R0 — 30/11/2026

Rettifica del collegamento riportato nella sezione precedente: l'URL corretto della notizia ULSS 2 del 31/03/2026 è:
https://www.aulss2.veneto.it/I-nuovi-certificati-di-esenzione-per-reddito-scaricabili-da-domani

Il link scritto nella prima integrazione ometteva la parola «di». La notizia conferma la sostituzione, dal 01/04/2026, dei codici 7R2, 7R4 e 7R5 con E01, E03 ed E04 e la validità dei certificati 7RQ fino al 31/03/2027.

Precisazione della soglia **6R0** riportata nella pagina ULSS 2 aggiornata il 31/03/2026: reddito complessivo lordo familiare non superiore a **8.263,32 euro**, elevato a **11.362,05 euro** in presenza del coniuge e aumentato di **516,46 euro per ogni figlio a carico**. La prestazione riguarda l'accesso a cure odontoiatriche per vulnerabilità sociale, per residenti in Veneto di età compresa tra 7 e 64 anni.

Fonti: pagina ULSS 2 «Richiedere l'esenzione per reddito» e notizia del 31/03/2026, consultate il 30/11/2026. La pagina generale continua a restituire 403 all'apertura diretta; non è stata inserita alcuna voce applicativa.
