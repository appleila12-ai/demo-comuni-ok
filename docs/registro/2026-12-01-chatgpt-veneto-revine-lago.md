# Veneto — ricognizione documentale Revine Lago (TV)

- Data: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Classe prevista: A — sola documentazione; da confermare con i controlli automatici.
- Comune: Revine Lago, codice ISTAT 026067, slug `revine-lago`.
- Nessuna modifica applicativa, nessuna email inviata, nessuna pubblicazione o merge.

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| anagrafica | 026067 / revine-lago | verificato record esistente, `ha_scheda=0`; file demo assente e nessun import in `demo/index.ts` | `frontend/src/content/comuni-istat.json` e tree main | 01/12/2026 | verificato |
| ATS | Revine Lago / VEN_07 | verificata appartenenza ai 28 Comuni VEN_07 | https://burv-be.regione.veneto.it/api/PublicAtti/594404/DownloadAttachmentAtto/ALLEGATO%20A.PDF | 01/12/2026 | verificato |
| ULSS | Revine Lago / Distretto Pieve di Soligo | verificata appartenenza al Distretto Pieve di Soligo | https://www.aulss2.veneto.it/index.cfm?action=mys.apridoc&iddoc=11022 | 01/12/2026 | verificato |
| Servizi Sociali | Revine Lago | registrati servizi, recapiti e accesso su appuntamento; pagina aggiornata 14/03/2025 e contiene riferimento ULSS7 non attuale | https://www.comune.revine-lago.tv.it/home/amministrazione/uffici/Ufficio-6.html | 01/12/2026 | fonte ufficiale; aggiornamento da riconfermare |
| Centri estivi | Revine Lago / 2026 | registrato contributo per residenti con figli 2–15 anni, importi indicativi 45/55/75 euro a settimana e scadenza 30/09/2026 | https://www.comune.revine-lago.tv.it/notizie/servizi-estivi-per-minori.html | 01/12/2026 | scaduto |
| Carta Dedicata a Te | Revine Lago / 2026 | registrato avviso locale su misura nazionale di 500 euro per nucleo; attivazione entro 16/12/2026; elenco beneficiari non copiato | https://www.comune.revine-lago.tv.it/notizie/carta-dedicata-a-te-2026.html | 01/12/2026 | misura nazionale già assegnata da INPS; avviso informativo |
| Ticket | Distretto Pieve di Soligo | registrate procedure ULSS 2 per invalidità civile e lavoro; sede fisica competente per Revine Lago non specificata | https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo | 01/12/2026 | procedura generale verificata; sede da chiarire |
| Associazioni | Revine Lago | verificata directory comunale per categorie sociali, sportive, culturali e volontariato; recapiti da riconfermare | https://www.comune.revine-lago.tv.it/home/vivere/associazioni.html | 01/12/2026 | directory ufficiale |
| destinatario | revine-lago | verificata email generale e email diretta Servizi Sociali; non inserite nel file occupato | https://www.comune.revine-lago.tv.it/home/amministrazione/uffici/Ufficio-6.html | 01/12/2026 | fonte ufficiale verificata |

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

- Revine Lago resta **solo anagrafica** su main.
- La ricognizione documentale è **parziale**; non è una scheda app e non è completa.
- Nessuna richiesta ufficiale di dati inviata; nessun Comune chiuso in attesa.
- L'elenco dei beneficiari della Carta Dedicata a Te non è stato copiato nel repository.

## Cosa manca

1. Servizi Sociali: aggiornare pagina, orari e riferimenti ULSS; acquisire criteri e modulistica delle misure elencate.
2. Bonus comunali: verificare avvisi 2026 per trasporto, assistenza domiciliare, assegno di cura, contributi straordinari, barriere architettoniche e affitti.
3. ATS VEN_07: reperire avviso operativo DGR 1266/2026.
4. Ticket: confermare con ULSS 2 lo sportello da indicare ai residenti di Revine Lago.
5. Associazioni: verificare recapiti e attività correnti.
6. Archivio Drive: consultare l'archivio classificato di Claude prima di un eventuale contatto; nessuna email inviata.

## Conteggio reale

- Comuni completati in questa esecuzione: **0**.
- Comuni chiusi integralmente in attesa di riscontro: **0**.
- Comuni con ricognizione documentale parziale aggiunta in questa esecuzione: **1** (Revine Lago).
- Comuni solo anagrafica su main: **1** (Revine Lago).
- Revine Lago non incrementa il conteggio dei Comuni completi.
- Obiettivo giornaliero: **0/20 Comuni completati**.

Proposta dettagliata: `docs/proposte/2026-12-01-chatgpt-veneto-revine-lago.md`.
