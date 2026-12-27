# Veneto: esenzione ticket per invalidità civile — ULSS 2

- Data verifica: 29/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Ambito: sportelli ULSS 2 di Conegliano e Vittorio Veneto.
- Stato: verifica documentale di una specifica categoria di esenzione; nessuna modifica applicativa.

## Esenzione per invalidità civile al 100%

La pagina ufficiale ULSS 2 «Richiedere l'esenzione per invalidità civile», aggiornata il 03/02/2026, conferma che il SSN riconosce l'esenzione per prestazioni di specialistica ambulatoriale e assistenza farmaceutica agli assistiti con invalidità civile al 100%, accertata dalla commissione medico-legale. La pagina distingue:
- codice C01: invalidi civili al 100% senza indennità di accompagnamento;
- codice C02: invalidi civili al 100% con indennità di accompagnamento.

La procedura pubblicata prevede:
1. acquisire il verbale di riconoscimento dell'invalidità civile;
2. richiedere l'emissione della tessera sanitaria regionale con esenzione, online tramite SPID/CIE allegando il verbale, oppure di persona agli sportelli amministrativi distrettuali, portando il verbale.

L'ULSS precisa inoltre che il codice deve essere indicato dal medico prescrittore sull'impegnativa al momento della prestazione: non può essere inserito dopo l'emissione.

Fonte istituzionale: ULSS 2, «Richiedere l'esenzione per invalidità civile» (ultimo aggiornamento indicato: 03/02/2026), https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-civile — consultata il 29/11/2026.

## Sportelli distrettuali utilizzabili

La pagina ufficiale ULSS 2 «Sportelli Amministrativi di Distretto — Pieve di Soligo» elenca i seguenti sportelli e recapiti:

### Conegliano
- Sede: Via Galvani 4, 31015 Conegliano (TV).
- Telefono: 0438 663920.
- Email: amministrativo.conegliano@aulss2.veneto.it.
- Apertura al pubblico: lunedì 09:00–12:00 e 15:00–17:00; martedì 09:00–12:00; mercoledì 09:00–12:00 e 15:00–17:00; giovedì e venerdì 09:00–12:00.
- La pagina indica accesso senza appuntamento.

### Vittorio Veneto
- Sede: Piazza Foro Boario 9, 31029 Vittorio Veneto (TV).
- Telefono: 0438 665920.
- Email: amministrativo.vittorio@aulss2.veneto.it.
- Apertura al pubblico: lunedì–venerdì 08:30–12:00.
- Contatto telefonico: lunedì–venerdì 08:30–10:00.
- La pagina indica accesso previo appuntamento.

Fonte istituzionale: ULSS 2, «Sportelli Amministrativi di Distretto — Pieve di Soligo», https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo — consultata il 29/11/2026.

## Perimetro e limiti della verifica

- Per **Conegliano** e **Vittorio Veneto** è ora documentato il percorso ULSS 2 per l'esenzione da invalidità civile al 100% e sono disponibili i recapiti degli sportelli distrettuali elencati sopra.
- Questa verifica non documenta l'esenzione per invalidità da lavoro/INAIL né tutte le altre categorie di esenzione: non estendere automaticamente la procedura C01/C02 a tali casi.
- Per **Susegana** non viene attribuito uno sportello locale: la pagina consultata non elenca una sede a Susegana. Non riutilizzare i recapiti di Conegliano o Vittorio Veneto come se fossero lo sportello del Comune.
- Il fatto che questa sezione ticket sia verificata per una categoria non rende completa la scheda comunale. Conegliano e Vittorio Veneto restano parziali; Susegana resta solo anagrafica, con i quesiti già inviati chiusi in attesa di riscontro limitatamente alle informazioni richieste.

## Controlli e stato

- Nessun file applicativo modificato.
- Nessuna email inviata.
- Nessuna modifica UI; l'avviso visibile previsto dalla issue #270 non è verificato in questa nota.
- Nessun merge o deploy.
- I controlli Node locali non sono stati eseguiti: il tentativo precedente di accesso Git ha restituito `Could not resolve host: github.com`; l'esito CI va verificato sul nuovo commit della PR.
- Anteprima Netlify precedente: deploy annullato («Canceled build due to no content change»); nessuna verifica visiva.

## Conteggio reale

- Comuni completati: 0.
- Comuni chiusi integralmente in attesa di riscontro: 0.
- Schede parziali nel lotto: 3 (Belluno, Conegliano, Vittorio Veneto).
- Solo anagrafica: 1 (Susegana).
- Nuove verifiche puntuali: procedura ticket per invalidità civile al 100% e sportello locale documentati per Conegliano e Vittorio Veneto; non sono due schede complete.
- Obiettivo giornaliero: 0/20 Comuni completati.



## Aggiornamento — sportello amministrativo ULSS 2 di Farra di Soligo (30/11/2026)

La pagina ufficiale ULSS 2 «Sportelli Amministrativi di Distretto — Pieve di Soligo», aggiornata il **20/03/2026**, elenca anche lo **Sportello Amministrativo Farra di Soligo**:

- sede: Casa della Comunità, Via dei Bert 44, 31010 Farra di Soligo (TV);
- segreteria: **0438 664366**;
- email: **amministrativo.pieve@aulss2.veneto.it**;
- orario: lunedì–venerdì 08:00–12:30;
- accesso: **solo previo appuntamento**.

La stessa pagina elenca tra le attività degli sportelli la registrazione delle esenzioni per patologia e reddito. Il recapito di Farra è distinto dagli sportelli di Conegliano e Vittorio Veneto già riportati in questo registro.

L'apertura diretta della pagina ha restituito HTTP 403 nell'ambiente di consultazione; i dati sopra sono riportati dal contenuto indicizzato della pagina ufficiale. La pagina non elenca uno sportello a Susegana: non attribuire automaticamente a Susegana il recapito di Farra senza una fonte che confermi il distretto competente.

Fonte istituzionale, consultata il 30/11/2026:
https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo

Esito: nuovo recapito amministrativo locale verificato per Farra di Soligo; nessuna modifica applicativa e nessun Comune completato.
