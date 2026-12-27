import type { Chiarimento, Risposta } from "./ricerca";

const caduta = /\b(?:cadut[oaie]|cadere)\b/;
const prevenzione = /\b(?:prevenzione|prevenire|evitare)\b/;
const contestoLavorativo = /\b(?:al lavoro|sul lavoro|in fabbrica|in cantiere|durante il turno|in itinere|inail)\b/;
const pericoloImmediato = /\b(?:non respira|non risponde|ha perso conoscenza|e incosciente|emergenza)\b/;
const bisognoDiSostegno = /\b(?:non riesco piu a (?:seguirl[oa]|assisterl[oa]|occuparmi)|mi serve una pausa|ho bisogno di una pausa|sono (?:stanc[oa]|esaust[oa]) (?:di assistere|di occuparmi))\b/;

type EsitoCaregiver =
  | { risposta: Risposta; mostraEmergenza?: boolean }
  | { domanda: Chiarimento };

export function ricercaCaregiver(testoNormalizzato: string): EsitoCaregiver | undefined {
  const q = testoNormalizzato;
  if (caduta.test(q) && (pericoloImmediato.test(q) || (!contestoLavorativo.test(q) && !prevenzione.test(q)))) {
    return {
      risposta: {
        id: "caduta",
        titolo: "Una persona è caduta?",
        testo: "Se la situazione è grave o c’è un pericolo immediato, chiama il 112. Per orientarti negli altri casi, consulta i contatti sanitari del tuo territorio.",
        route: "/salute",
        bottone: "Contatti sanitari",
        chiavi: [],
      },
      mostraEmergenza: true,
    };
  }
  if (/^(?:sono )?(?:stanc[oa]|esaust[oa])$/.test(q)) {
    return {
      domanda: {
        id: "fatica",
        domanda: "Ti serve una mano per assistere qualcuno?",
        opzioni: [
          { label: "Sì, mi serve supporto", route: "/territorio?bisogno=parlare" },
          { label: "Cerco aiuto per me", route: "/territorio" },
        ],
      },
    };
  }
  if (bisognoDiSostegno.test(q)) {
    return {
      risposta: {
        id: "sostegno-caregiver",
        titolo: "Mi serve una mano",
        testo: "Puoi chiedere ai Servizi sociali del tuo territorio quali aiuti o possibilità di sollievo puoi valutare. Per iniziare, racconta in quale momento della giornata ti serve più aiuto.",
        route: "/territorio?bisogno=parlare",
        bottone: "Parla con i Servizi sociali",
        chiavi: [],
      },
    };
  }
  if (/^(?:(?:devo|come posso|come faccio a) )?(?:spostarl[oa]|muoverl[oa]|trasferirl[oa])$/.test(q)) {
    return {
      domanda: {
        id: "mobilita-caregiver",
        domanda: "Ti serve aiuto per gli spostamenti in casa o fuori?",
        opzioni: [
          { label: "Muoversi in casa", route: "/territorio?bisogno=cure-domicilio" },
          { label: "Spostarsi fuori", route: "/territorio?bisogno=trasporto-sociale" },
        ],
      },
    };
  }
}
