# Veneto — associazioni di Vittorio Veneto, verifica da Albo comunale e siti ufficiali

- Data: 30/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Classe prevista: A — sola documentazione/proposta; da confermare con i controlli automatici.
- Comune: Vittorio Veneto (TV)
- Nessuna modifica applicativa, nessuna email inviata.

## Risultato

Verificato l'Albo comunale dell'associazionismo e del volontariato, con PDF «Elenco Iscritti al 01/11/2026». Tre realtà presenti nell'elenco sono state ricontrollate sui rispettivi siti ufficiali e hanno recapiti pubblicati:

1. **Anffas Sinistra Piave APS** — associazione di familiari di persone con disabilità intellettiva e/o relazionale; progetti di autonomia e attività sportive inclusive. Sede Via San Gottardo 91, Vittorio Veneto; tel. 375 6951070 / 345 7391160; info@anffassinistrapiave.org; https://www.anffassinistrapiave.org/.
2. **CAI — Sezione di Vittorio Veneto APS** — attività outdoor, escursioni, corsi e attività sociali. Sede Via della Seta 25, Vittorio Veneto; tel. 0438 500799; info@caivv.it; https://www.caivv.it/.
3. **Pro Loco Vittorio Veneto** — iniziative culturali, artistiche, ricreative, feste ed escursioni. Sede Viale della Vittoria 110, Vittorio Veneto; info@prolocovittorioveneto.it; https://www.prolocovittorioveneto.it/.

La proposta completa, con patch TypeScript circoscritta, è in:
`docs/proposte/2026-11-30-chatgpt-veneto-associazioni-vittorio.md`.

## Fonti istituzionali e associative

- Comune di Vittorio Veneto, Albo comunale e pagina documento: https://www.comune.vittorio-veneto.tv.it/home/amministrazione/documenti/Documento-51.html
- Comune di Vittorio Veneto, PDF «Elenco Iscritti al 01/11/2026»: https://www.comune.vittorio-veneto.tv.it/dam/jcr%3A01e523f3-d844-4d1c-9196-89a40351a148/elenco%20al%2001_11_26.pdf
- Anffas Sinistra Piave: https://www.anffassinistrapiave.org/
- Anffas Veneto, elenco associazioni provinciali: https://www.anffasveneto.org/associazioni/treviso/index.html
- CAI Vittorio Veneto: https://www.caivv.it/ e https://www.caivv.it/tesseramento/
- Pro Loco Vittorio Veneto: https://www.prolocovittorioveneto.it/storia e https://www.prolocovittorioveneto.it/contatti/

Tutte le pagine e il PDF sono stati consultati il 30/11/2026.

## Esito e cautele

- L'Albo comunale è la fonte per la presenza delle associazioni nel registro cittadino; i siti delle singole realtà sono stati usati per attività e recapiti aggiornati.
- Per Anffas sono stati preferiti i recapiti pubblicati sul sito attuale rispetto a numeri meno recenti presenti in elenchi storici.
- Non sono stati inseriti indirizzi email personali di singoli iscritti dell'Albo.
- CAI e Pro Loco non sono presentati come servizi specifici per la disabilità; per CAI non si afferma che le attività siano adattate o accessibili a ogni disabilità.
- L'inserimento in `associazioni.ts` non è stato eseguito: il file è grande e il connettore non consente una patch parziale sicura. La proposta segue la regola di `CHATGPT_WORKFLOW.md` per gli ambienti senza patch chirurgiche.
- Non è stato modificato alcun file toccato dalle altre PR aperte (#365 e #209); nessuna PR aperta modifica `frontend/src/lib/associazioni.ts`.
- Nessun Comune completato; Vittorio Veneto resta parziale ai sensi della issue #270.
- Nessuna email, merge, pubblicazione o deploy manuale.

## Prossimo passo

Applicare la patch proposta in `frontend/src/lib/associazioni.ts` in un ambiente con modifica parziale, poi eseguire i tre controlli Node e verificare la pagina Vittorio Veneto nell'anteprima, inclusa la segnalazione visibile richiesta dalla issue #270.


## Esito controlli — 30/11/2026

- Commit verificato: `4a44092318fc4c57e8f036dedabf970e8b4f12a7`.
- PR #423: open/draft, 54 commit ahead / 0 behind, 27 file modificati al momento del controllo.
- GitHub Actions run #601: job `controlli` completato con esito `success`. Dal log risultano eseguiti `node frontend/scripts/controlla-dati.js --max 25`, `--confronta origin/main` e `--classifica origin/main`.
- Netlify Deploy Preview: stato combinato `success`; deploy associato: https://app.netlify.com/projects/tutelappcomuni/deploys/6b0ce92a03e14dad6e3fab54.
- Tentativo di apertura della preview `https://deploy-preview-423--tutelappcomuni.netlify.app/vittorio-veneto`: il browser restituisce «URL non accessibile via questo strumento». La presenza dell'avviso visibile richiesta dalla issue #270 non è quindi verificata a vista.
- Controlli locali: Node v22.16.0 disponibile, ma il container è in `/` e non contiene il checkout; i tre comandi locali terminano con `MODULE_NOT_FOUND: /frontend/scripts/controlla-dati.js`. Fa fede la CI riuscita.
- Il comando senza opzioni non è stato eseguito dalla CI.
- Nessun Comune completato; Vittorio Veneto resta parziale. Nessuna email, pubblicazione, merge o deploy manuale.
