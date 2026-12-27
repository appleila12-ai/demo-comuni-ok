import type { ComuneConfig } from "../types";
import { INPS_TERZA_FASE } from "../percorso";
import { percorso } from "../percorso";

// Comune di Ascoli Piceno (AP) — VERSIONE DIMOSTRATIVA.
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Recapiti verificati il 23/12/2026: Pagina Politiche Sociali (senza data esposta): orari e numero di prenotazione dello sportello, distinti dagli uffici amministrativi. Email dell'Ambito confermata dall'avviso autismo 29/04/2026: https://www.comune.ap.it/flex/cm/pages/ServeAttachment.php/L/IT/D/1%252F9%252F5%252FD.5928322914e279391e69/P/BLOB%3AID%3D27692/E/pdf?mode=download.
// Da fare: email propria dello sportello; bonus del Comune, associazioni, sport e tempo libero.
export const ascoliPiceno: ComuneConfig = {
  slug: "ascoli-piceno",
  tipo: "comune",
  nome: "Comune di Ascoli Piceno",
  nomeBreve: "Ascoli Piceno",
  delEnte: "del Comune di Ascoli Piceno",
  soggetto: "Il Comune",
  provincia: "AP",
  regione: "Marche",

  ente: "Servizi Sociali",
  responsabile: "Sportello Sociale – Servizio Politiche Sociali (email dell'Ambito 22)",
  indirizzo: "Via Berardo Tucci 3 (Casa Albergo Ferrucci), 63100 Ascoli Piceno (AP)",
  telefono: "329 3603850",
  email: "ambitosociale22@comune.ap.it",
  pec: "comune.ap@pec.it",
  orari: "Lunedì, mercoledì e venerdì 8:30–12:30, su appuntamento da prendere telefonicamente negli orari dello sportello",
  sitoWeb: "https://www.comune.ap.it/flex/cm/pages/ServeBLOB.php/L/IT/IDPagina/20765",

  logo: null,

  theme: {
    warm: "#CFAC8B",
    warmSoft: "#F2E7DD",
    warmDark: "#6E4B2A",
    cream: "#F6F4F2",
  },

  puntiSupporto: [
    {
      icon: "people-outline",
      title: "Sportello Sociale – Ascoli Piceno",
      subtitle: "Casa Albergo Ferrucci, Via Berardo Tucci 3 · Per appuntamenti tel. 329 3603850 negli orari dello sportello",
      action: { type: "tel", value: "3293603850" },
    },
    {
      icon: "business-outline",
      title: "Ambito Territoriale Sociale 22",
      subtitle: "Ambito sociale con capofila Ascoli Piceno per i servizi sociali del territorio",
      action: { type: "tel", value: "0736298500" },
    },
    {
      icon: "medkit-outline",
      title: "AST Ascoli Piceno",
      subtitle: "Esenzione ticket per patologia e invalidità, prenotazioni e distretti sanitari",
      action: { type: "web", value: "https://www.ast-ascoli.marche.it" },
    },
  ],

  trasporto: "Chiedi ai Servizi Sociali di Ascoli Piceno (329 3603850) quali servizi di trasporto sociale sono attivi. Puoi rivolgerti anche alle associazioni di volontariato della zona (Croce Rossa, Pubbliche Assistenze, Misericordie).",

  esenzioneTicket: {
    label: "AST Ascoli Piceno · Esenzioni ticket",
    url: "https://www.ast-ascoli.marche.it",
  },

  daVerificare: true,
  dimostrativo: true,
};

// Passi 4 e 5: voci già in scheda con fonte. Passi 1-3 vuoti: nessun recapito verificato (29/10/2026).
ascoliPiceno.percorsoTerritorio = percorso(ascoliPiceno.puntiSupporto, [0, 1]);

// Passo 1: provincia nella terza fase della sperimentazione INPS (dal 1° marzo 2026).
ascoliPiceno.percorsoTerritorio = { ...ascoliPiceno.percorsoTerritorio, 1: [INPS_TERZA_FASE] };
