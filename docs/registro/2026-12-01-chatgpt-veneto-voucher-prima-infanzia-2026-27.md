# Veneto — registrazione DGR 830/2026, voucher prima infanzia 2026/2027

- Data: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Classe prevista: A — sola documentazione in `docs/proposte/`.
- Ambito: Regione Veneto, tutti gli ATS; priorità di riuso ATS VEN_07.
- Proposta collegata: `docs/proposte/2026-12-01-chatgpt-veneto-voucher-prima-infanzia-2026-27.md`.

## Cosa è cambiato

| Archivio | Voce | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| proposta regionale | Fattore Famiglia — voucher prima infanzia 2026/2027 | registrata la DGR 830/2026 e separati i dati approvati dalle informazioni operative ancora mancanti; nessuna integrazione in app | https://bur.regione.veneto.it/BurvServices/pubblica/DettaglioDgr.aspx?id=589548 | 01/12/2026 | misura regionale approvata; dettagli locali non acquisiti |
| contesto informativo | pagina regionale Famiglia | confrontata con la nuova DGR; la pagina consultata descrive ancora la precedente annualità DGR 1054/2025 | https://www.regione.veneto.it/web/rete-degli-urp-del-veneto/famiglia | 01/12/2026 | non usare le date/importi 2025–2026 per la nuova annualità |
| contesto operativo | pagina regionale Fattore Famiglia | rilevata la data ultimo aggiornamento 26/02/2025 e la presenza di parametri del ciclo precedente | https://www.regione.veneto.it/web/sociale/fattore-famiglia | 01/12/2026 | fonte non aggiornata per i parametri 2026/2027 |

## Rimozioni

Nessuna.

## Controlli

- Verificato il testo della DGR n. 830 del 28/07/2026, pubblicata nel BUR n. 109 dell'11/08/2026.
- Nessun file applicativo o protetto modificato.
- Nessuna modifica a `bonus.ts`, `destinatari.ts`, anagrafica o UI.
- CI e anteprima Netlify da verificare sul nuovo head.
- Avviso visibile UI #270 non verificato a vista.
- Nessuna email inviata, nessuna richiesta duplicata, nessun merge o deploy manuale.

## Cosa manca

1. Reperire l'eventuale decreto/atto regionale attuativo che definisce parametri, importi e procedura.
2. Verificare l'avviso dell'ATS VEN_07 e le istruzioni del Comune capofila Conegliano per l'anno educativo 2026/2027.
3. Acquisire soglia ISEE, valore del voucher, requisiti, periodo di frequenza, date e piattaforma soltanto da fonti ufficiali aggiornate.
4. Riutilizzare la fonte regionale per tutti i Comuni veneti senza creare voci duplicate per Comune.
5. Non considerare la misura aperta e non trasferire in app i parametri della precedente annualità.

## Conteggio reale

- Comuni completati in questa esecuzione: **0**.
- Comuni chiusi integralmente in attesa di riscontro: **0**.
- Nuova verifica regionale documentata: **1 misura**, non conteggiata come Comune.
- Schede app parziali già censite nel gruppo VEN_07: invariate.
- Obiettivo giornaliero: **0/20 Comuni completati**.

Nessuna email, nessuna modifica applicativa, nessuna pubblicazione autorizzata.


## Esito controlli e anteprima — 01/12/2026

- GitHub Actions run [#46558600316](https://github.com/appleila12-ai/demo-comuni-ok/actions/runs/46558600316), commit `8b14fa010ad8d1b7258affc77e59a64224551fdc`: **completed / success**. Il job `controlli` ha completato il rapporto `node frontend/scripts/controlla-dati.js --max 25`, il confronto `--confronta origin/main` e la classificazione `--classifica origin/main` senza errori.
- I tre comandi non sono stati eseguiti localmente: il checkout del repository non è montato nell'ambiente locale. Non si dichiara un esito locale.
- Netlify Deploy Preview sul commit applicativo `2d33b205321adca4fd10c3987b5d60f2132f6958`: check `netlify/tutelappcomuni/deploy-preview` **success**, URL https://deploy-preview-423--tutelappcomuni.netlify.app.
- Il successivo commit solo documentale `8b14fa0` ha generato un deploy annullato da Netlify («Deploy canceled» / nessuna modifica al contenuto pubblicato); la preview pronta resta quella del commit applicativo precedente.
- Tentata apertura della pagina `/vittorio-veneto` della preview: il browser di consultazione restituisce «URL non accessibile via questo strumento». La verifica visiva della pagina e dell'avviso accessibile della issue #270 **non è stata eseguita**.
- PR #423 resta **open / draft**; nessun merge, pubblicazione o deploy manuale.
