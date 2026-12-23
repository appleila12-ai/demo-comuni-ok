import type { ComuneConfig } from "../types";
import { percorso } from "../percorso";

// Comune di Urbino (PU) — VERSIONE DIMOSTRATIVA, SCHEDA SNELLA (19 ottobre 2026).
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Recapiti verificati il 23/12/2026: Pagina Ufficio Politiche Sociali aggiornata il 17/03/2026; email dell'Ambito (non dell'Ufficio) da avviso assegno di cura 2026: https://www.comune.urbino.pu.it/fileadmin/grpmnt/ComuneUrbino/docs/bandi/2026/2026_07_13_Avviso_assegno_di_cura.pdf.
// Da fare: orari specifici dell'Ambito e email propria dell'Ufficio Politiche Sociali; bonus del Comune, associazioni, sport e tempo libero; verificare l'azienda sanitaria.
export const urbino: ComuneConfig = {
  slug: "urbino",
  tipo: "comune",
  nome: "Comune di Urbino",
  nomeBreve: "Urbino",
  delEnte: "del Comune di Urbino",
  soggetto: "Il Comune",
  provincia: "PU",
  regione: "Marche",

  ente: "Servizi Sociali",
  responsabile: "Ufficio Politiche Sociali – email dell'Ambito Territoriale Sociale 4",
  indirizzo: "Via Puccinotti 3, 61029 Urbino (PU)",
  telefono: "0722 309216",
  email: "ats4@comune.urbino.ps.it",
  pec: "comune.urbino@emarche.it",
  orari: "Ufficio Politiche Sociali: lunedì–sabato 9:00–12:00; giovedì anche 15:00–17:00",
  sitoWeb: "https://www.comune.urbino.pu.it/amministrazione/aree-amministrative/area-amministrativa/settore-affari-generali-politiche-sociali-protocollo-archivio/u/politiche-sociali-550?cHash=f10ba51bc7da3c8a8c1d7241b96e138b",

  logo: null,

  theme: {
    warm: "#CF8B9C",
    warmSoft: "#F2DDE2",
    warmDark: "#6E2A3B",
    cream: "#F6F2F3",
  },

  puntiSupporto: [
    {
      icon: "people-outline",
      title: "Ufficio Politiche Sociali – Urbino",
      subtitle: "Via Puccinotti 3 · Tel. 0722 309216 o 0722 309217. Per l'Ambito 4: ats4@comune.urbino.ps.it",
      action: { type: "tel", value: "0722309216" },
    },
    {
      icon: "medkit-outline",
      title: "AST Pesaro Urbino",
      subtitle: "Esenzione ticket per patologia e invalidità, scelta del medico e servizi sanitari del territorio",
      action: { type: "web", value: "https://www.ast-pesarourbino.it" },
    },
  ],

  trasporto:
    "Chiedi ai Servizi Sociali del Comune quali servizi di trasporto sociale sono attivi. Puoi rivolgerti anche alle associazioni di volontariato della zona (Croce Rossa, Pubbliche Assistenze, Misericordie) e alle associazioni che trovi nella sezione Associazioni.",

  esenzioneTicket: {
    label: "AST Pesaro Urbino · Esenzioni ticket",
    url: "https://www.ast-pesarourbino.it",
  },

  daVerificare: true,
  dimostrativo: true,
};

// Passi 4 e 5: servizi sociali già in scheda con fonte (lotto 18, 02/11/2026). Passi 1-3 vuoti: nessun recapito verificato.
urbino.percorsoTerritorio = percorso(urbino.puntiSupporto, [0]);
