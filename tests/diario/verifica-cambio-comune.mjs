import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { readFileSync } from "node:fs";

// Esegui i moduli dell'app contro uno storage in memoria che replica la
// separazione delle agende per Comune e la chiave unica del diario.
const finti = new Map();
let comune = "milano";
let fallisce = false;
let promemoria = 0;
const key = (k) => k === "tutelapp:diario" ? k : k + "@" + comune;
globalThis.__agendaTest = {
  storage: {
    async getItem(k, fallback) { return finti.get(key(k)) ?? fallback; },
    async setItem(k, val) { if (fallisce) return false; finti.set(key(k), val); return true; },
    async removeItem(k) { if (fallisce) return false; finti.delete(key(k)); return true; },
  },
  async aggiornaPromemoria() { promemoria += 1; },
};
const frontend = new URL("../../frontend/", import.meta.url);
registerHooks({ resolve(specifier, context, next) {
  if (specifier === "@/src/utils/storage") return { url: "data:text/javascript,export const storage=globalThis.__agendaTest.storage", shortCircuit: true };
  if (specifier === "@/src/lib/promemoriaApp") return { url: "data:text/javascript,export const aggiornaPromemoria=globalThis.__agendaTest.aggiornaPromemoria", shortCircuit: true };
  if (specifier.startsWith("@/")) return next(new URL(specifier.slice(2) + ".ts", frontend).href, context);
  return next(specifier, context);
}});

const { caricaAgenda, salvaDateIndipendenti, caricaDateIndipendenti } = await import("../../frontend/src/lib/agenda.ts");
const { salvaDiario, caricaDiario, cancellaDiario, togliDataPasso } = await import("../../frontend/src/lib/diario.ts");
const { conVoce, conPassoFatto, senzaVoce, leggiScadenzeManuali } = await import("../../frontend/src/lib/diarioCore.ts");
const { calcolaEventi } = await import("../../frontend/src/lib/scadenze.ts");

const milano = { id: "altro-1", tipo: "altro", data: "2027-01-04", titolo: "indipendente Milano", ora: "10:00", nota: "non toccare" };
const sg = { id: "altro-2", tipo: "altro", data: "2027-01-07", titolo: "indipendente San Giuliano" };
const step = { id: "p1", testo: "passo originale", data: "2027-01-05", fatto: false };
const voce = { id: "v1", creata: "2026-12-28T10:00:00Z", data: "2026-12-28", titolo: "Incontro", passi: [step], documenti: [] };
let d = { versione: 1, voci: [voce] };
const vecchia = { id: "passo-p1", tipo: "altro", data: "2027-01-03", titolo: "copia obsoleta" };
finti.set("tutelapp:scadenze@milano", JSON.stringify([milano, vecchia, vecchia]));
finti.set("tutelapp:scadenze@sg", JSON.stringify([sg, vecchia]));
const scadenze = async (c) => { comune = c; return caricaAgenda(); };
const passo = (l) => l.filter(s => s.id.startsWith("passo-"));
const atteso = (manuale, lista, data) => {
  assert.deepEqual(lista.filter(s => !s.id.startsWith("passo-")), [manuale]);
  assert.equal(passo(lista).length, 1);
  assert.equal(passo(lista)[0].data, data);
};
await salvaDiario(d);
atteso(milano, await scadenze("milano"), "2027-01-05");
atteso(sg, await scadenze("sg"), "2027-01-05");
d = conVoce(await caricaDiario(), { ...voce, passi: [{...step, testo: "passo modificato", data: "2027-01-08"}] });
assert.equal(await salvaDiario(d), true);
assert.equal(await salvaDiario(d), true); // idempotenza
atteso(milano, await scadenze("milano"), "2027-01-08");
atteso(sg, await scadenze("sg"), "2027-01-08");
assert.equal(calcolaEventi(await caricaAgenda()).filter(e => e.id.startsWith("passo-")).length, 1);
assert.equal(await salvaDateIndipendenti(await caricaAgenda()), true);
assert.deepEqual(JSON.parse(finti.get("tutelapp:scadenze@sg")), [sg]); // nessuna copia derivata
assert.deepEqual(await caricaDateIndipendenti(), [sg]);
assert.equal(await salvaDiario(conPassoFatto(await caricaDiario(),"v1","p1",true)), true);
assert.deepEqual(await scadenze("milano"), [milano]);
assert.deepEqual(await scadenze("sg"), [sg]);
assert.equal(await salvaDiario(conPassoFatto(await caricaDiario(),"v1","p1",false)), true);
finti.set("tutelapp:scadenze@sg", JSON.stringify([sg, vecchia]));
fallisce = true;
assert.equal(await togliDataPasso("p1"), false);
assert.equal(passo(await caricaAgenda())[0].data, "2027-01-08");
fallisce = false;
assert.equal(await togliDataPasso("p1"), true);
assert.equal((await caricaDiario()).voci[0].passi[0].data, undefined);
assert.deepEqual(await scadenze("milano"), [milano]);
assert.deepEqual(await scadenze("sg"), [sg]);
assert.equal(await salvaDiario(d), true);
assert.equal(await salvaDiario(senzaVoce(await caricaDiario(),"v1")), true);
assert.deepEqual(await scadenze("milano"), [milano]);
assert.deepEqual(await scadenze("sg"), [sg]);
assert.equal(await salvaDiario(d), true);
assert.equal(await cancellaDiario(), true);
assert.deepEqual(await scadenze("milano"), [milano]);
assert.deepEqual(await scadenze("sg"), [sg]);
assert.deepEqual(leggiScadenzeManuali(JSON.stringify([milano,vecchia])),[milano]);
assert.ok(promemoria > 0);
const src = (file) => readFileSync(new URL(file,frontend),"utf8");
assert(src("src/lib/promemoriaApp.ts").includes("caricaAgenda()"));
assert(src("src/lib/cassetto.ts").includes("caricaAgenda()"));
assert(src("src/components/RiprendiHome.tsx").includes("caricaAgendaConDiario()"));
assert(src("src/components/ScadenzeSezione.tsx").includes("caricaAgendaConDiario()"));
assert(src("src/lib/copia.ts").includes("soleScadenzeManuali(lista)"));
console.log("PASS: Milano/San Giuliano, ricarica, modifica ripetuta, completamento, eliminazione data/nota/diario, errore di scrittura, date indipendenti e copie obsolete; lettori Home, Agenda, Cassetto, promemoria e copia collegati.");
