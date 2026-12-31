# Cordignano: scheda snella con Servizi Sociali

- Data: 21/12/2026
- Autore: Claude
- Ramo / PR: dati/2026-12-21-cordignano
- Classe (da `--classifica origin/main`): A

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| schede Comuni | cordignano | aggiunta (scheda snella: Servizi Sociali, ULSS 2, trasporto) | https://www.comune.cordignano.tv.it (avviso contributo trasporto scolastico 2026 in evidenza); recapiti dalla risposta dei Servizi Sociali del 18/12/2026 | 21/12/2026 | verificato (recapiti); scadenza dell'avviso non verificata |
| destinatari | cordignano | aggiunta (sociale@comune.cordignano.tv.it) | risposta dei Servizi Sociali, 18/12/2026 | 21/12/2026 | verificato |
| anagrafica / coordinate | cordignano | segna-scheda.js --scrivi / --coordinate --scrivi | script | 21/12/2026 | automatico |

## Rimozioni

nessuna

## Controlli

- `controlla-dati.js --confronta origin/main`: vedi PR
- Controllo su GitHub: vedi PR
- Anteprima Netlify: vedi PR

## Cosa manca

1. Scadenza e stato (aperto/chiuso) del contributo trasporto scolastico studenti con disabilità 2026 · Cordignano · avviso sul sito del Comune (non leggibile in automatico) · Servizi Sociali di Cordignano. Per questo il contributo NON è inserito come bonus: la scheda rimanda ai Servizi Sociali.
2. Indirizzo e orari dei Servizi Sociali · Cordignano · sito del Comune · Servizi Sociali.
3. Bonus del Comune, associazioni, sport e tempo libero.


## Riallineamento del 27/12/2026

- Risolti i conflitti dell’anagrafica e delle coordinate partendo da `main` (`decd7e3`); usati gli script `segna-scheda.js --scrivi` e `--coordinate --scrivi`. Attivato esclusivamente Cordignano; nessun altro dato tolto.
- Controlli locali: classe A, schede 438→439 (+1), destinatari 352→353 (+1), 119 bonus e 286 associazioni invariati; zero errori strutturali, anagrafica e ricerca valide.
- Restano da verificare CI e anteprima sul nuovo commit. La scheda è parziale: nessuna scadenza del contributo inventata, nessuna email inviata, nessuna pubblicazione automatica.
