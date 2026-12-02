# Registro — Vicenza, sportello ULSS 8 e procedura esenzioni ticket

- Data: 02/12/2026
- Autore: ChatGPT
- Ramo: `dati/2026-12-02-chatgpt-veneto-vicenza-ulss8-ticket`
- Base: `main`
- PR: non aperta; PR ChatGPT #423 (Veneto) e #436 (Lombardia/Puglia) sono già aperte.
- Classe: non classificata localmente; è stato aggiunto soltanto un documento in `docs/proposte/` e uno in `docs/registro/`.
- Stato Comune: PARZIALE.

## Cosa è cambiato

| Archivio | Voce | Azione | Fonte (URL) | Data controllo | Stato |
|---|---|---|---|---|---|
| Proposta comunale | Vicenza — esenzioni ticket ULSS 8 | Nuova proposta documentale: portale esenzioni, modulo e recapiti sportello | https://www.aulss8.veneto.it/servizi-online/sportello-amministrativo-online/ | 02/12/2026 | Procedura locale verificata |
| Registro | Vicenza — esenzioni ticket ULSS 8 | Nuovo registro dell'intervento | https://www.aulss8.veneto.it/sedi/sportello-amministrativo-sede-di-vicenza/ | 02/12/2026 | Verificato |

## Risultato verificato

La pagina ULSS 8 Berica, pubblicata l'11/02/2026 e aggiornata il 16/06/2026, elenca nel proprio Sportello amministrativo online i moduli per esenzione per invalidità civile, invalidi del lavoro, invalidi di servizio, invalidi di guerra, vittime del terrorismo, donatori, malattia rara, patologia e reddito. È disponibile il modulo online “Richiesta di attestato di esenzione”; la pagina segnala la possibilità di procedere con SPID/CIE e precompilazione.

Per la sede di Vicenza sono verificati indirizzo Viale Torino 19, telefono 0444 754266, email `distretto.vicenza@aulss8.veneto.it`, accesso su appuntamento e prenotazioni telefoniche dal lunedì al venerdì 9:00–13:00.

Sono state lette anche le pagine specifiche ULSS 8 per invalidi del lavoro (codici 3L1–3L3), invalidi per servizio (3M1–3M3), persone non vedenti (3N1) e condizioni socio-economiche (7R2, 7R4, 7R5). Non sono stati generalizzati i requisiti a tutte le invalidità; il dettaglio completo dei codici per invalidità civile non è stato recuperato.

## Rimozioni

Nessuna.

## Controlli

- `node frontend/scripts/controlla-dati.js --confronta origin/main`: tentato nel runtime locale (pwd: `/`): exit code 1, `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'` (Node v22.16.0). Il checkout non è montato.
- `node frontend/scripts/controlla-dati.js --classifica origin/main`: tentato nel runtime locale (pwd: `/`): exit code 1, `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'` (Node v22.16.0). Il checkout non è montato.
- `node frontend/scripts/controlla-dati.js`: tentato nel runtime locale (pwd: `/`): exit code 1, `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'` (Node v22.16.0). Il checkout non è montato.
- CI non disponibile perché non è stata aperta una PR per questo ramo.
- Anteprima Netlify: non disponibile senza PR; nessuna verifica visuale dichiarata.
- Avviso UI issue #270: non verificato a vista.
- Nessuna modifica applicativa, nessun file protetto, nessuna email inviata, nessun merge o deploy.

## Cosa manca

1. Recuperare requisiti e codici specifici della categoria invalidità civile.
2. Verificare soglie e destinatari delle esenzioni per reddito prima di inserirli nella scheda.
3. Preparare una modifica chirurgica a `vicenza.ts` per collegare lo sportello ULSS 8 e il recapito locale.
4. Verificare visivamente l'avviso accessibile richiesto dall'issue #270.

## Conteggi reali

- Comuni completati in questa esecuzione: **0**.
- Comuni chiusi integralmente in attesa di riscontro: **0**.
- Comuni parziali aggiornati documentalmente: **1 (Vicenza, resta parziale)**.
- Obiettivo giornaliero completamenti: **0/20**.
- Nessuna email inviata e nessuna nuova richiesta istituzionale inoltrata.
