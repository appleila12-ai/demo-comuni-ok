import type { ComuneConfig } from "../types";
import { INPS_TERZA_FASE } from "../percorso";

// Comune di Termoli (CB) — VERSIONE DIMOSTRATIVA, SCHEDA SNELLA (14 ottobre 2026).
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Recapiti (19/12/2026): pagina «Programmazione attività sociali intercomunali» e scheda dell'Avv. Antonio Russo (Ufficio di Piano, ATS di Termoli, 19 Comuni) sul sito del Comune; l'orario è quello dell'ufficio indicato sulla pagina.
// Da fare: orari di Segretariato Sociale e Servizio Sociale Professionale; bonus del Comune, associazioni, sport e tempo libero.
export const termoli: ComuneConfig = {
  slug: "termoli",
  tipo: "comune",
  nome: "Comune di Termoli",
  nomeBreve: "Termoli",
  delEnte: "del Comune di Termoli",
  soggetto: "Il Comune",
  provincia: "CB",
  regione: "Molise",

  ente: "Servizi Sociali",
  responsabile: "",
  indirizzo: "Via Sannitica 5, 86039 Termoli (CB)",
  telefono: "0875 712201",
  email: "ambito.termoli@comune.termoli.cb.it",
  pec: "",
  orari: "Ufficio di Piano dell'Ambito: lunedì, mercoledì e venerdì 9:00-11:00; martedì e giovedì 15:30-17:00. Orari indicativi, possono cambiare: conferma all'ufficio prima di andare.",
  sitoWeb: "https://www.comune.termoli.cb.it/amministrazione/unita_organizzativa/programmazione-attivita-sociali-intercomunali/",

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
      title: "Servizi Sociali del Comune",
      subtitle: "Primo ascolto sociale: recapiti e orari sono sul sito del Comune",
      action: { type: "web", value: "https://www.comune.termoli.cb.it" },
    },
    {
      icon: "medkit-outline",
      title: "ASReM Molise",
      subtitle: "Esenzione ticket per patologia e invalidità, scelta del medico e servizi sanitari del territorio",
      action: { type: "web", value: "https://www.asrem.molise.it" },
    },
  ],

  trasporto:
    "Chiedi ai Servizi Sociali del Comune quali servizi di trasporto sociale sono attivi. Puoi rivolgerti anche alle associazioni di volontariato della zona (Croce Rossa, Pubbliche Assistenze, Misericordie) e alle associazioni che trovi nella sezione Associazioni.",

  esenzioneTicket: {
    label: "ASReM Molise · Esenzioni ticket",
    url: "https://www.asrem.molise.it",
  },

  daVerificare: true,
  dimostrativo: true,
};

// Passo 1: provincia nella terza fase della sperimentazione INPS (dal 1° marzo 2026).
termoli.percorsoTerritorio = { ...termoli.percorsoTerritorio, 1: [INPS_TERZA_FASE] };
