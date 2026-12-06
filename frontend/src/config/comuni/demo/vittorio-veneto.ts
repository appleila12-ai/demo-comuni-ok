import type { ComuneConfig } from "../types";
import { INPS_TERZA_FASE } from "../percorso";

// Comune di Vittorio Veneto (TV) — VERSIONE DIMOSTRATIVA, SCHEDA SNELLA (20 ottobre 2026).
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Fonti ufficiali consultate il 18/11/2026: ufficio Servizi Sociali e Assistenziali, aggiornato 10/11/2023.
// https://www.comune.vittorio-veneto.tv.it/home/amministrazione/uffici/Ufficio-26.html
// Esenzione ticket per patologia ULSS 2, aggiornamento 28/03/2024.
// https://www.aulss2.veneto.it/Richiedere-lesenzione-per-patologia
// Esenzione per invalidità civile ULSS 2: https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-civile
// Bonus acqua Piave Servizi 2026: pubblicazione 27/10/2026, aggiornamento 28/10/2026, verificato 19/11/2026.
// https://www.comune.vittorio-veneto.tv.it/notizie/bonusacqua.html
// Contributo rette prima infanzia 2026: pagina comunale aggiornata 20/10/2026, bando protocollato 19/10/2026; verificato 29/11/2026.
// https://www.comune.vittorio-veneto.tv.it/home/info/Asilo-nido/contributo2026.html
// https://www.comune.vittorio-veneto.tv.it/dam/jcr%3Ac6fb6b43-2b83-424d-afb9-206c17e6809c/AVVISO%20PUBBLICO%20CONTR%20NIDI.pdf
// Famiglie fragili Regione Veneto: pagina aggiornata 26/02/2025, consultata 19/11/2026.
// https://www.regione.veneto.it/web/sociale/famiglie-fragili
// Solo orientamento, nessun bando 2026 aperto confermato.
// Mini alloggi ERP over 65: bando speciale 2026, prot. 0042659/2026 del 05/11/2026, verificato 30/11/2026.
// https://atertv.it/wp-content/uploads/2026/11/ERP_2026_OVER_65-VITTORIO-VENETO.pdf
// Pagina comunale informativa: https://www.comune.vittorio-veneto.tv.it/home/vivere/Servizi-Sociali/Case-popolari---E.R.P..html
// Trasporto scolastico studenti con disabilità: pagina comunale aggiornata 20/10/2026, ricontrollata 01/12/2026; termine 30/11/2026 scaduto.
// Trasporto scolastico ordinario: servizio attivo, pagina aggiornata 01/07/2026; verificato 02/12/2026.
 // https://www.comune.vittorio-veneto.tv.it/home/servizi/servizio/Servizio-3.html
 // Regolamento approvato con DCC n. 41 del 05/09/2023, in vigore dal 06/10/2023; art. 2, commi 1 e 4.
 // https://www.comune.vittorio-veneto.tv.it/dam/jcr%3A8dbe7d47-ebd1-43a0-b330-d3ece7e418a9/Regolamento_trasporto%20scolastico.pdf
// https://www.comune.vittorio-veneto.tv.it/home/vivere/Scuola/contributi.html
// Scheda parziale: altri bonus regionali, comunali/Ambito e destinatario Scrivi al Comune da verificare; avviso UI da controllare.
// Centro di Sollievo “Le Farfalle”: riapertura confermata dal Comune il 10/04/2026 e il 21/09/2026; verificato 30/11/2026.
 // https://www.comune.vittorio-veneto.tv.it/notizie/cs58_Riparte-il-Centro-di-Sollievo--Le-Farfalle-.html
 // https://www.comune.vittorio-veneto.tv.it/notizie/papaveri.html
// Sportello amministrativo ULSS 2 Vittorio Veneto: registrazione esenzioni patologia/reddito; ultimo aggiornamento 20/03/2026, verificato 01/12/2026.\n// https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo\nexport const vittorioVeneto: ComuneConfig = {
  slug: "vittorio-veneto",
  tipo: "comune",
  nome: "Comune di Vittorio Veneto",
  nomeBreve: "Vittorio Veneto",
  delEnte: "del Comune di Vittorio Veneto",
  soggetto: "Il Comune",
  provincia: "TV",
  regione: "Veneto",

  ente: "Servizi Sociali",
  responsabile: "Servizi Sociali e Assistenziali",
  indirizzo: "Via Giosuè Carducci 28, 31029 Vittorio Veneto (TV)",
  telefono: "0438 569305",
  email: "sociale@comune.vittorio-veneto.tv.it",
  pec: "pec.comune.vittorioveneto.tv@pecveneto.it",
  orari: "Lun, Mar, Gio e Ven 9:00–12:45; Gio anche 15:00–17:30",
  sitoWeb: "https://www.comune.vittorio-veneto.tv.it/home/amministrazione/uffici/Ufficio-26.html",

  logo: null,

  theme: {
    warm: "#CF8BB3",
    warmSoft: "#F2DDE9",
    warmDark: "#6E2A52",
    cream: "#F6F2F5",
  },

  // Carta Dedicata a te 2026–2027: pagina comunale aggiornata 03/11/2026, verificata 20/11/2026.
  // https://www.comune.vittorio-veneto.tv.it/home/vivere/Servizi-Sociali/Contributi--assegni-e-sussidi-economici/Carta-acquisti-dedicata-a-te.html
  // ULSS 2, esenzione per invalidità/infortunio sul lavoro: pagina aggiornata 03/02/2026; verifica 19/11/2026.
  // https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-e-infortunio-sul-lavoro
  puntiSupporto: [
    {
      icon: "people-outline",
      title: "Servizi Sociali del Comune",
      subtitle: "Via Giosuè Carducci 28 · Tel. 0438 569305 · Lun, Mar, Gio, Ven 9:00–12:45; Gio 15:00–17:30",
      action: { type: "tel", value: "0438569305" },
    },
    {
      icon: "people-outline",
      title: "Centro di Sollievo “Le Farfalle”",
      subtitle: "Servizio gratuito per famiglie del territorio con una persona anziana con diagnosi di decadimento cognitivo lieve o lieve/moderato, senza necessità di assistenza sanitaria. Offre accoglienza, stimolazione cognitiva e socializzazione; su richiesta, un punto di ascolto psicologico per i familiari. Sede a Serravalle, presso il Patronato Borsoi. Per informazioni su giorni e accesso: Medi@età, 393 935 2595. Gli orari attuali non sono confermati.",
      action: { type: "web", value: "https://www.comune.vittorio-veneto.tv.it/notizie/cs58_Riparte-il-Centro-di-Sollievo--Le-Farfalle-.html" },
    },
    {
      icon: "card-outline",
      title: "Carta Dedicata a te 2026–2027",
      subtitle: "Sostegno alimentare da 500 euro per anno per nuclei selezionati dall'INPS con ISEE fino a 15.000 euro e almeno tre componenti. Non si presenta domanda: il Comune pubblica la lista dei beneficiari. Per il 2026 il primo utilizzo della carta deve avvenire entro il 16/12/2026. Controlla la pagina ufficiale per le esclusioni e il ritiro.",
      action: { type: "web", value: "https://www.comune.vittorio-veneto.tv.it/home/vivere/Servizi-Sociali/Contributi--assegni-e-sussidi-economici/Carta-acquisti-dedicata-a-te.html" },
    },
    {
      icon: "bus-outline",
      title: "Trasporto scolastico studenti con disabilità 2026",
      subtitle: "Il Comune ha pubblicato un bando per contributi economici al trasporto scolastico di studenti con disabilità. Il termine per presentare domanda era il 30/11/2026 ed è scaduto: non è più possibile presentare domanda per questa edizione. Consulta l’avviso ufficiale per i dettagli.",
      action: { type: "web", value: "https://www.comune.vittorio-veneto.tv.it/home/vivere/Scuola/contributi.html" },
    },
    {
      icon: "bus-outline",
      title: "Trasporto scolastico comunale per alunni con disabilità",
      subtitle: "Il regolamento comunale prevede il trasporto anche per alunni residenti con disabilità certificata ai sensi della Legge 104/1992, dalla scuola dell'infanzia alla secondaria di primo grado, se le condizioni consentono l'uso dei mezzi ordinari. Se non è possibile, il servizio può essere garantito tramite un contributo alla famiglia che organizza il trasporto, compatibilmente con le risorse comunali. Per iscrizione e casi specifici: Servizi Scolastici, 0438 569310 · scuola@comune.vittorio-veneto.tv.it. L'iscrizione ordinaria è annuale online su ECIVIS; il regolamento prevede il 30 giugno come termine e ammette richieste tardive se non modificano i percorsi.",
      action: { type: "web", value: "https://www.comune.vittorio-veneto.tv.it/home/servizi/servizio/Servizio-3.html" },
    },
    {
      icon: "water-outline",
      title: "Bonus acqua Piave Servizi 2026",
      subtitle: "Per famiglie residenti con ISEE fino a 16.000 euro e utenza idrica domestica. Le domande dovevano essere presentate entro il 30/11/2026: il termine è scaduto e non è più possibile presentare domanda per questa edizione. La pagina comunale riporta requisiti, importo e documenti richiesti.",
      action: { type: "web", value: "https://www.comune.vittorio-veneto.tv.it/notizie/bonusacqua.html" },
    },
    {
      icon: "school-outline",
      title: "Contributo rette prima infanzia 2026",
      subtitle: "Per famiglie residenti con figli di 3–36 mesi iscritti nel 2026 a servizi educativi per almeno 5 giorni a settimana e 4 ore al giorno. Rimborso della differenza tra spese documentate e retta comunale di riferimento per fascia ISEE e orario, fino a 11 mensilità. Compatibile con Bonus nido INPS, detratto dalla spesa; escluso il nido comunale. Domanda entro il 9/12/2026 via email con modulo, ricevute/fatture, documento e ISEE a asilonido@comune.vittorio-veneto.tv.it.",
      action: { type: "web", value: "https://www.comune.vittorio-veneto.tv.it/home/info/Asilo-nido/contributo2026.html" },
    },
    {
      icon: "home-outline",
      title: "Mini alloggi comunali per anziani 2026",
      subtitle: "Bando speciale per la graduatoria di 18 mini-alloggi ERP, destinato ad anziani autosufficienti che abbiano superato 65 anni. ISEE-ERP 2026 non superiore a 22.990 euro. Domande dal 9/11 al 10/12/2026: presentazione cartacea in Comune previo appuntamento con i Servizi Sociali (0438 569319), oppure raccomandata A/R che deve pervenire al Protocollo entro la scadenza. Consulta il bando completo per gli altri requisiti e gli allegati.",
      action: { type: "web", value: "https://www.comune.vittorio-veneto.tv.it/home/vivere/Servizi-Sociali/Case-popolari---E.R.P..html" },
    },
    {
      icon: "people-outline",
      title: "Veneto · Sostegni per famiglie fragili",
      subtitle: "La Regione prevede interventi per famiglie con minori orfani, un solo genitore in difficoltà economica, oppure almeno quattro figli o parti trigemellari. Chiedi ai Servizi Sociali se sono aperti avvisi nel tuo Ambito: la pagina regionale non conferma un bando 2026 aperto.",
      action: { type: "web", value: "https://www.regione.veneto.it/web/sociale/famiglie-fragili" },
    },
    {
      icon: "people-outline",
      title: "Ambito VEN-07 · Voucher prima infanzia 2026 (chiuso)",
      subtitle: "Il bando 2026 dell’Ambito VEN-07 prevedeva un contributo per servizi per la prima infanzia. Le domande si sono chiuse il 15 maggio 2026: non è possibile presentare una nuova domanda per questa edizione. Per eventuali nuove aperture contatta i Servizi Sociali del Comune.",
      action: { type: "web", value: "https://www.comune.conegliano.tv.it/myportal/C_C957/api/content/download?id=69ca4fcdf00987008b10c9e6" },
    },
    {
      icon: "medkit-outline",
      title: "ULSS 2 · Sportello amministrativo Vittorio Veneto",
      subtitle: "Per registrare esenzioni per patologia o reddito e svolgere pratiche amministrative del Servizio sanitario. Piazza Foro Boario 9, 31029 Vittorio Veneto · Tel. 0438 665920 · amministrativo.vittorio@aulss2.veneto.it. Lun–Ven 8:30–12:00; contatto telefonico lun–ven 8:30–10:00. Accesso su appuntamento. Per la registrazione porta documento d'identità, tessera sanitaria cartacea e, secondo il caso, certificazione medica o autocertificazione del reddito/stato di disoccupazione.",
      action: { type: "web", value: "https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo" },
    },
    {
      icon: "medkit-outline",
      title: "ULSS 2 Marca Trevigiana",
      subtitle: "Esenzione ticket per patologia e invalidità, scelta del medico e servizi sanitari del territorio",
      action: { type: "web", value: "https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-civile" },
    },
    {
      icon: "medkit-outline",
      title: "ULSS 2 · Esenzione per invalidità da lavoro",
      subtitle: "Informazioni ufficiali per chiedere l'esenzione ticket in caso di invalidità o infortunio sul lavoro. Consulta la procedura e i documenti richiesti dall'ULSS 2.",
      action: { type: "web", value: "https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-e-infortunio-sul-lavoro" },
    },
  ],

  trasporto:
    "Per sapere se e come utilizzare il trasporto sociale, contatta i Servizi Sociali e Assistenziali: 0438 569311 / 0438 569318, sociale@comune.vittorio-veneto.tv.it. Il Comune ha pubblicato il 22/09/2026 un avviso per individuare un ente gestore (https://www.comune.vittorio-veneto.tv.it/notizie/trasportosociale.html), ma l’avviso non conferma che il servizio sia già attivo né le modalità di accesso per i cittadini.",

  esenzioneTicket: {
    label: "ULSS 2 Marca Trevigiana · Esenzioni ticket",
    url: "https://www.aulss2.veneto.it/Richiedere-lesenzione-per-patologia",
  },

  daVerificare: true,
  dimostrativo: true,
};

// Passo 1: provincia nella terza fase della sperimentazione INPS (dal 1° marzo 2026).
vittorioVeneto.percorsoTerritorio = { ...vittorioVeneto.percorsoTerritorio, 1: [INPS_TERZA_FASE] };
