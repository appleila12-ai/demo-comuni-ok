# Gaiarine — ricognizione documentale VEN_07

- Data: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Classe prevista: A — documentazione in `docs/proposte/`; nessuna modifica applicativa.
- Comune: Gaiarine (TV), ISTAT 026031, slug `gaiarine`.
- Stato: solo anagrafica su `main`, `ha_scheda=0`; ricognizione parziale.
- Nessuna email inviata; nessuna richiesta pendente documentata.

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| documentazione | gaiarine | nuova proposta di ricognizione, non applicata | https://www.comune.gaiarine.tv.it/home/amministrazione/uffici/Ufficio-10.html | 01/12/2026 | Servizi Sociali verificati sulla pagina comunale |
| bonus comunale | gaiarine-centri-estivi-2026 (id non assegnato) | proposta documentale, non applicata | https://www.comune.gaiarine.tv.it/notizie/BANDO-PER-L-ASSEGNAZIONE-DI-CONTRIBUTO-ALLE-FAMIGLIE-PER-LA-FREQUENZA-AI-CENTRI-ESTIVI-ANNO-2026.html | 01/12/2026 | requisiti e importi letti; discordanza interna sulla data 31/10 vs 02/12 |
| bonus comunale | gaiarine-nido-2026-2027 (id non assegnato) | proposta documentale, non applicata | https://www.comune.gaiarine.tv.it/notizie/Bonus-nido-2025.html | 01/12/2026 | importi, soglia ISEE e procedura bimestrale verificati |
| ATS | VEN_07 | riuso di fonte regionale già verificata | https://burv-be.regione.veneto.it/api/PublicAtti/594404/DownloadAttachmentAtto/ALLEGATO%20A.PDF | 01/12/2026 | appartenenza territoriale verificata |

## Rimozioni

Nessuna.

## Controlli

- `node frontend/scripts/controlla-dati.js --confronta origin/main`: non eseguito localmente; il checkout non è montato nel container.
- `node frontend/scripts/controlla-dati.js --classifica origin/main`: non eseguito localmente.
- `node frontend/scripts/controlla-dati.js`: non eseguito localmente.
- Non sono stati modificati file applicativi o protetti.
- GitHub Actions e anteprima Netlify da ricontrollare dopo il commit documentale; nessuna verifica visiva di pagine applicative è applicabile a questa proposta non integrata.

## Cosa manca

1. Chiarire con il Comune la discordanza tra la finestra 02/11–02/12/2026 della pagina e dell'art. 3, e il riferimento al 31/10/2026 nell'art. 4 del bando centri estivi.
2. Acquisire il numero e la data della delibera del bonus nido: nel PDF sono rimasti campi segnaposto.
3. Verificare associazioni e attività effettivamente utili ai cittadini.
4. Verificare lo sportello amministrativo ULSS 2 competente per Gaiarine e i codici di esenzione pertinenti.
5. Verificare l'attuazione locale della DGR 1266/2026 da parte dell'ATS VEN_07.
6. Verificare l'archivio Drive delle richieste/risposte classificate prima di ogni eventuale contatto futuro.
7. Integrare una scheda solo dopo aver verificato tutti e cinque i campi della issue #270 e l'avviso visibile in UI.

## Conteggio reale

- Comuni completati: 0.
- Comuni chiusi integralmente in attesa di riscontro: 0.
- Comuni con ricognizione documentale parziale aggiunta in questa esecuzione: 1 (Gaiarine).
- Comuni solo anagrafica nel lotto #423: +1 (Gaiarine); non è stata creata una scheda.
- Obiettivo giornaliero: 0/20 Comuni completi.
- Nessuna email, nessuna modifica applicativa, nessun merge o deploy.
