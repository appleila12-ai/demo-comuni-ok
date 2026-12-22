import type { ComuneConfig } from "../types";
import { percorso } from "../percorso";

// Comune di Cartoceto (PU) — VERSIONE DIMOSTRATIVA, SCHEDA SNELLA (22 dicembre 2026).
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Fonte dei recapiti: pagina Contatti dell'ATS 7 su ambito7fossombrone.it, letta il 22/12/2026.
// Da fare: bonus del Comune, associazioni, sport e tempo libero.
export const cartoceto: ComuneConfig = {
  slug: "cartoceto",
  tipo: "comune",
  nome: "Comune di Cartoceto",
  nomeBreve: "Cartoceto",
  delEnte: "del Comune di Cartoceto",
  soggetto: "Il Comune",
  provincia: "PU",
  regione: "Marche",

  ente: "Servizi Sociali",
  responsabile: "Servizi sociali del Comune (Ambito Territoriale Sociale n. 7)",
  indirizzo: "Via San Paolo 2, loc. Lucrezia, 61030 Cartoceto (PU)",
  telefono: "0721 898123",
  email: "assistentesociale@comune.cartoceto.pu.it",
  pec: "",
  orari: "Sportello di promozione sociale: martedì e mercoledì 8:00-13:00; giovedì 8:30-12:30. Assistente sociale: interno 6. Orari indicativi, possono cambiare: conferma all'ufficio prima di andare.",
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
      title: "Servizi Sociali – Cartoceto",
      subtitle: "Servizi sociali del Comune (Ambito Territoriale Sociale n. 7) · Via San Paolo 2, loc. Lucrezia, 61030 Cartoceto (PU) · Tel. 0721 898123",
      action: { type: "tel", value: "0721898123" },
    },
    {
      icon: "medkit-outline",
      title: "AST Pesaro Urbino",
      subtitle: "Esenzione ticket per patologia e invalidità, scelta del medico e servizi sanitari del territorio",
      action: { type: "web", value: "https://www.ast-pesarourbino.it" },
    },
  ],

  trasporto: "Chiedi ai Servizi Sociali (0721 898123) quali servizi di trasporto sociale sono attivi. Puoi rivolgerti anche alle associazioni di volontariato della zona (Croce Rossa, Pubbliche Assistenze, Misericordie).",

  esenzioneTicket: {
    label: "AST Pesaro Urbino · Esenzioni ticket",
    url: "https://www.ast-pesarourbino.it",
  },

  daVerificare: true,
  dimostrativo: true,
};

// Passo 4 e 5: servizi sociali con fonte.
cartoceto.percorsoTerritorio = percorso(cartoceto.puntiSupporto, [0]);
