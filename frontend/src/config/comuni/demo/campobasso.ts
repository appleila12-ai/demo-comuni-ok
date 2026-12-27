import type { ComuneConfig } from "../types";
import { INPS_TERZA_FASE } from "../percorso";
import { percorso } from "../percorso";

// Comune di Campobasso (CB) — VERSIONE DIMOSTRATIVA, SCHEDA SNELLA (14 ottobre 2026).
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Recapiti (19/12/2026): Ufficio di Piano e Sportello unico dei Servizi alla Persona dell'Ambito Territoriale Sociale di Campobasso (sito dell'Ambito e avvisi pubblici dell'Ambito, ultimi del 12/2024).
// Da fare: orari aggiornati dello Sportello (negli avvisi cambiano da un anno all'altro, non inseriti); bonus del Comune, associazioni, sport e tempo libero.
export const campobasso: ComuneConfig = {
  slug: "campobasso",
  tipo: "comune",
  nome: "Comune di Campobasso",
  nomeBreve: "Campobasso",
  delEnte: "del Comune di Campobasso",
  soggetto: "Il Comune",
  provincia: "CB",
  regione: "Molise",

  ente: "Servizi Sociali",
  responsabile: "",
  indirizzo: "Via Cavour 5, 86100 Campobasso (CB)",
  telefono: "0874 405718",
  email: "atsufficiodipiano@comune.campobasso.it",
  pec: "",
  orari: "",
  sitoWeb: "https://www.ambitosocialecb.it",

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
      action: { type: "web", value: "https://www.comune.campobasso.it" },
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

// Passi 4 e 5: voci già in scheda con fonte. Passi 1-3 vuoti: nessun recapito verificato (28/10/2026).
campobasso.percorsoTerritorio = percorso(campobasso.puntiSupporto, [0]);

// Passo 1: provincia nella terza fase della sperimentazione INPS (dal 1° marzo 2026).
campobasso.percorsoTerritorio = { ...campobasso.percorsoTerritorio, 1: [INPS_TERZA_FASE] };
