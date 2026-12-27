# Proposta di importazione anagrafica — 37 Comuni mancanti in Piemonte e Trentino-Alto Adige

- Data verifica: 01/12/2026
- Fonte di confronto: SITUAS ISTAT, esportazione JSON “Elenco dei codici e delle denominazioni delle unità territoriali”, Data Indagine 18/11/2026.
- App confrontata: `frontend/src/content/comuni-istat.json` su `main`, blob `a8f5a455605b6e641cd83c80b730d97a389e232f`.
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft).
- Stato: **confronto codice-per-codice completato per tutte le sette Regioni assegnate; importazione non eseguita**.

## 1. Fonti e metodo

La pagina ISTAT “Codici delle unità amministrative” riporta 7.894 Comuni dal 21/02/2026 e rinvia al sistema SITUAS. Il confronto è stato effettuato usando l'esportazione SITUAS con Data Indagine 18/11/2026 e il JSON applicativo su `main`.

Fonti:
- ISTAT, Codici delle unità amministrative:
  https://www.istat.it/classificazione/codici-dei-comuni-delle-province-e-delle-regioni/
- ISTAT, Confini delle unità amministrative a fini statistici, dati aggiornati al 01/01/2026:
  https://www.istat.it/notizia/confini-delle-unita-amministrative-a-fini-statistici-al-1-gennaio-2018-2/
Consultate il 01/12/2026.

Il confronto è stato eseguito per codice ISTAT a sei cifre. I risultati SITUAS sono stati deduplicati per codice e confrontati con tutti i record dell'app filtrati per Regione. Il campo `ha_scheda` è stato letto solo come indicatore di presenza di un file scheda, non di completezza.

## 2. Risultato delle sette Regioni assegnate a ChatGPT

| Regione | Codici ISTAT/SITUAS | Record app su main | Mancanti nell'app | Extra nell'app | `ha_scheda=1` |
|---|---:|---:|---:|---:|---:|
| Lombardia | 1.501 | 1.501 | 0 | 0 | 56 |
| Piemonte | 1.180 | 1.168 | 12 | 0 | 22 |
| Veneto | 559 | 559 | 0 | 0 | 21 |
| Trentino-Alto Adige | 282 | 257 | 25 | 0 | 4 |
| Friuli-Venezia Giulia | 215 | 215 | 0 | 0 | 10 |
| Puglia | 257 | 257 | 0 | 0 | 29 |
| Valle d'Aosta | 74 | 74 | 0 | 0 | 1 |
| **Totale assegnato** | **4.068** | **4.031** | **37** | **0** | **143** |

Tutte le sette Regioni assegnate sono state confrontate codice-per-codice. Non risultano codici extra nell'app in queste Regioni. I 37 codici mancanti sono localizzati in Piemonte (12) e Trentino-Alto Adige (25).

## 3. Codici ISTAT mancanti in Piemonte — provincia di Asti

| Codice ISTAT | Comune |
|---|---|
| 005010 | Bruno |
| 005013 | Calamandrana |
| 005027 | Castelletto Molina |
| 005029 | Castelnuovo Belbo |
| 005048 | Cortiglione |
| 005054 | Fontanile |
| 005058 | Incisa Scapaccino |
| 005061 | Maranzana |
| 005065 | Mombaruzzo |
| 005080 | Nizza Monferrato |
| 005088 | Quaranti |
| 005111 | Vaglio Serra |

Tutti i 12 codici risultano nella provincia di Asti (codice provinciale 005).

## 4. Codici ISTAT mancanti in Trentino-Alto Adige — provincia di Trento

| Codice ISTAT | Comune |
|---|---|
| 022017 | Bleggio Superiore |
| 022018 | Bocenago |
| 022021 | Bondone |
| 022029 | Caderzone Terme |
| 022042 | Carisolo |
| 022045 | Castel Condino |
| 022083 | Fiavè |
| 022093 | Giustino |
| 022112 | Massimeno |
| 022138 | Pelugo |
| 022143 | Pinzolo |
| 022179 | Spiazzo |
| 022182 | Stenico |
| 022183 | Storo |
| 022184 | Strembo |
| 022199 | Tione di Trento |
| 022228 | Comano Terme |
| 022231 | San Lorenzo Dorsino |
| 022232 | Valdaone |
| 022234 | Pieve di Bono-Prezzo |
| 022238 | Borgo Chiese |
| 022239 | Borgo Lares |
| 022244 | Porte di Rendena |
| 022246 | Sella Giudicarie |
| 022247 | Tre Ville |

Tutti i 25 codici risultano nella provincia di Trento (codice provinciale 022).

## 5. Impatto nazionale e limiti del risultato

- Totale ISTAT pubblicato: **7.894**.
- Record presenti nel JSON app su `main`: **7.857**, tutti con codice univoco secondo il controllo registrato il 30/11.
- Differenza numerica: **37**.
- Nelle sette Regioni assegnate a ChatGPT, la differenza codice-per-codice è esattamente **37 codici mancanti e 0 extra**.
- Le altre tredici Regioni, assegnate a Claude, hanno parità numerica complessiva: 3.826 record ISTAT e 3.826 record app. La verifica codice-per-codice di quelle Regioni resta a Claude e non viene dichiarata completata da questa proposta.

I 143 record con `ha_scheda=1` nelle sette Regioni assegnate indicano solo la presenza di una scheda, non la sua completezza. Non è possibile ricavare da questo confronto il numero di schede complete, parziali o chiuse in attesa di risposta.

## 6. Perché i 37 record non sono ancora importati

L'archivio applicativo `frontend/src/content/comuni-istat.json` è un JSON su una sola riga, con struttura:

`[codice ISTAT, nome, sigla provincia, regione, latitudine, longitudine, slug, ha-scheda]`.

L'esportazione SITUAS usata per il confronto contiene codici, denominazioni, provincia, Regione e codice catastale, ma non fornisce le coordinate geografiche necessarie al formato applicativo.

L'INDICE-ARCHIVI vieta di modificare a mano `comuni-istat.json`: il solo `segna-scheda.js --scrivi` allinea il flag `ha_scheda` ai file demo già presenti e non aggiunge nuovi codici. `frontend/scripts/` è un percorso protetto da CHATGPT_WORKFLOW.md e non è stato modificato.

ISTAT rende disponibili i confini comunali 2026 in shapefile WGS84 UTM32N. È stato tentato il recupero del file ZIP ufficiale:
- la navigazione web ha restituito “Unsupported content-type: application/zip”;
- `container.download` sul collegamento ufficiale ha restituito “download failed” senza ulteriori dettagli.

Non sono state inventate coordinate, non sono stati creati record incompleti e non è stato modificato il JSON.

## 7. Procedura necessaria per l'importazione

1. Recuperare il file geografico ISTAT 2026 o un file ufficiale di coordinate comunali con i codici ISTAT.
2. Derivare coordinate in WGS84 geografico, mantenendo il codice ISTAT come chiave primaria; non usare geocoding non istituzionale.
3. Preparare uno script di importazione separato che:
   - inserisca esclusivamente i 37 codici mancanti;
   - deduplichi per codice ISTAT;
   - conservi tutti i record già presenti e i relativi flag;
   - generi slug univoci e coerenti con le denominazioni;
   - verifichi province, Regioni e codici catastali;
   - produca un report di aggiunte, duplicati, record extra e coordinate mancanti.
4. Eseguire i controlli anagrafici e la verifica della selezionabilità nella ricerca prima di proporre la pubblicazione.

La modifica di `frontend/scripts/` richiede autorizzazione esplicita, perché il percorso è protetto. In alternativa, la dott.ssa Baudone può fornire un file coordinate ufficiale già pronto e autorizzare la procedura di importazione.

## 8. Esito

Il confronto delle sette Regioni assegnate è completato: 4.068 codici ISTAT contro 4.031 record app, 37 mancanti e 0 extra. I 37 codici sono elencati sopra. Nessun record è stato importato; il blocco concreto è l'assenza delle coordinate e di una procedura autorizzata per aggiungere record al JSON.

Nessuna modifica applicativa, nessuna email, nessun merge o deploy.


## Addendum 01/12/2026 — verifica diretta dell'export SITUAS e del file geografico

È stato recuperato dall'archivio Library il file ufficiale esportato da SITUAS:

\`Elenco dei codici e delle denominazioni delle unità territoriali Data Indagine 18-11-2026 Stampa 18112026093513(1).json\`

Controllo programmatico sul file:
- 7.894 record;
- 7.894 codici \`PRO_COM_T\` univoci;
- tutti i 37 codici mancanti elencati nelle sezioni 3 e 4 sono presenti nell'export;
- i 12 codici piemontesi sono in provincia 005 (Asti); i 25 trentini sono in provincia 022 (Trento).

La pagina ufficiale Istat dei confini amministrativi è aggiornata al 02/03/2026 e dichiara i confini al 01/01/2026 in shapefile WGS84 UTM32N. Il collegamento diretto alla versione non generalizzata è:

https://www.istat.it/storage/cartografia/confini_amministrativi/non_generalizzati/2026/Limiti01012026.zip

Tentativo reale del 01/12/2026:
- apertura tramite navigazione web del link ZIP: errore HTTP 400, \`Unsupported content-type: application/zip\`;
- \`container.download\` sullo stesso URL: \`download failed\`, senza dettaglio ulteriore.

Quindi il file geografico è ufficialmente individuato, ma non acquisito. Non è stato possibile derivare i centroidi e non sono state inventate coordinate. Il blocco all'importazione resta concreto: serve ottenere il file ZIP in un ambiente che possa scaricarlo, oppure un archivio ufficiale equivalente di coordinate comunali con codice ISTAT.

## Addendum 01/12/2026 — coordinate derivate da confini ISTAT acquisiti

Il blocco delle coordinate è stato superato. Il file ufficiale `Limiti01012026.zip`, già presente nella Library TutelApp, è stato materializzato ed estratto. La pagina ISTAT aggiornata il 02/03/2026 dichiara che i confini sono riferiti al 01/01/2026, in shapefile WGS84 UTM32N:
https://www.istat.it/notizia/confini-delle-unita-amministrative-a-fini-statistici-al-1-gennaio-2018-2/

Il file contiene `Com01012026/Com01012026_WGS84.shp` (CRS letto: EPSG:32632). La geometria di ciascuno dei 37 Comuni mancanti è stata selezionata tramite codice ISTAT e trasformata in coordinate geografiche EPSG:4326. Sono stati usati il centroide del poligono quando interno al Comune (33 record) e un punto interno rappresentativo quando il centroide cadeva fuori dal poligono (4 record: Carisolo, Spiazzo, Comano Terme, Tre Ville). Le coordinate sono quindi punti geografici derivati dai confini amministrativi, non indirizzi delle sedi municipali.

Verifiche programmatiche:
- export SITUAS Data Indagine 18/11/2026: 7.894 record e 7.894 codici `PRO_COM_T` univoci;
- shapefile ISTAT al 01/01/2026: 7.896 poligoni; il conteggio è anteriore alle variazioni 2026 di Lirio e Castegnero/Nanto. Sono stati usati esclusivamente i 37 codici confermati nell'export SITUAS del 18/11, non i record soppressi;
- tutti i 37 codici mancanti sono presenti sia nell'export SITUAS sia nello shapefile;
- i 37 slug generati sono univoci tra loro e non collidono con i 7.857 slug già presenti nel JSON su main;
- tutti i nuovi record sono proposti con `ha_scheda=0`; non si dichiara alcuna scheda comunale esistente o completa.

Manifesto CSV pronto per l'importazione autorizzata:
`docs/proposte/2026-12-01-chatgpt-anagrafica-37-coordinate-derivate.csv`.

**Questo addendum sostituisce il precedente blocco relativo al mancato recupero delle coordinate.** Le coordinate sono ora disponibili e verificate; resta il blocco procedurale: `comuni-istat.json` è un file a riga singola che l'INDICE-ARCHIVI vieta di modificare a mano, mentre `frontend/scripts/` è protetto. Non ho modificato il JSON né gli script e non ho inserito i 37 record. Per completare l'importazione serve un metodo autorizzato o l'esplicito permesso di intervenire sullo script protetto.

## Addendum 01/12/2026 — ricontrollo diretto SITUAS e anagrafica main

Ricontrollo eseguito dopo l'allineamento del ramo a `main`:

- Pagina ISTAT: 7.894 Comuni dal 21/02/2026; aggiornamento pagina 26/02/2026.
- Export ufficiale SITUAS “Elenco dei codici e delle denominazioni delle unità territoriali — Data Indagine 18/11/2026”, recuperato dalla Library e letto programmaticamente: **7.894 record e 7.894 codici `PRO_COM_T` univoci**.
- `frontend/src/content/comuni-istat.json` su `main`, blob `a8f5a455605b6e641cd83c80b730d97a389e232f`: **7.857 record, 7.857 codici univoci, 7.857 slug univoci**; `ha_scheda=1`: 424; `ha_scheda=0`: 7.433.
- Manifesto CSV: 37 righe, 37 codici univoci e 37 slug univoci; tutti i 37 codici sono assenti dal JSON su `main` e presenti nell'export SITUAS. Ripartizione: **12 Piemonte** (provincia di Asti) e **25 Trentino-Alto Adige** (provincia di Trento).
- Nessun codice extra nel manifesto; nessuno dei 37 record è stato importato.

La pagina ISTAT consultata il 01/12/2026 conferma il totale di 7.894 e il riferimento temporale 21/02/2026:
https://www.istat.it/classificazione/codici-dei-comuni-delle-province-e-delle-regioni/

Il flag `ha_scheda=1` resta soltanto un indicatore di presenza di un file scheda: **non** è un conteggio di schede complete. Il totale nazionale completo/parziale/chiuso non è certificato da questo controllo.

Limite di perimetro: il confronto delle sette Regioni assegnate è documentato nella proposta; le altre tredici Regioni, assegnate a Claude, non sono state ricontrollate codice-per-codice in questa esecuzione. La parità numerica non basta a certificare la corrispondenza dei codici.

Nessuna modifica a `comuni-istat.json`, agli script protetti o all'app; l'importazione resta bloccata dalla procedura autorizzata richiesta dall'INDICE-ARCHIVI.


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
