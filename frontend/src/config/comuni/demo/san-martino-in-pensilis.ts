import type { ComuneConfig } from "../types";
import { INPS_TERZA_FASE, percorso } from "../percorso";

// Comune di San Martino in Pensilis (CB) — VERSIONE DIMOSTRATIVA, SCHEDA SNELLA (22 dicembre 2026).
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Fonte dei recapiti: pagina del Comune di Termoli sull'Ambito sociale, letta il 22/12/2026; Ambito Basso Molise (33 Comuni) confermato dal sito del Comune di Montenero di Bisaccia.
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
  responsabile: "Ambito Territoriale Sociale Basso Molise (capofila Comune di Termoli)",
  indirizzo: "Via Sannitica 5, 86039 Termoli (CB)",
  telefono: "0875 712201",
  email: "ambito.termoli@comune.termoli.cb.it",
  pec: "",
  orari: "Ufficio di Piano dell'Ambito, a Termoli: lunedì, mercoledì e venerdì 9:00-11:00; martedì e giovedì 15:30-17:00. Orari indicativi, possono cambiare: conferma all'ufficio prima di andare.",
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
      title: "Servizi Sociali – San Martino in Pensilis",
      subtitle: "Ambito Territoriale Sociale Basso Molise (capofila Comune di Termoli) · Via Sannitica 5, 86039 Termoli (CB) · Tel. 0875 712201",
      action: { type: "tel", value: "0875712201" },
    },
    {
      icon: "medkit-outline",
      title: "ASReM Molise",
      subtitle: "Esenzione ticket per patologia e invalidità, scelta del medico e servizi sanitari del territorio",
      action: { type: "web", value: "https://www.asrem.molise.it" },
    },
  ],

  trasporto: "Chiedi ai Servizi Sociali (0875 712201) quali servizi di trasporto sociale sono attivi. Puoi rivolgerti anche alle associazioni di volontariato della zona (Croce Rossa, Pubbliche Assistenze, Misericordie).",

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
