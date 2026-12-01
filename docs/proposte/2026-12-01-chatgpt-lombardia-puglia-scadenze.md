# Proposta chirurgica — scadenze Lombardia e verifica Buoni Servizio Puglia

Data verifica: 01/12/2026  
Autore: ChatGPT  
Ramo / PR: `dati/2026-12-01-chatgpt-scadenze-lombardia-puglia` / PR #429  
File applicativo interessato: `frontend/src/lib/bonus.ts`  
Stato: documentazione di proposta; nessuna modifica applicativa. Il file è già modificato dalla PR #427 (Monza FNA), quindi non va toccato finché la PR non è risolta e il ramo non è riallineato a main.

## 1. Magenta — aggiungere il campo scade alla scheda esistente

- ID esistente: `magenta-misura-sostegno-servizi-2026-2027`
- La scheda è già in `bonus.ts`, associata a `comuni: ["magenta"]`, con stato `aperto` e testo della scadenza in `quando`; manca il campo `scade`.
- Aggiunta proposta: `scade: "2026-12-04"`.
- Termine per le domande: dalle ore 08:00 del 06/11/2026 alle ore 12:00 del 04/12/2026, esclusivamente online su iCARE con SPID o CIE.
- Territorio: Ambito territoriale del Magentino, 13 Comuni: Arluno, Bareggio, Boffalora sopra Ticino, Casorezzo, Corbetta, Magenta, Marcallo con Casone, Mesero, Ossona, Robecco sul Naviglio, Santo Stefano Ticino, Sedriano e Vittuone.
- Destinatari: persone di qualsiasi età residenti nell'Ambito, che vivono al domicilio, con disabilità e necessità di sostegno intensivo elevato (minori e adulti), oppure persone anziane non autosufficienti a basso bisogno assistenziale dai 70 anni.
- Requisiti economici: ISEE sociosanitario 2026 fino a €25.000 per adulti e anziani; ISEE ordinario fino a €40.000 per minori con disabilità. La condizione deve essere documentata secondo l'avviso (L.104 art.3 c.3, indennità di accompagnamento o certificazione prevista dal D.Lgs. 62/2024). Se la certificazione di gravità è in corso, la documentazione va integrata entro il 20/12/2026.
- Eccezione importante: chi già riceveva la precedente Misura B2 e aveva chiesto la continuità fino al 31/12/2026 non deve presentare una nuova domanda; domanda solo per le casistiche di modifica o integrazione indicate dall'avviso.
- Le risorse sono limitate: la valutazione multidimensionale non garantisce l'assegnazione del contributo.
- Fonte istituzionale pagina: https://pdzmagentino.comune.magenta.mi.it/novita/notizia/misura-sostegno-e-misura-servizi-ex-misura-b2-avviso-pubblico-2026-2027/
- Fonte istituzionale avviso integrale PDF: https://pdzmagentino.comune.magenta.mi.it/wp-content/uploads/2026/11/Avviso-Misura-B2-anno-2026_2027-2.pdf
- Pagina pubblicata il 04/11/2026, ultimo aggiornamento 13/11/2026; PDF firmato a Magenta il 03/11/2026. Consultati il 01/12/2026.
- Nota applicativa: senza `scade`, la funzione `conScadenza` non può trasformare automaticamente lo stato in `in-scadenza`; il testo della scadenza resta comunque presente nella scheda. Applicare la patch solo quando `bonus.ts` sarà libero.

## 2. Desenzano del Garda — nuovo record per il trasporto scolastico degli alunni con disabilità

- In `bonus.ts` non esiste un record per Desenzano del Garda.
- Slug verificato nell'anagrafica ISTAT incorporata nell'app: codice 017067, nome “Desenzano del Garda”, slug `desenzano-del-garda`. La voce ha `conScheda: false`: il Comune è selezionabile tramite anagrafica nazionale come scheda minima, ma non ha un file demo dedicato.
- Nuovo record proposto con `comuni: ["desenzano-del-garda"]`.
- Destinatari: alunni residenti a Desenzano del Garda, iscritti e frequentanti scuola dell'infanzia, primaria o secondaria di primo grado, con certificazione sanitaria pubblica ai sensi dell'art. 3, comma 1 o 3, L.104/1992, trasportati con mezzo privato del nucleo familiare. La scuola può trovarsi anche in un altro Comune.
- Fondo comunale complessivo: €58.904,51, da ripartire tra gli ammessi; importo individuale determinato solo dopo l'istruttoria. Riduzione del 50% se l'alunno è iscritto al trasporto scolastico comunale per un solo tragitto.
- Domanda esclusivamente online su Elixforms con SPID, dalle ore 10:00 del 20/11/2026 alle ore 23:00 dell'08/12/2026. La domanda deve essere protocollata; istanze incomplete, non protocollate o tardive sono irricevibili.
- La pagina riepilogativa del Comune riporta nei metadati il 10/12/2026, ma l'avviso PDF integrale, art. 3, indica il termine per i cittadini dell'08/12/2026 alle ore 23:00: prevale l'avviso integrale.
- Fonte pagina comunale: https://www.comune.desenzano.brescia.it/Novita/Avvisi/Fondo-speciale-per-l-equita-del-livello-dei-servizi-anno-2026.-Erogazione-contributi-economici-alle-famiglie-per-il-trasporto-scolastico-di-alunni-con-disabilita
- Fonte avviso PDF integrale: https://www.comune.desenzano.brescia.it/ocmultibinary/download/9881/241871/2/2a76f28abacbc9fe97b1aa11a44d78a0.pdf/file/Avviso%2Bpubblico_erogazione%2Bcontributi%2Btrasporto%2Bpersone%2Bcon%2Bdisabilita.pdf
- Consultati il 01/12/2026. Ufficio istruzione: istruzione@comune.desenzano.brescia.it, tel. 030 9994160.

## 3. Puglia — Buoni Servizio 2026/2027: seconda finestra prevista dall'avviso, attivazione da verificare per Ambito

- ID esistente: `puglia-buoni-servizio-2026-2027`.
- La scheda attuale presenta la seconda finestra dal 30/10/2026 al 30/11/2026, ore 12:00.
- L'avviso regionale integrale allegato alla pagina ufficiale del Comune di Taranto, art. 8, comma 1, prevede effettivamente due finestre ordinarie: la seconda va dalle ore 12:00 del 30/10/2026 alle ore 12:00 del 30/11/2026.
- L'art. 8, comma 3, precisa però che le domande sono candidabili solo per servizi in Ambiti nei quali la piattaforma verifica fondi residui non inferiori a €15.000 oppure nuove risorse aggiuntive di pari importo minimo. La finestra generale non garantisce quindi l'attivazione in ogni Ambito.
- L'art. 8, comma 2, prevede una proroga automatica di tre giorni soltanto in caso di disfunzione della piattaforma telematica accertata, con comunicazione urgente del RUP e notifica agli Ambiti e ai gestori. Non è stata trovata una comunicazione ufficiale di questo tipo.
- La pagina riepilogativa del Comune di Taranto descrive la prima finestra (15/05/2026 ore 12:00–15/06/2026 ore 12:00), mentre il PDF integrale contiene entrambe le finestre.
- La PR #429 citava una D.D. n.933 del 28/10/2026 come atto di non attivazione della seconda finestra. In questa verifica non è stato possibile recuperare e leggere il PDF integrale della D.D.933 né riprodurre in modo indipendente il risultato specifico nell'Albo regionale.
- **Non applicare una chiusura regionale generalizzata** sulla base della sola citazione della D.D.933. Prima acquisire l'atto integrale, verificarne l'ambito territoriale e controllare eventuali provvedimenti successivi. Nel frattempo la scheda va considerata non confermata per il singolo Ambito se non è documentata la disponibilità delle risorse; non presentare la finestra come sicuramente attiva per ogni Comune pugliese.
- Fonte pagina istituzionale: https://comune.taranto.it/it/news/buoni-servizio-2026-2027-per-anziani-e-persone-con-disabilita-aperto-il-nuovo-avviso-regionale?type=3
- Fonte avviso integrale PDF: https://taranto-api.municipiumapp.it/s3/7152/allegati/avvisi-2026/allegato-2-avviso-pubblico-26_27.pdf
- Archivio ufficiale Albo Pretorio Regione Puglia: https://albonline.regione.puglia.it/web/guest/archivio
- Consultati il 01/12/2026.

## 4. Puglia — Sostegno Familiare 2027–2028: finestra aperta, fuori dai prossimi sette giorni

- Territorio: Regione Puglia.
- Atto: Atto Dirigenziale n.01747 del 09/11/2026, in attuazione della D.G.R. n.1518 del 03/11/2026.
- Domande dalle ore 12:00 del 17/11/2026 alle ore 12:00 del 17/12/2026, solo online su PugliaSociale.
- Contributo: €700 al mese per 24 mensilità, dal 01/01/2027 al 31/12/2028, massimo €16.800 per beneficiario.
- Requisiti principali: residenza in Puglia; disabilità gravissima e non autosufficienza accertate da UVM con fabbisogno nel PAI; indennità di accompagnamento o condizione alternativa prevista dall'Allegato 3 del DPCM 159/2013; caregiver familiare formalmente individuato e impegnato; ISEE fino a €60.000 per maggiorenni (sociosanitario ristretto o ordinario se più favorevole) e €80.000 per minorenni (ISEE minorenni).
- Esclusioni: beneficiari PRO.V.I., PRO.V.I. Dopo di Noi o altri interventi di assistenza indiretta; non è cumulabile con la domanda Patto di Cura 2027–2029.
- Fonte regionale: https://europuglia.regione.puglia.it/web/welfare-diritti-e-cittadinanza/-/sostegno-familiare-2027-2028-domande-dal-17-novembre-2026
- Consultata il 01/12/2026.

## 5. Puglia — Patto di Cura 2027–2029: finestra aperta, fuori dai prossimi sette giorni

- Territorio: Regione Puglia.
- Atto: Atto Dirigenziale n.01749 del 09/11/2026.
- Domande dalle ore 12:00 del 17/11/2026 alle ore 12:00 del 17/12/2026, online su PugliaSociale con SPID livello 2, CIE o CNS.
- Requisiti principali: residenza in Puglia; disabilità gravissima e non autosufficienza accertate secondo il D.M. FNA 2016, con indennità di accompagnamento o condizione alternativa prevista dall'Allegato 3 del DPCM 159/2013; ISEE fino a €60.000 per maggiorenni e €80.000 per minorenni.
- Contributo: fino a €1.290 mensili con assunzione diretta o €1.340 tramite Agenzia per il lavoro autorizzata; 27 mensilità dal 01/01/2027 al 31/03/2029; contratto di lavoro domestico di almeno 12 mesi, con inquadramento previsto dall'avviso.
- Esclusioni: titolari di progetti PRO.V.I./PRO.V.I. Dopo di Noi e richiedenti Sostegno Familiare 2027–2028. Le due misure pugliesi sono alternative, non cumulabili.
- Fonte regionale: https://lapugliativaccina.regione.puglia.it/web/welfare-diritti-e-cittadinanza/-/patto-di-cura-2027-2029-al-via-le-domande-dal-17-novembre?redirect=%2Fweb%2Fwelfare-diritti-e-cittadinanza%2Fdisabilita-e-non-autosufficienza
- Consultata il 01/12/2026.

## Esito e limiti

- Le fonti istituzionali di Magenta e Desenzano sono state lette anche negli avvisi PDF integrali.
- Magenta è già in app ma manca `scade`; Desenzano è selezionabile tramite anagrafica ISTAT ma non ha ancora una scheda bonus locale.
- Le due misure regionali pugliesi 2027–2029 sono già presenti in `bonus.ts`; le loro scadenze del 17/12/2026 ore 12:00 sono oltre l'intervallo dei prossimi sette giorni.
- Nessuna modifica applicativa è stata eseguita: `bonus.ts` è occupato dalla PR #427. PR #429 resta documentale.
- La produzione Netlify risulta Ready dal deploy del 29/11/2026, commit `a1e6677963bd0602f684fedb5c4b86d921849944`; il browser di verifica non ha caricato `www.tutelapp.it`, `tutelapp.it/bonus` o il deploy Netlify. La route applicativa `/bonus` e la logica di visualizzazione sono presenti nel codice, ma la verifica visiva live non è completata.
- Non inviare email, non unire PR e non pubblicare senza autorizzazione esplicita.


## Integrazione documentale — lettura integrale degli avvisi regionali (01/12/2026)

### Sostegno Familiare 2027–2028

La lettura dell'Avviso integrale (23 pagine) e delle FAQ regionali precisa i punti seguenti, da considerare nella futura patch di `bonus.ts`:

- L'avviso distingue due sezioni: **A** per chi non ha ancora compiuto 70 anni alla data della domanda; **B** per chi ha già compiuto 70 anni.
- Devono essere in vita e residenti in Puglia sia la persona richiedente sia il caregiver familiare.
- La persona deve essere titolare dell'indennità di accompagnamento oppure rientrare nella definizione di non autosufficienza dell'Allegato 3 al D.P.C.M. 159/2013; la condizione di disabilità gravissima è ricondotta a una delle nove fattispecie dell'art. 3 del D.M. 26/09/2016. Il fabbisogno assistenziale è valutato dall'UVM e recepito nel PAI.
- Soglie ISEE: massimo €60.000 per adulti (ISEE sociosanitario con nucleo ristretto oppure ordinario se più favorevole) e €80.000 per minorenni (ISEE minorenni). Le FAQ precisano che l'ISEE ordinario è ammesso e che quello sociosanitario ristretto non è obbligatorio.
- Il caregiver deve essere individuato ai sensi dell'art. 1, comma 255, L. 205/2017 e sottoscrivere dichiarazione sostitutiva e atto di impegno verso la persona assistita e l'Ambito; va allegata copia del documento d'identità del caregiver.
- Per la domanda non è richiesta altra documentazione, salvo l'eventuale consenso dell'altro genitore per l'accredito relativo a un minore e l'eventuale diagnosi specialistica per le specifiche condizioni traumatiche indicate nell'avviso, quando non sia ancora definito l'accertamento dell'invalidità.
- Le persone già valutate dall'UVM in precedenti misure possono utilizzare le valutazioni sanitarie già agli atti. Per i nuovi richiedenti la FAQ precisa che l'UVM interviene dopo l'esito positivo dell'istruttoria e quando la domanda risulta potenzialmente finanziabile in graduatoria.
- Il beneficio è di €700 mensili per 24 mensilità, dal 01/01/2027 al 31/12/2028, fino a €16.800. L'ammissione dipende da requisiti, graduatoria e risorse disponibili: la domanda non garantisce il contributo.
- La FAQ chiarisce che Sostegno Familiare è compatibile con Home Care Premium e Assegno di Inclusione. In caso di ricovero continuativo oltre 30 giorni, la regola generale sospende il contributo dal 31° giorno; la sospensione non opera se la struttura ospedaliera o riabilitativa certifica che l'assistenza non è esaustiva e che serve l'affiancamento continuo del caregiver.
- La domanda si presenta online dal 17/11/2026 ore 12:00 al 17/12/2026 ore 12:00. Può inviarla la persona, il referente familiare presente in ANPR o un delegato con credenziali digitali; l'invio va completato espressamente in piattaforma.
- Esclusioni: beneficiari di PRO.V.I., PRO.V.I. Dopo di Noi e altri interventi di assistenza indiretta; è inoltre esclusa la contemporanea richiesta del Patto di Cura per la stessa persona. La piattaforma impedisce l'invio della seconda domanda.

### Patto di Cura 2027–2029

La lettura dell'Avviso integrale (35 pagine) aggiunge requisiti operativi non visibili nel solo riepilogo regionale:

- Requisiti: persona in vita e residente in Puglia; indennità di accompagnamento oppure condizione di non autosufficienza dell'Allegato 3 al D.P.C.M. 159/2013; almeno una delle nove condizioni di disabilità gravissima dell'art. 3 del D.M. FNA 2016; ISEE massimo €60.000 per adulti (sociosanitario ristretto o ordinario se più favorevole) e €80.000 per minorenni.
- Esclusioni: destinatari ammessi a finanziamento su PRO.V.I. o PRO.V.I. Dopo di Noi; richiedenti Sostegno Familiare 2027–2028. Per la stessa persona si può presentare una sola delle due domande.
- Il contratto di lavoro deve durare almeno 12 mesi e riguardare uno dei profili ammessi dal CCNL domestico: CSuper, D o DSuper. Ore minime: lavoratore non convivente almeno 24 ore settimanali / 104 mensili; convivente almeno 33 ore settimanali / 143 mensili.
- Modalità: assunzione diretta da parte del beneficiario/familiare oppure servizio tramite Agenzia per il lavoro autorizzata. La sovvenzione massima è €1.290 mensili per assunzione diretta e €1.340 tramite Agenzia, per un periodo fino a 27 mensilità (01/01/2027–31/03/2029). Gli importi sono subordinati all'ammissione, al contratto conforme e alla documentazione delle ore e dei pagamenti.
- I pagamenti devono essere tracciabili. L'IBAN deve essere intestato o cointestato al beneficiario; per i minori sono previste le regole specifiche sul conto dei genitori e sull'eventuale consenso dell'altro genitore.
- Se il contratto è già stipulato, alla domanda si allegano il contratto e la comunicazione INPS, oppure il contratto con l'Agenzia e la relativa dichiarazione. Se non è ancora stipulato, la mancata allegazione non esclude la domanda ma non attribuisce il punteggio previsto per il criterio contratto.
- Domande online dal 17/11/2026 ore 12:00 al 17/12/2026 ore 12:00. L'istanza può essere presentata dal destinatario, dal referente familiare ANPR o da delegato con credenziali digitali e delega formale ove richiesta. L'annullamento di una domanda già inviata è consentito entro le ore 11:00 del 17/12/2026.
- L'Ambito Territoriale Sociale/Consorzio istruisce e concede il beneficio nei limiti delle risorse assegnate; la presenza dei requisiti non equivale ad ammissione automatica.

### Fonti aggiuntive lette integralmente il 01/12/2026

- Sostegno Familiare — Avviso integrale: https://europuglia.regione.puglia.it/documents/63821/13764759/Allegato%2B1_AVVISO%2BPUBBLICO_.pdf/b98ae1a5-2ef5-e655-2ecc-9848513baea0?t=1794932818121
- Sostegno Familiare — FAQ: https://europuglia.regione.puglia.it/documents/63821/13764759/faq%2Bsostegno.pdf/4061b8f1-8954-7ca6-7b12-398a9415280b?t=1795080501886
- Patto di Cura — pagina regionale: https://cral.regione.puglia.it/web/welfare-diritti-e-cittadinanza/-/patto-di-cura-2027-2029-al-via-le-domande-dal-17-novembre
- Patto di Cura — Avviso integrale: https://cral.regione.puglia.it/documents/63821/13764701/Allegato%2B1_Avviso%2BPatto%2Bdi%2BCura_27_29.pdf/2c75f460-4a4c-beab-eb33-4e9c944274d3?t=1794932538799
- Atti di approvazione: A.D. 01747 del 09/11/2026 e A.D. 01749 del 09/11/2026, consultati tramite le pagine regionali sopra.

**Impatto sulla proposta:** nessun dato applicativo è stato modificato. La futura patch deve mantenere esplicita la non cumulabilità tra le due misure, riportare le soglie ISEE distinte per adulti/minori e non presentare gli importi mensili del Patto di Cura come garantiti a chiunque presenti domanda. Il file `frontend/src/lib/bonus.ts` resta occupato dalla PR #427 e non viene toccato.


### Stato tecnico aggiornato — 01/12/2026

Il ramo è stato riallineato a `main` con merge commit `285ae9aced5ca0f191af9c8bef4394df48616bf9`. Il confronto diretto `main...dati/2026-12-01-chatgpt-scadenze-lombardia-puglia` restituisce 10 commit avanti, 0 indietro e soltanto i due documenti di questa proposta come differenze effettive. La PR #427 resta aperta e continua a modificare `frontend/src/lib/bonus.ts`: il file applicativo rimane quindi bloccato per questa lavorazione.


### Controlli conclusivi — 01/12/2026 15:10

- GitHub Actions run [46664210447](https://github.com/appleila12-ai/demo-comuni-ok/actions/runs/46664210447): **success**, job `controlli` completato; rapporto completo e confronto con il ramo di destinazione superati.
- Netlify Deploy Preview #429: **annullata**. Il deploy `6b0ed520d48b307862dc3a2a` riporta l'errore esatto `Canceled build due to no content change`. È una PR solo documentale: non esiste una nuova preview applicativa da collaudare e non viene dichiarata alcuna verifica visiva.
- Disallineamento metadati PR da risolvere prima di un eventuale merge: il confronto diretto fra `main` corrente e il ramo restituisce 12 commit avanti, 0 indietro e due soli file documentali; l'API della PR continua invece a riportare base SHA `cf984306f1ba596cf744f149236ae9f8787a7dfa` e 31 file modificati. Nessun merge eseguito.
