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
- Ticket: procedure ULSS 2 C01/C02 e L01–L04 riutilizzate; DGR Veneto 1241/2026 e nuovi LEA in vigore dal 30/10/2026. La pagina generale Esenzione ticket su main mostra l'informazione LEA nazionale e la nota regionale Veneto anche per Comuni senza scheda ticket locale; procedura ULSS 2 specifica per Miane ancora da verificare.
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

- Tentativi locali con Node v22.16.0 dalla directory `/`: `node frontend/scripts/controlla-dati.js --confronta origin/main`, `--classifica origin/main` e senza opzioni. Tutti e tre falliscono con `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'` (exit 1), perché il checkout non è presente nel container.
- Controllo su GitHub: [run 46629241072](https://github.com/appleila12-ai/demo-comuni-ok/actions/runs/46629241072) — success. Il job ha eseguito il rapporto completo e il confronto con il ramo di destinazione. **Non** contiene uno step `--classifica`; la classificazione è stata solo tentata localmente ed è fallita per l'assenza del checkout.
- Anteprima Netlify: deploy documentale [6b0ea3c2c5c654f27badf57a](https://app.netlify.com/sites/769d1855-67d1-4812-935e-f7a53992b0cb/deploys/6b0ea3c2c5c654f27badf57a) annullato per assenza di contenuto applicativo nuovo; preview precedente ready sul commit `c5fa51d`, ma non verificata a vista.

## Mail da inviare (bozze)

Nessuna bozza predisposta; nessuna richiesta ufficiale inviata e nessuna email inviata.


## Aggiornamento verificabile — 01/12/2026, ULSS 2 ticket C01/C02

Nuova verifica istituzionale che chiude una lacuna documentale della proposta Miane:

- ULSS 2 conferma la procedura C01/C02 per invalidità civile al 100%: verbale medico-legale, domanda online con SPID/CIE oppure presso gli sportelli amministrativi distrettuali; il medico prescrittore deve riportare il codice sull'impegnativa al momento della prescrizione.
- Per il Distretto Pieve di Soligo sono pubblicati tre sportelli amministrativi (Farra di Soligo, Conegliano, Vittorio Veneto), con recapiti, orari e modalità di accesso. La pagina non assegna Miane a una singola sede: non viene inventata un'assegnazione locale.
- La procedura specifica L01–L04 non è stata estesa né dichiarata verificata con questo addendum.

Fonti (consultate 01/12/2026):
- https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-civile — aggiornamento ULSS 2 03/02/2026.
- https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo — aggiornamento ULSS 2 20/03/2026.

Stato Comune: **parziale**; nessuna richiesta ufficiale inviata; non applicabile “CHIUSO – IN ATTESA DI RISCONTRO”; nessuna modifica applicativa o pubblicazione. Restano da verificare la sede effettivamente utilizzabile per Miane, le altre lacune indicate nella proposta e l'avviso visibile #270.


### Integrazione ticket — L01–L04, 01/12/2026

Verificata anche la procedura ULSS 2 per invalidità/infortunio sul lavoro: L01 80–100%, L02 67–79%, L03 1–66%; L04 temporanea per il periodo dell'infortunio/malattia professionale, con certificato INAIL da presentare al medico che inserisce “INAIL” nell'impegnativa. Per L01–L03 la domanda della tessera con esenzione è online SPID/CIE o presso gli sportelli amministrativi distrettuali; per l'accesso di persona occorrono certificato della commissione INAIL e documento d'identità. La pagina non identifica lo sportello specifico per Miane.

Fonte ULSS 2, consultata 01/12/2026, ultimo aggiornamento 03/02/2026: https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-e-infortunio-sul-lavoro

Stato Miane invariato: **parziale**. Ticket C01/C02 e L01–L04 ora documentati a livello aziendale/distretto; resta non attribuita una sede esclusiva per Miane. Nessuna modifica applicativa, richiesta o pubblicazione.


## Aggiornamento verificabile — 01/12/2026, Carta Dedicata a Te 2026–2027

Nuova misura individuata nell'avviso del Comune di Miane pubblicato il 10/11/2026 e verificata con le istruzioni INPS:

- L'avviso comunale pubblica la lista dei beneficiari comunicata da INPS; per la verifica il cittadino confronta il proprio numero di protocollo DSU/ISEE con quello riportato nell'elenco. Gli identificativi non vengono copiati nel repository.
- L'INPS stabilisce l'individuazione automatica dei nuclei (nessuna domanda), ISEE ordinario valido fino a €15.000 e iscrizione anagrafica di tutti i componenti; il Messaggio 2906/2026 dettaglia le esclusioni.
- Importo: €500 per l'annualità 2026 e seconda quota di €500 prevista dal 2027, con accredito da aprile 2027. Per la quota 2026 è necessario almeno un acquisto entro il **16/12/2026**.
- La misura riguarda beni alimentari di prima necessità, non è specifica per la disabilità. La scheda Miane resta parziale.

Fonti consultate il 01/12/2026:
- Comune di Miane: https://www.comune.miane.tv.it/notizie/CARTA-DEDICATA-A-TE1.html
- INPS: https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.09.carta-dedicata-a-te-modalit-operative-per-il-2026-2027.html
- INPS, Messaggio 2906/2026: https://www.inps.it/content/dam/inps-site/it/scorporati/circolari-e-messaggi/2026/09/Circolare_15373/Allegati/17987_Messaggio-numero-2906-del-22-09-2026.pdf

Nessuna modifica a bonus.ts o alla scheda comunale, nessuna email, merge o pubblicazione. Il file bonus.ts resta occupato da PR aperte; l'aggiornamento è soltanto documentale.
