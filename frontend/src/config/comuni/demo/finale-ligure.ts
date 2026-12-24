import type { ComuneConfig } from "../types";
import { INPS_TERZA_FASE } from "../percorso";

// Comune di Finale Ligure (SV) — VERSIONE DIMOSTRATIVA.
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Recapiti letti il 24/12/2026 da pagine istituzionali (vedi docs/registro/2026-12-24-liguria-capofila.md).
export const finaleLigure: ComuneConfig = {
  slug: "finale-ligure",
  tipo: "comune",
  nome: "Comune di Finale Ligure",
  nomeBreve: "Finale Ligure",
  delEnte: "del Comune di Finale Ligure",
  soggetto: "Il Comune",
  provincia: "SV",
  regione: "Liguria",

  ente: "Servizi Sociali",
  responsabile: "Ufficio Servizi Sociali – Attività d'Ambito",
  indirizzo: "Via Pertica 29, 17024 Finale Ligure (SV)",
  telefono: "019 6890247",
  email: "sociale@comunefinaleligure.it",
  pec: "comunefinaleligure@legalmail.it",
  orari: "Orari: vedi il sito del Comune o telefona",
  sitoWeb: "https://www.comune.finaleligure.sv.it/it/unita_organizzative/ufficio-servizi-sociali-ats22",

  logo: null,

  theme: {
    warm: "#CFB58B",
    warmSoft: "#F2EADD",
    warmDark: "#6E542A",
    cream: "#F6F5F2",
  },

  puntiSupporto: [
    {
      icon: "people-outline",
      title: "Servizi Sociali – Finale Ligure",
      subtitle: "Ufficio Servizi Sociali – Attività d'Ambito · Via Pertica 29, 17024 Finale Ligure (SV) · Tel. 019 6890247",
      action: { type: "tel", value: "0196890247" },
    },
    {
      icon: "business-outline",
      title: "Ambito Territoriale Sociale n. 5 Finalese",
      subtitle: "Finale Ligure è il Comune capofila dell'Ambito sociale",
      action: { type: "web", value: "https://www.comune.finaleligure.sv.it/it/unita_organizzative/ufficio-servizi-sociali-ats22" },
    },
    {
      icon: "medkit-outline",
      title: "ASL 2 Savonese",
      subtitle: "Esenzione ticket per patologia e invalidità, prenotazioni e distretti sanitari",
      action: { type: "web", value: "https://www.asl2.liguria.it/" },
    },
  ],

  trasporto: "Chiedi ai Servizi Sociali di Finale Ligure (019 6890247) quali servizi di trasporto sociale sono attivi. Puoi rivolgerti anche alle associazioni di volontariato della zona (Croce Rossa, Pubbliche Assistenze, Misericordie).",

  esenzioneTicket: {
    label: "ASL 2 Savonese · Esenzioni ticket",
    url: "https://www.asl2.liguria.it/",
  },

  daVerificare: true,
  dimostrativo: true,
};

// Passo 1: provincia nella terza fase della sperimentazione INPS (dal 1° marzo 2026).
finaleLigure.percorsoTerritorio = { ...finaleLigure.percorsoTerritorio, 1: [INPS_TERZA_FASE] };
