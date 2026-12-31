import type { ComuneConfig } from "../types";

// Comune di Ceriana (IM) — VERSIONE DIMOSTRATIVA, SCHEDA SNELLA (31 dicembre 2026).
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Sportello di segretariato sociale: sede e orari dalla risposta dell'ATS 2 Sanremese (Ambito sociale) del 31/12/2026.
// Sito del Comune: indirizzo dell'Indice PA (AgID). Nessun telefono né email in scheda: i recapiti ricevuti sono di singoli operatori o caselle non dedicate e non si pubblicano.
// Trasporto sociale «L'Ambito che si muove»: avvio annunciato a gennaio 2027, NON ancora confermato operativo.
// Da fare: telefono e email dello sportello, se l'accesso è libero o su appuntamento, bonus del Comune, associazioni, sport e tempo libero.
export const ceriana: ComuneConfig = {
  slug: "ceriana",
  tipo: "comune",
  nome: "Comune di Ceriana",
  nomeBreve: "Ceriana",
  delEnte: "del Comune di Ceriana",
  soggetto: "Il Comune",
  provincia: "IM",
  regione: "Liguria",

  ente: "Sportello di segretariato sociale (ATS 2 Sanremese)",
  responsabile: "",
  indirizzo: "Corso Italia 141, Ceriana",
  telefono: "",
  email: "",
  pec: "",
  orari: "2° venerdì del mese, 8:30–10:30 (sportello ATS 2 Sanremese; indicativi, possono cambiare: conferma all'ufficio prima di andare)",
  sitoWeb: "https://www.comune.ceriana.im.it",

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
      title: "Segretariato sociale · Ceriana",
      subtitle: "Corso Italia 141, Ceriana. Sportello di segretariato sociale dell'ATS 2 Sanremese. 2° venerdì del mese, 8:30–10:30. Orari indicativi, possono cambiare: conferma all'ufficio prima di andare. Non è ancora confermato se l'accesso sia libero o su appuntamento. Differiscono dal calendario 2026 precedente: conferma all'ufficio. Fonte: risposta dell'ATS 2 Sanremese, 31/12/2026.",
      action: { type: "web", value: "https://www.comune.ceriana.im.it" },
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
