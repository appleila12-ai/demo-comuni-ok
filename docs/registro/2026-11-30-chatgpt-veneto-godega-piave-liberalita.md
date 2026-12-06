# Godega di Sant'Urbano — verifica locale liberalità Piave Servizi

- Data: 30/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Classe prevista: A — sola documentazione/proposta; classificazione automatica da confermare.
- Comune: Godega di Sant'Urbano (TV), ISTAT 026033, ATS VEN_07.
- Stato app: solo anagrafica (`ha_scheda=0`).
- Nessuna email inviata; nessuna modifica applicativa; nessuna pubblicazione o merge.

## Cosa è cambiato

Aggiunto l'addendum:
`docs/proposte/2026-11-30-chatgpt-veneto-godega-piave-liberalita.md`.

L'addendum integra, senza duplicare la misura, la proposta generale:
`docs/proposte/2026-11-29-chatgpt-veneto-piave-servizi-vittorio.md`.

### Risultato verificato

Piave Servizi elenca Godega di Sant'Urbano fra i 39 Comuni serviti. Il regolamento della liberalità 2026–2028 si applica ai nuclei residenti nel territorio gestito con utenza idrica attiva e ISEE valido non superiore a 16.000 euro. La domanda va presentata ai Servizi Sociali comunali entro il 30 novembre di ogni anno.

Importi annui documentati dal regolamento:
- 1 componente: €5,08;
- 2: €10,16;
- 3: €15,24;
- 4: €20,32;
- 5: €25,40;
- 6: €30,48;
- 7 o più: €35,56.

Per Godega è verificato il contatto dell'Ufficio Servizi Sociali:
- telefono 0438 433008;
- email assistenza.sociale@comunegodega.tv.it, pubblicata dal Comune nell'avviso centri estivi 2026;
- l'email è un recapito dell'ufficio, ma **non** è confermata come canale per presentare la domanda Piave. Il regolamento indica la consegna ai Servizi Sociali comunali e la fonte locale non specifica orari o modalità di raccolta della liberalità.

### Fonti istituzionali

| Dato | Fonte | Data fonte / controllo |
|---|---|---|
| Godega tra i 39 Comuni serviti | https://www.piaveservizi.eu/home/Societa/Mission.html | consultata 30/11/2026 |
| Requisiti, domanda, importi e scadenza | https://www.piaveservizi.eu/dam/jcr%3A443fb888-bfad-43ae-a07e-fc10eddebc05/0_Regolamento_Liberalit%C3%A0PS_2026-2028.pdf | approvato 13/10/2026; consultato 30/11/2026 |
| Pagina liberalità 2026–2028 | https://www.piaveservizi.eu/home/Servizi/agevolazioni/liberalitaPS.html | aggiornata 19/10/2026; consultata 30/11/2026 |
| Competenze e telefono Servizi Sociali | https://www.comune.godegadisanturbano.tv.it/it/unita_organizzative/ufficio-servizi-sociali | aggiornata 24/03/2025; consultata 30/11/2026 |
| Email ufficio in avviso comunale 2026 | https://www.comune.godegadisanturbano.tv.it/it/news/contributo-per-la-frequenza-dei-centri-estivi-estate-2026 | aggiornata 06/08/2026; consultata 30/11/2026 |

## Rimozioni

nessuna

## Controlli

- Il ramo PR #423 era aggiornato rispetto a `main` prima dell'intervento: 107 commit ahead, 0 behind (confronto GitHub effettuato il 30/11/2026).
- PR aperte e file modificati letti prima dell'intervento. La PR Claude #427 modifica `frontend/src/lib/bonus.ts`; tale file non è stato toccato. La PR #423 modifica già `destinatari.ts`, le schede Conegliano/Vittorio Veneto e documenti correlati; questo intervento aggiunge due soli file documentali nuovi e non sovrapposti.
- Il commit della proposta è stato creato su `dati/2026-11-29-chatgpt-veneto-misure-vittorio`; il commit del presente registro e l'esito CI vanno verificati dopo la scrittura.
- I tre comandi Node locali non sono eseguibili nell'ambiente corrente: il checkout del repository non è montato; i tentativi precedenti hanno restituito `MODULE_NOT_FOUND: /frontend/scripts/controlla-dati.js`.
- Per i commit documentali Netlify può annullare il deploy preview come «no content change»: nessuna anteprima visiva nuova è attesa da questo intervento. L'avviso UI #270 resta non verificato a vista.
- Nessun controllo è stato aggirato.

## Cosa manca

1. Confermare con il Comune di Godega orari e modalità locali di consegna della domanda Piave; non usare l'email pubblicata per altri procedimenti come canale di domanda.
2. Verificare l'avviso operativo ATS VEN_07 per la DGR 1266/2026.
3. Acquisire l'elenco completo e aggiornato delle associazioni comunali, sportive e ricreative.
4. Verificare ulteriori categorie di esenzione ticket pertinenti a ULSS 2.
5. Verificare l'avviso UI accessibile della issue #270 su una preview funzionante, prima di creare/attivare una scheda.
6. Dopo la liberazione di `bonus.ts` dalla PR #427, valutare l'integrazione unica della liberalità Piave per i 39 Comuni, aggiornando la scadenza 2026 al 30/11/2026 e mantenendo distinti i successivi controlli 2027/2028.

## Conteggio reale

- Comuni completati: 0.
- Comuni chiusi – verificato: 0.
- Comuni chiusi – in attesa di riscontro: 0.
- Schede parziali nell'attuale lotto VEN_07: 3 (Belluno, Conegliano, Vittorio Veneto).
- Solo anagrafica nell'attuale lotto documentato: 6 (Susegana, San Vendemiano, Pieve di Soligo, Godega di Sant'Urbano, Farra di Soligo, Santa Lucia di Piave).
- Comuni completati oggi rispetto all'obiettivo: 0/20. La nuova verifica riguarda una misura applicabile a Godega, ma non completa la scheda.


## Esito controlli successivi — 30/11/2026, ore 17:58

- Head della PR #423 dopo i due nuovi documenti: `41655f16c9db30ec78270999f60aff206a17c182`; confronto con `main`: 109 ahead, 0 behind.
- GitHub Actions run [#46468060156](https://github.com/appleila12-ai/demo-comuni-ok/actions/runs/46468060156): **success** sul commit del registro. Log letti: `node frontend/scripts/controlla-dati.js --max 25`, `--confronta origin/main` e `--classifica origin/main` completati senza errori.
- Il comando completo senza opzioni non è stato eseguito in questo ambiente; il workflow CI esegue il rapporto `--max 25`. Il container locale non contiene il checkout, come già documentato.
- Netlify ha annullato i due deploy documentali più recenti con «Canceled build due to no content change». L'ultima anteprima pronta resta [deploy-preview-423](https://deploy-preview-423--tutelappcomuni.netlify.app), sul commit applicativo `933e9b3d493f5f87b615d9c8b761bc4dffdcef5c`. Il confronto con l'head attuale mostra solo file `docs/`: il codice è invariato rispetto a quella preview. L'apertura della pagina Godega e dello screenshot via browser ha restituito «URL non accessibile»; l'avviso visibile #270 non è verificato a vista.
- Ricerca Library per archivio classificato delle richieste/risposte: trovato il CSV dei recapiti, non l'archivio delle corrispondenze. I connettori Drive non sono esposti in questa sessione.
- Tentativo Gmail `search_threads` per Godega e per i recapiti pubblicati: il connettore ha restituito oggetti vuoti senza campi `threads`; non è quindi possibile trarre una conclusione sull'eventuale corrispondenza pregressa. Nessuna email inviata in questa esecuzione.
- Nessuna modifica applicativa, nessun merge, nessuna pubblicazione o deploy manuale.


## Rettifica della fonte per il contatto dei Servizi Sociali — 30/11/2026

La pagina comunale «Contributo per la frequenza dei centri estivi – Estate 2026» citata nella prima versione restituisce ora HTTP 410 quando aperta direttamente; non va mantenuta come unica prova del recapito.

Il recapito dell'Ufficio Servizi Sociali è confermato anche dalla pagina istituzionale dell'ufficio, indicata come aggiornata il 24/03/2025, che pubblica telefono 0438 433008 ed email `assistenza.sociale@comunegodega.tv.it`:
https://www.comune.godegadisanturbano.tv.it/it/unita_organizzative/ufficio-servizi-sociali

Una seconda pagina comunale, «Bonus Rifiuti Urbani», aggiornata il 27/08/2026, conferma che la stessa email era ammessa per l'invio delle domande SAVNO 2026; tale indicazione vale per quella procedura, non per la liberalità Piave:
https://www.comune.godegadisanturbano.tv.it/it/news/119668/bonus-rifiuti-urbani

**Conclusione invariata:** l'email è un recapito istituzionale dell'Ufficio Servizi Sociali, ma non è stata trovata una fonte che ne confermi l'uso per presentare la domanda Piave Servizi. Il regolamento indica i Servizi Sociali comunali; per il canale locale specifico occorre chiedere all'ufficio. Nessuna email è stata inviata.


## Controllo delle bozze e delle richieste pregresse — 30/11/2026

Letto anche il documento su `main` aggiunto con il commit #426:
`docs/proposte/2026-11-30-claude-bozze-mail-regioni-chatgpt.md`.

- È una raccolta di bozze, non un registro di invii. La sezione «Ambito Sociale VEN_07 - Conegliano» contiene una bozza riferita a **Vittorio Veneto**, non a Godega.
- Nel documento non compare una bozza per Godega di Sant'Urbano.
- Una bozza non prova che una richiesta sia stata inviata: non è stata usata per classificare Godega come «CHIUSO – IN ATTESA DI RISCONTRO».
- Il tentativo Gmail `search_threads` per Godega e i recapiti dell'ufficio ha restituito un oggetto vuoto senza risultati utilizzabili; non si dichiara quindi assenza di messaggi. Nessuna email è stata inviata.
- La ricerca nella Library non ha individuato l'archivio Drive delle risposte classificate; i connettori Drive non sono disponibili in questa sessione. Resta necessario controllare quell'archivio prima di preparare un'eventuale richiesta.
