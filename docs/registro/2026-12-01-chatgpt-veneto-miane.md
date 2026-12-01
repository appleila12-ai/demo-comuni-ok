# Registro — Miane (TV)

- Data: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / [PR #423](https://github.com/appleila12-ai/demo-comuni-ok/pull/423)
- Comune: Miane, ISTAT 026042, slug `miane`
- Stato: **ricognizione documentale parziale**; `ha_scheda=0`, file demo e import assenti su `main`.
- Classe: A — sola documentazione.
- Nessuna modifica applicativa, email, merge o pubblicazione.

## Esito

- Servizi Sociali: recapiti e orario verificati; pagina elenca assistenza domiciliare, anziani, minori, non autosufficienza, contributi disagio/affitto, pasti e trasporto.
- Agevolazione rifiuti 2026: ISEE 9.796–15.000, utenza domestica residente, domanda tramite CAF entro 15/11; importo non specificato; scaduta.
- Buono Libri 2026/27: domanda 14/09–09/10, chiusa.
- Buono Scuola 2025/26: domanda 08/06–30/06, chiusa; sostegno anche per attività didattica di supporto a studenti con disabilità L.104.
- Voucher prima infanzia annualità 2025: 900–1.500 euro, ISEE ordinario/corrente fino a 22.000 euro; domande 01/04–15/05/2026, chiuse.
- Soggiorni climatici 2026: termine 19/07, trascorso.
- Ticket: procedure ULSS 2 C01/C02 e L01–L04 riutilizzate; sede non attribuita.
- Destinatario ordinario candidato: protocollo@comune.miane.tv.it.
- Nessuna richiesta inviata; non usare «CHIUSO – IN ATTESA DI RISCONTRO».

## Fonti controllate il 01/12/2026

- https://www.comune.miane.tv.it/home/amministrazione/uffici/Ufficio-6.html
- https://www.comune.miane.tv.it/notizie/Agevolazioni-economiche-servizio-integrato-dei-rifiuti-urbani.1.html
- https://www.comune.miane.tv.it/notizie/REGIONE-DEL-VENETO---BUONI-LIBRI---ANNO-SCOLASTICO-FORMATIVO-2024-2027.html
- https://www.comune.miane.tv.it/notizie/CONTRIBUTO-REGIONALE-BUONO-SCUOLA-ANNO-SCOLASTICO-FORMATIVO-2025-2026-DGR409-DEL-19-05-2026.html
- https://www.comune.miane.tv.it/notizie/Soggiorni-climatici-2026.html
- https://www.comune.miane.tv.it/home/amministrazione/uffici.html
- Regione Veneto, DGR 1241/2026: https://bur.regione.veneto.it/BurvServices/pubblica/DettaglioDgr.aspx?id=595159
- Gazzetta Ufficiale n. 227/2026: https://www.gazzettaufficiale.it/eli/gu/2026/09/30/227/SG/html
- Ministero della Salute, LEA e allegati: https://www.salute.gov.it/new/it/tema/livelli-essenziali-di-assistenza/il-dpcm-e-gli-allegati/
- Attuazione nazionale su main: `docs/registro/2026-11-30-claude-lea-2026.md`, `docs/registro/2026-11-30-collaudo-lea-2026.md`, `frontend/src/lib/lea2026.ts`.

## Cosa manca

- Albo e avvisi ATS aggiornati; regolamenti e moduli per i contributi elencati; associazioni; ICD/ticket.
- Per i LEA 2026, il diritto nazionale e il recepimento Veneto sono documentati e già presenti nel codice su `main`; resta da verificare la procedura concreta ULSS 2 per Miane (sportello, documenti, modalità e contatti).
- Verifica visiva dell'avviso UI #270; scheda comunale ancora parziale.

## Controlli

- `controlla-dati.js --confronta origin/main`: non eseguibile localmente. Tentativo reale con Node v22.16.0 dalla directory `/`: `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'` (exit 1), checkout assente.
- Controllo su GitHub: [run 46627450950](https://github.com/appleila12-ai/demo-comuni-ok/actions/runs/46627450950) — success; rapporto `--max 25`, confronto e classificazione eseguiti nel job. Il run è precedente agli ultimi aggiornamenti di registro.
- Anteprima Netlify: preview precedente ready sul commit `c5fa51d`, ma non verificata a vista; deploy documentali annullati per assenza di contenuto applicativo nuovo.

## Mail da inviare (bozze)

Nessuna bozza predisposta; nessuna richiesta ufficiale inviata e nessuna email inviata.
