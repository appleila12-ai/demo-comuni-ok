# Proposta chirurgica — scadenze Lombardia e correzione Buoni Servizio Puglia

Data verifica: 01/12/2026  
Autore: ChatGPT  
File applicativo interessato: `frontend/src/lib/bonus.ts`  
Stato: proposta documentale; il file è già occupato dalla PR #427 (Monza FNA), quindi non è stato modificato.

## 1. Magenta — aggiungere il campo scade

- ID esistente: `magenta-misura-sostegno-servizi-2026-2027`
- Aggiunta proposta: `scade: "2026-12-04"`
- Termine cittadini: 04/12/2026, ore 12:00.
- Avviso riservato ai nuovi richiedenti; chi ha presentato continuità nel 2026 non deve ripresentare domanda.
- Presentazione esclusivamente online su iCARE.
- Fonte istituzionale: https://pdzmagentino.comune.magenta.mi.it/novita/notizia/misura-sostegno-e-misura-servizi-ex-misura-b2-avviso-pubblico-2026-2027/
- Pubblicazione 04/11/2026, ultimo aggiornamento 13/11/2026; consultata 01/12/2026.

## 2. Puglia — correggere Buoni Servizio 2026/2027

- ID esistente: `puglia-buoni-servizio-2026-2027`
- La voce attuale presenta una seconda finestra come aperta fino al 30/11/2026.
- L'Albo Pretorio regionale riporta la Determinazione Dirigenziale n. 933 del 28/10/2026, il cui oggetto è espressamente la **non attivazione della seconda finestra infra-annuale di domanda**.
- Modifica proposta: stato `chiuso`; rimuovere la scadenza cittadino 30/11/2026 e sostituire `quando` con una formulazione chiara: «La seconda finestra infra-annuale 2026/2027 non è stata attivata con Determinazione Dirigenziale n. 933 del 28/10/2026». Non presentare il 30 novembre come termine valido per le famiglie.
- La D.D. 1005 dell'11/11/2026, che approva un gruppo di progetti attuativi, non costituisce di per sé riapertura delle domande delle famiglie.
- Fonte istituzionale: Albo Pretorio Regione Puglia, archivio atti, voce D.D. 933 del 28/10/2026 (oggetto: non attivazione seconda finestra): https://albonline.regione.puglia.it/web/guest/archivio
- Verifica 01/12/2026. Prima di applicare la patch, acquisire e archiviare il PDF integrale della D.D. 933 e verificare se vi siano successivi atti che abbiano modificato la decisione; la ricerca dell'archivio mostra anche atti attuativi successivi ma non una riapertura della finestra.

## 3. Desenzano del Garda — nuovo record trasporto scolastico disabilità

- Ricerca in `bonus.ts`: nessun record Desenzano trovato; nessun inserimento eseguito.
- Nuovo record proposto, Comune limitato a `["desenzano-del-garda"]` solo dopo aver verificato lo slug effettivo in anagrafica/schede.
- Destinatari: alunni residenti a Desenzano del Garda, iscritti e frequentanti infanzia, primaria o secondaria di primo grado, con certificazione sanitaria pubblica ai sensi dell'art. 3, comma 1 o 3, L. 104/1992, trasportati con mezzo privato del nucleo familiare.
- Contributo: fondo comunale complessivo €58.904,51 ripartito tra gli ammessi; importo individuale determinato solo dopo l'istruttoria. Riduzione del 50% se l'alunno è iscritto al trasporto scolastico comunale per un solo tragitto.
- Domanda: esclusivamente online su Elixforms, accesso SPID.
- Termine effettivo: dalle ore 10:00 del 20/11/2026 alle ore 23:00 dell'08/12/2026.
- La pagina riepilogativa indica nei metadati 10/12/2026, ma l'avviso PDF integrale, art. 3, indica chiaramente 08/12/2026 ore 23:00. Per il termine dei cittadini prevale il PDF dell'avviso.
- Fonte pagina comunale: https://www.comune.desenzano.brescia.it/Novita/Avvisi/Fondo-speciale-per-l-equita-del-livello-dei-servizi-anno-2026.-Erogazione-contributi-economici-alle-famiglie-per-il-trasporto-scolastico-di-alunni-con-disabilita
- Fonte avviso PDF integrale: https://www.comune.desenzano.brescia.it/ocmultibinary/download/9881/241871/2/2a76f28abacbc9fe97b1aa11a44d78a0.pdf/file/Avviso%2Bpubblico_erogazione%2Bcontributi%2Btrasporto%2Bpersone%2Bcon%2Bdisabilita.pdf
- Consultate 01/12/2026. Ufficio istruzione: istruzione@comune.desenzano.brescia.it, tel. 030 9994160.

## 4. Puglia — Sostegno Familiare 2027–2028 (nuova finestra aperta)

- Territorio: Regione Puglia.
- Atto: Atto Dirigenziale n. 01747 del 09/11/2026, in attuazione della D.G.R. n. 1518 del 03/11/2026.
- Periodo di presentazione: 17/11/2026 ore 12:00 – 17/12/2026 ore 12:00, solo online su PugliaSociale con SPID livello 2, CIE o CNS.
- Contributo: €700 al mese per 24 mensilità (01/01/2027–31/12/2028), massimo €16.800 per beneficiario.
- Destinatari: persone residenti in Puglia con disabilità gravissima e non autosufficienza; requisiti economici e documentali come da avviso integrale. Non cumulabile con Patto di Cura e con le incompatibilità indicate nell'avviso.
- Fonte regionale: https://europuglia.regione.puglia.it/web/welfare-diritti-e-cittadinanza/-/sostegno-familiare-2027-2028-domande-dal-17-novembre-2026
- Verifica: 01/12/2026. La pagina regionale conferma finestra e importo; per una scheda applicativa completa va confrontato il PDF integrale dell'avviso e i requisiti puntuali.

## 5. Puglia — Patto di Cura 2027–2029 (nuova finestra aperta)

- Territorio: Regione Puglia.
- Atto: Atto Dirigenziale n. 01749 del 09/11/2026.
- Periodo di presentazione: 17/11/2026 ore 12:00 – 17/12/2026 ore 12:00, solo online su PugliaSociale.
- Contributo: fino a €1.290 mensili con assunzione diretta di assistente familiare; fino a €1.340 mensili tramite Agenzia per il lavoro autorizzata. Durata 27 mensilità, 01/01/2027–31/03/2029; contratto di almeno 12 mesi.
- Destinatari: persone residenti in Puglia con disabilità gravissima e non autosufficienza, nei limiti ISEE indicati nell'avviso. Misura alternativa e non cumulabile con Sostegno Familiare; incompatibile con PRO.V.I. e PRO.V.I. Dopo di Noi.
- Fonte regionale: https://lapugliativaccina.regione.puglia.it/web/welfare-diritti-e-cittadinanza/-/patto-di-cura-2027-2029-al-via-le-domande-dal-17-novembre?redirect=%2Fweb%2Fwelfare-diritti-e-cittadinanza%2Fdisabilita-e-non-autosufficienza
- Verifica: 01/12/2026. La pagina regionale conferma finestra, importi e durata; verificare il PDF integrale per requisiti contrattuali e allegati.

**Avvertenza per le due misure pugliesi:** non presentarle come cumulabili: la Regione dichiara che le domande sono alternative tra loro. Non confondere queste nuove finestre con la mancata attivazione della seconda finestra dei precedenti Buoni Servizio.

## Esito e limiti

- Le tre verifiche sono documentate con fonti istituzionali.
- Nessuna modifica applicativa è stata eseguita: `bonus.ts` è occupato dalla PR #427 e il workflow vieta riscritture integrali del file.
- Prima della patch: verificare lo slug Desenzano e acquisire il PDF ufficiale D.D. 933.
- Non inviare email, non unire PR e non pubblicare senza autorizzazione esplicita.
