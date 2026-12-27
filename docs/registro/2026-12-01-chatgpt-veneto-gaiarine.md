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


## Addendum — nuove verifiche istituzionali (01/12/2026)

| Archivio | Voce | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| bonus comunale | Borse di studio comunali 2026 | registrati importi, destinatari e procedura; termine 30/11/2026 trascorso | https://www.comune.gaiarine.tv.it/notizie/BORSE-DI-STUDIO-COMUNALI-2026.html | 01/12/2026 | bando documentato, non più aperto |
| servizi/territorio | Tessiamo Legami | registrata iniziativa ULSS 2 nel Distretto Pieve di Soligo; nessun evento indicato a Gaiarine | https://www.comune.gaiarine.tv.it/notizie/TESSIAMO-LEGAMI.html | 01/12/2026 | iniziativa distrettuale temporanea, non servizio comunale continuativo |
| associazioni | Lista e contatti associazioni attive nel territorio | individuato PDF comunale 76,8 KB aggiornato 15/10/2026; contenuto non acquisito | https://www.comune.gaiarine.tv.it/home/vivere/Associazioni~Associazione-14~.html | 01/12/2026 | fonte individuata, elenco non ancora verificato |
| anziani | Card Over 65 | verificata pagina con tessera e sconti; ultimo aggiornamento 25/07/2024 | https://www.comune.gaiarine.tv.it/home/vivere/card-over-65.html | 01/12/2026 | fonte storica; attività corrente non confermata |

### Esito aggiornato

- La nuova borsa di studio è chiusa dal 30/11/2026; non viene presentata come opportunità attiva.
- «Tessiamo Legami» è un'iniziativa del Distretto Pieve di Soligo per la settimana 27/11–04/12/2026; non viene attribuita a Gaiarine come servizio locale.
- La pagina associazioni rinvia a un PDF aggiornato, ma il contenuto non è stato acquisito: la rete associativa resta incompleta.
- La Card Over 65 ha una pagina non aggiornata dal 2024: continuità e negozi aderenti attuali da verificare.

## Controlli e conteggio dopo l'addendum

- PR #423 resta aperta e draft; nessun nuovo ramo o PR creato.
- Nessun file applicativo, protetto, anagrafico o UI modificato.
- Nessuna email inviata; nessuna richiesta dichiarata in attesa di riscontro.
- Comune completato: 0.
- Comune chiuso integralmente in attesa di riscontro: 0.
- Dossier comunale parziale aggiornato in questa esecuzione: 1 (Gaiarine).
- Stato Gaiarine: solo anagrafica su main (ha_scheda=0), non scheda app e non completo.


## Verifica tecnica dopo l'aggiornamento (01/12/2026)

- GitHub Actions run 46721634651: job `controlli` concluso con `success`. Il log mostra l'esecuzione di `node frontend/scripts/controlla-dati.js --max 25`, `--confronta origin/main` e `--classifica origin/main`.
- Esecuzione locale dei tre comandi richiesti: tutti e tre terminano con exit code 1 e `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'`; il container è in `/` e non contiene il checkout del repository. Non si dichiara superato il test locale senza opzioni.
- Netlify: deploy-preview della PR #423 `6b0ec5f19a0998b9a8f6cc7d` risulta `ready`, sullo stesso ramo, ma è stato generato dal commit `8b784b729372ec809933b03c8d6f9a808c52be82`, precedente agli aggiornamenti solo documentali di Gaiarine. L'apertura della preview e dello screenshot ha restituito URL non accessibile; nessuna verifica visiva dell'avviso UI #270 viene dichiarata. Poiché questo aggiornamento modifica solo documentazione, non richiede una nuova verifica funzionale dell'app.
- PR #423: aperta, draft, mergeable; confronto `main...branch`: 277 commit avanti, 0 indietro. Nessun merge, deploy di produzione o modifica UI.
- Conteggio invariato: 0 Comuni completi; 0 chiusi integralmente in attesa; 1 dossier parziale aggiornato (Gaiarine); obiettivo giornaliero 0/20 Comuni completi.


## Correzione finale esiti Netlify e CI (01/12/2026)

- I deploy-preview Netlify avviati sui commit `26c9ec6c9070b1a63ff249c10ac71307386523a4` (proposta) e `2828cc8bdd5e6c4adb4bba9ad56ec436e6849e5a` (registro) sono entrambi terminati in stato `error` con messaggio esatto: `Failed during stage 'checking build content for changes': Canceled build due to no content change`. È un annullamento per assenza di modifiche al contenuto pubblicabile, non un errore di compilazione.
- Resta disponibile il deploy-preview precedente `6b0ec5f19a0998b9a8f6cc7d`, stato `ready`, commit `8b784b729372ec809933b03c8d6f9a808c52be82`. L'URL è noto ma non accessibile al browser usato; non è stata effettuata verifica visiva.
- GitHub Actions run `46721634651` sul commit `2828cc8bdd5e6c4adb4bba9ad56ec436e6849e5a`: `success`. Per il successivo commit del registro `05a798c8222228bace8b14801f262edcf6b38ea0` la ricerca dei workflow run non ha restituito risultati. Non estendere l'esito `success` a commit per cui non è stato osservato un run.
