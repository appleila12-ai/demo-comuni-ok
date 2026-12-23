import type { ComuneConfig } from "../types";
import { percorso } from "../percorso";

// Comune di Fermo (FM) — VERSIONE DIMOSTRATIVA, SCHEDA SNELLA (14 ottobre 2026).
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Recapiti verificati il 23/12/2026: Pagina dello sportello; orari e indirizzo confermati dall'avviso Ginnastica per la terza età, aggiornato il 06/11/2026: https://www.comune.fermo.it/Novita/Avvisi/Ginnastica-per-la-terza-eta-al-via-i-corsi-in-otto-quartieri.
// Da fare: bonus del Comune, associazioni, sport e tempo libero; verificare l'azienda sanitaria.
export const fermo: ComuneConfig = {
  slug: "fermo",
  tipo: "comune",
  nome: "Comune di Fermo",
  nomeBreve: "Fermo",
  delEnte: "del Comune di Fermo",
  soggetto: "Il Comune",
  provincia: "FM",
  regione: "Marche",

  ente: "Servizi Sociali",
  responsabile: "Front office Servizi Sociali del Comune",
  indirizzo: "Via Mazzini 4, piano terra, 63900 Fermo (FM)",
  telefono: "0734 284236",
  email: "frontoffice.servizisociali@comune.fermo.it",
  pec: "protocollo@pec.comune.fermo.it",
  orari: "Lunedì–venerdì 9:00–13:00; martedì e giovedì anche 16:00–18:00",
  sitoWeb: "https://www.comune.fermo.it/Vivere-il-comune/Luoghi/Sportello-servizi-sociali",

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
      title: "Sportello Servizi Sociali – Fermo",
      subtitle: "Palazzo comunale, piano terra, Via Mazzini 4 · Tel. 0734 284236 o 0734 284279",
      action: { type: "tel", value: "0734284236" },
    },
    {
      icon: "medkit-outline",
      title: "AST Fermo",
      subtitle: "Esenzione ticket per patologia e invalidità, scelta del medico e servizi sanitari del territorio",
      action: { type: "web", value: "https://www.ast-fermo.marche.it" },
    },
  ],

  trasporto:
    "Chiedi ai Servizi Sociali del Comune quali servizi di trasporto sociale sono attivi. Puoi rivolgerti anche alle associazioni di volontariato della zona (Croce Rossa, Pubbliche Assistenze, Misericordie) e alle associazioni che trovi nella sezione Associazioni.",

  esenzioneTicket: {
    label: "AST Fermo · Esenzioni ticket",
    url: "https://www.ast-fermo.marche.it",
  },

  daVerificare: true,
  dimostrativo: true,
};

// Passi 4 e 5: servizi sociali già in scheda con fonte (lotto 18, 02/11/2026). Passi 1-3 vuoti: nessun recapito verificato.
fermo.percorsoTerritorio = percorso(fermo.puntiSupporto, [0]);
