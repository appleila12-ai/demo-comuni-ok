# Veneto: bando comunale ERP 2026 per mini-alloggi agli anziani — verifica del PDF originale

- Data: 29/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Classe prevista: A — sola documentazione; nessun file applicativo modificato.

## Cosa è stato verificato

È stato aperto e letto integralmente il PDF ufficiale ospitato dal Comune, protocollo (U) n. 0042659/2026 del 05/11/2026, «Bando di concorso speciale per l'anno 2026 per l'assegnazione in locazione di mini alloggi di edilizia residenziale pubblica riservato agli anziani autosufficienti ultrasessantacinquenni».

Fonte primaria: Comune di Vittorio Veneto, PDF integrale (10 pagine):
https://www.comune.vittorio-veneto.tv.it/dam/jcr%3Aa1bf5de7-f287-413b-94eb-4f58fa222be6/BANDO_SPECIALE_ERP_2026_ANZIANI_OVER_65.pdf
Consultato il 29/11/2026. Il PDF reca protocollo 05/11/2026.

Pagina comunale di servizio:
https://www.comune.vittorio-veneto.tv.it/home/vivere/Servizi-Sociali/Case-popolari---E.R.P..html
Ultima modifica dichiarata: 06/11/2026; consultata il 29/11/2026.

## Dati confermati dal bando

- Il bando riguarda **18 mini-alloggi ERP** in via Umberto Cosmo a Vittorio Veneto, che si renderanno disponibili durante il periodo di efficacia della graduatoria.
- È riservato ad anziani **autosufficienti** che abbiano superato il 65° anno alla scadenza. Per un nucleo di due persone è sufficiente che uno abbia superato i 65 anni, purché la convivenza con il richiedente sia iniziata almeno due anni prima della pubblicazione e sia dimostrata.
- L'autosufficienza deve essere documentata clinicamente. Se un componente del nucleo risulta non autosufficiente, un altro componente (parente o convivente) deve farsi carico dell'assistenza.
- Il valore ISEE-ERP per il 2026 non deve superare **€22.990,00**.
- Il richiedente deve essere residente in Veneto alla data di presentazione della domanda e rispettare gli ulteriori requisiti generali del bando (categorie ammesse, assenza di immobili adeguati, condizioni ostative e precedenti assegnazioni/finanziamenti pubblici).
- Le domande sono ammesse dal **09/11/2026 al 10/12/2026**. Una domanda oltre il termine è causa di esclusione.

## Presentazione e documenti

La domanda è cartacea e deve essere redatta sul modulo allegato. Il richiedente prenota l'appuntamento con l'Ufficio Servizi Sociali e Assistenziali al numero **0438 569319**. Può firmare davanti al dipendente comunale; in alternativa può intervenire una persona delegata con delega e copia del documento del richiedente.

Il bando consente anche l'invio della domanda già firmata, completa degli allegati, tramite **raccomandata A/R**: deve pervenire al Protocollo comunale entro il 10/12/2026. La pagina informativa comunale riporta soltanto la modalità su appuntamento; il PDF integrale aggiunge la raccomandata A/R. Per la procedura fa fede il bando, mentre la pagina web è incompleta.

Allegati elencati dal bando:
- documento d'identità valido del richiedente e di tutti i componenti del nucleo;
- titolo di soggiorno per i componenti provenienti da Paesi extra UE;
- attestazione ISEE ordinario in corso di validità, senza omissioni o difformità;
- certificato medico che attesti l'autosufficienza dell'anziano richiedente;
- una marca da bollo da **€16,00**;
- eventuali ulteriori dichiarazioni sostitutive previste dal bando.

## Punteggi aggiuntivi comunali rilevanti per la disabilità

Il bando recepisce le condizioni aggiuntive approvate con deliberazione della Giunta comunale n. 163 del 01/10/2026:
- **4 punti** se nel nucleo è presente una persona con handicap ai sensi dell'art. 3, comma 1, della L. 104/1992 oppure una persona con invalidità certificata INPS compresa tra il **60% e il 66%**;
- **3 punti** se il nucleo ha ricevuto dai Servizi Sociali comunali, negli ultimi due anni dalla pubblicazione del bando, contributi per spese abitative per un totale pari o superiore a **€1.500** (tra gli esempi: canoni di locazione, deposito cauzionale, spese condominiali e utenze);
- ulteriore punteggio per residenza continuativa nel Comune di Vittorio Veneto da oltre 5 anni, ma soltanto se associata ad almeno una delle due condizioni precedenti: 0,50 punti da 5 anni e 1 giorno a 10 anni; 1 punto oltre 10 anni.
Il bando dichiara cumulabili la condizione relativa alla disabilità e quelle relative agli aiuti abitativi e alla residenza, nei termini indicati.

**Attenzione editoriale:** non descrivere il bando come un contributo economico per la disabilità. È un bando per mini-alloggi riservato ad anziani autosufficienti over 65; la disabilità è una condizione che può attribuire punteggio aggiuntivo nei limiti specificati.

## Riscontro sulla scheda applicativa

Nel file `frontend/src/config/comuni/demo/vittorio-veneto.ts` su `main`, la card «Mini alloggi comunali per anziani 2026» riporta già età, autosufficienza, finestra 09/11–10/12 e appuntamento, ma non la soglia ISEE-ERP, i documenti e la possibilità di raccomandata A/R. La scheda non è stata modificata: il connettore GitHub disponibile crea o sostituisce file interi e non consente una patch chirurgica del solo oggetto. Non riscrivere il file del Comune per applicare questo aggiornamento.

## Controlli, limiti e prossimi passi

- Nessuna modifica applicativa; nessuna rimozione; nessuna email inviata.
- Nessun Comune completato grazie a questa verifica: Vittorio Veneto resta **parziale** ai sensi della issue #270.
- La scheda deve ancora essere corretta chirurgicamente per la modalità di domanda e completata negli altri campi; non attribuire completezza al solo fatto che il bando ERP sia verificato.
- I comandi Node locali non sono stati eseguiti: il tentativo di download/clonazione del repository ha già restituito un errore DNS; usare i controlli GitHub Actions sul commit della PR senza simulare esecuzioni locali.
- L'anteprima Netlify della PR #423 risulta annullata; non è possibile verificare a vista l'avviso UI richiesto dalla issue #270.

## Rimozioni

nessuna
