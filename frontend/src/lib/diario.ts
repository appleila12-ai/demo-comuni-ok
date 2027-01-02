// "Il mio diario": lettura e salvataggio sul dispositivo. La logica vera è in diarioCore.ts
// (pura e provata con npm run prova:diario). Nessun dato esce dal telefono.

import { storage } from "@/src/utils/storage";
import { aggiornaPromemoria } from "@/src/lib/promemoriaApp";
import {
  DIARIO_KEY,
  DIARIO_VUOTO,
  leggiDiario,
  senzaDataPasso,
  type Diario,
} from "@/src/lib/diarioCore";

export async function caricaDiario(): Promise<Diario> {
  const raw = await storage.getItem<string>(DIARIO_KEY, "");
  return leggiDiario(raw);
}

export async function salvaDiario(d: Diario): Promise<boolean> {
  // Un diario vuoto non lascia nulla sul telefono (così non conta come "dati personali")
  const ok = d.voci.length === 0 ? await storage.removeItem(DIARIO_KEY) : await storage.setItem(DIARIO_KEY, JSON.stringify(d));
  if (ok) {
    // L'agenda legge direttamente il diario: nessuna scrittura in una seconda
    // chiave. Un problema dei promemoria non annulla un diario già salvato.
    try { await aggiornaPromemoria(); } catch { /* l'archivio è già aggiornato */ }
  }
  return ok;
}

/** Cancella tutto il diario e le scadenze che ne erano nate. */
export async function cancellaDiario(): Promise<boolean> {
  return salvaDiario({ ...DIARIO_VUOTO, voci: [] });
}

/**
 * Quando la persona toglie dall'agenda una scadenza nata da un passo, il passo resta nel diario
 * ma senza data: altrimenti la scadenza ricomparirebbe al prossimo salvataggio.
 */
export async function togliDataPasso(passoId: string): Promise<boolean> {
  const d = await caricaDiario();
  const nuovo = senzaDataPasso(d, passoId);
  if (JSON.stringify(nuovo) === JSON.stringify(d)) return true;
  return salvaDiario(nuovo);
}
