import type { ComuneConfig } from "../types";
import { INPS_TERZA_FASE, percorso } from "../percorso";

// Comune di Jesi (AN) — VERSIONE DIMOSTRATIVA, SCHEDA SNELLA (19 ottobre 2026).
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Recapiti verificati il 23/12/2026: La pagina del Comune https://www.comune.jesi.an.it/w/asp-ambito-9-2 conferma sede e telefono; email ordinaria dal sito dell'ASP (senza data esposta).
// Da fare: contatto diretto e orari del segretariato sociale; bonus del Comune, associazioni, sport e tempo libero; verificare l'azienda sanitaria.
export const jesi: ComuneConfig = {
  slug: "jesi",
  tipo: "comune",
  nome: "Comune di Jesi",
  nomeBreve: "Jesi",
  delEnte: "del Comune di Jesi",
  soggetto: "Il Comune",
  provincia: "AN",
  regione: "Marche",

  ente: "Servizi Sociali",
  responsabile: "Azienda pubblica Servizi alla Persona (ASP) Ambito 9 – recapiti generali",
  indirizzo: "Via Gramsci 95, 60035 Jesi (AN)",
  telefono: "0731 236911",
  email: "asp.ambitonove@aspambitonove.it",
  pec: "protocollo.comune.jesi@legalmail.it",
  orari: "",
  sitoWeb: "https://www.aspambitonove.it/chisiamo/",

  logo: null,

  theme: {
    warm: "#B49AC7",
    warmSoft: "#EEE6F4",
    warmDark: "#5A3E73",
    cream: "#F6F3F8",
  },

  puntiSupporto: [
    {
      icon: "people-outline",
      title: "ASP Ambito 9 – Jesi",
      subtitle: "Chiama l'Azienda per sapere come accedere al servizio sociale competente · Via Gramsci 95 · Tel. 0731 236911",
      action: { type: "tel", value: "0731236911" },
    },
    {
      icon: "business-outline",
      title: "ASP Ambito 9",
      subtitle: "Azienda Servizi alla Persona: gestisce le funzioni socio-assistenziali dell'ambito di Jesi",
      action: { type: "web", value: "https://www.aspambitonove.it/" },
    },
    {
      icon: "medkit-outline",
      title: "AST Ancona",
      subtitle: "Esenzione ticket per patologia e invalidità, scelta del medico e servizi sanitari del territorio",
      action: { type: "web", value: "https://www.ast-ancona.marche.it" },
    },
  ],

  trasporto:
    "Chiedi ai Servizi Sociali del Comune quali servizi di trasporto sociale sono attivi. Puoi rivolgerti anche alle associazioni di volontariato della zona (Croce Rossa, Pubbliche Assistenze, Misericordie) e alle associazioni che trovi nella sezione Associazioni.",

  esenzioneTicket: {
    label: "AST Ancona · Esenzioni ticket",
    url: "https://www.ast-ancona.marche.it",
  },

  daVerificare: true,
  dimostrativo: true,
};

// Passo 1: provincia nella terza fase della sperimentazione INPS (dal 1° marzo 2026).
jesi.percorsoTerritorio = { ...percorso(jesi.puntiSupporto, [0]), ...jesi.percorsoTerritorio, 1: [INPS_TERZA_FASE] };
