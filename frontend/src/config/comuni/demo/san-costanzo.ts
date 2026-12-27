import type { ComuneConfig } from "../types";
import { percorso } from "../percorso";

// Comune di San Costanzo (PU) — VERSIONE DIMOSTRATIVA, SCHEDA SNELLA (22 dicembre 2026).
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Fonte dei recapiti: pagina Contatti Comuni dell'ATS 6 su ambitofano.it, letta il 22/12/2026.
// Da fare: bonus del Comune, associazioni, sport e tempo libero.
export const sanCostanzo: ComuneConfig = {
  slug: "san-costanzo",
  tipo: "comune",
  nome: "Comune di San Costanzo",
  nomeBreve: "San Costanzo",
  delEnte: "del Comune di San Costanzo",
  soggetto: "Il Comune",
  provincia: "PU",
  regione: "Marche",

  ente: "Servizi Sociali",
  responsabile: "Assistente sociale del Comune (Ambito Territoriale Sociale n. 6)",
  indirizzo: "Piazza Perticari 12, 61039 San Costanzo (PU)",
  telefono: "0721 951225",
  email: "assistentesociale@comune.san-costanzo.pu.it",
  pec: "",
  orari: "Lunedì 8:45-12:30; martedì e giovedì 8:30-13:30 e 15:30-18:30; mercoledì 8:30-12:30. Orari indicativi, possono cambiare: conferma all'ufficio prima di andare.",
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
      title: "Servizi Sociali – San Costanzo",
      subtitle: "Assistente sociale del Comune (Ambito Territoriale Sociale n. 6) · Piazza Perticari 12, 61039 San Costanzo (PU) · Tel. 0721 951225",
      action: { type: "tel", value: "0721951225" },
    },
    {
      icon: "medkit-outline",
      title: "AST Pesaro Urbino",
      subtitle: "Esenzione ticket per patologia e invalidità, scelta del medico e servizi sanitari del territorio",
      action: { type: "web", value: "https://www.ast-pesarourbino.it" },
    },
  ],

  trasporto: "Chiedi ai Servizi Sociali (0721 951225) quali servizi di trasporto sociale sono attivi. Puoi rivolgerti anche alle associazioni di volontariato della zona (Croce Rossa, Pubbliche Assistenze, Misericordie).",

  esenzioneTicket: {
    label: "AST Pesaro Urbino · Esenzioni ticket",
    url: "https://www.ast-pesarourbino.it",
  },

  daVerificare: true,
  dimostrativo: true,
};

// Passo 4 e 5: servizi sociali con fonte.
sanCostanzo.percorsoTerritorio = percorso(sanCostanzo.puntiSupporto, [0]);
