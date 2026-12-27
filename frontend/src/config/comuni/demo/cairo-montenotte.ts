import type { ComuneConfig } from "../types";
import { INPS_TERZA_FASE } from "../percorso";

// Comune di Cairo Montenotte (SV) — VERSIONE DIMOSTRATIVA.
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Recapiti letti il 24/12/2026 da pagine istituzionali (vedi docs/registro/2026-12-24-liguria-capofila.md).
export const cairoMontenotte: ComuneConfig = {
  slug: "cairo-montenotte",
  tipo: "comune",
  nome: "Comune di Cairo Montenotte",
  nomeBreve: "Cairo Montenotte",
  delEnte: "del Comune di Cairo Montenotte",
  soggetto: "Il Comune",
  provincia: "SV",
  regione: "Liguria",

  ente: "Servizi Sociali",
  responsabile: "Servizio Politiche Sociali",
  indirizzo: "Via Fratelli Francia 12, 17014 Cairo Montenotte (SV)",
  telefono: "019 5090656",
  email: "servizisociali@comunecairo.it",
  orari: "Orari: vedi il sito del Comune o telefona",
  sitoWeb: "https://sportellosemplice.comunecairomontenotte.it/unita-organizzativa/servizio-politiche-sociali",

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
      title: "Servizi Sociali – Cairo Montenotte",
      subtitle: "Servizio Politiche Sociali · Via Fratelli Francia 12, 17014 Cairo Montenotte (SV) · Tel. 019 5090656",
      action: { type: "tel", value: "0195090656" },
    },
    {
      icon: "business-outline",
      title: "Ambito Territoriale Sociale n. 6 Bormide",
      subtitle: "Cairo Montenotte è il Comune capofila dell'Ambito sociale",
      action: { type: "web", value: "https://sportellosemplice.comunecairomontenotte.it/unita-organizzativa/servizio-politiche-sociali" },
    },
    {
      icon: "medkit-outline",
      title: "ASL 2 Savonese",
      subtitle: "Esenzione ticket per patologia e invalidità, prenotazioni e distretti sanitari",
      action: { type: "web", value: "https://www.asl2.liguria.it/" },
    },
  ],

  trasporto: "Chiedi ai Servizi Sociali di Cairo Montenotte (019 5090656) quali servizi di trasporto sociale sono attivi. Puoi rivolgerti anche alle associazioni di volontariato della zona (Croce Rossa, Pubbliche Assistenze, Misericordie).",

  esenzioneTicket: {
    label: "ASL 2 Savonese · Esenzioni ticket",
    url: "https://www.asl2.liguria.it/",
  },

  daVerificare: true,
  dimostrativo: true,
};

// Passo 1: provincia nella terza fase della sperimentazione INPS (dal 1° marzo 2026).
cairoMontenotte.percorsoTerritorio = { ...cairoMontenotte.percorsoTerritorio, 1: [INPS_TERZA_FASE] };
