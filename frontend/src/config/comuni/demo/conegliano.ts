import type { ComuneConfig } from "../types";
import { INPS_TERZA_FASE } from "../percorso";

// Comune di Conegliano (TV) — VERSIONE DIMOSTRATIVA.
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Fonti istituzionali comunali e ULSS; le verifiche specifiche sono indicate nei commenti sottostanti.
// Servizi Sociali: recapiti e orari verificati sull'avviso comunale prot. 17017 del 30/03/2026, consultato il 30/11/2026.
// Esenzione ticket ULSS 2: pagina ufficiale aggiornata 28/03/2024, consultata 18/11/2026.
// https://www.aulss2.veneto.it/Richiedere-lesenzione-per-patologia
// Invalidità civile ULSS 2: https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-civile
// Email ordinaria protocollo@comune.conegliano.tv.it e sede Municipio Piazza Cima 8: sito istituzionale, consultato 19/11/2026.\n// Data di ultimo aggiornamento della pagina non indicata; recapiti verificati sul portale comunale.
// https://pagopa.comune.conegliano.tv.it/it
// Ufficio ATS VEN-07: fonte primaria, avviso comunale DGR 69/2024, consultato 19/11/2026.
// https://www.comune.conegliano.tv.it/myportal/C_C957/api/content/download?id=66a8d225103327008c224481
// Avviso voucher prima infanzia ATS VEN-07 prot. 17017 del 30/03/2026, consultato 30/11/2026:
// https://www.comune.conegliano.tv.it/myportal/C_C957/api/content/download?id=69ca4fcdf00987008b10c9e6
// Conferma recapiti Servizi Sociali 0438 413447 e 0438 413210, orari lun–ven 9:00–13:00 e lun/gio 15:00–17:00, email servizisociali@comune.conegliano.tv.it.
// Voucher ATS prima infanzia: domande chiuse il 15/05/2026, NON presentare come aperto.
// Recapiti ATS del 2024 da riconfermare prima di dichiarare completa la scheda.
// Famiglie fragili Regione Veneto: pagina aggiornata 26/02/2025, consultata 19/11/2026.
// https://www.regione.veneto.it/web/sociale/famiglie-fragili
// Solo orientamento, nessun bando 2026 aperto confermato.
// Scheda parziale: bonus regionali, comunali/Ambito e destinatario Scrivi al Comune da verificare.
// Sportello amministrativo ULSS 2 Conegliano: registrazione esenzioni patologia/reddito; ultimo aggiornamento 20/03/2026, verificato 01/12/2026.\n// https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo\nexport const conegliano: ComuneConfig = {
  slug: "conegliano",
  tipo: "comune",
  nome: "Comune di Conegliano",
  nomeBreve: "Conegliano",
  delEnte: "del Comune di Conegliano",
  soggetto: "Il Comune",
  provincia: "TV",
  regione: "Veneto",

  ente: "Servizi Sociali",
  responsabile: "5° Settore Servizi alla Persona – Servizio Politiche Sociali",
  indirizzo: "Piazzale Beccaria, 31015 Conegliano (TV)",
  telefono: "0438 413447 / 0438 413210",
  email: "servizisociali@comune.conegliano.tv.it",
  pec: "pec@comuneconegliano.legalmail.it",
  orari: "Lun–Ven 9:00–13:00; Lun e Gio anche 15:00–17:00",
  sitoWeb: "https://www.comune.conegliano.tv.it/amministrazione/uffici/assistenzasociale",

  logo: null,

  theme: {
    warm: "#8BBECF",
    warmSoft: "#DDEDF2",
    warmDark: "#2A5D6E",
    cream: "#F2F5F6",
  },

  // ULSS 2, esenzione per invalidità/infortunio sul lavoro: pagina aggiornata 03/02/2026; verifica 19/11/2026.
  // https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-e-infortunio-sul-lavoro
  puntiSupporto: [
    {
      icon: "people-outline",
      title: "Servizi Sociali – Conegliano",
      subtitle: "5° Settore Servizi alla Persona – Servizio Politiche Sociali · Piazzale Beccaria, 31015 Conegliano (TV) · Tel. 0438 413447 / 0438 413210 · Lun–Ven 9:00–13:00, Lun e Gio anche 15:00–17:00 (avviso comunale prot. 17017 del 30/03/2026)",
      action: { type: "tel", value: "0438413210" },
    },
    {
      icon: "business-outline",
      title: "Comune di Conegliano · Protocollo",
      subtitle: "Per comunicazioni al Comune: protocollo@comune.conegliano.tv.it · PEC pec@comuneconegliano.legalmail.it · Piazza Giovanni Battista Cima 8, 31015 Conegliano · Tel. 0438 4131",
      action: { type: "web", value: "https://pagopa.comune.conegliano.tv.it/it" },
    },
    {
      icon: "people-outline",
      title: "Ambito Sociale VEN-07 · Conegliano",
      subtitle: "Comune capofila dell'Ambito VEN-07. Per informazioni sui servizi territoriali: ufficionoa@comune.conegliano.tv.it · Tel. 0438 413238 / 413237 / 413215. Recapiti indicati nell'avviso comunale 2024.",
      action: { type: "tel", value: "0438413238" },
    },
    {
      icon: "people-outline",
      title: "Veneto · Sostegni per famiglie fragili",
      subtitle: "La Regione prevede interventi per famiglie con minori orfani, un solo genitore in difficoltà economica, oppure almeno quattro figli o parti trigemellari. Chiedi ai Servizi Sociali se sono aperti avvisi nel tuo Ambito: la pagina regionale non conferma un bando 2026 aperto.",
      action: { type: "web", value: "https://www.regione.veneto.it/web/sociale/famiglie-fragili" },
    },
    {
      icon: "people-outline",
      title: "Ambito VEN-07 · Voucher prima infanzia 2025 (chiuso)",
      subtitle: "Voucher 2025 per servizi educativi 0–3 anni frequentati dal 01/09/2025 al 31/08/2026 per almeno due mesi, anche non consecutivi. Contributo da 900 a 1.500 euro per minore in base all’ISEE minorenni ricalcolato con le scale DGR 1054/2025; ISEE ordinario/corrente massimo 22.000 euro e valore ricalcolato massimo 15.000 euro. Domande online dal 01/04 al 15/05/2026: termine scaduto. Il budget di 138.649 euro era assegnato all’intero ATS VEN-07, non al singolo Comune. La misura non è aperta.",
      action: { type: "web", value: "https://www.comune.conegliano.tv.it/myportal/C_C957/api/content/download?id=69ca4fcdf00987008b10c9e6" },
    },
    {
      icon: "medkit-outline",
      title: "ULSS 2 · Sportello amministrativo Conegliano",
      subtitle: "Per registrare esenzioni per patologia o reddito e svolgere pratiche amministrative del Servizio sanitario. Via Galvani 4, 31015 Conegliano · Tel. 0438 663920 · amministrativo.conegliano@aulss2.veneto.it. Lun 9:00–12:00 e 15:00–17:00; mar 9:00–12:00; mer 9:00–12:00 e 15:00–17:00; gio e ven 9:00–12:00. Accesso senza appuntamento. Per la registrazione porta documento d'identità, tessera sanitaria cartacea e, secondo il caso, certificazione medica o autocertificazione del reddito/stato di disoccupazione.",
      action: { type: "web", value: "https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo" },
    },
    {
      icon: "medkit-outline",
      title: "ULSS 2 Marca Trevigiana",
      subtitle: "Esenzione ticket per patologia e invalidità, prenotazioni e distretti sanitari",
      action: { type: "web", value: "https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-civile" },
    },
    {
      icon: "medkit-outline",
      title: "ULSS 2 · Esenzione per invalidità da lavoro",
      subtitle: "Informazioni ufficiali per chiedere l'esenzione ticket in caso di invalidità o infortunio sul lavoro. Consulta la procedura e i documenti richiesti dall'ULSS 2.",
      action: { type: "web", value: "https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-e-infortunio-sul-lavoro" },
    },
  ],

  trasporto: "Chiedi ai Servizi Sociali di Conegliano (0438 413210) quali servizi di trasporto sociale sono attivi. Puoi rivolgerti anche alle associazioni di volontariato della zona (Croce Rossa, Pubbliche Assistenze, Misericordie).",

  esenzioneTicket: {
    label: "ULSS 2 Marca Trevigiana · Esenzioni ticket",
    url: "https://www.aulss2.veneto.it/Richiedere-lesenzione-per-patologia",
  },

  daVerificare: true,
  dimostrativo: true,
};

// Passo 1: provincia nella terza fase della sperimentazione INPS (dal 1° marzo 2026).
conegliano.percorsoTerritorio = { ...conegliano.percorsoTerritorio, 1: [INPS_TERZA_FASE] };
