# Registro operativo — Sernaglia della Battaglia (TV)

- Data: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: \`dati/2026-11-29-chatgpt-veneto-misure-vittorio\` / #423 (draft)
- Classe prevista: A — sola documentazione; nessuna modifica applicativa.
- Codice ISTAT: 026080
- ATS: VEN_07 — Conegliano
- Stato: **PARZIALE — ricognizione documentale; nessuna scheda demo**
- Richiesta ufficiale inviata: no
- Email inviata: no

## Avanzamento verificabile

Aggiunta la proposta \`docs/proposte/2026-12-01-chatgpt-veneto-sernaglia-della-battaglia.md\`.

Verificati:
- anagrafica ISTAT e assenza di file demo/import/destinatario/record bonus;
- Ufficio Servizi Sociali, recapiti e orari;
- richiesta assistenza economica, assegno maternità e telesoccorso/telecontrollo;
- bando giovani coppie 2026, con termine trascorso;
- Buono Libri regionale 2026/2027, con finestra chiusa;
- directory comunale delle associazioni e realtà sociali/sportive;
- procedure ticket ULSS 2 e misure regionali condivise.

## Fonti principali

- Servizi Sociali: https://www.comune.sernaglia.tv.it/amministrazione/unita_organizzativa/servizi-sociali/
- Assistenza economica: https://www.comune.sernaglia.tv.it/servizio/richiesta-assistenza-economica/
- Telesoccorso: https://www.comune.sernaglia.tv.it/servizio/richiesta-servizio-di-telesoccorso-e-telecontrollo/
- Assegno maternità: https://www.comune.sernaglia.tv.it/servizio/richiesta-assegno-di-maternita/
- Buono Libri 2026/2027: https://www.comune.sernaglia.tv.it/novita/regione-del-veneto-buono-libri-2026-2027/
- Associazioni: https://www.comune.sernaglia.tv.it/associazioni/
- ATS VEN_07: https://www.aulss2.veneto.it/Al-via-il-progetto-Da-0-a-1000-un-villaggio-a-sostegno-della-genitorialit-In-programma-oltre-300-interventi-per-le-famiglie-e-per-chi-si-prende-cura-dellinfanzia-0-3-anni-nellarea-del-Coneglianese
- Consultate il 01/12/2026.

## Controlli e limiti

- Nessun dato scritto nell'app; nessuna scheda resa selezionabile.
- Nessuna richiesta email inviata; non usare «CHIUSO – IN ATTESA DI RISCONTRO».
- Nessuna verifica visiva UI #270: non esiste una scheda applicativa per Sernaglia.
- I tre comandi Node locali non sono ancora eseguiti su questo nuovo commit; attendere il workflow GitHub della PR.
- Nessun merge, pubblicazione o deploy manuale.

## Cosa manca

1. Recuperare il modulo e il regolamento aggiornato del Bonus Bebè comunale.
2. Verificare gli avvisi attuativi ATS per le misure regionali 2026/2027.
3. Riconfermare recapiti delle associazioni da inserire in app.
4. Confermare la sede ULSS 2 per le pratiche ticket.
5. Controllare l'archivio Drive classificato prima di qualsiasi richiesta.

## Conteggio

- Comuni completati: 0.
- Comuni chiusi integralmente in attesa: 0.
- Nuove ricognizioni documentali parziali: 1 (Sernaglia della Battaglia).
- Schede app modificate: 0.


## Addendum controlli — 01/12/2026

- GitHub Actions run **#728**, sul head PR #423 f41a8f8b10837a13a5c8b0472703971f1b5d6989: job controlli **success**, rapporto completo e confronto PR completati.
- I tre comandi Node locali sono stati tentati ma non eseguibili: MODULE_NOT_FOUND: /frontend/scripts/controlla-dati.js, perché il container non contiene il checkout.
- Il deploy Netlify documentale 6b0e8405556fac77207590d2 è stato annullato con «Canceled build due to no content change». La preview applicativa precedente della PR #423 resta sul commit c5fa51d (deploy 6b0dd8612b3c9b342a369183), ma il browser non riesce ad aprire le pagine; nessuna verifica visiva UI #270 dichiarata.
- Nessuna modifica applicativa, nessuna email, nessun merge o deploy manuale.
