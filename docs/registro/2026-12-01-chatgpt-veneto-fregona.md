# Registro ChatGPT — Fregona (TV), ATS VEN_07

- Data: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Documento di ricognizione: `docs/proposte/2026-12-01-chatgpt-veneto-fregona.md`
- Classe: A — documentazione; nessuna modifica applicativa.
- Regione: Veneto (assegnata a ChatGPT).
- ATS: VEN_07 – Conegliano.
- Comune: Fregona (TV), codice ISTAT 026030, slug `fregona`.
- Stato su `main`: presente in `comuni-istat.json`, `ha_scheda=0`; assente da `demo/index.ts` e da `destinatari.ts`.
- Stato verifica: **parziale**; non è un Comune completato e non è una scheda app.

## Avanzamento verificabile

1. Confermata l'anagrafica nazionale e l'assenza di scheda/destinatario su `main`.
2. Verificato l'Ufficio Servizi Sociali con recapiti e competenze aggiornati al 04/03/2026.
3. Rilevate tre misure comunali 2026 con requisiti pubblicati e termini già trascorsi: bonus SAVNO, contributo centri estivi, contributo spese scolastiche.
4. Verificati due servizi locali recenti: Spazio Giovani e sportello di ascolto psicologico.
5. Riusata la mappatura ATS VEN_07 e la quota DGR 1266/2026; confermata l'esclusione dalla sperimentazione separata DGR 1421/2026.
6. Verificata l'appartenenza al Distretto Pieve di Soligo nell'Atto aziendale ULSS 2 e consultate le procedure ufficiali per reddito, invalidità civile, infortunio sul lavoro e patologia; le pagine delle esenzioni sono state recuperate dall'indice ufficiale perché l'apertura diretta ha restituito 403.
7. Individuata l'email generale del Comune come candidata per «Scrivi al tuo Comune».
8. Avviata la verifica associazioni: albo aggiornato al 2026, ma elenco completo non pubblicato nelle fonti consultate.
9. Ricerca archivio Library/Gmail non conclusiva; Google Drive non consultabile tramite le azioni disponibili in questa sessione. Nessuna richiesta inviata.

## Classificazione issue #270

- **Anagrafica:** presente.
- **Completo:** no.
- **Parziale:** sì, ricognizione documentale con dati ancora mancanti.
- **Informazioni richieste ma non fornite:** nessuna richiesta ufficiale risulta provata in questo passaggio; non usare «CHIUSO – IN ATTESA DI RISCONTRO».
- Sezione vuota o non reperita: non equivale a inesistenza del diritto o del servizio.

## Conteggio di questa ricognizione

- Comuni completati: 0.
- Comuni chiusi integralmente in attesa di riscontro: 0.
- Comuni con ricognizione documentale parziale: 1 (Fregona).
- Schede applicative create/modificate: 0.
- Email inviate: 0.
- Pubblicazioni, merge o deploy manuali: 0.

## Dati mancanti e prossimo passo

- Testi integrali e parametri 2026 dell'assistenza economica e domiciliare.
- Avviso operativo ATS VEN_07 per DGR 1266/2026.
- Sportello amministrativo ULSS 2 specifico per i residenti di Fregona.
- Elenco aggiornato delle associazioni e servizi offerti.
- Controllo manuale del foglio «Richieste enti» nella cartella Drive «TutelApp – banca dati enti» prima di qualunque eventuale contatto.

## Esito tecnico della PR #423 (head 89778c1f8b3ccb4aa235c523d20d3d1092b686c2)

- GitHub Actions run 46542628842: **success**. Job `controlli` completato; log confermano `node frontend/scripts/controlla-dati.js --max 25`, `--confronta origin/main` e `--classifica origin/main` riusciti.
- Netlify: il deploy documentale del commit `c016692befb9230e7b2ab3f451dbd530f9c169a4` è stato annullato con `Canceled build due to no content change`; non è una nuova preview pronta. L'ultima preview pronta è il deploy `6b0dd8612b3c9b342a369183`, sul commit applicativo `c5fa51da106d65bf549ae34dfe394eff58d63efe` (30/11/2026, 20:11 UTC); i commit successivi sono documentali. L'URL `https://deploy-preview-423--tutelappcomuni.netlify.app` e lo screenshot non sono accessibili al browser di verifica; la UI visibile e l'avviso #270 non sono stati verificati a vista.
- Test locali non eseguiti: nel container non è presente il repository e `frontend/scripts/controlla-dati.js` non è disponibile.
- Nessuna modifica applicativa, email, merge o deploy manuale.
