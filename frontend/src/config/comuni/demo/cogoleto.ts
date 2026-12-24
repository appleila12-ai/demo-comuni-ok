import type { ComuneConfig } from "../types";
import { INPS_SPERIMENTAZIONE } from "../percorso";

// Comune di Cogoleto (GE) — VERSIONE DIMOSTRATIVA.
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Recapiti letti il 24/12/2026 da pagine istituzionali (vedi docs/registro/2026-12-24-liguria-capofila.md).
export const cogoleto: ComuneConfig = {
  slug: "cogoleto",
  tipo: "comune",
  nome: "Comune di Cogoleto",
  nomeBreve: "Cogoleto",
  delEnte: "del Comune di Cogoleto",
  soggetto: "Il Comune",
  provincia: "GE",
  regione: "Liguria",

  ente: "Servizi Sociali",
  responsabile: "Ufficio Servizi Sociali",
  indirizzo: "Via Rati 66, 16016 Cogoleto (GE)",
  telefono: "010 91701",
  email: "responsabile.sociali@comune.cogoleto.ge.it",
  pec: "protocollo@pec.comune.cogoleto.ge.it",
  orari: "Lun e Mer 9:00–12:00 e 15:00–17:00; Gio 9:00–12:00 su prenotazione",
  sitoWeb: "https://www.comune.cogoleto.ge.it/amministrazione/uffici/ufficio_10.html",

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
      title: "Servizi Sociali – Cogoleto",
      subtitle: "Ufficio Servizi Sociali · Via Rati 66, 16016 Cogoleto (GE) · Tel. 010 91701",
      action: { type: "tel", value: "01091701" },
    },
    {
      icon: "medkit-outline",
      title: "ASL 3 Genovese",
      subtitle: "Esenzione ticket per patologia e invalidità, prenotazioni e distretti sanitari",
      action: { type: "web", value: "https://www.asl3.liguria.it/" },
    },
  ],

  trasporto: "Chiedi ai Servizi Sociali di Cogoleto (010 91701) quali servizi di trasporto sociale sono attivi. Puoi rivolgerti anche alle associazioni di volontariato della zona (Croce Rossa, Pubbliche Assistenze, Misericordie).",

  esenzioneTicket: {
    label: "ASL 3 Genovese · Esenzioni ticket",
    url: "https://www.asl3.liguria.it/",
  },

  daVerificare: true,
  dimostrativo: true,
};

// Passo 1: provincia in sperimentazione INPS (messaggio INPS n. 2600 del 05/09/2025).
cogoleto.percorsoTerritorio = { ...cogoleto.percorsoTerritorio, 1: [INPS_SPERIMENTAZIONE] };
