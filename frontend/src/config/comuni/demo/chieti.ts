import type { ComuneConfig } from "../types";
import { INPS_TERZA_FASE } from "../percorso";
import { percorso } from "../percorso";

// Comune di Chieti (CH) — VERSIONE DIMOSTRATIVA, SCHEDA SNELLA (14 ottobre 2026).
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Verificato solo il sito del Comune (link ufficiale). Pagina "Salute, benessere e assistenza" del sito del Comune (controllato il 14 ottobre 2026). Il link dell'azienda sanitaria è da verificare.
// Sede e orari del Segretariato Sociale: avviso «Carta Dedicata a Te 2026» sul sito del Comune (dicembre 2026); sportello di Chieti Scalo (Villaggio Celdit, lunedì 9-13) da notizia del 13/03/2026.
// Da fare: bonus del Comune, associazioni, sport e tempo libero.
export const chieti: ComuneConfig = {
  slug: "chieti",
  tipo: "comune",
  nome: "Comune di Chieti",
  nomeBreve: "Chieti",
  delEnte: "del Comune di Chieti",
  soggetto: "Il Comune",
  provincia: "CH",
  regione: "Abruzzo",

  ente: "Servizi Sociali",
  responsabile: "",
  indirizzo: "Segretariato Sociale, Viale Amendola 53, 66100 Chieti",
  // Segretariato sociale, Carta dei servizi del Comune (data non indicata), consultata il 10/11/2026. Altro numero: 0871 341330.
  telefono: "0871 341566",
  email: "segretariato.sociale@comune.chieti.it",
  pec: "",
  orari: "Dal lunedì al venerdì 9:00-12:30; martedì e giovedì anche 15:30-17:00. Sportello a Chieti Scalo (Villaggio Celdit): lunedì 9:00-13:00. Orari indicativi, possono cambiare: conferma all'ufficio prima di andare.",
  sitoWeb: "https://comune.chieti.it/servizi-categoria/salute-benessere-e-assistenza/",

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
      title: "Servizi Sociali del Comune",
      subtitle: "Primo ascolto sociale: recapiti e orari sono sul sito del Comune",
      action: { type: "web", value: "https://comune.chieti.it/servizi-categoria/salute-benessere-e-assistenza/" },
    },
    {
      icon: "medkit-outline",
      title: "ASL Lanciano Vasto Chieti",
      subtitle: "Esenzione ticket per patologia e invalidità, scelta del medico e servizi sanitari del territorio",
      action: { type: "web", value: "https://www.asl2abruzzo.it" },
    },
  ],

  trasporto:
    "Chiedi ai Servizi Sociali del Comune quali servizi di trasporto sociale sono attivi. Puoi rivolgerti anche alle associazioni di volontariato della zona (Croce Rossa, Pubbliche Assistenze, Misericordie) e alle associazioni che trovi nella sezione Associazioni.",

  esenzioneTicket: {
    label: "ASL Lanciano Vasto Chieti · Esenzioni ticket",
    url: "https://www.asl2abruzzo.it",
  },

  daVerificare: true,
  dimostrativo: true,
};

// Passi 4 e 5: voci già in scheda con fonte. Passi 1-3 vuoti: nessun recapito verificato (29/10/2026).
chieti.percorsoTerritorio = percorso(chieti.puntiSupporto, [0]);

// Passo 1: provincia nella terza fase della sperimentazione INPS (dal 1° marzo 2026).
chieti.percorsoTerritorio = { ...chieti.percorsoTerritorio, 1: [INPS_TERZA_FASE] };
