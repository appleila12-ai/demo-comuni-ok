# Lombardia — FNA 2026–2027, tre avvisi locali per Milano Est e Sud Est
Autore ChatGPT · Verifica 02/01/2027 · Base main 19aa6bc22edd8f8693a1b5d65217e410e2ef4c91.
Stato: proposta documentale, non pubblicata nell'app. Nessuna voce rimossa. Non aprire ulteriore PR finché non è disponibile uno slot; nessun file condiviso modificato. La copertura delle misure non equivale a completamento delle schede comunali.

## 1. Ambito 4 Cernusco sul Naviglio — nove Comuni
Fonte istituzionale: https://ambito4.klan.it/bandi-e-misure/fondo-non-autosufficienza-ex-misura-b2-2026-e-2027 (agg. 28/10/2026, consultata 02/01/2027), indica «Data fine Bando» 30/09/2027 e stato aperto. Avviso rettificato: https://ambito4.klan.it/sites/default/files/2026-10/All.%20A%20Avviso%20FNA%202026%20rettifica%20..pdf (pp. 1–3; DGR XII/6320 del 15/06/2026, consultato 02/01/2027). Allegato C: https://ambito4.klan.it/sites/default/files/2026-10/All.%20C_LINEE%20GUIDA%20PRIMO%20ACCESSO%20_FNA%202026%20-.pdf . Conferme comunali Gessate https://www.comune.gessate.mi.it/it/news/2040152 (26/10/2026), Gorgonzola https://comune.gorgonzola.mi.it/novita/notizia/fna-2026-ex-misura-b2-nuove-domande/ (01/10/2026), Bussero https://comune.bussero.mi.it/novita/notizia/avviso-pubblico-per-lerogazione-delle-prestazioni-previste-dal-fondo-non-autosufficienza-ex-misura-b2-dgr-xii-6320-del-15-06-2026/ (agg. 28/10/2026). Tutte consultate 02/01/2027.
Attenzione: pagina sintetica omette eccezione ISEE assegno autonomia; prevale avviso rettificato p. 2 (30.000 euro sociosanitario). Il termine 30/06/2027 per il riconoscimento del contributo caregiver non è termine generale delle nuove domande. Disponibilità effettiva fondi da chiedere; non promettere erogazione.

Proposta per bonus.ts, sezione Lombardia, prima della regione successiva; oggetto unico per nove slug ISTAT verificati:
```ts
{
  id: "lombardia-ambito4-cernusco-fna-2026-2027",
  regione: "Lombardia",
  comuni: ["bellinzago-lombardo","bussero","cambiago","carugate","cassina-de-pecchi","cernusco-sul-naviglio","gessate","gorgonzola","pessano-con-bornago"],
  titolo: "Ambito 4 Cernusco sul Naviglio: sostegno e servizi a domicilio (ex Misura B2)",
  perChi: "Persone con disabilità con necessità di sostegno intensivo elevato e anziani non autosufficienti a basso bisogno assistenziale, residenti nei nove Comuni dell'Ambito, assistiti a domicilio e non ricoverati in lungodegenza. Adulti e anziani: accompagnamento oppure invalidità 100% con legge 104 art. 3 comma 3. Minori: accompagnamento oppure indennità di frequenza con legge 104 art. 3 comma 3. ISEE ordinario o sociosanitario fino a 25.000 euro; per interventi a minori ISEE ordinario fino a 40.000 euro; assegno di autonomia ISEE sociosanitario fino a 30.000 euro.",
  cosa: "Contributi per assistenza familiare o personale regolarmente impiegato, assegno di autonomia e servizi di sollievo e supporto. Gli interventi dipendono dalla valutazione e dal progetto individuale. Il contributo caregiver è riconoscibile fino al 30/06/2027, gli altri interventi indicati fino al 31/12/2027.",
  stato: "aperto",
  scade: "2027-09-30",
  quando: "Nuove domande dal 26/10/2026 al 30/09/2027, fino a esaurimento risorse. Le domande in continuità si sono chiuse il 30/09/2026 alle 12.",
  comeSiChiede: "Domanda online con SPID o CIE dal link ufficiale dell'Ambito. Allega ISEE valido, attestazione di disabilità o non autosufficienza e contratto dell'assistente familiare, se presente. Se non riesci a usare la piattaforma e non hai qualcuno che ti aiuti, chiedi supporto ai Servizi Sociali del Comune. Ufficio di Piano Gorgonzola: udp@comune.gorgonzola.mi.it.",
  fonte: {label: "Ambito 4 Cernusco sul Naviglio · FNA 2026 e 2027, avviso e allegati", url: "https://ambito4.klan.it/bandi-e-misure/fondo-non-autosufficienza-ex-misura-b2-2026-e-2027"},
  verificatoIl: "02/01/2027",
  nota: "Prima di presentare la domanda chiedi conferma della disponibilità dei fondi. La domanda dà accesso alla valutazione, non garantisce il contributo."
},
```

## 2. Ambito San Giuliano Milanese — nove Comuni
Fonte: https://incrocicomuni.it/servizi/notizie/notizie_fase02.aspx?ID=7921&voto=2 (pubbl. 09/11/2026 agg. 10/11/2026, consultata 02/01/2027); estratto breve «fino ad esaurimento delle risorse disponibili». Determina 284 del 06/11/2026, avviso integrale pp. 1–3, 10–12: https://www.incrocicomuni.it/upload/assemi_ecm10/bandi/All.to1Avvisopubblicoasportellomis.sostegnoeserviziDGR6320dell2026-FNA2025-2027-_226_6073.pdf . Scheda bando https://www.incrocicomuni.it/servizi/bandi/bandi_fase02.aspx?ID=6073 (10/11/2026) indica 31/12/2027 come scadenza *del documento*, non necessariamente termine domande. Non trasformarlo in scade: art. 9 indica sportello fino a esaurimento delle risorse e art. 11 riconoscimento fino a 31/12/2027. Avviso di continuità https://www.incrocicomuni.it/servizi/notizie/notizie_fase02.aspx?ID=7893&categoriaVisualizzata=19&voto=3 (21/09/2026), termine 20/10/2026. Comune di Melegnano https://www.comune.melegnano.mi.it/it/news/2076341 (11/11/2026).
L'avviso cita ISEE 2026 valido fino a 31/12/2026: non ripetere istruzione obsoleta. Chiedere quale attestazione accettano per nuove istanze 2027. Evitare importi puntuali senza risolvere differenze tra tabelle. Fonti consultate 02/01/2027.

```ts
{
  id: "lombardia-ambito-san-giuliano-fna-2026-2027",
  regione: "Lombardia",
  comuni: ["carpiano","cerro-al-lambro","colturano","dresano","melegnano","san-donato-milanese","san-giuliano-milanese","san-zenone-al-lambro","vizzolo-predabissi"],
  titolo: "Ambito San Giuliano Milanese: nuovi accessi a sostegno e servizi domiciliari (ex Misura B2)",
  perChi: "Residenti nei nove Comuni dell'Ambito assistiti a domicilio: persone con disabilità con necessità di sostegno intensivo elevato fino a 70 anni e anziani non autosufficienti a basso bisogno assistenziale oltre i 70 anni. Condizioni di disabilità e non autosufficienza secondo l'avviso. ISEE fino a 25.000 euro per adulti e anziani, fino a 40.000 euro ordinario per minori, fino a 30.000 euro sociosanitario per assegno di autonomia.",
  cosa: "Contributi economici per caregiver, assistenti regolarmente impiegati o autonomia e interventi sociali di supporto e sollievo, secondo valutazione multidimensionale e progetto individuale.",
  stato: "attivo",
  quando: "Nuove istanze dalle 9 del 10/11/2026, a sportello fino a esaurimento risorse. Il riconoscimento degli interventi può arrivare fino al 31/12/2027; le domande di continuità si sono chiuse il 20/10/2026.",
  comeSiChiede: "Compila il modulo online dal sito dell'Ambito. Per sapere quale ISEE allegare nel 2027 o se hai bisogno di supporto digitale, chiedi al Punto Unico di Accesso (PUA): Melegnano 02 98118607, puamelegnano@asst-melegnano-martesana.it; San Giuliano Milanese 02 98058663, puasangiuliano@asst-melegnano-martesana.it. Appuntamento necessario per il supporto alla compilazione.",
  fonte: {label: "Azienda Sociale Sud Est Milano · avviso determinazione 284 del 06/11/2026 e notizia del 09/11/2026", url: "https://incrocicomuni.it/servizi/notizie/notizie_fase02.aspx?ID=7921&voto=2"},
  verificatoIl: "02/01/2027",
  nota: "Non è un contributo automatico: l'istanza avvia la valutazione. Chiedere disponibilità residua prima di presentare domanda."
},
```
Prima dell'integrazione riconfermare operatività dello sportello per 2027 e istruzioni ISEE; non attribuire il 31 dicembre a scadenza domande.

## 3. Distretto Sociale Est Milano — quattro Comuni
Fonte primaria corretta: https://cloud.municipiumapp.it/s3/5265/allegati/sociali/doc-b2-2026/2026_-bando-definitivo.pdf (delibera Assemblea sindaci n. 11 del 15/09/2026; pp. 1, 3, 7–8; lettura 02/01/2027). Comune Pioltello, 08/10/2026, agg. 12/10/2026: https://comune.pioltello.mi.it/it/news/apertura-avviso-pubblico-misura-b2-annualita-2026-2027?type=3 .
Comune Rodano 09/10/2026, agg. 16/10/2026: https://www.comune.rodano.mi.it/novita/avvisi/novita_1321.html . DISCORDANTE: il suo link testuale “Avviso pubblico” conduce invece a PDF del 2025 (DGR 3719/2024), da NON riutilizzare; prevale avviso 2026 corretto pubblicato da Pioltello. Estratto primario «dal 12.10.2026 al 30.06.2027» (p.7). Coerenza su Rodano e Pioltello. Solo voucher interventi 4.1 e 4.2 per persone dai 71 anni; non estendere il termine a buoni caregiver o agli adulti/minori. Il 16/11/2026 è termine passato per altre tipologie. Graduatorie continuità pubblicate: https://www.comune.pioltello.mi.it/it/news/133461/pubblicazione-graduatoria-continuita-misura-b2-2026-2027 (13/10/2026). Tutte consultate 02/01/2027.
```ts
{
  id: "lombardia-distretto-est-milano-fna-voucher-anziani-2027",
  regione: "Lombardia",
  comuni: ["pioltello","rodano","segrate","vimodrone"],
  titolo: "Distretto Sociale Est Milano: servizi di sollievo e benessere per anziani dai 71 anni",
  perChi: "Anziani dai 71 anni non autosufficienti a basso bisogno assistenziale residenti a Pioltello, Rodano, Segrate o Vimodrone, non ricoverati in strutture residenziali. Requisiti di non autosufficienza dell'avviso e ISEE ordinario o sociosanitario fino a 25.000 euro.",
  cosa: "Voucher per servizi di sollievo al caregiver (intervento 4.1) oppure per il benessere e la qualità della vita dell'anziano (intervento 4.2), nell'ambito di un progetto individuale. Non è un contributo in denaro automatico.",
  stato: "aperto",
  scade: "2027-06-30",
  quando: "Domande a sportello dal 12/10/2026 al 30/06/2027. Le altre tipologie di primo accesso avevano termine 16/11/2026.",
  comeSiChiede: "Presenta al protocollo del Comune di residenza il modulo di domanda, il progetto voucher e le certificazioni richieste. Moduli nel sito ufficiale del Comune; chiedi ai Servizi Sociali supporto nella predisposizione del progetto.",
  fonte: {label: "Comune di Pioltello · Avviso FNA 2026/2027 corretto, DGR 6320/2026", url: "https://comune.pioltello.mi.it/it/news/apertura-avviso-pubblico-misura-b2-annualita-2026-2027?type=3"},
  verificatoIl: "02/01/2027",
  nota: "Disponibilità limitata e condizioni di compatibilità nell'avviso. Non vale per le domande di buono caregiver, assegno autonomia o voucher adulti e minori ormai scadute."
},
```

## Deduplicazione, limiti e prossimi passi
- anagrafica main: tutti i 22 slug verificati, di cui cinque con scheda (Cernusco sul Naviglio, San Donato Milanese, San Giuliano Milanese, Pioltello, Segrate); 17 solo anagrafica. Non si presume che la misura sia visibile per gli ultimi prima della prova live. Nessuna delle 22 schede viene dichiarata completa.
- bonus.ts main: 119 record; nessun ID o testo relativo a queste tre misure/territori identificato tramite ricerca testuale; presenti altre B2 (Magentino, Mantova, Monza, Treviglio) che non vanno duplicate.
- PR aperte #490, #480, #471, #365, #209: nessuna tocca bonus.ts; #471 e #490 occupano dati condivisi delle schede/destinatari. Attendere slot PR secondo workflow, coordinare anche la proposta FVG già presente.
- Prima della patch: leggere main aggiornato e le nuove PR, confermare disponibilità e ISEE 2027 dell'Ambito San Giuliano, rivedere dettagli compatibilità/voucher, applicare solo le tre voci nella sezione Lombardia; aggiungere registro; controlli Node/CI/anteprima e verifica UI dei Comuni con e senza scheda. Nessuna nuova PR/merge/deploy/email in questa sessione.
