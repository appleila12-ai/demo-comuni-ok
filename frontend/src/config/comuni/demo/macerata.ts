import type { ComuneConfig } from "../types";
import { INPS_SPERIMENTAZIONE } from "../percorso";
import { percorso } from "../percorso";

// Comune di Macerata (MC) — VERSIONE DIMOSTRATIVA, SCHEDA SNELLA (14 ottobre 2026).
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Recapiti verificati il 23/12/2026: Pagina del Comune aggiornata il 01/10/2024, servizio tuttora indicato come attivo; recapiti e orari dello sportello.
// Da fare: confermare eventuali variazioni agli orari; bonus del Comune, associazioni, sport e tempo libero; verificare l'azienda sanitaria.
export const macerata: ComuneConfig = {
  slug: "macerata",
  tipo: "comune",
  nome: "Comune di Macerata",
  nomeBreve: "Macerata",
  delEnte: "del Comune di Macerata",
  soggetto: "Il Comune",
  provincia: "MC",
  regione: "Marche",

  ente: "Servizi Sociali",
  responsabile: "Ufficio di Promozione Sociale – Ambito Territoriale Sociale 15",
  indirizzo: "Viale Trieste 24, 62100 Macerata (MC)",
  telefono: "0733 256465",
  email: "ups@comune.macerata.it",
  pec: "",
  orari: "Lunedì, mercoledì e venerdì 9:00–13:00",
  sitoWeb: "https://www.comune.macerata.it/servizio/ufficio-di-promozione-sociale-u-p-s-ambito-territoriale-sociale-n-15/",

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
      title: "Ufficio di Promozione Sociale – Macerata",
      subtitle: "Orientamento gratuito ai servizi per i residenti · Viale Trieste 24 · Tel. 0733 256465 (anche 0733 256243 e 0733 256563)",
      action: { type: "tel", value: "0733256465" },
    },
    {
      icon: "medkit-outline",
      title: "AST Macerata",
      subtitle: "Esenzione ticket per patologia e invalidità, scelta del medico e servizi sanitari del territorio",
      action: { type: "web", value: "https://www.ast-macerata.marche.it" },
    },
  ],

  trasporto:
    "Chiedi ai Servizi Sociali del Comune quali servizi di trasporto sociale sono attivi. Puoi rivolgerti anche alle associazioni di volontariato della zona (Croce Rossa, Pubbliche Assistenze, Misericordie) e alle associazioni che trovi nella sezione Associazioni.",

  esenzioneTicket: {
    label: "AST Macerata · Esenzioni ticket",
    url: "https://www.ast-macerata.marche.it",
  },

  daVerificare: true,
  dimostrativo: true,
};

// Passi 4 e 5: voci già in scheda con fonte. Passi 1-3 vuoti: nessun recapito verificato (29/10/2026).
macerata.percorsoTerritorio = percorso(macerata.puntiSupporto, [0]);

// Passo 1: provincia in sperimentazione INPS (messaggio INPS n. 2600 del 05/09/2025).
macerata.percorsoTerritorio = { ...macerata.percorsoTerritorio, 1: [INPS_SPERIMENTAZIONE] };
