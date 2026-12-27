import type { ComuneConfig } from "../types";
import { INPS_SPERIMENTAZIONE, percorso } from "../percorso";

// Comune di Civitanova Marche (MC) — VERSIONE DIMOSTRATIVA, SCHEDA SNELLA (18 ottobre 2026).
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Recapiti verificati il 23/12/2026: Confermato sia dall'ATS 14 sia dal sito comunale (https://www.comune.civitanova.mc.it/amministrazione-trasparente/org-uffici/assistenti-sociali/); pagine senza data esposta.
// Da fare: bonus del Comune, associazioni, sport e tempo libero; verificare l'azienda sanitaria.
export const civitanovaMarche: ComuneConfig = {
  slug: "civitanova-marche",
  tipo: "comune",
  nome: "Comune di Civitanova Marche",
  nomeBreve: "Civitanova Marche",
  delEnte: "del Comune di Civitanova Marche",
  soggetto: "Il Comune",
  provincia: "MC",
  regione: "Marche",

  ente: "Servizi Sociali",
  responsabile: "Sportello di segretariato sociale – Ambito Territoriale Sociale 14",
  indirizzo: "Vicolo Sforza snc, Civitanova Marche (MC)",
  telefono: "0733 822608",
  email: "sportellocivitanova@ambitosociale14.it",
  pec: "",
  orari: "Martedì e giovedì 15:00–17:30; mercoledì 9:00–12:00; venerdì 9:00–13:00",
  sitoWeb: "https://www.ambitosociale14.it/per-tutti/punto-unico-di-accesso/",

  logo: null,

  theme: {
    warm: "#E3A94A",
    warmSoft: "#F7E7C6",
    warmDark: "#A86F1F",
    cream: "#F7F3EA",
  },

  puntiSupporto: [
    {
      icon: "people-outline",
      title: "Sportello di segretariato sociale – Civitanova Marche",
      subtitle: "Per chiedere informazioni e un colloquio sui tuoi bisogni sociali · Vicolo Sforza snc · Tel. 0733 822608",
      action: { type: "tel", value: "0733822608" },
    },
    {
      icon: "medkit-outline",
      title: "Esenzione ticket per patologia e invalidità",
      subtitle: "Esenzione ticket per patologia e invalidità, scelta del medico e servizi sanitari del territorio",
      action: { type: "web", value: "https://www.salute.gov.it" },
    },
  ],

  trasporto:
    "Chiedi ai Servizi Sociali del Comune quali servizi di trasporto sociale sono attivi. Puoi rivolgerti anche alle associazioni di volontariato della zona (Croce Rossa, Pubbliche Assistenze, Misericordie) e alle associazioni che trovi nella sezione Associazioni.",

  esenzioneTicket: {
    label: "Esenzione ticket per patologia e invalidità",
    url: "https://www.salute.gov.it",
  },

  daVerificare: true,
  dimostrativo: true,
};

// Passo 1: provincia in sperimentazione INPS (messaggio INPS n. 2600 del 05/09/2025).
civitanovaMarche.percorsoTerritorio = { ...percorso(civitanovaMarche.puntiSupporto, [0]), ...civitanovaMarche.percorsoTerritorio, 1: [INPS_SPERIMENTAZIONE] };
