# Registro operativo — Vazzola (TV)

- Data: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: \`dati/2026-11-29-chatgpt-veneto-misure-vittorio\` / #423 (draft)
- Classe prevista: A — sola documentazione; nessuna modifica applicativa.
- Codice ISTAT: 026088
- ATS: VEN_07 — Conegliano
- Stato: **PARZIALE — ricognizione documentale; nessuna scheda demo**
- Richiesta ufficiale inviata: no
- Email inviata: no

## Avanzamento verificabile

Aggiunta la proposta \`docs/proposte/2026-12-01-chatgpt-veneto-vazzola.md\`.

Verificati:
- codice ISTAT, flag 0 e assenza di file demo/import/destinatario/record bonus;
- appartenenza a ATS VEN_07;
- regolamento comunale storico per interventi sociali e servizi domiciliari;
- inclusione di Vazzola tra i 39 Comuni serviti da Piave Servizi;
- misure regionali condivise e procedure ULSS 2.

Limiti:
- la pagina ufficiale dell'Ufficio Servizi Sociali restituisce solo testo generico della piattaforma;
- il portale degli atti online ha restituito timeout;
- non è stato possibile verificare recapiti diretti dell'ufficio, avvisi comunali 2026 o associazioni locali.

## Fonti principali

- Regolamento sociale comunale: https://www.comune.vazzola.tv.it/myportal/C_L700/api/content/download?id=67ee31789d93a4008b74cc3d
- Ufficio Servizi Sociali: https://www.comune.vazzola.tv.it/home/dettaglio/amministrazione-info/ufficio-servizi-sociali
- Atti online: https://servizi.comune.vazzola.tv.it/ServiziOnLine/Atti/ElencoAtti
- Piave Servizi: https://www.piaveservizi.eu/home/Servizi/agevolazioni/liberalitaPS.html
- ATS VEN_07: https://www.aulss2.veneto.it/Al-via-il-progetto-Da-0-a-1000-un-villaggio-a-sostegno-della-genitorialit-In-programma-oltre-300-interventi-per-le-famiglie-e-per-chi-si-prende-cura-dellinfanzia-0-3-anni-nellarea-del-Coneglianese
- Tutte le fonti sono state consultate il 01/12/2026.

## Controlli e limiti

- Nessun dato scritto nell'app; nessuna scheda resa selezionabile.
- Nessuna richiesta email inviata; non usare «CHIUSO – IN ATTESA DI RISCONTRO».
- Nessuna verifica visiva UI #270: non esiste una scheda applicativa per Vazzola.
- I tre comandi Node locali non sono ancora eseguiti su questo nuovo commit; attendere il workflow GitHub della PR.
- Nessun merge, pubblicazione o deploy manuale.

## Cosa manca

1. Pagina attuale Servizi Sociali, recapiti e orari.
2. Regolamento sociale vigente e moduli aggiornati.
3. Atti comunali 2026 su misure e contributi.
4. Associazioni locali.
5. Sede ULSS 2 per le pratiche ticket.
6. Archivio Drive da controllare prima di qualsiasi eventuale richiesta.

## Conteggio

- Comuni completati: 0.
- Comuni chiusi integralmente in attesa: 0.
- Nuove ricognizioni documentali parziali: 1 (Vazzola).
- Schede app modificate: 0.


## Addendum controlli — 01/12/2026

- GitHub Actions run **#728**, sul head PR #423 f41a8f8b10837a13a5c8b0472703971f1b5d6989: job controlli **success**, rapporto completo e confronto PR completati.
- I tre comandi Node locali sono stati tentati ma non eseguibili: MODULE_NOT_FOUND: /frontend/scripts/controlla-dati.js, perché il container non contiene il checkout.
- Il deploy Netlify documentale 6b0e8405556fac77207590d2 è stato annullato con «Canceled build due to no content change». La preview applicativa precedente della PR #423 resta sul commit c5fa51d (deploy 6b0dd8612b3c9b342a369183), ma il browser non riesce ad aprire le pagine; nessuna verifica visiva UI #270 dichiarata.
- Nessuna modifica applicativa, nessuna email, nessun merge o deploy manuale.
