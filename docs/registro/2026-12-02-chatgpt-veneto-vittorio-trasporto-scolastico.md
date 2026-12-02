# Vittorio Veneto — trasporto scolastico per alunni con disabilità

- Data: 02/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / [PR #423](https://github.com/appleila12-ai/demo-comuni-ok/pull/423), bozza
- Classe prevista: A (dati della scheda comunale e registro; da confermare con `--classifica origin/main`).
- Comune: Vittorio Veneto (TV), ISTAT 026092.
- Stato scheda: **parziale**. Questa integrazione non completa la scheda.

## Cosa è cambiato

Aggiunta in `frontend/src/config/comuni/demo/vittorio-veneto.ts`, dentro `puntiSupporto`, una voce distinta per il **servizio ordinario di trasporto scolastico per alunni con disabilità**.

La voce distingue il servizio continuativo dal diverso bando comunale 2026 per contributi alle spese di trasporto, il cui termine era il 30/11/2026 ed è scaduto. Il bando 2026 resta separato e non sono stati trasferiti requisiti o importi non acquisiti.

## Fonti istituzionali

1. **Comune di Vittorio Veneto — Servizio: Trasporto Scolastico**
   - URL: https://www.comune.vittorio-veneto.tv.it/home/servizi/servizio/Servizio-3.html
   - Ultima modifica indicata: 01/07/2026.
   - Consultata: 02/12/2026.
   - Conferma che il servizio è attivo, è gestito tramite ECIVIS con accesso SPID/CIE, indica il termine annuale ordinario del 30 giugno e ammette richieste tardive se non comportano modifiche ai percorsi. Riporta il contatto dell'Ufficio Servizi Scolastici: 0438 569310, scuola@comune.vittorio-veneto.tv.it.

2. **Comune di Vittorio Veneto — Regolamento del trasporto scolastico**
   - URL: https://www.comune.vittorio-veneto.tv.it/dam/jcr%3A8dbe7d47-ebd1-43a0-b330-d3ece7e418a9/Regolamento_trasporto%20scolastico.pdf
   - Approvato con deliberazione del Consiglio Comunale n. 41 del 05/09/2023; in vigore dal 06/10/2023.
   - Consultato: 02/12/2026, in particolare art. 2, commi 1 e 4.
   - Il regolamento include gli alunni residenti con disabilità certificata ai sensi della Legge 104/1992, dalla scuola dell'infanzia alla secondaria di primo grado, quando le condizioni consentono l'uso dei mezzi ordinari. Se ciò non è possibile, il servizio può essere assicurato tramite un contributo alla famiglia che organizza autonomamente il trasporto, compatibilmente con le risorse comunali.

## Limiti mantenuti

- Non è indicato un importo del contributo alla famiglia: nessun importo inserito.
- Il regolamento non descrive una procedura specifica per chiedere il contributo sostitutivo: la scheda invita a contattare l'Ufficio Servizi Scolastici, senza affermare che l'email sia canale di presentazione della domanda.
- Non sono stati aggiunti requisiti ulteriori, soglie ISEE o scadenze specifiche per il contributo sostitutivo.
- La card separata «Trasporto scolastico studenti con disabilità 2026» resta riferita al bando con scadenza 30/11/2026; non è stata riaperta.

## Rimozioni

Nessuna.

## Controlli

- Patch applicativa chirurgica: un solo nuovo oggetto in `puntiSupporto` e quattro righe di commento fonte; nessuna riscrittura integrale del file.
- `node frontend/scripts/controlla-dati.js --confronta origin/main`: da verificare tramite GitHub Actions; checkout locale non disponibile in questa sessione.
- `node frontend/scripts/controlla-dati.js --classifica origin/main`: da verificare tramite GitHub Actions.
- `node frontend/scripts/controlla-dati.js`: da verificare tramite GitHub Actions.
- Anteprima Netlify e verifica visiva: da controllare dopo il nuovo commit. La verifica dell'avviso accessibile #270 resta separata e non è stata dichiarata eseguita.

## Cosa manca

1. Vittorio Veneto resta parziale: verificare ulteriori misure comunali e dell'ATS VEN_07, rete associativa e destinatario effettivo di «Scrivi al tuo Comune».
2. Verificare visivamente l'avviso accessibile per schede incomplete richiesto dall'issue #270, in una preview funzionante.
3. Non classificare la scheda come completa finché tutti i cinque requisiti della issue #270 non sono documentati.

Nessuna email inviata, nessun merge o deploy manuale.
