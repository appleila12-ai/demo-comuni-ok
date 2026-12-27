# Titoli in italiano semplice: prime 14 voci dei Comuni più grandi

- Data: 02/12/2026
- Autore: Claude
- Ramo / PR: dati/2026-12-02-claude-titoli-semplici
- Classe: A (solo dati, `frontend/src/lib/bonus.ts`)

Motivo: i titoli ufficiali degli avvisi sono lunghi e pieni di sigle (es. «Misura Sostegno e Misura Servizi a favore delle persone anziane non autosufficienti a basso bisogno assistenziale…»), difficili per chi ha una disabilità o assiste un familiare. Il titolo in app ora dice prima in parole semplici a chi serve e cosa dà; il nome ufficiale resta tra parentesi, così il cittadino lo riconosce sul modulo e la ricerca per sigla funziona ancora.

## Cosa è cambiato

Solo il campo `titolo`. Nessun importo, requisito, scadenza o fonte è stato modificato: ogni parola nuova è già scritta nella voce (perChi, cosa).

| Archivio | Voce (id) | Azione | Fonte | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| bonus | roma-assegno-contributo-cura | titolo riscritto in italiano semplice (Roma) | invariata (quella della voce) | invariata | verificato |
| bonus | torino-assistenza-domiciliare | titolo riscritto in italiano semplice (Torino) | invariata (quella della voce) | invariata | verificato |
| bonus | palermo-disabilita-gravissima-distretto42 | titolo riscritto in italiano semplice (Palermo) | invariata (quella della voce) | invariata | verificato |
| bonus | genova-doge-domiciliarita-disabili | titolo riscritto in italiano semplice (Genova) | invariata (quella della voce) | invariata | verificato |
| bonus | venezia-contributo-residenzialita | titolo riscritto in italiano semplice (Venezia) | invariata (quella della voce) | invariata | verificato |
| bonus | padova-sostegno-caregiver-familiare | titolo riscritto in italiano semplice (Padova) | invariata (quella della voce) | invariata | verificato |
| bonus | brescia-vita-indipendente | titolo riscritto in italiano semplice (Brescia) | invariata (quella della voce) | invariata | verificato |
| bonus | prato-vita-indipendente-chi-fa-da-se | titolo riscritto in italiano semplice (Prato) | invariata (quella della voce) | invariata | verificato |
| bonus | reggio-calabria-assegno-cura-gravissima-fna-2022 | titolo riscritto in italiano semplice (Reggio Calabria) | invariata (quella della voce) | invariata | verificato |
| bonus | perugia-vita-indipendente-2026 | titolo riscritto in italiano semplice (Perugia) | invariata (quella della voce) | invariata | verificato |
| bonus | cagliari-legge-162-98-piani-2026 | titolo riscritto in italiano semplice (Cagliari) | invariata (quella della voce) | invariata | verificato |
| bonus | salerno-assegni-di-cura | titolo riscritto in italiano semplice (Salerno) | invariata (quella della voce) | invariata | verificato |
| bonus | monza-fna-2026-2027 | titolo riscritto in italiano semplice (Monza) | invariata (quella della voce) | invariata | verificato |
| bonus | mantova-fna-2026-2027 | titolo riscritto in italiano semplice (Mantova) | invariata (quella della voce) | invariata | verificato |

## Rimozioni

nessuna

## Controlli

- `controlla-dati.js`: nessun errore strutturale
- `controlla-dati.js --confronta origin/main`: nessuna voce tolta o aggiunta
- `controlla-dati.js --classifica origin/main`: classe A
- `verifica-ricerca.js`: 34 schermate collegate

## Cosa manca

1. Le altre voci con titoli burocratici (Lombardia: Magenta, Lodi, Parabiago, Treviglio; Lazio: Marino, Ciampino, Cerveteri, Ladispoli; Marche: Ancona, e altre): prossima PR.
2. Titoli degli altri archivi (esenzioni, associazioni, schede dei Comuni): da rivedere con lo stesso criterio.
