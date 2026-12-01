# Veneto — ricognizione documentale di Mogliano Veneto

- Data: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-12-01-chatgpt-veneto-mogliano` / nessuna PR aperta
- Classe (da `--classifica origin/main`): A prevista (soli documenti); **classificazione non eseguita**
- Stato del Comune: solo anagrafica su main; dossier parziale, non completo

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| anagrafica ISTAT (sola lettura) | 026043 / mogliano-veneto | verifica record; nessuna modifica | repository `frontend/src/content/comuni-istat.json` su main | 01/12/2026 | presente, `ha_scheda=0` |
| proposta documentale | Mogliano Veneto | creazione dossier | vedi fonti elencate nella proposta | 01/12/2026 | parziale |
| servizi sociali | Servizio Sociale di Base | verifica descrizione, elenco servizi e recapiti ATS | https://www.sportellofamiglia.tv.it/servizio/servizi-sociali-comune-di-mogliano-veneto/ | 01/12/2026 | portale ATS; data ultimo aggiornamento non indicata |
| misure nazionali | Carta Dedicata a Te 2026–2027 | verifica regole INPS e lista locale; nessun identificativo copiato | https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.09.carta-dedicata-a-te-modalit-operative-per-il-2026-2027.html | 01/12/2026 | verificata |
| misure regionali | DGR 1266/2026 | verifica riparto ATS VEN_09 | https://burv-be.regione.veneto.it/api/PublicAtti/595534/DownloadAttachmentAtto/Dgr_1266_26_AllegatoB.pdf#page=1 | 01/12/2026 | 350.247,89 euro all'ATS; nessun importo individuale |
| misure regionali | DGR 1421/2026 | verifica ambito, criteri e quote | https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=597705 | 01/12/2026 | criteri regionali approvati; avviso locale non individuato |
| misure regionali | DGR 830/2026 | verifica annualità Fattore Famiglia 2026/27 | https://bur.regione.veneto.it/BurvServices/pubblica/DettaglioDgr.aspx?id=589548 | 01/12/2026 | annualità approvata; procedura locale non individuata |
| misure comunali | trasporto scolastico | verifica agevolazioni per disabilità | https://serviziscolastici.comune.moglianoveneto.tv.it/servizi/dettaglio/Trasporto-scolastico-00001/ | 01/12/2026 | verificato; finestra annuale 1–30 giugno |
| misure comunali | rimborso nidi convenzionati | verifica importo e finestra | https://serviziscolastici.comune.moglianoveneto.tv.it/servizi/dettaglio/Nidi-dinfanzia-convenzionati/ | 01/12/2026 | verificato; finestra 2026 trascorsa |
| misure comunali | diritto allo studio / borsa maturandi | verifica requisiti e scadenze 2026 | https://serviziscolastici.comune.moglianoveneto.tv.it/servizi/dettaglio/Sostegno-economico-alle-famiglie/ | 01/12/2026 | finestra 2026 chiusa |
| misure comunali | Sport per tutti | verifica edizione 2025/26 | https://serviziscolastici.comune.moglianoveneto.tv.it/servizi/dettaglio/Sport-per-tutti/ | 01/12/2026 | chiusa il 27/10/2025 |
| misure comunali | TARI | verifica ultimo atto reperito | https://www.comune.moglianoveneto.tv.it/myportal/C_F269/api/content/download?id=67221d17154e98008d8c5b26#page=5 | 01/12/2026 | atto 2024, non attivo nel 2026 |
| esenzione ticket | sportello amministrativo ULSS 2 Treviso Sud | verifica sede locale e orari | https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Treviso-Sud | 01/12/2026 | pagina aggiornata 27/05/2026 |
| associazioni | Associazioni di Quartiere e Frazione | verifica numero e nomi | https://www.comune.moglianoveneto.tv.it/myportal/C_F269/api/content/download?id=69ba8dda112889008d0d245f#page=1 | 01/12/2026 | 9 associazioni citate; recapiti non pubblicati nel comunicato |
| destinatario | protocollo@comunemoglianoveneto.it | verifica recapito generico | https://serviziscolastici.comune.moglianoveneto.tv.it/home/ | 01/12/2026 | verificato |

## Rimozioni

Nessuna.

## Controlli

- `node frontend/scripts/controlla-dati.js --confronta origin/main`: non eseguito con successo; exit 1, `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'`.
- `node frontend/scripts/controlla-dati.js --classifica origin/main`: non eseguito con successo; stesso errore, exit 1.
- `node frontend/scripts/controlla-dati.js`: non eseguito con successo; stesso errore, exit 1.
- Node disponibile: v22.16.0. Il container parte da `/` e non contiene il checkout né il percorso `frontend/scripts/`.
- Tentativo di clone: `git clone --depth 1 https://github.com/appleila12-ai/demo-comuni-ok.git /tmp/demo-comuni-ok` fallito con exit 128: `Could not resolve host: github.com`.
- GitHub Actions sul ramo di questa proposta: nessun run, perché non è stata aperta una PR. L'ultimo run disponibile sul head della PR Veneto #423 (`b72f19543b7bf1cfc3d5602c0797729d86533263`) è il run [46645338268](https://github.com/appleila12-ai/demo-comuni-ok/actions/runs/46645338268), concluso con success; non è un test di questo ramo.
- Anteprima Netlify di questo ramo: non disponibile, nessuna PR aperta. Nessuna verifica visiva UI #270.
- Nessuna scheda applicativa, file protetto, `bonus.ts`, `destinatari.ts`, `demo/index.ts`, anagrafica o script modificato.
- Nessuna email inviata, nessun merge, pubblicazione o deploy.

## Cosa manca

1. Confermare i recapiti sociali sul sito del Comune.
2. Ottenere l'avviso operativo ATS VEN_09 per DGR 1266 e DGR 1421.
3. Ottenere l'avviso locale per il voucher Fattore Famiglia 2026/27.
4. Verificare criteri e tariffe aggiornati per SAD, trasporto sociale, ICD, telesoccorso e integrazione rette.
5. Individuare il Centro Sollievo accessibile ai residenti di Mogliano.
6. Verificare associazioni sportive, ricreative e di volontariato con recapiti aggiornati.
7. Cercare eventuali misure comunali 2026 ulteriori e ricontrollare il TARI.
8. Prima di ogni richiesta agli uffici, consultare l'archivio Drive/Gmail classificato; nessuna richiesta è stata inviata in questa esecuzione.
9. Dopo la liberazione dello slot Veneto, valutare la creazione della scheda e l'inserimento in `demo/index.ts`, poi eseguire `segna-scheda.js --scrivi` nell'ambiente di repository. La scheda dovrà mostrare l'avviso accessibile della issue #270 finché incompleta.

## Stato issue #270

Mogliano Veneto resta **solo anagrafica su main** e il dossier è **parziale**. Non è completo e non è chiuso in attesa di riscontro. Una sezione vuota non viene interpretata come assenza di diritti o servizi.
