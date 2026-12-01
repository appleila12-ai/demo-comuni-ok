# Vittorio Veneto — aggiornamento delle scadenze del 30 novembre 2026

- Data: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Classe prevista: A — modifica dati di una scheda comunale e registro.
- Comune: Vittorio Veneto (TV), ISTAT 026092.
- Stato scheda: parziale; nessun completamento conteggiato.

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| scheda Comune | `vittorio-veneto` · trasporto scolastico studenti con disabilità 2026 | aggiornata la descrizione per indicare che il termine 30/11/2026 è scaduto; rimane visibile come misura scaduta nel periodo di 10 giorni previsto dal workflow | https://www.comune.vittorio-veneto.tv.it/home/vivere/Scuola/contributi.html | 01/12/2026 | scaduto; pagina aggiornata 20/10/2026, con avviso PDF e modulo DOCX elencati |
| scheda Comune | `vittorio-veneto` · liberalità Piave Servizi 2026 | aggiornata la descrizione per indicare la scadenza 30/11/2026 superata e che non sono più accettate domande per questa edizione | https://www.comune.vittorio-veneto.tv.it/notizie/bonusacqua.html | 01/12/2026 | scaduto; pagina pubblicata 27/10/2026 e aggiornata 28/10/2026 |

## Rimozioni

Nessuna. Entrambe le voci restano visibili come scadute nel periodo previsto dal workflow; non sono state eliminate.

## Controlli

- Modifica chirurgica eseguita sul solo testo delle due card e sul commento della fonte nel file `frontend/src/config/comuni/demo/vittorio-veneto.ts`; il resto del file è rimasto invariato.
- `node frontend/scripts/controlla-dati.js --confronta origin/main`: da verificare tramite CI.
- `node frontend/scripts/controlla-dati.js --classifica origin/main`: da verificare tramite CI.
- `node frontend/scripts/controlla-dati.js`: da verificare tramite CI.
- Nessun file protetto, nessun file condiviso `bonus.ts` o `destinatari.ts`, nessun file di altre Regioni modificato.
- Anteprima Netlify e controllo visivo: da verificare dopo la CI; l'avviso visibile della issue #270 non è stato verificato a vista.
- Nessuna email inviata, nessun merge, pubblicazione o deploy manuale.

## Cosa manca

1. Recuperare e leggere integralmente l'avviso PDF e il modulo DOCX del trasporto scolastico per studenti con disabilità, pur essendo ormai scaduto il termine; non aggiungere importi, requisiti o documenti finché gli allegati non sono verificati.
2. Continuare la verifica dei cinque requisiti della scheda di Vittorio Veneto, in particolare bonus comunali/d'Ambito residui e destinatario «Scrivi al tuo Comune».
3. Verificare in una preview accessibile l'avviso UI richiesto dalla issue #270.
4. Mantenere la scheda classificata come parziale fino alla verifica di tutti i campi obbligatori.

## Conteggio reale al 01/12/2026

- Comuni completati in questa esecuzione: **0**.
- Comuni chiusi integralmente in attesa di riscontro: **0**.
- Schede app parziali nel gruppo già censito: **4** (Belluno, Conegliano, Vittorio Veneto, Treviso).
- Comuni del gruppo documentale senza scheda su main: **11**; le ricognizioni documentali non equivalgono a schede complete.
- Obiettivo giornaliero: **0/20 Comuni completati**.

Nessuna richiesta email duplicata; nessuna email inviata; nessuna pubblicazione autorizzata.


## Esito controlli e anteprima — 01/12/2026

- GitHub Actions run [#46558600316](https://github.com/appleila12-ai/demo-comuni-ok/actions/runs/46558600316), commit `8b14fa010ad8d1b7258affc77e59a64224551fdc`: **completed / success**. Il job `controlli` ha completato il rapporto `node frontend/scripts/controlla-dati.js --max 25`, il confronto `--confronta origin/main` e la classificazione `--classifica origin/main` senza errori.
- I tre comandi non sono stati eseguiti localmente: il checkout del repository non è montato nell'ambiente locale. Non si dichiara un esito locale.
- Netlify Deploy Preview sul commit applicativo `2d33b205321adca4fd10c3987b5d60f2132f6958`: check `netlify/tutelappcomuni/deploy-preview` **success**, URL https://deploy-preview-423--tutelappcomuni.netlify.app.
- Il successivo commit solo documentale `8b14fa0` ha generato un deploy annullato da Netlify («Deploy canceled» / nessuna modifica al contenuto pubblicato); la preview pronta resta quella del commit applicativo precedente.
- Tentata apertura della pagina `/vittorio-veneto` della preview: il browser di consultazione restituisce «URL non accessibile via questo strumento». La verifica visiva della pagina e dell'avviso accessibile della issue #270 **non è stata eseguita**.
- PR #423 resta **open / draft**; nessun merge, pubblicazione o deploy manuale.
