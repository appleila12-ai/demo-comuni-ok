// Legge nazionale 239/2026: informazioni, non bandi aperti.
// Aggiornare lo stato solo dopo avere verificato le istruzioni operative INPS.
export const CAREGIVER_FONTE = "https://www.gazzettaufficiale.it/eli/id/2026/12/29/26G00255/SG";
export const CAREGIVER_VERIFICATO_IL = "31/12/2026";
export const CAREGIVER_STATO = "Legge in vigore dal 30 dicembre 2026. Al 31 dicembre, apertura delle domande INPS non confermata.";
export const CAREGIVER_PROGETTO = "Se hai un Progetto di Vita o un PAI, chiedi all'équipe di individuare, nel rispetto delle tue scelte, chi ti assiste, quante ore di cura presta e quali sostegni possono aiutare entrambi. La legge prevede anche interventi di sollievo per alcuni profili, secondo il piano e le risorse disponibili: non sono servizi automaticamente attivi.";
export interface CaregiverScheda {
  id: string;
  title: string;
  label: string;
  body: string;
  rows: { label: string; text: string }[];
  fonte: string;
  riferimenti: string;
}
function articolo(n: number, gruppo: number) {
  return `https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.codiceRedazionale=26G00255&art.dataPubblicazioneGazzetta=2026-12-29&art.flagTipoArticolo=0&art.idArticolo=${n}&art.idGruppo=${gruppo}&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.progressivo=0&art.versione=1`;
}
export const CAREGIVER_PROGETTO_FONTE = articolo(5, 3);

export const CAREGIVER_NAZIONALE: CaregiverScheda[] = [
  {
    id: "riconoscimento-caregiver-nazionale",
    title: "Riconoscimento caregiver familiare 2027",
    label: "RICONOSCIMENTO CAREGIVER FAMILIARE",
    body: "Riconoscimento caregiver familiare: il 2 gennaio 2027 è un termine per INPS, non per le famiglie. Qualifica distinta dal contributo; apertura non verificata.",
    rows: [
      { label: "A chi si rivolge", text: "A chi ha almeno 18 anni e assiste un figlio, il coniuge, la persona unita civilmente o convivente di fatto, un parente o affine entro il secondo grado; per i parenti di terzo grado valgono le condizioni previste dalla legge 104. La persona assistita deve avere una delle certificazioni previste dall'art. 2 (ad esempio disabilità grave ai sensi dell’art. 3, comma 3 della legge 104, accompagnamento o non autosufficienza certificata)." },
      { label: "I quattro profili", text: "A: caregiver prevalente convivente di persona non autosufficiente, almeno 91 ore di assistenza a settimana. B: convivente, con almeno 30 ore settimanali e un limite superiore previsto dall’art. 2, comma 5, lettera b). C: non convivente, almeno 30 ore. D: convivente o non convivente, da 10 a meno di 30 ore. Per chi non convive valgono anche le condizioni di residenza dell'art. 4: stesso Comune, Comune limitrofo o entro 40 km dal Comune della persona assistita. Non serve un ISEE per la sola qualifica." },
      { label: "Chi presenta la richiesta", text: "Di norma la persona assistita, oppure chi la rappresenta nei casi previsti dalla legge. Per i minori valgono le regole su genitori e tutori. Il caregiver deve accettare; la persona assistita può scegliere e cambiare chi la aiuta, secondo le proprie volontà." },
      { label: "Se lavori come dipendente", text: "L’art. 8 prevede, per i profili A e B, la possibilità di chiedere modifiche all’orario o alle modalità di lavoro e, se compatibile con le mansioni, il lavoro agile. Prevede inoltre la priorità nel passaggio al part-time e il diritto a tornare al tempo pieno. Per capire quale richiesta puoi fare, verifica con il tuo datore di lavoro il tuo contratto e le regole applicabili." },
      { label: "Cosa puoi fare oggi", text: "Tieni a disposizione la certificazione della persona assistita e, se presente, il Progetto di Vita, il PAI o altro piano di assistenza. La legge prevede l'indicazione del caregiver e del carico di cura. Se il piano già adottato all'entrata in vigore non li contiene, chiedi all'équipe come aggiornarlo. Aspetta le istruzioni ufficiali per sapere come presentare la domanda." },
      { label: "Quando", text: "La legge prevede la piattaforma INPS entro il 2 gennaio 2027. Non è una scadenza per presentare la domanda. Al 31 dicembre non abbiamo trovato sul sito INPS una conferma di apertura delle domande. La procedura di riconoscimento prevede 30 giorni dall'invio della richiesta; in caso di diniego, il riesame può essere chiesto entro 30 giorni dalla comunicazione." },
    ],
    fonte: articolo(4, 2),
    riferimenti: "Legge 239/2026, artt. 2–4 (G.U. 29/12/2026)",
  },
  {
    id: "contributo-caregiver-nazionale",
    title: "Contributo caregiver nazionale 2027",
    // Chiave di ricerca: la domanda ricorrente, non un importo promesso.
    label: "BONUS CAREGIVER 400 EURO",
    body: "400 euro al mese? Non è un importo fisso né per tutti. Dal 2027: massimo 1.200 euro al trimestre, secondo requisiti e risorse. Apertura domande non verificata.",
    rows: [
      { label: "Per chi", text: "Caregiver riconosciuto e registrato nel profilo A: convivente prevalente con persona non autosufficiente certificata, almeno 91 ore di assistenza settimanali. ISEE fino a 25.000 euro; nessuna attività lavorativa oppure reddito da lavoro non superiore a 3.000 euro lordi annui. Non spetta a chi è retribuito per la cura della stessa persona assistita." },
      { label: "Quanto", text: "Il contributo mensile è erogato ogni trimestre dopo la fine del periodo. Il massimo individuale è 1.200 euro al trimestre: l'importo effettivo dipende dalle risorse e dal numero di aventi diritto. Si ha diritto per ciascuna persona assistita, fino a un massimo di due. Si riduce con ISEE superiore a 15.000 euro. Se entrambi i genitori hanno i requisiti, il contributo è uno solo, diviso in parti uguali." },
      { label: "Come si chiede", text: "Occorre il riconoscimento e la registrazione INPS. La legge prevede la decorrenza dalla domanda sulla piattaforma, dal 2027. Al 31 dicembre non abbiamo trovato istruzioni operative INPS per la domanda e l’erogazione: non possiamo indicare una data di pagamento o un modulo attivo." },
      { label: "E gli altri sostegni?", text: "È una misura nazionale distinta dai contributi regionali e comunali e dai permessi della legge 104. Non diamo per certa la cumulabilità con altre misure prima delle istruzioni ufficiali. Puoi continuare a verificare con il tuo Comune i sostegni già disponibili." },
    ],
    fonte: articolo(14, 3),
    riferimenti: "Legge 239/2026, art. 14 (G.U. 29/12/2026)",
  },
];
export const isCaregiverNazionale = (id: string) => CAREGIVER_NAZIONALE.some(c => c.id === id);
