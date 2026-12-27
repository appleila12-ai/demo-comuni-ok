# Registro — Susegana (TV), recupero documentale e stato della richiesta

- Data: 29/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-27-chatgpt-veneto-lotto-chiusura` / #417
- Intervento: prima verifica documentale per Comune presente in anagrafica ma privo di scheda.
- Classe prevista: A documentale; nessuna modifica applicativa.

## Cosa è cambiato

| Archivio | Voce | Azione | Fonte | Data controllo | Stato |
|---|---|---|---|---|---|
| Anagrafica | 026083 / susegana | Verificato record presente con flag 0 | `frontend/src/content/comuni-istat.json` su main, blob SHA `a8f5a455605b6e641cd83c80b730d97a389e232f` | 29/11/2026 | solo anagrafica |
| Servizi Sociali | Susegana | Trovata email Ufficio Servizi Sociali e contatto per supporto Fattore Famiglia | https://www.comune.susegana.tv.it/myportal/C_L014/api/content/download?id=69ca7cdb786d1d008a7d0343 | 29/11/2026 | verificato per il procedimento citato; orari generali non certificati |
| Scrivi al Comune | Susegana | Trovata email generale ordinaria | https://www.regione.veneto.it/article-detail?articleId=90139 | 29/11/2026 | verificato |
| Fattore Famiglia | Susegana / ATS VEN_07 | Ricostruiti requisiti e periodo dell'avviso 2025/26; domande 01/04–15/05/2026 | https://www.comune.susegana.tv.it/myportal/C_L014/api/content/download?id=69ca7cdb786d1d008a7d0343 | 29/11/2026 | scaduto; non inserire come attivo |
| Piave Servizi | Susegana | Riutilizzata misura 2026–2028 già documentata nella proposta Piave per 39 Comuni | https://www.piaveservizi.eu/dam/jcr%3A443fb888-bfad-43ae-a07e-fc10eddebc05/0_Regolamento_Liberalit%C3%A0PS_2026-2028.pdf | 29/11/2026 | verificato; scadenza annuale 30/11 |
| Ticket | ULSS 2 | Riutilizzate procedure ufficiali per invalidità, infortunio e reddito | https://www.aulss2.veneto.it/Richiedere-lesenzione-per-reddito | 29/11/2026 | procedure generali verificate; sportello specifico Susegana da chiarire |

## Richiesta e prova (issue #262)

Gmail, sola lettura:
- Thread `1a1f9d549b5984f9`.
- Inviata il 20/11/2026 alle 16:41 UTC a `servizisociali@comune.susegana.tv.it`.
- Oggetto: «TutelApp – Susegana: verifica delle informazioni mancanti per i cittadini».
- Richiesti: sede/telefono/orari/modalità, contributi comunali o ATS VEN_07, destinatario «Scrivi al tuo Comune», riferimento per ticket.
- Ricerca in arrivo dal destinatario fino al 29/11/2026: nessuna risposta trovata.

Stato: **CHIUSO – IN ATTESA DI RISCONTRO** limitatamente ai dati chiesti. Non significa che i servizi o i contributi non esistano e non rende completa la scheda.

## Controlli tecnici e limiti

- `susegana.ts`: non esiste su main.
- `susegana`: assente da `demo/index.ts` e `destinatari.ts`.
- Anagrafica: record 026083, slug susegana, flag 0.
- Nessuna modifica applicativa: il connettore GitHub disponibile sostituisce file interi; non è stata effettuata una patch chirurgica né eseguito `segna-scheda.js --scrivi`.
- UI issue #270: non verificabile su una scheda che ancora non esiste; nessuna modifica UI autorizzata.
- Nessuna anteprima Netlify prodotta da questo intervento documentale.
- Nessuna email inviata in questa esecuzione.
- Nessun merge/deploy.

## Cosa manca

1. Pagina d'ufficio aggiornata dei Servizi Sociali e orari generali.
2. Eventuali nuovi avvisi comunali/ATS 2026/27.
3. Sportello ULSS 2 preciso per ticket a Susegana.
4. Associazioni locali/sportive.
5. Creazione scheda, destinatario e registrazione in demo/index; esecuzione di `segna-scheda.js --scrivi`.
6. Verifica visiva dell'avviso #270 in anteprima.

## Conteggio

- Comuni completati: 0.
- Comuni chiusi – verificato: 0.
- Comuni con richiesta ufficiale inviata e senza risposta: 1 (Susegana).
- Schede app aggiornate: 0.
- Susegana: solo anagrafica.
- Obiettivo giornaliero completamenti: 0/20.
