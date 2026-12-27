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
- GitHub Actions run #46878623112: job `controlli` **success** sul commit `2acd2264b60a5d07eb62c240d488f79a8bd00b1d`.
- I log confermano `node frontend/scripts/controlla-dati.js --max 25`, `--confronta origin/main` e `--classifica origin/main` completati.
- I tre tentativi locali (con `--confronta origin/main`, con `--classifica origin/main` e senza opzioni) falliscono con `MODULE_NOT_FOUND: /frontend/scripts/controlla-dati.js`, Node v22.16.0: il checkout non è presente nel container.
- Netlify Deploy Preview #423: i deploy dei commit `faf3847`, `4cf3626` e `2acd226` risultano **error** con messaggio esatto `Failed during stage 'building site': Build script returned non-zero exit code: 2`. Il connettore non espone i log di build; non attribuisco una causa senza log.
- URL preview: https://deploy-preview-423--tutelappcomuni.netlify.app. L'apertura della pagina `/vittorio-veneto` restituisce «URL non accessibile via questo strumento»; anteprima non verificata a vista e avviso UI #270 non verificato.

## Cosa manca

1. Vittorio Veneto resta parziale: verificare ulteriori misure comunali e dell'ATS VEN_07, rete associativa e destinatario effettivo di «Scrivi al tuo Comune».
2. Verificare visivamente l'avviso accessibile per schede incomplete richiesto dall'issue #270, in una preview funzionante.
3. Non classificare la scheda come completa finché tutti i cinque requisiti della issue #270 non sono documentati.

Nessuna email inviata, nessun merge o deploy manuale.

## Allineamento del ramo e stato finale — 02/12/2026

- Il ramo è stato riallineato a `main` con merge commit `faf384799722c396a4b97e644078b911f55e5edd`. Prima del merge sono stati confrontati i percorsi modificati da `main` e dal ramo rispetto al merge-base `f8f15cf7f0f136b48bfd49d1f829632690a47b68`: **nessun percorso sovrapposto**. Sono stati incorporati quattro registri già su main e l'aggiornamento di `frontend/src/lib/bonus.ts`; nessuna modifica è stata sovrascritta.
- Head del ramo dopo gli aggiornamenti: `2acd2264b60a5d07eb62c240d488f79a8bd00b1d`; confronto con main: **298 commit avanti, 0 indietro**. PR #423 resta **draft**.
- La modifica applicativa è nel commit `4cf36267533033adb96fbd69a8d39485bd8ab6bf`; questo registro è nel commit `2acd2264b60a5d07eb62c240d488f79a8bd00b1d`.
- Nessun merge della PR su main, nessuna pubblicazione o deploy manuale, nessuna email inviata.

### Conteggio

- Comuni completati: **0**.
- Comuni interamente chiusi in attesa di riscontro: **0**.
- Nuovi Comuni parziali: **0**.
- Verifica aggiuntiva con modifica dati su Comune già parziale: **1 — Vittorio Veneto**.
- Stato complessivo del lotto #423 invariato: **4 schede parziali** (Belluno, Conegliano, Vittorio Veneto, Treviso), **7 solo anagrafica**, **0 complete**, **0 chiuse integralmente in attesa**.
- Obiettivo giornaliero: **0/20 Comuni completati**. La modifica di una scheda già parziale non viene conteggiata come Comune completato.

## Addendum — stato aggiornato dopo la verifica nazionale e UI #270 (02/12/2026)

- Head corrente prima di questo addendum: `9e94b2c53c9bfa0ab6de388a1209f1e27aa61f38`; PR #423 draft, 300 commit avanti e 0 indietro rispetto a main.
- GitHub Actions run #46880193793: job `controlli` **success**; log con `controlla-dati.js --max 25`, `--confronta origin/main` e `--classifica origin/main`.
- Netlify preview più recente #6b100c009a9c59d8d243e881: **error**, `Failed during stage 'building site': Build script returned non-zero exit code: 2`. Non sono disponibili i log di build; la causa resta non determinata.
- Audit statico UI: `completezza-comuni.json` contiene ancora Belluno, Conegliano, Vittorio Veneto e Treviso, mentre il checkpoint li classifica parziali. `comuni.tsx` può mostrare loro il semaforo verde. Riscontro segnalato su issue #270 nel commento https://github.com/appleila12-ai/demo-comuni-ok/issues/270#issuecomment-7345236743; nessuna modifica UI autorizzata o applicata.
- Correzione anagrafica: i 37 Comuni senza record individuale nel JSON sono tutti ricercabili tramite le due Unioni (12 Vigne e Vini + 25 Giudicarie); non sono da importare come duplicati. Dettaglio negli addendum della proposta e del checkpoint nazionale.
- Conteggi lotto #423 invariati: 0 completi, 0 chiusi integralmente in attesa, 4 parziali, 7 solo anagrafica; aggiornamento dati su 1 scheda già parziale (Vittorio Veneto). Obiettivo: 0/20 completati.

Nessuna email, nessuna modifica UI, nessun merge della PR su main e nessun deploy manuale.
