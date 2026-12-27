# Sarzana: contatti sociali, Primi passi, riforma, home e hub (01/12/2026)

- Data: 01/12/2026
- Autore: Claude
- Ramo / PR: app/2026-12-01-percorso-lineare-sarzana
- Classe: B (codice dell'app e testi)

## Cosa è cambiato

| Pagina | Modifica | Fonte e data verifica |
|---|---|---|
| Sarzana: contatti, Primi passi, Aiuti e contatti | Scheda unica «Servizi sociali»: sportello all'ex Tribunale, Piazza Don Dino Ricchetti; tel. 0187 614 454; Piazza Matteotti non più usata per lo sportello | Indicazione di Ilaria Baudone del 30/11/2026. **Da confermare** con i Servizi sociali: la pagina «Welfare» del Comune non riporta l'indirizzo (verificata 30/11/2026); solo articoli di stampa |
| Primi passi, trasporto | Testo del Segretariato sociale come da richiesta | Testo fornito da Ilaria Baudone |
| Primi passi, malattia | «Malattia e permessi Legge 104» in due paragrafi, tolta la frase «Finché non hai il verbale…», aggiunta la certificazione provvisoria INPS | INPS, scheda permessi legge 104/1992, 30/11/2026 |
| Primi passi, ticket | Distinzione patologia / invalidità. **Recapiti ASL 5 non cambiati** | ASL 5, anagrafe sanitaria, 30/11/2026: 0187 604319 e 604512 sono dell'Ufficio cure all'estero, non dell'anagrafe |
| Ausili ASL 5 | Modello prescrittivo ASL 5 (allegato A) distinto dal nomenclatore nazionale (allegato 5 DPCM 12/1/2017) | ASL 5, pagina ausili e protesi, 30/11/2026 (nessuna data di aggiornamento sulla pagina) |
| Riforma (hub riforma, ricerca) | Sperimentazione nella provincia della Spezia dal 1/3/2026; avvio nazionale **previsto** dal 1/1/2027; certificato compilato da medico abilitato | INPS, notizia 24/02/2026, 30/11/2026 |
| Hub, ricerca | «malattia al lavoro» → «malattia e permessi Legge 104» | — |
| Home | «Bastano poche parole», esempi ticket / trasporto / verbale / aiuto a casa, una sola domanda per «trasporto», «104», «aiuto a casa» | — |
| Hub | Un solo prossimo passo; sei tappe sotto «Vedi tutto il percorso» | — |

## Rimozioni

Frase «Finché non hai il verbale, usa la malattia ordinaria» (Primi passi).

## Non fatto / non pubblicato

- Aggiornamenti LEA 2026: già in lavorazione nelle PR #424 e #430 (stessi file `CasellaRicerca.tsx`, `ausili.tsx`): possibile conflitto da risolvere in fase di unione.
- Schede ticket / trasporto / ausili / assistenza a casa nell'ordine «Cosa puoi fare adesso», «A chi rivolgerti», «Cosa preparare».
- «La mia pratica» e etichette di «Aiuti vicino a me».
- Sezioni 4–7 della richiesta del 30/11/2026 (tracker e promemoria, bonus 2026 e soglia ISEE, Progetto di vita/SISDA, continuità assistenziale).
- FAQ e glossario: termini della riforma non ancora allineati.

## Controlli

- `controlla-dati.js`: nessun errore strutturale.
- `prova-ricerca.js`: 416 prove superate; «ticket», «verbale», «progeto di vita» portano alla pagina attesa, «trasporto», «104», «aiuto casa» danno una sola domanda.
- Build e anteprima da telefono: da fare sull'anteprima Netlify della PR.

## Nota di pubblicazione (05/12/2026)
Al momento di unire, `main` conteneva già gli stessi interventi, arrivati dalla PR #432 e da altre sessioni (Home «Bastano poche parole» con domanda di chiarimento, Hub con «Vedi tutto il percorso», nota in «La mia pratica», contatti e indirizzo dei Servizi sociali di Sarzana). I miei commit duplicati sono stati scartati nel rebase: questa PR porta solo questo registro. Il chip «Di cosa hai bisogno?» in «Aiuti e contatti» provato in anteprima non è stato portato, perché `territorio.tsx` in `main` ha già una propria versione.
