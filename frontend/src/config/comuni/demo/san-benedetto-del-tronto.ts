import type { ComuneConfig } from "../types";
import { INPS_TERZA_FASE, percorso } from "../percorso";

// Comune di San Benedetto del Tronto (AP) — VERSIONE DIMOSTRATIVA, SCHEDA SNELLA (18 ottobre 2026).
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Recapiti verificati il 23/12/2026: Pagina PUA dell'ATS 21 aggiornata il 13/07/2026. La locandina precedente indicava 0735 794341; si usa il contatto dello sportello pubblicato nella pagina specifica più recente.
// Da fare: confermare il numero dello sportello con l'Ambito; bonus del Comune, associazioni, sport e tempo libero; verificare l'azienda sanitaria.
export const sanBenedettoDelTronto: ComuneConfig = {
  slug: "san-benedetto-del-tronto",
  tipo: "comune",
  nome: "Comune di San Benedetto del Tronto",
  nomeBreve: "San Benedetto del Tronto",
  delEnte: "del Comune di San Benedetto del Tronto",
  soggetto: "Il Comune",
  provincia: "AP",
  regione: "Marche",

  ente: "Servizi Sociali",
  responsabile: "Punto Unico di Accesso (PUA) – sportello sociale dell'Ambito Territoriale Sociale 21",
  indirizzo: "Viale De Gasperi 124, 63074 San Benedetto del Tronto (AP)",
  telefono: "0735 794442",
  email: "pua@comunesbt.it",
  pec: "",
  orari: "Lunedì, mercoledì e venerdì 9:00–13:00",
  sitoWeb: "https://ambitosociale21.comunesbt.it/it/page/164460",

  logo: null,

  theme: {
    warm: "#D98A8A",
    warmSoft: "#F6E0E0",
    warmDark: "#8F3B3B",
    cream: "#F8F2F0",
  },

  puntiSupporto: [
    {
      icon: "people-outline",
      title: "Sportello sociale PUA – San Benedetto del Tronto",
      subtitle: "Informazioni e orientamento sui servizi sociali e sociosanitari · Viale De Gasperi 124 · Tel. 0735 794442",
      action: { type: "tel", value: "0735794442" },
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

// Passo 1: provincia nella terza fase della sperimentazione INPS (dal 1° marzo 2026).
sanBenedettoDelTronto.percorsoTerritorio = { ...percorso(sanBenedettoDelTronto.puntiSupporto, [0]), ...sanBenedettoDelTronto.percorsoTerritorio, 1: [INPS_TERZA_FASE] };
