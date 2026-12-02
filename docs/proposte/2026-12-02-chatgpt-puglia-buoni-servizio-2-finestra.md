# Puglia — Buoni Servizio 2026/2027: seconda finestra non attivata

- Data verifica: 02/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-12-01-chatgpt-scadenze-lombardia-puglia` / [PR #429](https://github.com/appleila12-ai/demo-comuni-ok/pull/429)
- Misura: `puglia-buoni-servizio-2026-2027`
- File applicativo interessato: `frontend/src/lib/bonus.ts`
- Stato: proposta documentale; nessuna modifica applicativa.

## Esito della verifica istituzionale

La precedente proposta del 01/12 lasciava la D.D. 00933/2026 non verificata. Il 02/12 è stata individuata nell'Albo Pretorio regionale la registrazione **17703/2026**, Determinazione Dirigenziale **n. 00933 del 28/10/2026**, struttura proponente **146 – Sezione Inclusione Sociale Attiva**. L'oggetto ufficiale riporta espressamente:

> Avviso Pubblico per la domanda di “Buoni servizio per l’accesso ai servizi a ciclo diurno e domiciliari per anziani e persone con disabilità” 4^ annualità operativa 2026/2027 – NON attivazione della 2^ finestra infra-annuale di domanda.

La registrazione indica pubblicazione dal 28/10/2026 al 12/11/2026. L'atto riguarda l'avviso regionale della quarta annualità 2026/2027: non è un provvedimento limitato a un singolo Ambito. La seconda finestra non va quindi descritta come semplicemente subordinata alla soglia di 15.000 euro di fondi residui: la Regione ne ha disposto la non attivazione.

### Atti successivi controllati

- **D.D. 01005 dell'11/11/2026**, registro Albo **19040/2026**: approvazione del 4° gruppo di Progetti Attuativi. È un atto di attuazione dei progetti, non una riapertura delle domande per le famiglie.
- **D.D. 01004 dell'11/11/2026**, registro Albo **19038/2026**: liquidazione della prima anticipazione dell'80% all'Ambito territoriale di Martano. Anche questo è un atto amministrativo relativo all'attuazione, non l'attivazione della seconda finestra.
- Il comunicato regionale del 23/10/2026 annunciava ulteriori 4.747.000 euro per finanziare tutte le domande ammissibili rimaste escluse nella prima fase per esaurimento delle risorse iniziali, portando la dotazione complessiva a quasi 40 milioni. Il comunicato non annuncia una nuova finestra per i cittadini.
- Nella ricognizione dell'Albo eseguita il 02/12/2026 non è stato individuato un atto successivo che revochi o riattivi la seconda finestra.

## Correzione proposta per la scheda app

La scheda attuale presenta la seconda finestra 30/10–30/11/2026 come aperta e usa il 30/11 come scadenza. Questo non è più corretto: la finestra non è stata attivata.

Proposta per la futura modifica chirurgica del record esistente:

- non creare una nuova misura e non cancellare la misura annuale;
- sostituire il titolo con **«Buoni Servizio per anziani e persone con disabilità 2026/2027 — seconda finestra non attivata»**;
- impostare lo stato su `chiuso`;
- rimuovere `scade: "2026-11-30"`, perché il termine programmato non è stato una finestra effettivamente aperta;
- in `quando`, spiegare che la D.D. 00933/2026 ha disposto la non attivazione della seconda finestra e che la prima finestra per le famiglie si era conclusa il 19/06/2026 dopo la proroga;
- in `nota`, chiarire che la non attivazione riguarda nuove domande nella seconda finestra e non annulla automaticamente i progetti o le domande già ammesse nella prima fase;
- sostituire la fonte principale con la registrazione dell'Albo Pretorio regionale, mantenendo l'avviso integrale come fonte dei requisiti generali.

Non trasferire alla seconda finestra le condizioni della prima come se fossero una nuova possibilità di domanda. Non presentare i 4.747.000 euro aggiuntivi come fondi per una riapertura.

## Fonti istituzionali consultate il 02/12/2026

1. **Regione Puglia — Albo Pretorio**, registrazione 17703/2026, D.D. 00933 del 28/10/2026, oggetto di non attivazione della seconda finestra:  
   https://albonline.regione.puglia.it/web/guest/archivio?_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_cur=8&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_delta=60&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_idAoo=0&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_idStatoAtto=-1&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_idTipoAtto=0&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_mvcRenderCommandName=%2FcercaAtto&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_orderByCol=oggetto&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_orderByType=asc&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_resetCur=false&p_p_id=it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal

2. **Regione Puglia — Albo Pretorio**, registrazioni 19038/2026 e 19040/2026, D.D. 01004 e 01005 dell'11/11/2026:  
   https://albonline.regione.puglia.it/web/guest/archivio?_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_cur=6&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_delta=60&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_idAoo=0&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_idStatoAtto=-1&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_idTipoAtto=0&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_mvcRenderCommandName=%2FcercaAtto&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_orderByCol=registro-anno&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_orderByType=desc&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_resetCur=false&p_p_id=it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal

3. **Regione Puglia — avviso Buoni Servizio 2026/2027**, quarta annualità e prima finestra:  
   https://europuglia.regione.puglia.it/it/web/welfare-diritti-e-cittadinanza/-/buoni-servizio-per-anziani-e-persone-con-disabilit%C3%A0-domande-dal-15-maggio-2025

4. **Regione Puglia — comunicato del 23/10/2026**, ulteriori 4.747.000 euro per le domande ammissibili escluse nella prima fase:  
   https://europuglia.regione.puglia.it/web/press-regione/-/buoni-servizio-dalla-regione-altri-4-7-milioni-per-assistenza-a-persone-anziane-disabili-e-non-autosufficienti?redirect=%2Fweb%2Fguest

5. **Avviso integrale 2026/2027**, pubblicato dal Comune di Taranto, art. 8 sulle finestre e sulla condizione delle risorse per Ambito:  
   https://taranto-api.municipiumapp.it/s3/7152/allegati/avvisi-2026/allegato-2-avviso-pubblico-26_27.pdf

## Limiti e prossimi passi

- Il titolo e la registrazione dell'atto sono verificati direttamente nell'Albo regionale; non è stato acquisito il PDF integrale della D.D. 00933.
- La modifica a `bonus.ts` non è stata applicata: il file è grande e gli strumenti GitHub disponibili sostituiscono il file intero, mentre il workflow impone una patch chirurgica.
- Nessun Comune è conteggiato come completato o chiuso in attesa di riscontro: questa è una correzione documentale di una misura regionale.
- Nessuna email inviata, nessuna pubblicazione o merge eseguito.
