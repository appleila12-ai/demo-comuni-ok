# Proposta chirurgica — Conegliano: correggere voucher prima infanzia ATS VEN_07 e recapiti 2026

- Data verifica: 30/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- File da modificare: `frontend/src/config/comuni/demo/conegliano.ts`
- Stato: applicata in parte il 30/11/2026 alla scheda comunale; esito e limiti riportati nella sezione 7. Conegliano resta parziale.
- Classe prevista: A.

## 1. Fonte capofila aggiornata

Il Comune di Conegliano, capofila dell'ATS VEN_07, ha pubblicato l'avviso prot. 17017 del 30/03/2026 per il programma voucher prima infanzia **anno 2025**, in attuazione della DGR 1054/2025.

La fonte conferma:
- dotazione complessiva ATS: **138.649 euro**, non importo riservato al solo Conegliano;
- voucher per minore: da **900 a 1.500 euro**;
- servizi educativi 0–3 anni;
- periodo di frequenza: 01/09/2025–31/08/2026 per almeno due mesi, anche non consecutivi;
- ISEE ordinario/corrente massimo 22.000 euro, con valore ISEE minorenni ricalcolato tramite le scale DGR 1054/2025 non superiore a 15.000 euro;
- importo massimo 1.500 euro al valore ricalcolato di 5.000 euro e minimo 900 euro a 15.000 euro;
- domande online dal 01/04/2026 al **15/05/2026**; procedura conclusa;
- supporto dell'Ufficio Servizi Sociali ai numeri **0438 413447 e 0438 413210**, lunedì–venerdì 9:00–13:00, lunedì e giovedì anche 15:00–17:00;
- email dell'Ufficio Servizi Sociali: `servizisociali@comune.conegliano.tv.it`.

Fonte primaria:
https://www.comune.conegliano.tv.it/myportal/C_C957/api/content/download?id=69ca4fcdf00987008b10c9e6
Avviso prot. 17017 del 30/03/2026, consultato il 30/11/2026.

## 2. Proposta di correzione della card in `conegliano.ts`

La card attuale si intitola «Ambito VEN-07 · Voucher prima infanzia 2026 (chiuso)». Il bando è invece il **programma 2025**, con domande aperte nel 2026 e scadute il 15/05/2026.

Sostituire titolo e sottotitolo della sola card con:

```ts
title: "Ambito VEN-07 · Voucher prima infanzia 2025 (chiuso)",
subtitle: "Voucher per la frequenza dei servizi educativi 0–3 anni nel periodo 01/09/2025–31/08/2026, per almeno due mesi anche non consecutivi. Importo da 900 a 1.500 euro per minore in base all'ISEE minorenni ricalcolato con le scale DGR 1054/2025; ISEE ordinario/corrente massimo 22.000 euro e valore ricalcolato massimo 15.000 euro. Domande online dal 01/04 al 15/05/2026: termine scaduto. Il budget di 138.649 euro era assegnato all'intero ATS VEN-07, non al singolo Comune. La misura non è aperta."
```

Mantenere il collegamento alla fonte capofila sopra riportata.

Non creare una voce attiva in `bonus.ts`: il periodo di domanda è terminato. Non riutilizzare i requisiti e gli importi come se fossero quelli della DGR 1266/2026, che è un intervento distinto per l'anno 2026 e attende attuazione locale.

## 3. Proposta di correzione dei recapiti dei Servizi Sociali

Il file attuale riporta:
- telefono principale 0438 413210;
- orari «Lun e Gio 9:00–13:00 e 16:00–17:30; Mar, Mer, Ven 9:00–13:00».

L'avviso capofila del 30/03/2026 conferma 0438 413210 e aggiunge 0438 413447; gli orari riportati sono lunedì–venerdì 9:00–13:00 e lunedì/giovedì 15:00–17:00.

Proposta per il solo campo `orari`:
```ts
orari: "Lun–Ven 9:00–13:00; Lun e Gio anche 15:00–17:00",
```

Proposta per il campo `telefono`:
```ts
telefono: "0438 413447 / 0438 413210",
```

Nel punto di supporto «Servizi Sociali – Conegliano» riportare entrambi i numeri e gli stessi orari. L'email già presente `servizisociali@comune.conegliano.tv.it` è confermata dall'avviso 2026.

### Contatto separato dell'Ufficio ATS

La card «Ambito Sociale VEN-07 · Conegliano» nel file attuale riporta `ufficionoa@comune.conegliano.tv.it` e numeri 0438 413238 / 413237 / 413215, ricavati da un avviso del 30/07/2024. L'avviso 2026 del voucher non riconferma quei recapiti. Non dichiararli attuali senza una fonte recente; mantenerli separati dal contatto 2026 del Servizio Sociale, oppure sostituirli solo dopo una verifica istituzionale specifica dell'Ufficio ATS.

## 4. Discordanza con la copia pubblicata da Susegana

Il Comune di Susegana ha pubblicato una copia dello stesso programma, prot. 6309 del 30/03/2026. La copia riporta:
- lo stesso budget ATS di 138.649 euro e la stessa finestra 01/04–15/05/2026;
- nella sezione 1, punto 1, la dicitura «Voucher 2024», mentre il titolo e il resto dell'avviso si riferiscono al programma 2025;
- per informazioni, il numero 0438 437455 e l'email `servizisociali@comune.susegana.tv.it`.

Non trasferire il numero 0438 437455 alla scheda di Conegliano né i recapiti Conegliano a Susegana. La copia locale conferma l'email dei Servizi Sociali di Susegana, ma non il telefono attuale di quello sportello.

Fonte:
https://www.comune.susegana.tv.it/myportal/C_L014/api/content/download?id=69ca7cdb786d1d008a7d0343
Consultata il 30/11/2026.

## 5. Distinzione dalla misura regionale 2026

La DGR 1266 del 30/10/2026 disciplina un intervento diverso per famiglie fragili nel 2026. L'ATS VEN_07 ha una quota di 174.316,93 euro, ma non è stato acquisito un avviso operativo locale 2026 con finestra, modalità e importi individuali. Non sostituire la card voucher 2025 con una domanda aperta 2026 senza l'avviso dell'ATS.

La DGR 1421 del 26/11/2026 introduce inoltre un contributo separato di 500 euro solo in cinque ATS (VEN_08, VEN_09, VEN_12, VEN_26, VEN_06): VEN_07 non è incluso.

## 6. Stato e limiti

- Conegliano resta **parziale**: questa proposta aggiorna una misura storica e i recapiti del Servizio Sociale, ma non verifica tutti i bonus comunali/Ambito, l'intera sezione ticket e il destinatario «Scrivi al tuo Comune».
- Susegana resta **solo anagrafica**: l'email dei Servizi Sociali è confermata da un atto del 30/03/2026, ma non esiste ancora un file applicativo comunale né il flusso `segna-scheda.js --scrivi` è stato eseguito.
- Le richieste inviate il 06/11 a Conegliano e il 20/11 a Susegana non vanno duplicate; la ricerca Gmail del 30/11 non ha trovato nuove risposte in arrivo dopo il 28/11.
- Nessun Comune completato grazie a questa proposta.

## 7. Esito dell'applicazione — 30/11/2026

La scheda `frontend/src/config/comuni/demo/conegliano.ts` è stata aggiornata in modo circoscritto sulla PR #423:
- titolo della card corretto da voucher 2026 a voucher 2025 (domande concluse);
- sottotitolo aggiornato con periodo di frequenza, importi, limiti ISEE e finestra effettiva 01/04–15/05/2026;
- telefono e orari dei Servizi Sociali aggiornati secondo l'avviso capofila;
- email già presente confermata dalla stessa fonte.

Commit applicativo: `4544e65cee6e4dca2c7299b22c247eb693b61b2b`.
La modifica non completa la scheda e non risolve il destinatario «Scrivi al tuo Comune», la verifica di tutte le misure comunali/Ambito, l'intera copertura ticket, le associazioni né l'avviso visibile UI #270. Non sono stati modificati `bonus.ts`, `destinatari.ts`, `demo/index.ts` o file protetti.
