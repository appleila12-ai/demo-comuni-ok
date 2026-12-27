# Veneto — Santa Lucia di Piave, prima ricognizione comunale

- Data: 30/11/2026
- Autore: ChatGPT
- Ramo / PR: dati/2026-11-29-chatgpt-veneto-misure-vittorio / #423 (draft)
- Classe prevista: A — sola documentazione in `docs/`; da confermare dalla CI.
- Comune: Santa Lucia di Piave (TV), ATS VEN_07
- Codice ISTAT: 026075; slug: `santa-lucia-di-piave`
- Stato app: solo anagrafica (`ha_scheda=0)); nessun file dedicato/import.

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| anagrafica ISTAT | 026075 / santa-lucia-di-piave | verifica, nessuna modifica | `frontend/src/content/comuni-istat.json` | 30/11/2026 | presente, ha_scheda=0 |
| servizi sociali | Assistenza Sociale | verifica competenze e recapiti | https://www.comune.santaluciadipiave.tv.it/it/unita_organizzative/assistenza-sociale | 30/11/2026 | pagina aggiornata 16/12/2025; recapiti non riconfermati nel 2026 |
| bonus comunale | Bonus rifiuti 2026 | verifica soglia e procedura | https://www.comune.santaluciadipiave.tv.it/it/news/149808/bonus-rifiuti-2026-agevolazione-sulla-bolletta-per-le-utenze-con-isee-tra-9-796-e-15-000 | 30/11/2026 | scaduto 15/11/2026; importo non indicato |
| borsa di studio | Andrea Cadel 2025/2026 | verifica avviso e proroga | https://comune.santaluciadipiave.tv.it/it/news/proroga-scadenza-borsa-di-studio-andrea-cadel | 30/11/2026 | scaduta 30/11/2026 ore 12:30; importo da chiarire sul PDF |
| attività inclusive | INSPIREnext | verifica progetto sportivo | https://www.comune.santaluciadipiave.tv.it/it/news/149804/percorsi-sportivi-per-bambini-e-ragazzi-con-diverse-abilita | 30/11/2026 | edizione conclusa 20/06/2026 |
| associazioni | Albo comunale | verifica pagina e procedure | https://www.comune.santaluciadipiave.tv.it/it/topics/associazioni | 30/11/2026 | procedure presenti; elenco nominativo aggiornato non trovato |
| ATS | VEN_07 | riuso mappatura e misure regionali | registro condiviso PR #423 e DGR 1266/2026 | 30/11/2026 | Santa Lucia è il Comune n. 22 dei 28; quota ATS 174.316,93 euro, non individuale |
| ticket | ULSS 2 | riuso procedure condivise | https://www.aulss2.veneto.it/Casa-della-Comunita-di-Conegliano | 30/11/2026 | Comune afferente alla Casa della Comunità; sportello non attestato per tutte le esenzioni |
| destinatario | Segreteria e Protocollo | verifica recapiti generali | https://www.comune.santaluciadipiave.tv.it/it/unita_organizzative/segreteria-e-protocollo | 30/11/2026 | email e PEC pubblicate |

Proposta documentale completa:
`docs/proposte/2026-11-30-chatgpt-veneto-santa-lucia-di-piave.md`.

## Rimozioni

Nessuna.

## Controlli

- `node frontend/scripts/controlla-dati.js --confronta origin/main`: da eseguire sulla PR tramite GitHub Actions.
- `node frontend/scripts/controlla-dati.js --classifica origin/main`: da eseguire sulla PR tramite GitHub Actions.
- `node frontend/scripts/controlla-dati.js`: non eseguito localmente; il checkout non è montato nel container.
- Anteprima Netlify: non necessaria per la sola documentazione. L'anteprima applicativa esistente della PR #423 resta basata sul commit di codice `fb8d78e`; le pagine comunali non sono accessibili al browser e la verifica visiva dell'avviso #270 resta aperta.

## Cosa manca

1. Acquisire gli allegati del bonus rifiuti 2026 e chiarire importo/percentuale: i link ufficiali restituiscono «Cache miss» al lettore.
2. Acquisire il PDF della borsa Andrea Cadel e chiarire l'importo unitario; la scadenza prorogata è già trascorsa.
3. Ottenere l'elenco ufficiale aggiornato delle associazioni e dei volontari iscritti.
4. Riconfermare nel 2026 i recapiti dell'ufficio Servizi Sociali, distinguendo il contatto generale dai numeri usati per il voucher 2025.
5. Verificare tutte le categorie e le modalità di esenzione ticket ULSS 2, senza attribuire al PUA/CUP una competenza non documentata.
6. Verificare eventuali ulteriori avvisi comunali e l'avviso operativo ATS VEN_07 per DGR 1266/2026.
7. Creare il file Comune, registrarlo in `frontend/src/config/comuni/demo/index.ts` ed eseguire `node frontend/scripts/segna-scheda.js --scrivi` solo dopo aver completato i requisiti e aver risolto i conflitti sui file condivisi.

## Conteggio reale

- Comuni completati in questa esecuzione: 0.
- Comuni chiusi in attesa di riscontro: 0.
- Santa Lucia di Piave: solo anagrafica, invariato.
- Nessuna email inviata; nessuna modifica applicativa; nessuna pubblicazione, merge o deploy manuale.
