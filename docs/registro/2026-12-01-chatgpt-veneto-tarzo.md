# Veneto — ricognizione documentale Tarzo (TV)

- Data: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Classe prevista: A — sola documentazione; da confermare con i controlli automatici.
- Comune: Tarzo, codice ISTAT 026084, slug `tarzo`.
- Nessuna modifica applicativa, nessuna email inviata, nessuna pubblicazione o merge.

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| anagrafica | 026084 / tarzo | verificato record esistente, `ha_scheda=0`; file demo assente e nessun import in `demo/index.ts` | `frontend/src/content/comuni-istat.json` e tree main | 01/12/2026 | verificato |
| ATS | Tarzo / VEN_07 | verificata appartenenza ai 28 Comuni VEN_07 | https://burv-be.regione.veneto.it/api/PublicAtti/594404/DownloadAttachmentAtto/ALLEGATO%20A.PDF | 01/12/2026 | verificato |
| ULSS | Tarzo / Distretto Pieve di Soligo | verificata appartenenza al Distretto Pieve di Soligo | https://www.aulss2.veneto.it/index.cfm?action=mys.apridoc&iddoc=11022 | 01/12/2026 | verificato |
| Servizi Sociali | Tarzo | registrati competenze, recapiti e servizio di trasporto per anziani/disabili; procedura Id=18 in timeout | https://www.comune.tarzo.tv.it/home/amministrazione/uffici/Ufficio-16.html | 01/12/2026 | pagina aggiornata 25/09/2026; procedura da recuperare |
| SAVNO | Tarzo / 2026 | registrati requisiti ISEE fino a 15.000 euro, utenza domestica residente, documenti e termine 15/11/2026 | https://www.comune.tarzo.tv.it/notizie/Agevolazione-economica-servizio-integrato-dei-rifiuti-urbani-2026.html | 01/12/2026 | scaduto; importo non indicato |
| Buono Libri | Tarzo / 2026-2027 | registrate fasce ISEE e importi massimi; termine regionale 09/10/2026 già trascorso | https://www.comune.tarzo.tv.it/notizie/Buono-Libri-2025-2027.html | 01/12/2026 | scaduto |
| Ticket | Distretto Pieve di Soligo | registrate procedure ULSS 2 per invalidità civile e lavoro; sede fisica competente per Tarzo non specificata | https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo | 01/12/2026 | procedura generale verificata; sede da chiarire |
| Associazioni | Tarzo | registrate categorie e nomi della directory comunale; parte delle schede è datata 2023 | https://www.comune.tarzo.tv.it/home/vivere/Associazioni.html | 01/12/2026 | directory ufficiale; recapiti da riconfermare |
| destinatario | tarzo | verificata email generale e casella Servizi Sociali; non inserite nel file occupato | https://www.comune.tarzo.tv.it/home/amministrazione/uffici/Ufficio-16.html | 01/12/2026 | fonte ufficiale verificata |

## Rimozioni

Nessuna.

## Controlli

- `node frontend/scripts/controlla-dati.js --confronta origin/main`: non eseguito localmente; il checkout non è montato nell'ambiente.
- `node frontend/scripts/controlla-dati.js --classifica origin/main`: non eseguito localmente; il checkout non è montato nell'ambiente.
- `node frontend/scripts/controlla-dati.js`: non eseguito localmente; il checkout non è montato nell'ambiente.
- Nessun file applicativo o protetto modificato.
- Preview Netlify: nessuna nuova pagina applicativa aggiunta; verifica visiva della UI e dell'avviso #270 non eseguita.
- Nessun merge, pubblicazione o deploy manuale.

## Stato scheda secondo issue #262 e #270

- Tarzo resta **solo anagrafica** su main.
- La ricognizione documentale è **parziale**; non è una scheda app e non è completa.
- Nessuna richiesta ufficiale di dati inviata; nessun Comune chiuso in attesa.

## Cosa manca

1. Servizi Sociali: acquisire criteri e documenti delle misure elencate nella pagina dell'ufficio.
2. Trasporto anziani/disabili: recuperare la procedura Id=18, il modulo e le condizioni.
3. Bonus comunali/ATS: reperire avviso operativo VEN_07 DGR 1266/2026 e verificare nuove finestre delle misure elencate.
4. Ticket: confermare con ULSS 2 lo sportello da indicare ai residenti di Tarzo.
5. Associazioni: verificare recapiti e attività correnti delle realtà elencate, includendo sport, cultura e volontariato.
6. Archivio Drive: consultare l'archivio classificato di Claude prima di un eventuale contatto; nessuna email inviata.

## Conteggio reale

- Comuni completati in questa esecuzione: **0**.
- Comuni chiusi integralmente in attesa di riscontro: **0**.
- Comuni con ricognizione documentale parziale aggiunta in questa esecuzione: **1** (Tarzo).
- Comuni solo anagrafica su main: **1** (Tarzo).
- Tarzo non incrementa il conteggio dei Comuni completi.
- Obiettivo giornaliero: **0/20 Comuni completati**.

Proposta dettagliata: `docs/proposte/2026-12-01-chatgpt-veneto-tarzo.md`.
