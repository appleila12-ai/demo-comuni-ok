# Controllo permanente dell'app pubblicata – avanzamento #463

- Data: 21/12/2026
- Autore: ChatGPT
- Ramo / PR: strumenti/2026-12-14-verifica-app-pubblicata / #463
- Classe: C (un solo nuovo file protetto: `.github/workflows/verifica-app-pubblicata.yml`); verifica CI da leggere.
- Coordinamento: issue #462; autorizzazione specifica del 15/12 già registrata. Nessun merge, pubblicazione o modifica agli archivi dell'app.

## Cosa è cambiato
| Area | Azione | Stato |
|---|---|---|
| Playwright | Selezione per regione e Comune sulla base ISTAT; percorso dalla home con clic; verifica per scheda/testID; controlli salute www e canonico; esito dell'effettivo URL della fonte, non del solo pulsante; report di copertura | sintassi + formazione coda provate in locale; esecuzione browser da verificare |
| Workflow | Un file dedicato, sola lettura, prova sulle PR pertinenti e pianificazione alle 05:37 UTC; nessuna modifica a workflow dati, lockfile o dipendenze dell'app | proposto in bozza, non attivo su main |
| Documentazione | Limiti e procedura aggiornati, ordinamento priorità per scadenza | completata |

Rimozioni: nessuna.

## Controlli
- Node 24 locale: `node --check docs/strumenti/verifica-app-pubblicata/verifica.mjs`: OK.
- `--solo-elenco --comuni auto --giorni 7` su bonus e anagrafica di main: 7 coppie; ERP Conegliano, tre misure Puglia in due Comuni (Bari, Trani); corretto abbinamento con Regione. Prova separata con `--comuni bari,conegliano`: 4 coppie. 
- CI, primo browser reale e verifica locale Node 22: da leggere nel run della PR. Il workflow NON è ancora attivo in produzione.
- Fonte interna: `frontend/app/bonus.tsx`, `frontend/app/comuni.tsx`, `frontend/app/index.tsx`, `frontend/src/lib/bonus.ts`, `frontend/src/content/comuni-istat.json` letti il 21/12/2026.
- Nessuna fonte istituzionale riletta in questo intervento tecnico.

## Cosa manca
1. Risultato primo workflow browser (desktop/mobile); correggere eventuali selettori difettosi.
2. Approvazione esplicita del merge dopo i controlli; solo allora la pianificazione può partire.
3. Copertura completa dei Comuni: si richiede coda progressiva; il campione non prova tutti i Comuni.
4. Trigger dopo deploy: per ora avvio manuale; nessuna automazione di deploy o di Facebook.
5. Contrassegno CUDE: `frontend/src/lib/agevolazioni.ts` contiene ancora una frase sulla validità di 5 anni senza la precisazione sul temporaneo. Segnalazione separata; nessun contenuto normativo cambiato in questa PR.
