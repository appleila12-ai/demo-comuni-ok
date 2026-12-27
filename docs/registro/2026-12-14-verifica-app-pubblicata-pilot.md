# Verifica app pubblicata: skill, script e pilot (issue #462)

- Data: 14/12/2026
- Autore: Claude
- Ramo / PR: strumenti/2026-12-14-verifica-app-pubblicata / (PR in bozza)
- Classe (da `--classifica origin/main`): A (solo `docs/`) — da confermare con il comando

## Cosa è cambiato

| Archivio | Voce | Azione | Fonte | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| docs/strumenti | verifica-app-pubblicata/SKILL.md e verifica.mjs | aggiunta | n/a (strumento) | 14/12/2026 | script provato solo su pagina locale di prova |
| docs/proposte | 2026-12-14-verifica-app-pubblicata-workflow.yml | aggiunta (proposta, non attiva) | n/a | 14/12/2026 | non eseguita |
| docs/registro | questo file e il .json del pilot | aggiunta | n/a | 14/12/2026 | vedi sotto |

Nessun dato dell'app, nessun file protetto modificato.

## Pilot sulla produzione (https://tutelapp.it, 14/12/2026 ~09:30–09:40, ora di Roma)

Eseguito **a mano** da Claude nel browser (Chrome), non dallo script. Percorso: scelta del Comune da `/<slug>`, poi `/bonus` (URL diretta). Dettaglio in `2026-12-14-verifica-app-pubblicata-pilot.json`.

| Misura | Comune · schermo | Esito | Stato mostrato |
|---|---|---|---|
| Dopo di Noi, Linea B (16/12 ore 12) | Bari · desktop | verificata | In scadenza: ultimo giorno 16 dicembre 2026 |
| Sostegno Familiare 2027-2028 (17/12 ore 12) | Bari · desktop | verificata | In scadenza: ultimo giorno 17 dicembre 2026 |
| Patto di Cura 2027-2029 (17/12 ore 12) | Bari · desktop | verificata | In scadenza: ultimo giorno 17 dicembre 2026 |
| le tre misure sopra | Trani · mobile | verificata in parte (solo stato e data) | In scadenza (16, 17, 17 dicembre) |
| Caregiver Marino/Ciampino (scaduta 10/12) | Marino · desktop | verificata in parte (stato e avviso) | Scaduto il 10 dicembre 2026, con avviso dei 10 giorni |
| Garbagnate / Abruzzo (15/12) | — | **misura assente nei dati** | nulla da verificare: nessuna misura con scadenza 15/12 in `bonus.ts` |

Osservazione: il termine è alle **12:00**, ma la scheda dice «In scadenza: ultimo giorno» per tutto il giorno e passa a «Scaduto» il giorno dopo. L'ora è scritta nel testo «Quando». Se si vuole cambiare il badge serve codice (classe B).

## Cosa NON è verificato
- Fonti istituzionali: non rilette oggi (valgono le date 17/11 e 19/11). Le fonti dei bandi pugliesi sono PDF/pagine di Comuni (Trani, Altamura), non la pagina primaria della Regione: da riconfermare prima di usarle in un post.
- Deploy effettivo: il sito non espone l'ID; `main` è `ec2535b`.
- Tutti gli altri Comuni e misure; Bari su mobile; Conegliano (ERP, scade 28/12).
- Nessun post è stato preparato: **non c'è ancora una misura con verifica istituzionale rifatta e UI positiva insieme**.

## Rimozioni

nessuna

## Controlli

- `controlla-dati.js --confronta origin/main`: vedi PR
- Controllo su GitHub: vedi PR
- Anteprima Netlify: non applicabile (solo docs)

## Cosa manca

1. **Ok a creare `.github/workflows/verifica-app-pubblicata.yml`** (file protetto) con il contenuto della proposta: senza, il controllo non gira da solo ogni giorno.
2. Riconferma istituzionale (pagina primaria Regione Puglia / PugliaSociale) dei tre bandi in scadenza, prima di qualunque post.
3. Garbagnate/Abruzzo 15/12: fonte istituzionale da cercare (Comune/Ambito/Regione Abruzzo); oggi nel repository non esiste la misura.
4. Il test non parte ancora da un clic sulla home: serve individuare il percorso cliccabile verso «Bonus e contributi».
5. Primo run reale dello script sulla produzione: non possibile dalla sandbox (rete bloccata); si fa dal workflow o da un computer con Chrome.
