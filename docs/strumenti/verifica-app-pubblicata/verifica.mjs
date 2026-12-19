#!/usr/bin/env node
// TutelApp · Verifica app pubblicata — test end-to-end in browser reale (Playwright).
// SOLA LETTURA: apre pagine pubbliche, non scrive nulla, non pubblica nulla, nessun dato personale.
// Procedura e limiti: vedi SKILL.md in questa cartella.
//
// Uso (dalla radice del repository):
//   npm install --no-save --prefix /tmp/pw playwright   # una volta (Chrome: --canale chrome)
//   NODE_PATH=/tmp/pw/node_modules node docs/strumenti/verifica-app-pubblicata/verifica.mjs \
//     --base https://tutelapp.it --comuni bari,trani --giorni 3 --out /tmp/verifica
//
// Opzioni: --base URL  --comuni a,b  --ids id1,id2  --giorni N (misure con scadenza entro N giorni
//   da oggi, e scadute da non oltre 10)  --max N (limite misure, default 30)  --pausa ms (default 1500)
//   --canale chrome|chromium  --commit SHA  --out cartella  --solo-elenco (non apre il browser)
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";

const arg = (n, d) => { const i = process.argv.indexOf("--" + n); return i < 0 ? d : (process.argv[i + 1]?.startsWith("--") || i + 1 >= process.argv.length ? true : process.argv[i + 1]); };
const BASE = String(arg("base", "https://tutelapp.it")).replace(/\/$/, "");
const COMUNI = String(arg("comuni", "bari")).split(",").filter(Boolean);
const IDS = arg("ids", "") ? String(arg("ids")).split(",") : null;
const GIORNI = Number(arg("giorni", 3));
const MAX = Number(arg("max", 30));
const PAUSA = Number(arg("pausa", 1500));
const OUT = String(arg("out", "verifica-out"));
const CANALE = String(arg("canale", "chromium"));
const COMMIT = String(arg("commit", process.env.GITHUB_SHA || "non indicato"));
const SOLO_ELENCO = arg("solo-elenco", false) === true;
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../..");
const TZ = "Europe/Rome";

// ---- data e ora locali (Europe/Rome) ---------------------------------------------------------
const adesso = new Date();
const parti = Object.fromEntries(new Intl.DateTimeFormat("it-IT", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(adesso).map(p => [p.type, p.value]));
const OGGI = `${parti.year}-${parti.month}-${parti.day}`;
const ORA = `${parti.hour}:${parti.minute}`;
const giorniTra = (a, b) => Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 864e5);

// ---- lettura dei dati: src/lib/bonus.ts (nessuna copia, nessuna scrittura) ----------------------
async function leggiBonus() {
  const src = fs.readFileSync(path.join(ROOT, "frontend/src/lib/bonus.ts"), "utf8")
    .replace(/import \{ comune \} from "@\/src\/config\/comune";/, 'const comune = { regione: "x", slug: "x" };');
  const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "bonus-")), "bonus.ts");
  fs.writeFileSync(tmp, src);
  const m = await import(tmp); // richiede Node 22 (tipi rimossi in automatico)
  return m.BONUS;
}

// scadenza oraria scritta nel testo «quando» (es. «alle ore 12:00 del 16/12/2026» o «alle 12:00 del 16 dicembre 2026»)
const MESI = { gennaio: 1, febbraio: 2, marzo: 3, aprile: 4, maggio: 5, giugno: 6, luglio: 7, agosto: 8, settembre: 9, ottobre: 10, novembre: 11, dicembre: 12 };
function scadenzaOraria(quando = "") {
  // Si prende l'ULTIMA data con ora (la chiusura), escludendo «dalle ore…» (l'apertura).
  const t = quando.toLowerCase();
  const trovate = [];
  for (const m of t.matchAll(/(?<![a-z])(?:alle|entro le)(?: ore)? (\d{1,2})[:.](\d{2}) del (\d{1,2})\/(\d{1,2})\/(\d{4})/g))
    trovate.push({ data: `${m[5]}-${m[4].padStart(2, "0")}-${m[3].padStart(2, "0")}`, ora: `${m[1].padStart(2, "0")}:${m[2]}` });
  for (const m of t.matchAll(/(?<![a-z])(?:alle|entro le)(?: ore)? (\d{1,2})[:.](\d{2}) del (\d{1,2}) ([a-z]+) (\d{4})/g))
    if (MESI[m[4]]) trovate.push({ data: `${m[5]}-${String(MESI[m[4]]).padStart(2, "0")}-${m[3].padStart(2, "0")}`, ora: `${m[1].padStart(2, "0")}:${m[2]}` });
  trovate.sort((a, b) => (a.data + a.ora).localeCompare(b.data + b.ora));
  return trovate.at(-1) ?? null; // ora non scritta: NON si deduce
}

// stato che l'app dovrebbe mostrare oggi (regola in src/lib/bonus.ts: in scadenza negli ultimi 7 giorni, scaduto dal giorno dopo, nascosto dopo 10 giorni)
function statoAtteso(b) {
  if (b.stato === "chiuso" || b.stato === "da-verificare" || !b.scade) return { stato: b.stato, visibile: true };
  const g = giorniTra(OGGI, b.scade);
  if (g < -10) return { stato: "nascosto", visibile: false };
  if (g < 0) return { stato: "scaduto", visibile: true };
  if (g <= 7) return { stato: "in-scadenza", visibile: true };
  return { stato: b.stato, visibile: true };
}
const ETICHETTA = { "in-scadenza": /In scadenza: ultimo giorno/i, scaduto: /Scaduto il/i, aperto: /Aperto|Aperta/i, attivo: /Attivo/i, chiuso: /Chiuso/i };

// ---- scelta delle misure ---------------------------------------------------------------------
const tutte = await leggiBonus();
let misure = tutte.filter(b => IDS ? IDS.includes(b.id) : (b.scade && giorniTra(OGGI, b.scade) <= GIORNI && giorniTra(OGGI, b.scade) >= -10));
const totaleCandidate = misure.length;
misure = misure.slice(0, MAX);
const nonTestate = misure.length < totaleCandidate ? totaleCandidate - misure.length : 0;
const comuniDi = (b) => b.comuni?.length ? COMUNI.filter(c => b.comuni.includes(c)) : COMUNI; // varianti pertinenti
const coppie = misure.flatMap(b => comuniDi(b).map(c => ({ b, c })));

fs.mkdirSync(path.join(OUT, "schermate"), { recursive: true });
const rapporto = { generatoIl: adesso.toISOString(), oraLocale: `${OGGI} ${ORA} ${TZ}`, base: BASE, commitRepository: COMMIT, deploy: null, criterio: { giorni: GIORNI, ids: IDS, max: MAX }, risultati: [], totali: {}, nonTestate: { misureOltreIlLimite: nonTestate }, limiti: [] };
if (SOLO_ELENCO) {
  console.log(JSON.stringify(coppie.map(({ b, c }) => ({ id: b.id, comune: c, scade: b.scade, atteso: statoAtteso(b).stato, oraScadenza: scadenzaOraria(b.quando) })), null, 2));
  process.exit(0);
}

// ---- browser ----------------------------------------------------------------------------------
const req = createRequire(import.meta.url);
const { chromium } = req("playwright");
const browser = await chromium.launch(CANALE === "chrome" ? { channel: "chrome" } : {});
const VIEWPORT = { desktop: { width: 1280, height: 900 }, mobile: { width: 375, height: 812 } };

async function verificaUna(b, comuneSlug, vp) {
  const r = { id: b.id, comune: comuneSlug, viewport: vp, percorso: [], esito: null, asserzioni: {}, errori: [], schermata: null, fonteIstituzionale: { url: b.fonte.url, label: b.fonte.label, controllatoIl: b.verificatoIl, nota: "dato del repository; NON riletto da questa verifica" } };
  const ctx = await browser.newContext({ viewport: VIEWPORT[vp], locale: "it-IT", timezoneId: TZ, isMobile: vp === "mobile" });
  const page = await ctx.newPage();
  page.on("pageerror", e => r.errori.push("pageerror: " + e.message.slice(0, 200)));
  try {
    const u1 = `${BASE}/${comuneSlug}`;
    const resp = await page.goto(u1, { waitUntil: "networkidle", timeout: 45000 });
    r.percorso.push({ passo: "home del Comune", url: u1, http: resp?.status() });
    if (!resp || resp.status() >= 400) { r.esito = "accesso_fallito"; r.errori.push(`HTTP ${resp?.status()}`); return r; }
    const intestazione = await page.getByText(new RegExp(`Comune di ${comuneSlug.replace(/-/g, " ")}`, "i")).first().isVisible({ timeout: 15000 }).catch(() => false);
    r.asserzioni.comuneSelezionato = intestazione;
    // Percorso: si prova prima il clic su un collegamento visibile; altrimenti URL diretta (dichiarata).
    const u2 = `${BASE}/bonus`;
    await page.goto(u2, { waitUntil: "networkidle", timeout: 45000 });
    r.percorso.push({ passo: "Bonus e contributi", url: u2, modo: "URL diretta (stato del Comune mantenuto dall'app)", nota: "nessun clic dalla home: da migliorare" });
    const scheda = page.locator(`[data-testid="bonus-${b.id}"]`).or(page.getByText(b.titolo, { exact: false }).first());
    const trovata = await scheda.first().waitFor({ timeout: 15000 }).then(() => true).catch(() => false);
    const att = statoAtteso(b);
    if (!trovata) { r.esito = att.visibile ? "misura_assente" : "verificata"; r.asserzioni.assenteComeAtteso = !att.visibile; if (att.visibile) r.errori.push("titolo non trovato nella pagina Bonus"); return r; }
    const corpo = await page.locator("body").innerText();
    const blocco = corpo.slice(Math.max(0, corpo.indexOf(b.titolo) - 200), corpo.indexOf(b.titolo) + 2500); // zona della scheda
    r.asserzioni.titolo = corpo.includes(b.titolo);
    r.asserzioni.quando = !b.quando || blocco.replace(/\s+/g, " ").includes(b.quando.replace(/\s+/g, " ").slice(0, 60));
    r.asserzioni.fonteEtichetta = corpo.includes(b.fonte.label.slice(0, 40));
    r.asserzioni.controllatoIl = blocco.includes(`Controllato il ${b.verificatoIl}`);
    r.asserzioni.linkFonte = (await page.locator(`a[href="${b.fonte.url}"]`).count()) > 0 || blocco.includes("Apri la fonte ufficiale"); // il link può essere aperto da Linking: si controlla almeno il pulsante
    const et = ETICHETTA[att.stato];
    r.asserzioni.stato = et ? et.test(blocco) : null;
    r.asserzioni.statoAtteso = att.stato;
    // scadenza oraria: se l'ora scritta nella fonte è già passata ma l'app dice ancora «In scadenza» → osservazione (non si inventa l'ora se manca)
    const so = scadenzaOraria(b.quando);
    if (so) {
      const passata = so.data < OGGI || (so.data === OGGI && so.ora <= ORA);
      r.asserzioni.scadenzaOraria = { ...so, passataOra: passata };
      if (passata && /In scadenza: ultimo giorno/i.test(blocco)) r.osservazioni = [`Il termine ${so.data} ore ${so.ora} è passato ma la scheda dice ancora «In scadenza»: lo stato cambia solo il giorno dopo.`];
    } else r.asserzioni.scadenzaOraria = "ora non scritta nel testo: non dedotta";
    const falliti = Object.entries(r.asserzioni).filter(([k, v]) => v === false).map(([k]) => k);
    r.esito = falliti.length ? "difformita" : "verificata";
    if (falliti.length) r.errori.push("asserzioni fallite: " + falliti.join(", "));
    const f = path.join(OUT, "schermate", `${b.id}__${comuneSlug}__${vp}.png`);
    await scheda.first().screenshot({ path: f }).catch(() => page.screenshot({ path: f }));
    r.schermata = path.relative(OUT, f);
  } catch (e) { r.esito = "accesso_fallito"; r.errori.push(String(e.message || e).slice(0, 300)); }
  finally { await ctx.close(); }
  return r;
}

// intestazioni della home: impronta del deploy (il sito non espone un ID di deploy: si registrano ETag e Last-Modified)
try { const h = await fetch(BASE + "/", { method: "HEAD" }); rapporto.deploy = { etag: h.headers.get("etag"), lastModified: h.headers.get("last-modified"), date: h.headers.get("date"), nota: "ID deploy Netlify non esposto dal sito" }; } catch (e) { rapporto.deploy = { errore: String(e.message) }; }

for (const { b, c } of coppie) for (const vp of ["desktop", "mobile"]) {
  rapporto.risultati.push(await verificaUna(b, c, vp));
  await new Promise(r => setTimeout(r, PAUSA)); // limite di carico
}
await browser.close();

const conta = k => rapporto.risultati.filter(r => r.esito === k).length;
rapporto.totali = { combinazioni: rapporto.risultati.length, verificata: conta("verificata"), difformita: conta("difformita"), misura_assente: conta("misura_assente"), accesso_fallito: conta("accesso_fallito") };
rapporto.limiti = [`Comuni testati: ${COMUNI.join(", ")}. Tutti gli altri Comuni sono NON VERIFICATI.`, "La verifica UI non rilegge le fonti istituzionali: la data di controllo è quella scritta nel repository.", "Percorso: URL diretta /bonus dopo la scelta del Comune, non un clic dalla home."];
fs.writeFileSync(path.join(OUT, "rapporto.json"), JSON.stringify(rapporto, null, 2));

const md = [`# Verifica app pubblicata — ${rapporto.oraLocale}`, "", `- Sito: ${BASE} · commit repository: ${COMMIT}`, `- Deploy: ${JSON.stringify(rapporto.deploy)}`, `- Totali: **${rapporto.totali.verificata} verificate** · ${rapporto.totali.difformita} difformità · ${rapporto.totali.misura_assente} assenti · ${rapporto.totali.accesso_fallito} accessi falliti (su ${rapporto.totali.combinazioni})`, `- Non verificati: ${nonTestate} misure oltre il limite --max; tutti i Comuni non elencati.`, "", "| Misura | Comune | Schermo | Esito | Note |", "|---|---|---|---|---|",
  ...rapporto.risultati.map(r => `| ${r.id} | ${r.comune} | ${r.viewport} | ${r.esito} | ${[...(r.errori || []), ...(r.osservazioni || [])].join("; ") || "—"} |`), "", "## Limiti", ...rapporto.limiti.map(l => "- " + l), ""].join("\n");
fs.writeFileSync(path.join(OUT, "rapporto.md"), md);
console.log(md);
process.exitCode = rapporto.totali.difformita || rapporto.totali.misura_assente || rapporto.totali.accesso_fallito ? 1 : 0;
