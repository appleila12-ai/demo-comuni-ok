# Registro — Puglia, Buoni Servizio 2026/2027: seconda finestra non attivata

- Data verifica: 02/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-12-01-chatgpt-scadenze-lombardia-puglia` / [PR #429](https://github.com/appleila12-ai/demo-comuni-ok/pull/429)
- Classe prevista: A (solo documentazione/proposta dati)
- Stato: proposta documentale; nessuna modifica applicativa.

## Risultato concreto

Individuata nell'Albo Pretorio della Regione Puglia la registrazione **17703/2026**, Determinazione Dirigenziale **00933 del 28/10/2026**, Sezione Inclusione Sociale Attiva. L'oggetto ufficiale dispone espressamente la **non attivazione della seconda finestra infra-annuale** dell'avviso Buoni Servizio 2026/2027 per anziani e persone con disabilità.

La precedente proposta del 01/12 indicava la D.D. 00933 come non acquisita e non verificata: questo aggiornamento la corregge. La finestra 30/10–30/11 non va più presentata come attiva o semplicemente condizionata alla disponibilità di 15.000 euro per Ambito.

## Atti successivi e interpretazione

- D.D. 01005 dell'11/11/2026, registro 19040/2026: approva il 4° gruppo di Progetti Attuativi; non riapre le domande delle famiglie.
- D.D. 01004 dell'11/11/2026, registro 19038/2026: liquida la prima anticipazione dell'80% all'Ambito di Martano; non riapre le domande.
- Comunicato regionale del 23/10/2026: ulteriori 4.747.000 euro per finanziare domande ammissibili escluse nella prima fase; non annuncia una seconda finestra.
- Alla data del 02/12/2026, nella ricognizione dell'Albo non è stato individuato un atto successivo di riattivazione.

## Modifica app proposta, non applicata

Per il record `puglia-buoni-servizio-2026-2027` in `frontend/src/lib/bonus.ts`:

1. Titolo esplicito: seconda finestra non attivata.
2. Stato `chiuso`.
3. Rimozione del campo `scade: "2026-11-30"`, perché il termine programmato non corrisponde a una finestra effettivamente attivata.
4. Testo `quando` aggiornato con la D.D. 00933/2026 e la chiusura della prima finestra per le famiglie al 19/06/2026.
5. Nota che distingua le nuove domande non attivate dai progetti e dalle domande già ammesse nella prima fase.
6. Fonte principale: Albo Pretorio regionale, registrazione 17703/2026.

La patch non è stata eseguita: gli strumenti GitHub disponibili sostituiscono file interi e il workflow vieta di riscrivere il grande `bonus.ts`. La proposta resta pronta per una modifica chirurgica con checkout locale.

## Fonti e date

Tutte consultate il 02/12/2026:

- Albo Pretorio Regione Puglia, 17703/2026 — D.D. 00933/2026: https://albonline.regione.puglia.it/web/guest/archivio?_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_cur=8&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_delta=60&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_idAoo=0&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_idStatoAtto=-1&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_idTipoAtto=0&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_mvcRenderCommandName=%2FcercaAtto&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_orderByCol=oggetto&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_orderByType=asc&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_resetCur=false&p_p_id=it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal
- Albo Pretorio Regione Puglia, 19038/2026 e 19040/2026 — D.D. 01004 e 01005: https://albonline.regione.puglia.it/web/guest/archivio?_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_cur=6&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_delta=60&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_idAoo=0&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_idStatoAtto=-1&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_idTipoAtto=0&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_mvcRenderCommandName=%2FcercaAtto&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_orderByCol=registro-anno&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_orderByType=desc&_it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet_resetCur=false&p_p_id=it_linksmt_albopretorio_albopretorio_portlet_AlboPretorioPortlet&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal
- Regione Puglia, avviso 2026/2027: https://europuglia.regione.puglia.it/it/web/welfare-diritti-e-cittadinanza/-/buoni-servizio-per-anziani-e-persone-con-disabilit%C3%A0-domande-dal-15-maggio-2025
- Regione Puglia, comunicato 23/10/2026 sui 4.747.000 euro aggiuntivi: https://europuglia.regione.puglia.it/web/press-regione/-/buoni-servizio-dalla-regione-altri-4-7-milioni-per-assistenza-a-persone-anziane-disabili-e-non-autosufficienti?redirect=%2Fweb%2Fguest
- Avviso integrale, art. 8: https://taranto-api.municipiumapp.it/s3/7152/allegati/avvisi-2026/allegato-2-avviso-pubblico-26_27.pdf

## Controlli e conteggi

- Modifiche applicative: 0.
- Comuni completati: 0.
- Comuni chiusi integralmente in attesa di riscontro: 0.
- Comuni parziali aggiunti o modificati: 0.
- Richieste email: 0 inviate.
- Merge / pubblicazione / deploy manuale: nessuno.
- Controlli Node locali: da verificare in questa esecuzione; non dichiarare esito finché non eseguiti.
- Netlify: nessuna nuova preview applicativa attesa per un intervento esclusivamente documentale.

## Prossimo passo

Applicare la correzione al solo record Puglia in `bonus.ts` con modifica chirurgica, dopo aver verificato nuovamente che nessuna PR aperta tocchi il file; quindi eseguire i tre controlli Node e verificare la card in anteprima. Non inviare email e non pubblicare senza autorizzazione.
