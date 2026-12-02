# Registro — Vicenza, verifica documentale 02/12/2026

**Ramo:** `dati/2026-12-02-chatgpt-veneto-vicenza`  
**Base:** `main`  
**Stato:** PARZIALE  
**PR:** non aperta; non aggiunta una nuova PR in presenza di nove PR aperte nel repository.

## Avanzamento verificabile

- Letti workflow, AGENTS, indice archivi, assegnazioni, autorizzazioni, issue #262, #267 e #270.
- Controllate le PR aperte e i file modificati. Evitati `destinatari.ts` (PR #423), `bonus.ts` (PR aperte, inclusa #438) e i file UI occupati.
- Verificata la scheda `vicenza.ts` su main: esiste, è importata dal registro demo ed è marcata `daVerificare: true`, `dimostrativo: true`.
- Verificato il record anagrafico nazionale `024116` su `main`: Vicenza, provincia VI, Veneto, slug `vicenza`, `ha_scheda=1`. Il flag non equivale a completezza.
- Conteggio ricalcolato sul JSON `main`: 7.857 record/codici/slug univoci; 424 flag `ha_scheda=1`, 7.433 flag `0`. Ultimo confronto SITUAS 18/11/2026 già verificato e registrato su #267 il 1/12: 7.894 codici ufficiali contro 7.857 app; 37 mancanti (12 Piemonte, 25 Trentino-Alto Adige), 0 extra. Il totale SITUAS non è stato ricalcolato oggi perché il file export non è stato trovato nella Library.
- Verificato che `destinatari.ts` su main contiene già il destinatario Servizi Sociali. Il commento in `vicenza.ts` che lo indica come mancante è obsoleto.
- Nuove evidenze istituzionali registrate nella proposta: tre CSST, ATS VEN_06 (35 Comuni), Progetto di Vita, ICD, centri diurni, trasporto sociale, sostegno economico comunale, integrazione rette, barriere architettoniche, ingresso piscine, procedura ULSS 8 e associazioni partecipanti a VicenzAbility.
- Nuove evidenze regionali: DGR 1266/2026 (riparto ATS VEN_06 €260.668,37), DGR 1421/2026 (38 quote ATS VEN_06, €19.000 complessivi) e DGR 830/2026 (Fattore Famiglia 0–3 anni, ciclo 2026/2027; massimale regionale €4.638.622,07, modalità e importi individuali demandati al Direttore). Per tutte manca l'avviso operativo locale; non sono state presentate come domande aperte.
- Il precedente voucher Fattore Famiglia 2025/2026 risulta chiuso nell'Albo comunale, con termine 15/05/2026; non sono stati trasferiti i suoi requisiti e importi al nuovo ciclo.
- Verificato che la pagina comunale “Famiglie fragili” riguarda l'annualità 2025 ed è chiusa.
- Verificato il contributo comunale a integrazione del reddito: servizio attivo, domanda presso CSST, ISEE e graduatoria; determina 3199/2026 conferma una modifica regolamentare del 26/05/2026 che deve ancora essere recuperata.
- Creati due documenti nuovi su questo ramo: proposta e registro. Nessun dato applicativo modificato.
- Verificati su Gmail i thread già inviati: Comune di Vicenza (16/11, 17/11, 24/11), URP ULSS 8 (28/10) e UILDM Vicenza (28/10). Tutti i messaggi sono SENT; nessuna risposta. Le singole richieste sono in attesa di riscontro documentato; Vicenza non è chiusa integralmente in attesa.
- Ricerca Library del documento di passaggio ISTAT/ambiti e dell'archivio classificato: nessun file specifico restituito. Nessuna azione Google Drive esposta in questa esecuzione; non si presume che l'archivio non esista e non si inviano richieste duplicate.

## Ultimi 10 commit di main letti (HEAD incluso)

| Riferimento | Messaggio | File interessati |
|---|---|---|
| `98a3ae4` (#433) | Desenzano: contributo trasporto scolastico disabilità 2026 | `docs/registro/claude-2026-12-01-desenzano-trasporto.md`, `frontend/src/lib/bonus.ts` |
| `203230c` (#427) | Monza: fonte ufficiale FNA 2026/27 | `docs/registro/claude-2026-11-30-monza-fonte-fna.md`, `frontend/src/lib/bonus.ts` |
| `a5fa97f` (#428) | Lirio in Ambito Voghera | `docs/registro/claude-2026-11-30-lirio-ambito.md` |
| `f8f15cf` (#432) | Semplificazione percorsi e promemoria personale | 19 file UI/config/contenuti e registri, tra cui `frontend/app/esenzione-ticket.tsx`, `frontend/app/ausili.tsx`, `frontend/src/components/CasellaRicerca.tsx` |
| `2010d87` (#430) | Nuovi LEA 2026 | 13 file, tra cui `frontend/app/esenzione-ticket.tsx`, `frontend/src/components/EsenzioneAsl.tsx`, `frontend/src/lib/lea2026.ts` |
| `cf98430` (#426) | Bozze mail per dati mancanti — Regioni ChatGPT | due documenti in `docs/proposte` e `docs/registro` |
| `3a6b573` (#425) | Bozze mail per dati mancanti — Regioni Claude | due documenti in `docs/proposte` e `docs/registro` |
| `a1e6677` (#417) | Veneto: Conegliano, Susegana e Vittorio Veneto | otto documenti in `docs/proposte` e `docs/registro` |
| `cd8bec8` (#416) | Monza FNA: date non confermate | `docs/registro/claude-2026-11-27-monza-date-non-confermate.md`, `frontend/src/lib/bonus.ts` |
| `0fffeef` (#409) | Imperia: referente Servizi Sociali | `docs/registro/claude-2026-11-25-imperia-referente.md`, `frontend/src/config/comuni/demo/imperia.ts` |

I commit sono stati risolti con `main`, `main~1` ... `main~9` e letti tramite GitHub. Le modifiche a `bonus.ts` e alle pagine/componenti LEA sono state lasciate intatte; il lotto Vicenza ha aggiunto solo i propri due documenti.

## Conteggi reali di questa esecuzione

| Stato | Comuni |
|---|---:|
| Completati | 0 |
| Chiusi in attesa di riscontro | 0 |
| Parziali | 1 (Vicenza) |
| Solo anagrafica verificata in questa esecuzione | 1 (Vicenza) |

**Obiettivo giornaliero:** 0/20 Comuni completati. La verifica anagrafica e documentale di Vicenza non è un completamento.

- Confronto del ramo Vicenza con main dopo gli aggiornamenti: 12 ahead / 0 behind; i soli file modificati sono i due documenti di proposta e registro.

## Controlli e impedimenti

- `node frontend/scripts/controlla-dati.js --confronta origin/main`: non eseguibile; runtime in `/`, errore `MODULE_NOT_FOUND: /frontend/scripts/controlla-dati.js`.
- `node frontend/scripts/controlla-dati.js --classifica origin/main`: stesso errore.
- `node frontend/scripts/controlla-dati.js`: stesso errore.
- Nessun CI associato a questo ramo, perché non è stata aperta una PR.
- PR Veneto #423: ancora open/draft; confronto aggiornato `main...dati/2026-11-29-chatgpt-veneto-misure-vittorio` = 295 ahead / 3 behind. Deploy Netlify preview `6b0fd88b9c07fe2cbcddd51e` (02/12/2026 08:36 UTC) in errore con messaggio esatto `Failed during stage 'building site': Build script returned non-zero exit code: 2`. Il browser non apre l'URL preview; nessuna verifica visiva #270.
- Nessuna anteprima Netlify per questo ramo; nessuna verifica visuale dell'avviso UI #270.
- Nessuna **nuova** email inviata in questa esecuzione. Le richieste pregresse al Comune, a ULSS 8 e a UILDM sono documentate come SENT e restano in attesa di risposta; nessun Comune è chiuso integralmente in attesa.
- Nessuna pubblicazione, merge o deploy.

## Richieste in attesa

- Comune di Vicenza: informazioni su contributi comunali, misure ATS VEN_06 e recapiti; richieste già inviate, non duplicare.
- ULSS 8 Berica: sede e procedura visita invalidità civile/Legge 104; richiesta già inviata, non duplicare.
- UILDM Vicenza: conferma per inserimento associazione; richiesta già inviata, non duplicare.

## Prossimo passo

Recuperare la Delibera C.C. 51/2026 e la procedura locale ATS VEN_06 per le DGR 1266/2026, 1421/2026 e 830/2026; quindi preparare una modifica chirurgica a `vicenza.ts` quando disponibile uno strumento che non richieda la riscrittura integrale del file. La scheda resta PARZIALE fino alla verifica dei requisiti mancanti, dei recapiti associativi, delle esenzioni ULSS per invalidità civile e dell'avviso UI visibile.
