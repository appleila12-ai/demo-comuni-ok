import type { ComuneConfig } from "../types";
import { INPS_SPERIMENTAZIONE, percorso } from "../percorso";

// Comune di Isernia (IS) — VERSIONE DIMOSTRATIVA, SCHEDA SNELLA (14 ottobre 2026).
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Recapiti verificati il 23/12/2026: Sito dell'Ambito, pagina Segretariato Sociale (senza data esposta); contatti dell'ufficio e accesso libero. Il nuovo assetto regionale Alto Molise è documentato nel Piano sociale regionale 2025, ma gli orari locali non sono pubblicati.
// Da fare: orari dello sportello nel nuovo assetto di Ambito; bonus del Comune, associazioni, sport e tempo libero; verificare l'azienda sanitaria.
export const isernia: ComuneConfig = {
  slug: "isernia",
  tipo: "comune",
  nome: "Comune di Isernia",
  nomeBreve: "Isernia",
  delEnte: "del Comune di Isernia",
  soggetto: "Il Comune",
  provincia: "IS",
  regione: "Molise",

  ente: "Servizi Sociali",
  responsabile: "Ambito Territoriale Sociale – Segretariato sociale (recapiti dell'Ufficio di Piano)",
  indirizzo: "Piazza Marconi 3, 86170 Isernia (IS)",
  telefono: "0865 449275",
  email: "ufficiodipiano@ambitosociale.isernia.it",
  pec: "comuneisernia@pec.it",
  orari: "",
  sitoWeb: "https://www.atsisernia.com/segretariato-sociale/",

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
      title: "Segretariato sociale – Isernia",
      subtitle: "Per orientarti tra i servizi sociali e sociosanitari, contatta l'Ambito: Piazza Marconi 3 · Tel. 0865 449275",
      action: { type: "tel", value: "0865449275" },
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

// Passo 1: provincia in sperimentazione INPS (messaggio INPS n. 2600 del 05/09/2025).
isernia.percorsoTerritorio = { ...percorso(isernia.puntiSupporto, [0]), ...isernia.percorsoTerritorio, 1: [INPS_SPERIMENTAZIONE] };
