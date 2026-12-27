# Registro operativo — San Fior (TV)

- Data: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: \`dati/2026-11-29-chatgpt-veneto-misure-vittorio\` / #423 (draft)
- Classe prevista: A — sola documentazione; nessuna modifica applicativa.
- Codice ISTAT: 026072
- ATS: VEN_07 — Conegliano
- Stato: **PARZIALE — ricognizione documentale; nessuna scheda demo**
- Richiesta ufficiale inviata: no
- Email inviata: no

## Avanzamento verificabile

Aggiunta la proposta \`docs/proposte/2026-12-01-chatgpt-veneto-san-fior.md\`.

Verificati:
- presenza anagrafica e assenza di file demo/import/destinatario/record bonus;
- Servizi Sociali e procedura comunale di assistenza economica;
- bando comunale fragilità 2026, con scadenza 30/12/2026 e PDF integrale;
- agevolazione SAVNO 2026, con requisiti e scadenza 15/11/2026;
- voucher prima infanzia 2026 chiuso;
- appartenenza a Piave Servizi e finestra annuale 2026 scaduta;
- misure regionali condivise e procedure ULSS 2;
- directory associazioni, non leggibile in apertura diretta.

## Fonti principali

- Servizi Sociali: https://www.comune.san-fior.tv.it/amministrazione/unita_organizzativa/servizi-sociali/
- Assistenza economica: https://www.comune.san-fior.tv.it/servizio/presentare-domanda-per-bonus-economici/
- Bando fragilità 2026: https://www.comune.san-fior.tv.it/wp-content/uploads/2026/11/2026-BANDO.pdf
- SAVNO 2026: https://www.comune.san-fior.tv.it/wp-content/uploads/2026/10/2026-bando-SAVNO.pdf
- ATS VEN_07: https://www.aulss2.veneto.it/Al-via-il-progetto-Da-0-a-1000-un-villaggio-a-sostegno-della-genitorialit-In-programma-oltre-300-interventi-per-le-famiglie-e-per-chi-si-prende-cura-dellinfanzia-0-3-anni-nellarea-del-Coneglianese
- Piave Servizi: https://www.piaveservizi.eu/home/Servizi/agevolazioni/liberalitaPS.html
- Tutte le fonti sono state consultate il 01/12/2026.

## Controlli e limiti

- Nessun dato scritto nell'app; nessuna scheda resa selezionabile.
- Nessuna richiesta email inviata; non usare «CHIUSO – IN ATTESA DI RISCONTRO».
- Nessuna verifica visiva UI #270: non esiste una scheda applicativa per San Fior.
- I tre comandi Node locali non sono ancora eseguiti su questo nuovo commit; attendere il workflow GitHub della PR.
- Nessun merge, pubblicazione o deploy manuale.

## Cosa manca

1. PDF SAD/pasti/telesoccorso: il link ufficiale ha restituito timeout.
2. Directory associazioni: pagina ufficiale non caricata; occorre recuperare i profili e i recapiti.
3. Avvisi operativi ATS VEN_07 per DGR 1266/2026 e DGR 830/2026.
4. Inserimento futuro del destinatario generico dopo liberazione del file condiviso \`destinatari.ts\`.
5. Verifica successiva dell'eventuale risposta a richieste solo dopo controllo dell'archivio Drive classificato da Claude.

## Conteggio

- Comuni completati: 0.
- Comuni chiusi integralmente in attesa: 0.
- Nuove ricognizioni documentali parziali: 1 (San Fior).
- Schede app modificate: 0.


## Addendum controlli — 01/12/2026

- GitHub Actions run **#728**, sul head PR #423 f41a8f8b10837a13a5c8b0472703971f1b5d6989: job controlli **success**, rapporto completo e confronto PR completati.
- I tre comandi Node locali sono stati tentati ma non eseguibili: MODULE_NOT_FOUND: /frontend/scripts/controlla-dati.js, perché il container non contiene il checkout.
- Il deploy Netlify documentale 6b0e8405556fac77207590d2 è stato annullato con «Canceled build due to no content change». La preview applicativa precedente della PR #423 resta sul commit c5fa51d (deploy 6b0dd8612b3c9b342a369183), ma il browser non riesce ad aprire le pagine; nessuna verifica visiva UI #270 dichiarata.
- Nessuna modifica applicativa, nessuna email, nessun merge o deploy manuale.
