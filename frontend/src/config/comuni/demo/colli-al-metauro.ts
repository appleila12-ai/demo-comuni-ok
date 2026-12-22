import type { ComuneConfig } from "../types";
import { percorso } from "../percorso";

// Comune di Colli al Metauro (PU) — VERSIONE DIMOSTRATIVA, SCHEDA SNELLA (22 dicembre 2026).
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Fonte dei recapiti: pagina Contatti dell'ATS 7 su ambito7fossombrone.it, letta il 22/12/2026.
// Da fare: bonus del Comune, associazioni, sport e tempo libero.
export const colliAlMetauro: ComuneConfig = {
  slug: "colli-al-metauro",
  tipo: "comune",
  nome: "Comune di Colli al Metauro",
  nomeBreve: "Colli al Metauro",
  delEnte: "del Comune di Colli al Metauro",
  soggetto: "Il Comune",
  provincia: "PU",
  regione: "Marche",

  ente: "Servizi Sociali",
  responsabile: "Servizi sociali del Comune (Ambito Territoriale Sociale n. 7)",
  indirizzo: "Piazza Italia 11, loc. Montemaggiore al Metauro, 61036 Colli al Metauro (PU)",
  telefono: "0721 892999",
  email: "assistentesociale@comune.collialmetauro.pu.it",
  pec: "",
  orari: "Sportello di promozione sociale: martedì, mercoledì e giovedì 8:00-14:00. Orari indicativi, possono cambiare: conferma all'ufficio prima di andare.",
  sitoWeb: "https://www.ambito7fossombrone.it/contatti",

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
      title: "Servizi Sociali – Colli al Metauro",
      subtitle: "Servizi sociali del Comune (Ambito Territoriale Sociale n. 7) · Piazza Italia 11, loc. Montemaggiore al Metauro, 61036 Colli al Metauro (PU) · Tel. 0721 892999",
      action: { type: "tel", value: "0721892999" },
    },
    {
      icon: "medkit-outline",
      title: "AST Pesaro Urbino",
      subtitle: "Esenzione ticket per patologia e invalidità, scelta del medico e servizi sanitari del territorio",
      action: { type: "web", value: "https://www.ast-pesarourbino.it" },
    },
  ],

  trasporto: "Chiedi ai Servizi Sociali (0721 892999) quali servizi di trasporto sociale sono attivi. Puoi rivolgerti anche alle associazioni di volontariato della zona (Croce Rossa, Pubbliche Assistenze, Misericordie).",

  esenzioneTicket: {
    label: "AST Pesaro Urbino · Esenzioni ticket",
    url: "https://www.ast-pesarourbino.it",
  },

  daVerificare: true,
  dimostrativo: true,
};

// Passo 4 e 5: servizi sociali con fonte.
colliAlMetauro.percorsoTerritorio = percorso(colliAlMetauro.puntiSupporto, [0]);
