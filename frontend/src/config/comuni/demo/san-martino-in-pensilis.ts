import type { ComuneConfig } from "../types";
import { INPS_TERZA_FASE, percorso } from "../percorso";

// Comune di San Martino in Pensilis (CB) — VERSIONE DIMOSTRATIVA, SCHEDA SNELLA (22 dicembre 2026).
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Recapiti locali verificati il 23/12/2026 sulla pagina Ufficio Servizi Sociali del Comune, aggiornata il 05/11/2025, e sulla scheda mensa aggiornata il 06/08/2026. Per i diversi riferimenti agli Ambiti vedi registro.
// Da fare: bonus del Comune, associazioni, sport e tempo libero.
export const sanMartinoInPensilis: ComuneConfig = {
  slug: "san-martino-in-pensilis",
  tipo: "comune",
  nome: "Comune di San Martino in Pensilis",
  nomeBreve: "San Martino in Pensilis",
  delEnte: "del Comune di San Martino in Pensilis",
  soggetto: "Il Comune",
  provincia: "CB",
  regione: "Molise",

  ente: "Servizi Sociali",
  responsabile: "Ufficio Servizi Sociali del Comune",
  indirizzo: "Largo Baronale 15, 86046 San Martino in Pensilis (CB)",
  telefono: "0875 604243",
  email: "sociale@comune.sanmartinoinpensilis.cb.it",
  pec: "comune.sanmartinoinpensiliscb@legalmail.it",
  orari: "Al telefono seleziona l’interno 4. Su prenotazione: lunedì–venerdì 8:30–12:30; martedì e giovedì anche 16:00–18:00.",
  sitoWeb: "https://www.comune.sanmartinoinpensilis.cb.it/amministrazione/uffici/ufficio_11.html",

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
      title: "Servizi Sociali – San Martino in Pensilis",
      subtitle: "Ufficio Servizi Sociali del Comune · Largo Baronale 15, 86046 San Martino in Pensilis (CB) · Tel. 0875 604243 (interno 4)",
      action: { type: "tel", value: "0875604243" },
    },
    {
      icon: "medkit-outline",
      title: "ASReM Molise",
      subtitle: "Esenzione ticket per patologia e invalidità, scelta del medico e servizi sanitari del territorio",
      action: { type: "web", value: "https://www.asrem.molise.it" },
    },
  ],

  trasporto: "Chiedi ai Servizi Sociali (0875 604243, interno 4) quali servizi di trasporto sociale sono attivi. Puoi rivolgerti anche alle associazioni di volontariato della zona (Croce Rossa, Pubbliche Assistenze, Misericordie).",

  esenzioneTicket: {
    label: "ASReM Molise · Esenzioni ticket",
    url: "https://www.asrem.molise.it",
  },

  daVerificare: true,
  dimostrativo: true,
};

// Passo 4 e 5: servizi sociali con fonte.
sanMartinoInPensilis.percorsoTerritorio = percorso(sanMartinoInPensilis.puntiSupporto, [0]);

// Passo 1: provincia nella terza fase della sperimentazione INPS (dal 1° marzo 2026).
sanMartinoInPensilis.percorsoTerritorio = { ...sanMartinoInPensilis.percorsoTerritorio, 1: [INPS_TERZA_FASE] };
