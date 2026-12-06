# Anagrafica nazionale — confronto numerico ISTAT e archivio Comuni

- Data: 30/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Classe prevista: A — verifica documentale; nessuna modifica all'anagrafica.
- Fonte ISTAT: https://www.istat.it/classificazione/codici-dei-comuni-delle-province-e-delle-regioni/
- File app controllato: `frontend/src/content/comuni-istat.json` su `main`, blob `a8f5a455605b6e641cd83c80b730d97a389e232f`.

## Totale nazionale

La pagina ISTAT «Codici delle unità amministrative» dichiara aggiornamento al 21/02/2026 e un totale di **7.894 Comuni** dal 21/02/2026, a seguito della fusione che ha istituito Castegnero Nanto. Consultazione: 30/11/2026.

Il JSON applicativo su `main` contiene:
- **7.857 record**;
- **7.857 codici ISTAT univoci**;
- **0 duplicati**;
- **424** record con `ha_scheda=1`;
- **7.433** record con `ha_scheda=0`.

Differenza numerica rispetto al totale ISTAT: **37 Comuni**. In questo passaggio non è stato riacquisito il file XLSX ISTAT né ripetuto il confronto codice-per-codice: non viene quindi dichiarato l'elenco dei 37 codici mancanti né la loro ripartizione territoriale.

## Regioni assegnate a ChatGPT

Conteggio dei record già presenti nel JSON applicativo su `main`, filtrati per le sette Regioni assegnate. Il conteggio misura ciò che è presente nell'archivio attuale, non il totale ISTAT regionale.

| Regione | Record presenti | `ha_scheda=1` | `ha_scheda=0` |
|---|---:|---:|---:|
| Lombardia | 1.501 | 56 | 1.445 |
| Piemonte | 1.168 | 22 | 1.146 |
| Veneto | 559 | 21 | 538 |
| Trentino-Alto Adige | 257 | 4 | 253 |
| Friuli-Venezia Giulia | 215 | 10 | 205 |
| Puglia | 257 | 29 | 228 |
| Valle d'Aosta | 74 | 1 | 73 |
| **Totale assegnato** | **4.031** | **143** | **3.888** |

## Interpretazione obbligatoria

- `ha_scheda=1` indica la presenza di una scheda, **non** che la scheda sia completa.
- `ha_scheda=0` indica che non è marcata una scheda, ma non dimostra l'assenza di diritti nazionali o regionali.
- Non è possibile ricavare dal JSON i totali nazionali di schede complete, parziali o chiuse in attesa di riscontro.
- La distinzione completa/parziale/informazioni richieste ma non fornite resta quella delle issue #262 e #270; l'avviso visibile in UI deve essere controllato, non basta il flag tecnico.

## Conteggio di questo lotto #423

- Comuni completi: **0**.
- Schede parziali: **4** — Belluno, Conegliano, Vittorio Veneto, Treviso.
- Solo anagrafica: **7** — Susegana, San Vendemiano, Pieve di Soligo, Godega di Sant'Urbano, Farra di Soligo, Santa Lucia di Piave, Codognè.
- Comuni chiusi integralmente in attesa di riscontro: **0**.
- Quesiti specifici inviati con prova Gmail e senza risposta: **3 Comuni** (Belluno, Conegliano, Susegana); lo stato riguarda solo i quesiti documentati.
- Obiettivo giornaliero: **0/20 Comuni completati**.

## Prossimi passi

1. Recuperare un export ISTAT/SITUAS leggibile e ripetere il confronto codice-per-codice per identificare esattamente i 37 codici.
2. Verificare la copertura anagrafica per ciascuna delle sette Regioni rispetto ai totali ISTAT regionali, prima di preparare l'importazione.
3. Preparare lotti di soli codici mancanti, deduplicati per codice ISTAT; non modificare fusioni o soppressioni senza fonte ufficiale.
4. Separare presenza anagrafica, scheda parziale, completa e attesa limitata a richieste realmente inviate.
5. Verificare visivamente l'avviso UI #270 prima di certificare la completezza.

Nessuna modifica a `comuni-istat.json`, nessuna email, nessun merge o deploy.

 
## Verifica codice-per-codice ISTAT/SITUAS — Veneto (01/12/2026)

- Fonte di lavoro: esportazione JSON SITUAS ISTAT con **Data Indagine 18/11/2026**, archiviata nella Library; la pagina ufficiale ISTAT rinvia al report SITUAS per l'elenco corrente delle unità territoriali: https://www.istat.it/classificazione/codici-dei-comuni-delle-province-e-delle-regioni/ (pagina consultata il 01/12/2026; riporta 7.894 Comuni dal 21/02/2026).
- Conteggio sull'esportazione SITUAS: **7.894** occorrenze del campo PRO_COM_T a sei cifre. Il conteggio è coerente con il totale pubblicato da ISTAT; la verifica di unicità nazionale e il confronto con l'app per tutte le Regioni restano da eseguire.
- Per **Veneto** sono state isolate tutte le righe con DEN_REG = Veneto: **559 codici ISTAT, 559 univoci**.
- Confronto con frontend/src/content/comuni-istat.json su main (blob a8f5a455605b6e641cd83c80b730d97a389e232f): **559 record veneti, 559 codici univoci; 0 codici ISTAT mancanti e 0 codici extra** rispetto all'esportazione SITUAS.
- Tra i 559 record veneti dell'app: **21** hanno ha_scheda=1, **538** hanno ha_scheda=0. Il flag indica solo la presenza della scheda e non certifica la completezza dei cinque requisiti della issue #270.

### Impatto sui conteggi nazionali

- Totale ISTAT pubblicato: **7.894**.
- Record app su main: **7.857**, tutti con codice univoco secondo il controllo già registrato il 30/11.
- Differenza numerica: **37**; non è ancora possibile chiamarli tutti «Comuni mancanti», perché il confronto codice-per-codice nazionale e la ricerca di eventuali codici extra/soppressi non sono conclusi.
- La copertura anagrafica del Veneto è invece **verificata al 100%: 559/559**. La differenza nazionale di 37 non deriva dal Veneto.
- La tabella di assegnazione del 11/11 attribuisce a ChatGPT **4.041** Comuni; il conteggio dell'attuale JSON app nelle sette Regioni assegnate è **4.031**. Scarto **10** da localizzare nel confronto delle altre sei Regioni; non assumere che sia un elenco di dieci Comuni mancanti.
- Schede complete/parziali nazionali: **non ricavabili** dal solo ha_scheda. Per il lotto PR #423 restano 4 schede parziali (Belluno, Conegliano, Vittorio Veneto, Treviso), 0 complete e 0 Comuni interamente chiusi in attesa di riscontro; i 3 quesiti con invio Gmail documentato restano limitati a Belluno, Conegliano e Susegana.

### Prossimo passo

1. Ripetere il confronto codice-per-codice per Lombardia, Piemonte, Trentino-Alto Adige, Friuli-Venezia Giulia, Puglia e Valle d'Aosta, mantenendo distinti codici mancanti, codici extra e fusioni/soppressioni.
2. Dopo il confronto delle sette Regioni, completare il confronto nazionale delle restanti Regioni con Claude, senza toccare le sue assegnazioni.
3. Non modificare a mano comuni-istat.json: l'INDICE-ARCHIVI lo vieta. Prima di un'importazione serve individuare il flusso/script previsto e mantenere la deduplicazione per codice ISTAT.

Nessuna modifica applicativa, nessuna email, nessun merge o deploy. La verifica anagrafica non incrementa il conteggio dei Comuni completi.


## Verifica codice-per-codice ISTAT/SITUAS — Lombardia (01/12/2026)

- Esportazione di riferimento: SITUAS ISTAT, Data Indagine 18/11/2026, stessa estrazione usata per il controllo Veneto; pagina istituzionale: https://www.istat.it/classificazione/codici-dei-comuni-delle-province-e-delle-regioni/ (consultata il 01/12/2026).
- Righe con DEN_REG = Lombardia: **1.501 codici ISTAT, 1.501 univoci**.
- Confronto con frontend/src/content/comuni-istat.json su main (blob a8f5a455605b6e641cd83c80b730d97a389e232f): **1.501 codici app univoci; 0 codici ISTAT mancanti; 0 codici extra**.
- Flag app Lombardia: **56** ha_scheda=1 e **1.445** ha_scheda=0. Anche qui il flag segnala soltanto la presenza di una scheda, non la sua completezza.

### Stato aggiornato delle Regioni già confrontate

| Regione | ISTAT/SITUAS | App main | Mancanti | Extra | ha_scheda=1 |
|---|---:|---:|---:|---:|---:|
| Lombardia | 1.501 | 1.501 | 0 | 0 | 56 |
| Veneto | 559 | 559 | 0 | 0 | 21 |
| **Totale verificato** | **2.060** | **2.060** | **0** | **0** | **77** |

La differenza numerica nazionale di 37 e lo scarto di 10 rispetto alle assegnazioni restano da localizzare: non riguardano né Lombardia né Veneto. Prossimo confronto per codice: Piemonte, poi Trentino-Alto Adige, Friuli-Venezia Giulia, Puglia e Valle d'Aosta.

Nessuna modifica all'anagrafica applicativa, nessuna email, nessun merge o deploy. Le 77 schede indicate da ha_scheda=1 non sono automaticamente 77 schede complete.


## Verifica codice-per-codice ISTAT/SITUAS — Piemonte e Puglia (01/12/2026)

- Fonte: esportazione SITUAS ISTAT, Data Indagine 18/11/2026; pagina ufficiale https://www.istat.it/classificazione/codici-dei-comuni-delle-province-e-delle-regioni/ (consultata il 01/12/2026).
- **Piemonte:** 1.180 codici ISTAT univoci contro 1.168 record app su main; **12 codici mancanti**, nessun codice extra. I 12 record dell'esportazione appartengono tutti alla provincia di Asti (codice provinciale 005):
  - 005010 — Bruno
  - 005013 — Calamandrana
  - 005027 — Castelletto Molina
  - 005029 — Castelnuovo Belbo
  - 005048 — Cortiglione
  - 005054 — Fontanile
  - 005058 — Incisa Scapaccino
  - 005061 — Maranzana
  - 005065 — Mombaruzzo
  - 005080 — Nizza Monferrato
  - 005088 — Quaranti
  - 005111 — Vaglio Serra
- **Puglia:** 257 codici ISTAT univoci contro 257 record app; **0 mancanti e 0 extra**.
- Flag di presenza scheda nell'app: Piemonte 22; Puglia 29. Non sono conteggi di schede complete.

### Stato delle Regioni assegnate già confrontate

| Regione | ISTAT/SITUAS | App main | Mancanti | Extra | ha_scheda=1 |
|---|---:|---:|---:|---:|---:|
| Lombardia | 1.501 | 1.501 | 0 | 0 | 56 |
| Piemonte | 1.180 | 1.168 | 12 | 0 | 22 |
| Veneto | 559 | 559 | 0 | 0 | 21 |
| Puglia | 257 | 257 | 0 | 0 | 29 |
| **Totale parziale** | **3.497** | **3.485** | **12** | **0** | **128** |

Il confronto è completato per 4 delle 7 Regioni assegnate. Restano Trentino-Alto Adige, Friuli-Venezia Giulia e Valle d'Aosta. I 12 codici piemontesi sono assenti dall'anagrafica app: non creare duplicati né modificare a mano il JSON; predisporre l'importazione solo dopo il completamento del confronto delle sette Regioni e l'individuazione del flusso consentito dall'INDICE-ARCHIVI.

La differenza nazionale numerica resta 37 (7.894 ISTAT contro 7.857 app); **12 sono ora localizzati in Piemonte**, mentre gli altri 25 non sono ancora attribuiti. La cifra di 4.041 nella tabella assegnazioni del 11/11 è un dato storico e non sostituisce il conteggio corrente SITUAS.

Nessuna modifica applicativa, nessuna email, nessun merge o deploy. Le schede complete restano 0 nel lotto #423.


## Addendum — confronto codice-per-codice completato per le sette Regioni assegnate (01/12/2026)

La verifica è stata completata anche per Trentino-Alto Adige, Friuli-Venezia Giulia e Valle d'Aosta, usando l'esportazione SITUAS ISTAT con Data Indagine 18/11/2026 e il JSON applicativo su main (blob `a8f5a455605b6e641cd83c80b730d97a389e232f`). Per il confronto sono stati normalizzati i nomi bilingui della fonte SITUAS: `Trentino-Alto Adige/Südtirol` e `Valle d'Aosta/Vallée d'Aoste`.

| Regione assegnata | Codici ISTAT/SITUAS | Record app su main | Mancanti nell'app | Extra nell'app | `ha_scheda=1` |
|---|---:|---:|---:|---:|---:|
| Lombardia | 1.501 | 1.501 | 0 | 0 | 56 |
| Piemonte | 1.180 | 1.168 | 12 | 0 | 22 |
| Veneto | 559 | 559 | 0 | 0 | 21 |
| Trentino-Alto Adige/Südtirol | 282 | 257 | 25 | 0 | 4 |
| Friuli-Venezia Giulia | 215 | 215 | 0 | 0 | 10 |
| Puglia | 257 | 257 | 0 | 0 | 29 |
| Valle d'Aosta/Vallée d'Aoste | 74 | 74 | 0 | 0 | 1 |
| **Totale sette Regioni** | **4.068** | **4.031** | **37** | **0** | **143** |

I 12 codici mancanti del Piemonte sono tutti in provincia di Asti; i 25 mancanti del Trentino sono tutti in provincia di Trento. Il Friuli-Venezia Giulia e la Valle d'Aosta risultano in parità, senza codici mancanti o extra. Gli elenchi completi dei 37 Comuni sono nella proposta `docs/proposte/2026-12-01-chatgpt-anagrafica-piemonte-trentino.md`.

### Verifica del manifesto coordinate

Il file `docs/proposte/2026-12-01-chatgpt-anagrafica-37-coordinate-derivate.csv` è stato riletto e confrontato con i codici mancanti:
- 37 righe dati e 37 codici ISTAT univoci;
- 12 record Piemonte e 25 Trentino-Alto Adige;
- tutti i 37 codici coincidono con l'elenco dei mancanti; nessun record extra nel manifesto;
- tutti i record sono proposti con `ha_scheda=0`; le coordinate sostitutive restano segnalate nel CSV.

### Interpretazione e limiti

- Nelle sette Regioni assegnate la presenza anagrafica è verificata codice-per-codice: **4.068 ISTAT, 4.031 app, 37 mancanti, 0 extra**.
- Il totale pubblicato da ISTAT è 7.894 e il JSON app su main contiene 7.857 record. La verifica codice-per-codice delle altre 13 Regioni è ancora da coordinare con Claude: non si dichiara completato il confronto nazionale né si attribuiscono a quelle Regioni i 37 codici già localizzati.
- I 143 record `ha_scheda=1` nelle sette Regioni indicano solo la presenza di una scheda, non la sua completezza. Il numero di schede complete/parziali/chiuse in attesa non è ricavabile da questo JSON.
- Non sono stati aggiunti i 37 record a `comuni-istat.json`: il file non va modificato a mano e `frontend/scripts/` è protetto. L'importazione resta bloccata finché non è disponibile il flusso autorizzato o l'ok esplicito per lo script protetto.

### Conteggio operativo

- Comuni completati in questa esecuzione: **0**.
- Comuni chiusi integralmente in attesa di riscontro: **0**.
- Dossier comunali parziali aggiornati in questa esecuzione: **1 (Gaiarine)**.
- I 37 record del manifesto sono preparazione anagrafica, non Comuni aggiunti all'app e non Comuni completati.
- Nessuna email, modifica applicativa, importazione, merge o pubblicazione.

Prossimo passo: coordinare con Claude il confronto codice-per-codice delle altre 13 Regioni e individuare un percorso autorizzato per importare i 37 record, senza modificare manualmente il JSON o lo script protetto.


## Addendum 02/12/2026 — correzione della copertura dei 37 Comuni

Il confronto numerico precedente ha chiamato «mancanti» 37 Comuni perché non hanno un record autonomo in `comuni-istat.json`. La verifica del codice applicativo dimostra che **non sono assenti dalla ricerca e dalla scelta del Comune**: sono intenzionalmente rappresentati tramite due schede di Unione.

- `frontend/src/config/comuni/vigne-e-vini.ts`: contiene i 12 Comuni piemontesi del manifesto (Unione Collinare Vigne e Vini).
- `frontend/src/config/comuni/demo/giudicarie.ts`: contiene i 25 Comuni trentini del manifesto (Comunità delle Giudicarie).
- Confronto esatto del manifesto CSV con gli array `paesi`: **37 su 37 coperti**, nessun nome mancante dopo normalizzazione degli accenti.
- `frontend/app/comuni.tsx`: la funzione `cerca()` cerca anche in `c.paesi`; il risultato restituisce la scheda dell'Unione con il paese selezionato. `scegli()` salva il nome del paese sul dispositivo.
- `frontend/src/config/comuni/index.ts`: Vigne e Vini è in `COMUNI_ADERENTI`; Giudicarie è in `COMUNI_DEMO`. Il codice mostra le schede demo per impostazione predefinita. Nel progetto Netlify `tutelappcomuni` non risulta configurato l'override `EXPO_PUBLIC_COMUNI_DEMO`, quindi il default non le nasconde.
- `frontend/ANAGRAFICA-COMUNI.md` dichiara già che i Comuni membri di un'Unione con scheda propria si trovano cercando l'Unione, non come voci separate. Anche `costruisci-anagrafica.js` esclude i membri delle Unioni con scheda propria.

### Conteggio corretto

- Totale ISTAT ufficiale al 21/02/2026: **7.894 Comuni**.
- Record individuali in `comuni-istat.json` su main: **7.857**, tutti con codice univoco.
- Comuni non presenti come record autonomo: **37**, ma tutti selezionabili tramite le due Unioni (12 + 25).
- Copertura della ricerca per nome e selezione del Comune: **7.894/7.894**, secondo il codice corrente e il confronto dei 37 nomi.
- I 2 record di Unione sono enti sovracomunali e non si sommano al totale ISTAT dei Comuni.

**Correzione operativa:** i 37 non vanno importati ora come record individuali, perché duplicheremmo una rappresentazione già prevista e funzionante. Il CSV delle coordinate resta solo come materiale di riferimento per un'eventuale futura scelta di prodotto di separare i membri delle Unioni; non è una coda di 37 Comuni scoperti.

Il flag `ha_scheda=1` (424 record nazionali) continua a indicare solo la presenza di un file scheda, non la sua completezza. Il numero nazionale di schede complete/parziali/chiuse in attesa **non è ricavabile** dal flag. Nel lotto PR #423 restano 4 schede parziali (Belluno, Conegliano, Vittorio Veneto, Treviso), 7 Comuni solo anagrafica, 0 complete e 0 chiuse integralmente in attesa di riscontro.

Nessuna modifica a `comuni-istat.json`, agli script protetti o alla ricerca UI; nessuna email, nessun merge della PR su main e nessun deploy manuale.
