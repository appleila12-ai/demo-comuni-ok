# Progetto di Vita: cosa succede dopo la richiesta

- Data: 13/12/2026
- Autore: Claude
- Ramo / PR: dati/2026-12-13-progetto-di-vita-dopo-richiesta / bozza
- Classe (da `--classifica origin/main`): B (tocca il codice: serve il «pubblica»)

## Cosa è cambiato

File toccato: `frontend/src/components/AttivaProgettoSection.tsx` (sezione «Come attivare il Progetto di Vita» della pagina `/progetto`).

| Archivio | Voce | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| testo app | «Puoi chiedere il Progetto di Vita» (prima: «Puoi attivare… hai diritto con un verbale») | modifica: tolta la frase «con un verbale hai diritto», perché i requisiti minimi dell'INPS sono alternativi e non si riducono al verbale | https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.sisda-trasmissione-istanze-per-il-progetto-di-vita.html | 13/12/2026 | verificato |
| testo app | «Dopo la richiesta: cosa succede» | aggiunta: l'INPS passa all'ATS certificato, questionario WHODAS e recapiti; l'ATS contatta la persona; il momento lo sceglie la persona; non chiederlo non cambia le prestazioni economiche e i servizi del territorio restano accessibili | stessa scheda INPS + https://www.inps.it/content/dam/inps-site/pdf/allegati/en/FAQ_Servizio_SISDA_Trasmissione_istanze_pdv.pdf | 13/12/2026 | verificato |

La frase «se non ti chiamano, chiedi tu all'ATS» è un'indicazione pratica, non un dato della fonte.

## Rimozioni

nessuna (cambiata la formulazione di una frase, nessuna voce di archivio tolta)

## Controlli

- `controlla-dati.js --confronta origin/main`: zero errori; 0 aggiunte, 0 tolte (archivi invariati)
- Classe: B
- Controllo su GitHub: da leggere sulla PR
- Anteprima Netlify (pagine aperte e viste): da aprire `/progetto` e leggere la sezione in fondo

## Cosa manca

1. «Di persona, in forma libera» presso l'ATS (seconda strada, già presente in app): la scheda INPS letta non ne parla; il dossier INPS «Progetto di vita individuale» dice che la persona può inviare il certificato agli ATS, ai Comuni o ai PUA, ma ne ho letto solo un estratto. Da leggere per intero: https://inps.it/it/it/inps-comunica/dossier/riforma-della-disabilita/progetto-di-vita-individuale.html. Fino ad allora la frase resta com'è, senza modifiche.
2. Ente che riceve le istanze in Liguria (ATS o altro ente indicato dalla Regione) e sua email: da Regione Liguria e servizi sociali del Comune. Risulta ATS 19 Val di Magra con Sarzana capofila, ma solo da un articolo di giornale: non entra in app.
3. Requisiti minimi e territorio: prima del 01/01/2027 la presentazione via SISDA vale per i residenti nelle province in sperimentazione (La Spezia lo è dal 01/03/2026, msg INPS 637/2026); la pagina non lo dice ancora. Da fare in una PR separata, riusando `src/lib/riformaDisabilita.ts` e `territorio.ts`.
4. Norma ligure sulla valutazione multidimensionale (chi la fa, tempi): Regione Liguria.
5. Mail all'ATS: bozza già in Gmail, destinatario da trovare (non il protocollo).
