import type { ComuneConfig } from "../types";
import { INPS_TERZA_FASE } from "../percorso";

// Comune di Cordignano (TV) — VERSIONE DIMOSTRATIVA, SCHEDA SNELLA (21 dicembre 2026).
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Servizi Sociali: telefono 0438 779713 ed email sociale@comune.cordignano.tv.it dalla risposta dei Servizi Sociali del Comune, 18/12/2026.
// Sito del Comune: https://www.comune.cordignano.tv.it (avviso «Contributo per trasporto scolastico di studenti con disabilità» 2026 in evidenza, letto il 21/12/2026).
// Scadenza e stato dell'avviso NON verificati (la pagina non è leggibile in modo automatico): non indicati in app, si rimanda ai Servizi Sociali.
// ULSS 2 Marca Trevigiana: esenzione ticket come per gli altri Comuni dell'azienda (pagina ufficiale già usata per Conegliano).
// Da fare: indirizzo e orari dei Servizi Sociali; scadenza del contributo trasporto; bonus del Comune, associazioni, sport e tempo libero.
export const cordignano: ComuneConfig = {
  slug: "cordignano",
  tipo: "comune",
  nome: "Comune di Cordignano",
  nomeBreve: "Cordignano",
  delEnte: "del Comune di Cordignano",
  soggetto: "Il Comune",
  provincia: "TV",
  regione: "Veneto",

  ente: "Servizi Sociali",
  responsabile: "",
  indirizzo: "",
  telefono: "0438 779713",
  email: "sociale@comune.cordignano.tv.it",
  pec: "",
  orari: "",
  sitoWeb: "https://www.comune.cordignano.tv.it",

  logo: null,

  theme: {
    warm: "#8BBECF",
    warmSoft: "#DDEDF2",
    warmDark: "#2A5D6E",
    cream: "#F2F5F6",
  },

  puntiSupporto: [
    {
      icon: "people-outline",
      title: "Servizi Sociali – Cordignano",
      subtitle:
        "Per il contributo trasporto scolastico di studenti con disabilità e per altri contributi o servizi, contatta i Servizi Sociali: Tel. 0438 779713 · sociale@comune.cordignano.tv.it",
      action: { type: "tel", value: "0438779713" },
    },
    {
      icon: "medkit-outline",
      title: "ULSS 2 Marca Trevigiana",
      subtitle: "Esenzione ticket per patologia e invalidità, prenotazioni e distretti sanitari",
      action: { type: "web", value: "https://www.aulss2.veneto.it/Richiedere-lesenzione-per-patologia" },
    },
  ],

  trasporto:
    "Contatta i Servizi Sociali di Cordignano (0438 779713) per sapere quali servizi di trasporto e quali contributi per il trasporto scolastico di studenti con disabilità sono attivi. Puoi rivolgerti anche alle associazioni di volontariato della zona (Croce Rossa, Pubbliche Assistenze, Misericordie).",

  esenzioneTicket: {
    label: "ULSS 2 Marca Trevigiana · Esenzioni ticket",
    url: "https://www.aulss2.veneto.it/Richiedere-lesenzione-per-patologia",
  },

  daVerificare: true,
  dimostrativo: true,
};

// Passo 1: provincia nella terza fase della sperimentazione INPS (dal 1° marzo 2026).
cordignano.percorsoTerritorio = { ...cordignano.percorsoTerritorio, 1: [INPS_TERZA_FASE] };
