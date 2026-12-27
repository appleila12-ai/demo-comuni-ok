import type { ComuneConfig } from "../types";
import { percorso } from "../percorso";

// Comune di Mondolfo (PU) — VERSIONE DIMOSTRATIVA, SCHEDA SNELLA (22 dicembre 2026).
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Fonte dei recapiti: pagina Contatti Comuni dell'ATS 6 e avviso Assegno di cura 2026 (telefono) su ambitofano.it, letti il 22/12/2026.
// Da fare: bonus del Comune, associazioni, sport e tempo libero.
export const mondolfo: ComuneConfig = {
  slug: "mondolfo",
  tipo: "comune",
  nome: "Comune di Mondolfo",
  nomeBreve: "Mondolfo",
  delEnte: "del Comune di Mondolfo",
  soggetto: "Il Comune",
  provincia: "PU",
  regione: "Marche",

  ente: "Servizi Sociali",
  responsabile: "Assistente sociale del Comune (Ambito Territoriale Sociale n. 6)",
  indirizzo: "Piazzale Bartolini 4, 61037 Mondolfo (PU)",
  telefono: "0721 939255",
  email: "assistentesociale@comune.mondolfo.pu.it",
  pec: "",
  orari: "Assistente sociale: mercoledì 10:15-13:15; giovedì 8:30-13:30. Sportello PUA al Distretto sanitario: lunedì e giovedì 10:30-12:30, tel. 0721 9368863. Orari indicativi, possono cambiare: conferma all'ufficio prima di andare.",
  sitoWeb: "https://www.ambitofano.it/ambito-6-sociale/contatti-comuni-ats-6",

  logo: null,

  theme: {
    warm: "#E6B566",
    warmSoft: "#FAEED6",
    warmDark: "#7A5516",
    cream: "#F9F5EC",
  },

  puntiSupporto: [
    {
      icon: "people-outline",
      title: "Servizi Sociali – Mondolfo",
      subtitle: "Assistente sociale del Comune (Ambito Territoriale Sociale n. 6) · Piazzale Bartolini 4, 61037 Mondolfo (PU) · Tel. 0721 939255",
      action: { type: "tel", value: "0721939255" },
    },
    {
      icon: "medkit-outline",
      title: "AST Pesaro Urbino",
      subtitle: "Esenzione ticket per patologia e invalidità, scelta del medico e servizi sanitari del territorio",
      action: { type: "web", value: "https://www.ast-pesarourbino.it" },
    },
  ],

  trasporto: "Chiedi ai Servizi Sociali (0721 939255) quali servizi di trasporto sociale sono attivi. Puoi rivolgerti anche alle associazioni di volontariato della zona (Croce Rossa, Pubbliche Assistenze, Misericordie).",

  esenzioneTicket: {
    label: "AST Pesaro Urbino · Esenzioni ticket",
    url: "https://www.ast-pesarourbino.it",
  },

  daVerificare: true,
  dimostrativo: true,
};

// Passo 4 e 5: servizi sociali con fonte.
mondolfo.percorsoTerritorio = percorso(mondolfo.puntiSupporto, [0]);
