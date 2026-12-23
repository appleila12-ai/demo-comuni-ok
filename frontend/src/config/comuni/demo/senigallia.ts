import type { ComuneConfig } from "../types";
import { INPS_TERZA_FASE, percorso } from "../percorso";

// Comune di Senigallia (AN) — VERSIONE DIMOSTRATIVA.
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Recapiti verificati il 23/12/2026: Avviso assegno di cura ATS 8 del novembre 2026, pag. 7: https://www.leterredellamarcasenone.it/wp-content/uploads/2026/11/All_A_Avviso_2026.pdf. Distingue la sede locale dalla sede legale e dall'ufficio di Ambito.
// Da fare: email specifica dello sportello comunale; bonus del Comune, associazioni, sport e tempo libero.
export const senigallia: ComuneConfig = {
  slug: "senigallia",
  tipo: "comune",
  nome: "Comune di Senigallia",
  nomeBreve: "Senigallia",
  delEnte: "del Comune di Senigallia",
  soggetto: "Il Comune",
  provincia: "AN",
  regione: "Marche",

  ente: "Servizi Sociali",
  responsabile: "Sportello Sociale – Unione Le Terre della Marca Senone (Ambito Territoriale Sociale 8)",
  indirizzo: "Via Fratelli Bandiera 11, 60019 Senigallia (AN)",
  telefono: "071 6629276",
  email: "info@leterredellamarcasenone.it",
  pec: "comune.senigallia@emarche.it",
  orari: "Lunedì–venerdì 9:00–12:00; martedì anche 15:15–17:15",
  sitoWeb: "https://www.leterredellamarcasenone.it/uffici-amministrativi/servizi-sociali/",

  logo: null,

  theme: {
    warm: "#CF8BCA",
    warmSoft: "#F2DDF0",
    warmDark: "#6E2A69",
    cream: "#F6F2F6",
  },

  puntiSupporto: [
    {
      icon: "people-outline",
      title: "Sportello Sociale – Senigallia",
      subtitle: "Via Fratelli Bandiera 11 · Tel. 071 6629276 o 071 6629277. Email generale dell'Unione dei Comuni.",
      action: { type: "tel", value: "0716629276" },
    },
    {
      icon: "business-outline",
      title: "Ambito Territoriale Sociale n. 8",
      subtitle: "Servizi sociali gestiti dall'Unione Le Terre della Marca Senone per 7 comuni",
      action: { type: "web", value: "https://www.leterredellamarcasenone.it/uffici-amministrativi/servizi-sociali/" },
    },
    {
      icon: "medkit-outline",
      title: "AST Ancona",
      subtitle: "Esenzione ticket per patologia e invalidità, prenotazioni e distretti sanitari",
      action: { type: "web", value: "https://www.ast-ancona.marche.it" },
    },
  ],

  trasporto: "Chiedi ai Servizi Sociali di Senigallia (071 6629276) quali servizi di trasporto sociale sono attivi. Puoi rivolgerti anche alle associazioni di volontariato della zona (Croce Rossa, Pubbliche Assistenze, Misericordie).",

  esenzioneTicket: {
    label: "AST Ancona · Esenzioni ticket",
    url: "https://www.ast-ancona.marche.it",
  },

  daVerificare: true,
  dimostrativo: true,
};

// Passo 1: provincia nella terza fase della sperimentazione INPS (dal 1° marzo 2026).
senigallia.percorsoTerritorio = { ...percorso(senigallia.puntiSupporto, [0]), ...senigallia.percorsoTerritorio, 1: [INPS_TERZA_FASE] };
