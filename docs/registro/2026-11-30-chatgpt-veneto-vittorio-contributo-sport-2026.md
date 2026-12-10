# Veneto — Vittorio Veneto: contributo comunale alle manifestazioni sportive 2026

- Data: 30/11/2026
- Autore: ChatGPT
- Ramo / PR: dati/2026-11-29-chatgpt-veneto-misure-vittorio / #423
- Classe prevista: A — sola documentazione in `docs/`; da confermare dalla CI.
- Comune: Vittorio Veneto (TV)
- Nessuna modifica applicativa; nessuna email inviata.

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| documentazione comunale | Vittorio Veneto — contributi manifestazioni sportive 2026 | nuova proposta documentale, non inserita nell'app | https://www.comune.vittorio-veneto.tv.it/notizie/contr.html | 30/11/2026 | verificato; termine 29/11/2026 ore 24:00 trascorso |

Il Comune ha comunicato il 13/11/2026 uno stanziamento di 20.000 euro per eventi e manifestazioni sportive 2026, con massimo 3.000 euro per evento e finanziamento fino all'80% del disavanzo rendicontato. La valutazione considera anche il valore sociale ed educativo e l'accessibilità delle attività per persone con disabilità. Le domande dovevano essere trasmesse esclusivamente via PEC entro il 29/11/2026 alle 24:00. Il comunicato rinvia all'Albo Pretorio, pubblicazione 2037/2026.

La fonte non prova che una specifica associazione abbia ottenuto il contributo. Non è un bonus individuale: non va inserito in `bonus.ts` né mostrato come aiuto richiedibile dai cittadini.

Proposta completa:
`docs/proposte/2026-11-30-chatgpt-veneto-vittorio-contributo-sport-2026.md`.

## Rimozioni

Nessuna.

## Controlli

- `controlla-dati.js --confronta origin/main`: da eseguire sulla PR tramite GitHub Actions.
- Controllo GitHub: da verificare sul commit generato da questa aggiunta documentale.
- Anteprima Netlify: non necessaria per la sola documentazione; resta non verificata a vista per le pagine applicative già modificate nella PR #423.
- I tre comandi Node locali non sono disponibili in questo ambiente: il checkout non è montato; non dichiarare eseguiti i controlli locali.

## Cosa manca

1. Atto integrale e allegati della pubblicazione Albo Pretorio n. 2037/2026: reperire nell'Albo online del Comune.
2. Eventuale atto di concessione/graduatoria: verificare sul medesimo Albo se e quando pubblicato.
3. Nessun aggiornamento applicativo fino a quando non emerge un servizio o beneficio effettivamente rivolto ai cittadini.

## Conteggio reale

- Comuni completati in questa esecuzione: 0.
- Comuni chiusi in attesa di riscontro: 0.
- Vittorio Veneto: parziale, invariato.
- Susegana: solo anagrafica, invariato.
- Nessuna email inviata; nessun merge, pubblicazione o deploy manuale.
