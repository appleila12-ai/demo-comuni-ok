import type { ComuneConfig } from "../types";

// Comune di Santo Stefano al Mare (IM) — VERSIONE DIMOSTRATIVA, SCHEDA SNELLA (31 dicembre 2026).
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Sportello di segretariato sociale: sede e orari dalla risposta dell'ATS 2 Sanremese (Ambito sociale) del 31/12/2026.
// Sito del Comune: indirizzo dell'Indice PA (AgID). Nessun telefono né email in scheda: i recapiti ricevuti sono di singoli operatori o caselle non dedicate e non si pubblicano.
// Trasporto sociale «L'Ambito che si muove»: avvio annunciato a gennaio 2027, NON ancora confermato operativo.
// Da fare: telefono e email dello sportello, se l'accesso è libero o su appuntamento, bonus del Comune, associazioni, sport e tempo libero.
export const santoStefanoAlMare: ComuneConfig = {
  slug: "santo-stefano-al-mare",
  tipo: "comune",
  nome: "Comune di Santo Stefano al Mare",
  nomeBreve: "Santo Stefano al Mare",
  delEnte: "del Comune di Santo Stefano al Mare",
  soggetto: "Il Comune",
  provincia: "IM",
  regione: "Liguria",

  ente: "Sportello di segretariato sociale (ATS 2 Sanremese)",
  responsabile: "",
  indirizzo: "Lungomare Capitano D'Albertis 4, Santo Stefano al Mare",
  telefono: "",
  email: "",
  pec: "",
  orari: "Lunedì 14:30–16:30; martedì 8:00–11:00; mercoledì 14:30–17:00; giovedì 10:30–12:30; venerdì 8:30–10:00 (sportello ATS 2 Sanremese; indicativi, possono cambiare: conferma all'ufficio prima di andare)",
  sitoWeb: "https://www.comune.santostefanoalmare.im.it",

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
      title: "Segretariato sociale · Santo Stefano al Mare",
      subtitle: "Lungomare Capitano D'Albertis 4, Santo Stefano al Mare. Sportello di segretariato sociale dell'ATS 2 Sanremese. Lunedì 14:30–16:30; martedì 8:00–11:00; mercoledì 14:30–17:00; giovedì 10:30–12:30; venerdì 8:30–10:00. Orari indicativi, possono cambiare: conferma all'ufficio prima di andare. Non è ancora confermato se l'accesso sia libero o su appuntamento. Sono gli orari dello sportello dell'ATS, non quelli dell'ufficio comunale. Fonte: risposta dell'ATS 2 Sanremese, 31/12/2026.",
      action: { type: "web", value: "https://www.comune.santostefanoalmare.im.it" },
    },
  ],

  trasporto: "L'ATS 2 Sanremese ha comunicato il 31/12/2026 che il servizio «L'Ambito che si muove» è previsto in avvio a gennaio 2027 per i 14 Comuni dell'Ambito: non è ancora confermato come attivo e non c'è una data certa. Sono previsti l'accompagnamento protetto di anziani, anche con disabilità, in grado di camminare; il trasporto di persone con disabilità, anche minorenni, verso centri della provincia di Imperia; il trasporto degli studenti delle superiori nelle zone poco servite dal trasporto pubblico al rientro da scuola. Si accede con domanda individuale ai servizi sociali del territorio: non prenotare direttamente a chi gestisce il servizio. Costi e condizioni non sono ancora definitivi: chiedi conferma ai Servizi Sociali. Puoi rivolgerti anche alle associazioni di volontariato della zona (Croce Rossa, Pubbliche Assistenze, Misericordie).",

  esenzioneTicket: {
    label: "ASL 1 Imperiese · Esenzioni ticket",
    url: "https://www.asl1.liguria.it",
  },

  daVerificare: true,
  dimostrativo: true,
};
