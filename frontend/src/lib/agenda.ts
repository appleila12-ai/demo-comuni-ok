// Agenda: le date indipendenti restano nell'archivio esistente del Comune;
// i passi datati si leggono sempre dal diario unico della persona.
// Nessuna copia di un passo deve essere salvata nell'archivio delle date indipendenti.

import { storage } from "@/src/utils/storage";
import { SCADENZE_KEY, type Scadenza } from "@/src/lib/scadenze";
import { DIARIO_KEY, leggiDiario, leggiScadenzeManuali, soleScadenzeManuali, sincronizzaScadenze, type Diario } from "@/src/lib/diarioCore";

export async function caricaDateIndipendenti(): Promise<Scadenza[]> {
  return leggiScadenzeManuali<Scadenza>(await storage.getItem<string>(SCADENZE_KEY, ""));
}

export async function salvaDateIndipendenti(lista: Scadenza[]): Promise<boolean> {
  return storage.setItem(SCADENZE_KEY, JSON.stringify(soleScadenzeManuali(lista)));
}

export async function caricaAgendaConDiario(): Promise<{ lista: Scadenza[]; diario: Diario }> {
  const [manuali, rawDiario] = await Promise.all([
    caricaDateIndipendenti(),
    storage.getItem<string>(DIARIO_KEY, ""),
  ]);
  const diario = leggiDiario(rawDiario);
  return { lista: sincronizzaScadenze(manuali, diario), diario };
}

export async function caricaAgenda(): Promise<Scadenza[]> {
  return (await caricaAgendaConDiario()).lista;
}
