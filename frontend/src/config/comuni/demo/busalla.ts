import type { ComuneConfig } from "../types";
import { INPS_SPERIMENTAZIONE } from "../percorso";

// Comune di Busalla (GE) — VERSIONE DIMOSTRATIVA.
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Recapiti letti il 24/12/2026 da pagine istituzionali (vedi docs/registro/2026-12-24-liguria-capofila.md).
export const busalla: ComuneConfig = {
  slug: "busalla",
  tipo: "comune",
  nome: "Comune di Busalla",
  nomeBreve: "Busalla",
  delEnte: "del Comune di Busalla",
  soggetto: "Il Comune",
  provincia: "GE",
  regione: "Liguria",

  ente: "Servizi Sociali",
  responsabile: "Area Sociale",
  indirizzo: "Piazza Macciò 1, 16012 Busalla (GE)",
  telefono: "010 97683212",
  email: "servizisociali@comune.busalla.ge.it",
  orari: "Orari: vedi il sito del Comune o telefona",
  sitoWeb: "https://www.halleyweb.com/c010006/zf/index.php/uffici/index/detail/categoria/80/id/13",

  logo: null,

  theme: {
    warm: "#8BCFC9",
    warmSoft: "#DDF2F0",
    warmDark: "#2A6E68",
    cream: "#F2F6F6",
  },

  puntiSupporto: [
    {
      icon: "people-outline",
      title: "Servizi Sociali – Busalla",
      subtitle: "Area Sociale · Piazza Macciò 1, 16012 Busalla (GE) · Tel. 010 97683212",
      action: { type: "tel", value: "01097683212" },
    },
    {
      icon: "medkit-outline",
      title: "ASL 3 Genovese",
      subtitle: "Esenzione ticket per patologia e invalidità, prenotazioni e distretti sanitari",
      action: { type: "web", value: "https://www.asl3.liguria.it/" },
    },
  ],

  trasporto: "Chiedi ai Servizi Sociali di Busalla (010 97683212) quali servizi di trasporto sociale sono attivi. Puoi rivolgerti anche alle associazioni di volontariato della zona (Croce Rossa, Pubbliche Assistenze, Misericordie).",

  esenzioneTicket: {
    label: "ASL 3 Genovese · Esenzioni ticket",
    url: "https://www.asl3.liguria.it/",
  },

  daVerificare: true,
  dimostrativo: true,
};

// Passo 1: provincia in sperimentazione INPS (messaggio INPS n. 2600 del 05/09/2025).
busalla.percorsoTerritorio = { ...busalla.percorsoTerritorio, 1: [INPS_SPERIMENTAZIONE] };
