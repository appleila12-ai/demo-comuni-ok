# Vittorio Veneto — integrazione del Centro di Sollievo “Le Farfalle”

- Data: 30/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423
- Classe (da `--classifica origin/main`): A prevista (scheda comunale); esito automatico da leggere sui controlli della PR

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| Scheda Comune | vittorio-veneto | Aggiunto un punto di supporto per il Centro di Sollievo “Le Farfalle”, servizio gratuito per persone anziane con decadimento cognitivo e famiglie/caregiver | https://www.comune.vittorio-veneto.tv.it/notizie/cs58_Riparte-il-Centro-di-Sollievo--Le-Farfalle-.html | 30/11/2026 | verificato |
| Scheda Comune | vittorio-veneto | Confermata la riapertura e il ruolo del Centro; non riportati come correnti gli orari iniziali del giovedì, perché la pagina successiva non li aggiorna | https://www.comune.vittorio-veneto.tv.it/notizie/papaveri.html | 30/11/2026 | verificato con limite esplicito |

## Rimozioni

Nessuna.

## Controlli

- Patch preparata sul blob della versione corrente del ramo e applicata con commit basato sull'head verificato; nessuna riscrittura manuale da versione precedente.
- `node frontend/scripts/controlla-dati.js --confronta origin/main`: da verificare nel workflow GitHub della PR.
- `node frontend/scripts/controlla-dati.js --classifica origin/main`: da verificare nel workflow GitHub della PR.
- `node frontend/scripts/controlla-dati.js`: non eseguito localmente in questa sessione; il checkout non è disponibile nell'ambiente. Non aggirati i controlli.
- Anteprima Netlify e avviso UI #270: da verificare dopo la nuova build; la verifica visiva precedente non era accessibile al browser.

## Cosa manca

1. Confermare con una pagina aggiornata del Comune o con il gestore i giorni, gli orari e le modalità attuali di accesso; non è stata inviata alcuna email.
2. Verificare visivamente nella nuova anteprima l'avviso accessibile richiesto dalla issue #270.
3. Completare gli altri requisiti comunali ancora mancanti: bonus comunali/Ambito, esenzione ticket con riferimento territoriale puntuale e destinatario «Scrivi al tuo Comune».
4. Vittorio Veneto resta **scheda parziale**; il punto aggiunto non è un bonus economico e non rende completa la scheda.

## Mail da inviare (bozze)

Nessuna preparata o inviata in questo intervento.

---

## Aggiornamento controlli — 30/11/2026, ore 07:03

- Commit applicativo: `a9c945aa819baff066637225a70bde3e1f4c4690`.
- GitHub Actions run **#606**: `controlli` concluso con **success**. Il log conferma l'esecuzione di `node frontend/scripts/controlla-dati.js --max 25`, `--confronta origin/main` e `--classifica origin/main`, senza errori.
- Netlify Deploy Preview sul commit applicativo: **success**; alias `https://deploy-preview-423--tutelappcomuni.netlify.app`.
- Tentativo di apertura di `/vittorio-veneto` tramite browser: errore «URL non accessibile via questo strumento». La build è riuscita, ma la verifica visiva dell'avviso UI richiesto dalla issue #270 resta **non eseguita**.
- Il controllo completo senza opzioni non risulta eseguito da CI; il job usa `--max 25` e i due controlli di confronto/classificazione.
- PR #423 resta **draft**. Nessun merge, pubblicazione o invio email.

---

## Nota ambiente locale — 30/11/2026

Tentati realmente i tre comandi Node richiesti:
- `node frontend/scripts/controlla-dati.js --confronta origin/main`
- `node frontend/scripts/controlla-dati.js --classifica origin/main`
- `node frontend/scripts/controlla-dati.js`

Node è presente (`v22.16.0`), ma tutti e tre terminano con codice 1 e lo stesso errore:

```
Error: Cannot find module '/frontend/scripts/controlla-dati.js'
code: MODULE_NOT_FOUND
```

La directory corrente è `/` e il checkout del repository non è montato. I controlli non sono stati aggirati; fanno fede i controlli GitHub Actions riusciti registrati sopra.
