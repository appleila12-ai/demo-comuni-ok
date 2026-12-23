import type { ComuneConfig } from "../types";
import { percorso, INPS_SPERIMENTAZIONE } from "../percorso";

// Comune di Bagnoli del Trigno (IS) — VERSIONE DIMOSTRATIVA, SCHEDA SNELLA (22 dicembre 2026).
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Fonte dei recapiti: avviso dell'Ambito Alto Molise del 13/02/2026 ed email dalla pagina Segretariato sociale di atsisernia.com, lette il 22/12/2026.
// Da fare: bonus del Comune, associazioni, sport e tempo libero.
export const bagnoliDelTrigno: ComuneConfig = {
  slug: "bagnoli-del-trigno",
  tipo: "comune",
  nome: "Comune di Bagnoli del Trigno",
  nomeBreve: "Bagnoli del Trigno",
  delEnte: "del Comune di Bagnoli del Trigno",
  soggetto: "Il Comune",
  provincia: "IS",
  regione: "Molise",

  ente: "Servizi Sociali",
  responsabile: "Ambito Territoriale Sociale Alto Molise · Ufficio di Isernia (altri uffici ad Agnone e Venafro)",
  indirizzo: "Piazza Marconi 3, 86170 Isernia (IS)",
  telefono: "0865 449275",
  email: "ufficiodipiano@ambitosociale.isernia.it",
  pec: "",
  orari: "Lunedì-venerdì 9:00-12:00, su appuntamento telefonico. Orari indicativi, possono cambiare: conferma all'ufficio prima di andare.",
  sitoWeb: "https://comune.frosolone.is.it/wp-content/uploads/2026/02/AVVISO_INFORMATIVO_TAVOLO_DI_CONCERTAZIONE_PERMANENTE_-_ATS_ALTO_MOLISE.pdf",

  logo: null,

  theme: {
    warm: "#E6A07C",
    warmSoft: "#F8E4D8",
    warmDark: "#9A4A25",
    cream: "#F8F3EC",
  },

  puntiSupporto: [
    {
      icon: "people-outline",
      title: "Servizi Sociali – Bagnoli del Trigno",
      subtitle: "Ambito Territoriale Sociale Alto Molise · Ufficio di Isernia (altri uffici ad Agnone e Venafro) · Piazza Marconi 3, 86170 Isernia (IS) · Tel. 0865 449275",
      action: { type: "tel", value: "0865449275" },
    },
    {
      icon: "medkit-outline",
      title: "ASReM Molise",
      subtitle: "Esenzione ticket per patologia e invalidità, scelta del medico e servizi sanitari del territorio",
      action: { type: "web", value: "https://www.asrem.molise.it" },
    },
  ],

  trasporto: "Chiedi ai Servizi Sociali (0865 449275) quali servizi di trasporto sociale sono attivi. Puoi rivolgerti anche alle associazioni di volontariato della zona (Croce Rossa, Pubbliche Assistenze, Misericordie).",

  esenzioneTicket: {
    label: "ASReM Molise · Esenzioni ticket",
    url: "https://www.asrem.molise.it",
  },

  daVerificare: true,
  dimostrativo: true,
};

// Passo 4 e 5: servizi sociali con fonte.
bagnoliDelTrigno.percorsoTerritorio = percorso(bagnoliDelTrigno.puntiSupporto, [0]);

// Passo 1: provincia già in sperimentazione (dal 30 settembre 2025).
bagnoliDelTrigno.percorsoTerritorio = { ...bagnoliDelTrigno.percorsoTerritorio, 1: [INPS_SPERIMENTAZIONE] };
