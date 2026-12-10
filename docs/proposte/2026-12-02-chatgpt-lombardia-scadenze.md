# Proposta di aggiornamento — Scadenzario 02/12/2026 (Lombardia e Puglia)

- Data consultazione fonti: **02/12/2026**
- Assegnazione: **ChatGPT — Lombardia e Puglia**
- Ramo: `dati/2026-12-02-chatgpt-lombardia-scadenze`
- Stato: **proposta documentale; nessuna modifica applicativa a `frontend/src/lib/bonus.ts`**
- PR precedente: #429 viene sostituita perché il ramo era 3 commit indietro rispetto a `main`; questa proposta riparte dal `main` corrente.

## Limite tecnico rispettato

`frontend/src/lib/bonus.ts` è un file dati molto grande. Il connettore GitHub disponibile espone `update_file`, che sostituisce il file intero; il workflow vieta di usare questa modalità sul file grande. Perciò **non ho riscritto né modificato `bonus.ts`**. I cambi proposti sotto devono essere applicati con modifica chirurgica in un ambiente che consenta patch parziali, poi verificati con gli script del repository e con una preview visiva.

## 1. Ambito Magentino — Misura Sostegno e Misura Servizi 2026/2027

**Fonte istituzionale verificata il 02/12/2026**
- Pagina dell'Ambito Magentino: https://pdzmagentino.comune.magenta.mi.it/novita/notizia/misura-sostegno-e-misura-servizi-ex-misura-b2-avviso-pubblico-2026-2027/
- Avviso PDF integrale: https://pdzmagentino.comune.magenta.mi.it/wp-content/uploads/2026/11/Avviso-Misura-B2-anno-2026_2027-2.pdf

La pagina istituzionale è stata pubblicata il **04/11/2026** e riporta ultimo aggiornamento **13/11/2026**. Il PDF conferma domande dalle ore **08:00 del 06/11/2026 alle ore 12:00 del 04/12/2026**.

### Destinatari, requisiti e eccezioni
- Persone di qualsiasi età residenti in uno dei 13 Comuni dell'Ambito e che vivono al domicilio.
- Persone con disabilità con necessità di sostegno intensivo elevato (minori e adulti) oppure persone anziane non autosufficienti a basso bisogno assistenziale, dal compimento dei 70 anni.
- Condizione assistenziale permanente, continuativa e globale, accertata ai sensi dell'art. 3, comma 3, L. 104/1992, oppure con indennità di accompagnamento, oppure con certificato di disabilità ai sensi del D.Lgs. 62/2024.
- ISEE 2026 sociosanitario fino a **€25.000** per adulti e anziani; ISEE ordinario fino a **€40.000** per minori con disabilità.
- Se la certificazione di gravità è ancora in definizione, è possibile presentare istanza impegnandosi a consegnare la documentazione entro il **20/12/2026**.
- Chi aveva già chiesto la continuità della precedente Misura B2 fino al 31/12/2026 non deve ripresentare domanda, salvo modifica del progetto o richiesta di una misura aggiuntiva. Per la continuità nel 2027 sono previste ulteriori comunicazioni e verifica dei requisiti/ISEE 2027.

### Interventi
- Misura Sostegno: buono caregiver di **€100 mensili** per massimo 12 mensilità; assistente familiare regolarmente assunto **€400** (meno di 20 ore settimanali), **€700** (20–40 ore) o **€800** (convivente, 54 ore settimanali). Se il costo sostenuto è inferiore a €400, il buono è riparametrato. Un solo buono sociale per nucleo, anche se vi sono più aventi diritto.
- Misura Servizi: interventi sociali diretti di sollievo, sostituzione e supporto al caregiver, formazione, socializzazione e autonomia; budget massimo gennaio–dicembre 2027 di **€3.000** per persone con disabilità e **€4.800** per anziani non autosufficienti.
- Non sono finanziabili con Misura Servizi prestazioni sanitarie/sociosanitarie, accompagnamenti continuativi ai servizi diurni, attività scolastiche/pre-post scuola e trasporto scolastico.
- Incompatibilità da riportare in nota: accoglienza residenziale definitiva, ex Misura B1, PRO.VI per onere dell'assistente personale, ricovero di sollievo interamente a carico del Fondo Sanitario Regionale e RSA Aperta; per la sola Misura Sostegno anche HCP e Prestazione Universale. Le compatibilità specifiche sono nell'art. 4 dell'avviso.

### Problema di copertura comunale nell'app
Il record corrente `magenta-misura-sostegno-servizi-2026-2027` ha `comuni: ["magenta"]`, ma l'avviso vale per **13 Comuni**. La funzione `bonusDelComune()` filtra i bonus locali con `comuni.includes(comune.slug)`: quindi, allo stato attuale, la misura è associata soltanto a Magenta e non agli altri 12 Comuni.

I 13 slug sono stati confrontati con `frontend/src/content/comuni-istat.json`:
```ts
comuni: [
  "arluno",
  "bareggio",
  "boffalora-sopra-ticino",
  "casorezzo",
  "corbetta",
  "magenta",
  "marcallo-con-casone",
  "mesero",
  "ossona",
  "robecco-sul-naviglio",
  "santo-stefano-ticino",
  "sedriano",
  "vittuone",
],
```
Tutti i 13 Comuni sono presenti nell'anagrafica ISTAT; Magenta ha anche una scheda demo. Gli altri 12 sono attualmente voci di anagrafica minima.

### Patch proposta sul record esistente
- Sostituire l'array `comuni` con i 13 slug sopra.
- Aggiornare `perChi` con i destinatari, l'età minima 70 anni per gli anziani, la residenza/domicilio e le certificazioni.
- Aggiornare `cosa` per distinguere buono caregiver/assistente e Misura Servizi.
- Aggiornare `quando` a: `Domande dalle ore 08:00 del 06/11/2026 alle ore 12:00 del 04/12/2026.`
- Aggiungere `scade: "2026-12-04"` (la data, mentre l'ora resta nel campo `quando`).
- Aggiornare `comeSiChiede`: domanda esclusivamente online su iCARE, accesso SPID o CIE; documenti d'identità, verbale/certificazione o accompagnamento, ISEE 2026, contratto dell'assistente se richiesto; IBAN intestato al beneficiario per Misura Sostegno. In caso di integrazione documentale, rispondere entro 3 giorni lavorativi. La valutazione multidimensionale dell'assistente sociale non garantisce il finanziamento, che dipende dalle risorse.
- Aggiornare `fonte.label` per indicare avviso del 03/11/2026, pagina aggiornata il 13/11/2026 e controllo del 02/12/2026; mantenere la pagina istituzionale come URL e indicare il PDF integrale in nota.
- Aggiornare `verificatoIl: "02/12/2026"`.
- Aggiornare `nota` con eccezione continuità B2, termine 20/12 per certificazione in definizione, incompatibilità principali e assenza di garanzia di finanziamento.

## 2. Comune di Desenzano del Garda — Trasporto scolastico 2026

**Fonti istituzionali verificate il 02/12/2026**
- Pagina del Comune: https://www.comune.desenzano.brescia.it/Novita/Avvisi/Fondo-speciale-per-l-equita-del-livello-dei-servizi-anno-2026.-Erogazione-contributi-economici-alle-famiglie-per-il-trasporto-scolastico-di-alunni-con-disabilita
- Avviso PDF integrale: https://www.comune.desenzano.brescia.it/ocmultibinary/download/9881/241871/2/2a76f28abacbc9fe97b1aa11a44d78a0.pdf/file/Avviso%2Bpubblico_erogazione%2Bcontributi%2Btrasporto%2Bpersone%2Bcon%2Bdisabilita.pdf

Destinatari: famiglie residenti a Desenzano del Garda con alunni con disabilità iscritti a scuola dell'infanzia, primaria o secondaria di primo grado, anche fuori Comune; certificazione L. 104/1992 art. 3 comma 1 o 3; trasporto organizzato con mezzo privato familiare. La domanda è presentata da genitore, affidatario o tutore. Il fondo complessivo è **€58.904,51**, ripartito tra gli ammessi; non è indicato un importo individuale fisso né una soglia ISEE. Se si utilizza il trasporto comunale per un solo tragitto è prevista una riduzione del 50%.

La domanda è online su Elixforms con SPID; conta soltanto dopo invio e protocollazione e non è modificabile dopo l'invio. L'istruttoria si conclude entro 60 giorni.

**Scadenza corretta:** dalle ore 10:00 del 20/11/2026 alle ore **23:00 dell'08/12/2026**. Il PDF e il modulo Elixforms riportano l'08/12 alle 23:00; il metadato della pagina informativa riporta invece 10/12. Per prudenza e coerenza con l'avviso integrale e il modulo, usare **08/12/2026 ore 23:00**. L'ufficio aveva già confermato tale data il 01/12; ricontrollo fonti il 02/12.

### Patch proposta sul record esistente
- Mantenere `comuni: ["desenzano-del-garda"]`.
- Aggiungere `scade: "2026-12-08"`.
- Aggiornare `quando` con la finestra completa e l'ora 23:00.
- Aggiornare `verificatoIl: "02/12/2026"`.
- Aggiornare la nota per segnalare la discrepanza tra metadato pagina (10/12) e PDF/modulo (08/12 ore 23:00), l'assenza di soglia ISEE e il fatto che l'importo individuale dipende dall'istruttoria e dai fondi.

## 3. Puglia — Buoni Servizio 2026/2027, seconda finestra: NON ATTIVATA

**Fonti istituzionali verificate il 02/12/2026**
- Albo Pretorio Regione Puglia, registro 17703/2026, D.D. 00933 del 28/10/2026, oggetto: “NON attivazione della 2^ finestra infra-annuale di domanda”: https://albonline.regione.puglia.it/web/guest/archivio?_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_cur=8&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_delta=60&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_idAoo=0&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_idStatoAtto=-1&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_idTipoAtto=0&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_mvcRenderCommandName=%2FcercaAtto&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_orderByCol=oggetto&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_orderByType=asc&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_resetCur=false&p_p_id=it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal
- D.G.R. 1423 del 21/10/2026, BURP n. 87 del 02/11/2026: https://burp.regione.puglia.it/documents/20135/2851133/DEL_1423_2026.pdf/da37207f-fc53-7222-0430-69541438ba84?t=1793627138588#page=5
- Avviso originario, art. 8: https://enimed.regione.puglia.it/documents/63821/10130686/Allegato%2B2%2B-%2BAvviso%2BPubblico%2B26_27.pdf/edcf2724-b1d4-f748-8314-64bf6c8a1fe2?t=1778154491504#page=13

Il record corrente `puglia-buoni-servizio-2026-2027` presenta `stato: "aperto"` e `scade: "2026-11-30"`, ma la D.D. 00933/2026 dispone la **non attivazione** della seconda finestra. Non va quindi mostrato come “scaduto”: la finestra non è mai stata attivata. La D.G.R. 1423/2026 aggiunge €4.747.000 per finanziare le domande ammissibili ma non finanziate della **prima** finestra; non riapre la seconda. L'avviso originario prevedeva una proroga automatica di tre giorni solo in caso di disfunzione della piattaforma telematica accertata e comunicata dal RUP; non è stato trovato un comunicato di attivazione di tale proroga.

### Patch proposta sul record esistente
- Impostare `stato: "chiuso"`.
- **Rimuovere** `scade: "2026-11-30"` (non si deve far derivare un falso stato “scaduto”).
- Aggiornare `quando` per dichiarare che la seconda finestra non è stata attivata con D.D. 00933 del 28/10/2026.
- Aggiornare `fonte.label` e `fonte.url` all'Albo Pretorio regionale (D.D. 00933/2026).
- Aggiornare `verificatoIl: "02/12/2026"`.
- Aggiornare `nota` per chiarire che la D.G.R. 1423/2026 finanzia esclusivamente le domande ammissibili ma non finanziate della prima finestra e non riapre le domande.

## 4. Logica scadenze e prossime finestre

In `bonus.ts`, `conScadenza()` applica la regola di 7 giorni per lo stato “in scadenza” e mantiene i bonus “scaduti” visibili per 10 giorni; senza `scade`, la scheda non cambia mai. Per il 02/12/2026:
- Magenta 04/12 e Desenzano 08/12 diventerebbero “in scadenza” dopo l'aggiunta del campo `scade`.
- Collecchio 02/12 ore 13:00 dovrebbe diventare “in scadenza”, ma Emilia-Romagna è assegnata a Claude e non viene modificata in questo lotto.
- Le misure Puglia Dopo di Noi (16/12 ore 12:00), Sostegno Familiare e Patto di Cura (17/12 ore 12:00) sono oltre la finestra di sette giorni e restano fuori dal post di oggi.

## 5. Verifica app e pubblicazione

- `bonusDelComune()` associa i bonus locali solo ai Comuni presenti nell'array `comuni`; questo conferma il problema Magenta per gli altri 12 Comuni.
- La ricerca “bonus regionali” in `frontend/src/lib/ricerca.ts` apre la pagina `/bonus`; la pagina `frontend/app/bonus.tsx` mostra “Bonus e contributi”.
- Percorso previsto dal codice: selezionare il Comune → cercare “bonus regionali” → aprire “Bonus e contributi della Regione e del Comune”. I percorsi diretti `/bonus?comune=slug` sono dedotti dal routing ma **non sono stati verificati dal browser live**.
- Netlify riporta il deploy di produzione Ready sul commit `98a3ae497be720f0b18b43c02ea6b8b21c262a2e` (PR #433, pubblicazione 02/12/2026). Il caricamento live di `tutelapp.it` e `www.tutelapp.it` non è riuscito dagli strumenti di navigazione disponibili; non dichiaro verifica visiva né reperibilità finale.
- Finché non si applicano le patch, non si verifica il rendering per i Comuni interessati e non si conferma il link diretto, i bonus restano **esclusi dal post Facebook**.

Nessun merge, deploy o pubblicazione social è autorizzato da questa proposta.


## Integrazione di verifica Albo Pretorio — 02/12/2026

La registrazione ufficiale è **17703/2026**: Determinazione Dirigenziale **00933 del 28/10/2026**, struttura proponente **146 – Sezione Inclusione Sociale Attiva**, pubblicata dal 28/10 al 12/11/2026. L'oggetto riportato dall'Albo contiene testualmente «NON attivazione della 2^ finestra infra-annuale di domanda» e si riferisce all'avviso regionale della quarta annualità 2026/2027.

Sono stati controllati anche gli atti successivi reperibili nell'Albo:
- D.D. **01005 dell'11/11/2026**, registro **19040/2026**: approvazione del 4° gruppo di Progetti Attuativi;
- D.D. **01004 dell'11/11/2026**, registro **19038/2026**: liquidazione della prima anticipazione dell'80% all'Ambito territoriale di Martano.

Questi due atti documentano l'attuazione dei progetti e il trasferimento di risorse agli Ambiti; non riattivano la finestra per nuove domande delle famiglie. Il comunicato regionale del 23/10/2026 sui 4.747.000 euro aggiuntivi riguarda le domande ammissibili rimaste escluse nella prima fase, non una seconda finestra.

**Conclusione confermata:** mantenere la proposta del paragrafo 3: seconda finestra non attivata, non semplicemente scaduta; non creare una nuova possibilità di domanda e non confondere i progetti già ammessi nella prima fase con una riapertura.

Fonti aggiuntive, consultate il 02/12/2026:
- Albo Pretorio, registrazione 17703/2026 e D.D. 00933/2026: https://albonline.regione.puglia.it/web/guest/archivio?_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_cur=8&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_delta=60&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_idAoo=0&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_idStatoAtto=-1&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_idTipoAtto=0&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_mvcRenderCommandName=%2FcercaAtto&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_orderByCol=oggetto&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_orderByType=asc&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_resetCur=false&p_p_id=it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal
- Albo Pretorio, registrazioni 19038/2026 e 19040/2026: https://albonline.regione.puglia.it/web/guest/archivio?_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_cur=6&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_delta=60&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_idAoo=0&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_idStatoAtto=-1&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_idTipoAtto=0&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_mvcRenderCommandName=%2FcercaAtto&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_orderByCol=registro-anno&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_orderByType=desc&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_resetCur=false&p_p_id=it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal
- Comunicato Regione Puglia del 23/10/2026: https://europuglia.regione.puglia.it/web/press-regione/-/buoni-servizio-dalla-regione-altri-4-7-milioni-per-assistenza-a-persone-anziane-disabili-e-non-autosufficienti?redirect=%2Fweb%2Fguest
