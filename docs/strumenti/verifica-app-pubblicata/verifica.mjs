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
import { verificaRubriche } from "./verifica-rubriche.mjs";

const arg = (n, d) => { const i = process.argv.indexOf("--" + n); return i < 0 ? d : (process.argv[i + 1]?.startsWith("--") || i + 1 >= process.argv.length ? true : process.argv[i + 1]); };
const BASE = String(arg("base", "https://tutelapp.it")).replace(/\/$/, "");
const COMUNI = String(arg("comuni", "auto")).split(",").filter(Boolean);
const IDS = arg("ids", "") ? String(arg("ids")).split(",") : null;
const GIORNI = Number(arg("giorni", 7));
const MAX = Number(arg("max", 20));
const PAUSA = Number(arg("pausa", 1500));
const OUT = String(arg("out", "verifica-out"));
const CANALE = String(arg("canale", "chromium"));
const COMMIT = String(arg("commit", process.env.GITHUB_SHA || "non indicato"));
const SOLO_ELENCO = arg("solo-elenco", false) === true;
if (!Number.isInteger(GIORNI) || GIORNI < 0 || !Number.isInteger(MAX) || MAX < 1 || MAX > 30 || !Number.isFinite(PAUSA) || PAUSA < 1000) throw new Error("Limiti di esecuzione non validi");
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
  try { return await import(tmp); } finally { fs.rmSync(path.dirname(tmp), { recursive: true, force: true }); }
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

// ---- scelta delle misure ---------------------------------------------------------------------
const archivio = await leggiBonus();
const tutte = archivio.BONUS;
const anagrafica = JSON.parse(fs.readFileSync(path.join(ROOT, "frontend/src/content/comuni-istat.json"), "utf8"));
const comuni = new Map(anagrafica.map(v => [v[6], { nome: v[1], regione: v[3], scheda: v[7] === 1 }]));
const auto = COMUNI.length === 1 && COMUNI[0] === "auto";
if (!auto && COMUNI.some(c => !comuni.has(c))) throw new Error("Comune sconosciuto: " + COMUNI.filter(c => !comuni.has(c)).join(", "));
const misure = tutte.filter(b => IDS ? IDS.includes(b.id) : (b.scade && giorniTra(OGGI, b.scade) <= GIORNI && giorniTra(OGGI, b.scade) >= -10))
  .sort((a,b) => Number(a.scade < OGGI) - Number(b.scade < OGGI) || (a.scade || "").localeCompare(b.scade || ""));
if (IDS && IDS.some(id => !misure.some(b => b.id === id))) throw new Error("ID misura non trovato");
const preferiti = ["bari","trani","conegliano","sarzana","roma","milano","napoli","palermo","torino","firenze","bologna","venezia"];
const applicabili = b => b.comuni?.length ? b.comuni : [...comuni].filter(([,v]) => b.regione === "Italia" || b.regione === v.regione).map(([c])=>c);
const selezionati = b => {
  const validi = applicabili(b);
  if (!auto) return validi.filter(c => COMUNI.includes(c));
  if (b.comuni?.length) return validi;
  const inOrdine = [...new Set([...preferiti.filter(c => validi.includes(c)), ...validi.filter(c => comuni.get(c)?.scheda), ...validi])];
  return inOrdine.slice(0, 2);
};
const pianificate = misure.flatMap(b => selezionati(b).map(c => ({ b, c })));
const coppie = pianificate.slice(0, MAX);
const totaliCandidate = misure.reduce((n,b)=>n+applicabili(b).length,0);
const nonTestate = totaliCandidate - coppie.length;
const copertura = misure.map(b => ({ id:b.id, comuniApplicabili:applicabili(b).length, comuniPianificati:coppie.filter(x=>x.b.id===b.id).map(x=>x.c) }));
const oggiRoma = new Date(Number(parti.year), Number(parti.month)-1, Number(parti.day), 12);
function attesoReale(b) {
  const v=archivio.conScadenza(b, oggiRoma);
  return v ? {stato:v.stato,visibile:true} : {stato:"nascosto",visibile:false};
}

fs.mkdirSync(path.join(OUT, "schermate"), { recursive: true });
const rapporto = { generatoIl: adesso.toISOString(), oraLocale: `${OGGI} ${ORA} ${TZ}`, base: BASE, commitRepository: COMMIT, deploy: null, criterio: { giorni: GIORNI, ids: IDS, max: MAX }, risultati: [], totali: {}, nonTestate: { coppieMisuraComuneNonPianificate: nonTestate }, copertura, salute: [], limiti: [] };
if (SOLO_ELENCO) {
  console.log(JSON.stringify(coppie.map(({ b, c }) => ({ id: b.id, comune: c, scade: b.scade, atteso: attesoReale(b).stato, oraScadenza: scadenzaOraria(b.quando) })), null, 2));
  process.exit(0);
}

// ---- browser ----------------------------------------------------------------------------------
const req = createRequire(import.meta.url);
const { chromium } = req("playwright");
const browser = await chromium.launch(CANALE === "chrome" ? { channel: "chrome" } : {});
const norm = t => String(t ?? "").normalize("NFC").replace(/\s+/g," ").trim();
const urlNorm = s => { const u=new URL(s); u.hash=""; return u.href; };
const VIEWPORT = { desktop: { width: 1280, height: 900 }, mobile: { width: 375, height: 812 } };

async function verificaUna(b, comuneSlug, vp) {
  const r = { id: b.id, comune: comuneSlug, viewport: vp, percorso: [], esito: null, asserzioni: {}, errori: [], schermata: null, fonteIstituzionale: { url: b.fonte.url, label: b.fonte.label, controllatoIl: b.verificatoIl, nota: "dato del repository; NON riletto da questa verifica" } };
  const ctx = await browser.newContext({ viewport: VIEWPORT[vp], locale: "it-IT", timezoneId: TZ, isMobile: vp === "mobile" });
  const page = await ctx.newPage();
  page.on("pageerror", e => r.errori.push("pageerror: " + e.message.slice(0, 200)));
  try {
    const resp = await page.goto(BASE + "/", { waitUntil:"domcontentloaded", timeout:45000 });
    r.percorso.push({ passo:"Home", url:page.url(), http:resp?.status() });
    if (!resp?.ok()) throw Error("Home HTTP " + resp?.status());
    const cerca = page.getByTestId("comuni-search");
    await cerca.waitFor({state:"visible",timeout:20000});
    const info = comuni.get(comuneSlug);
    if (!info) throw Error("Comune non nell'anagrafica: " + comuneSlug);
    await cerca.fill(info.nome);
    await page.getByTestId("comuni-item-" + comuneSlug).click({timeout:20000});
    const nome = page.getByTestId("comune-home-nome");
    await nome.waitFor({state:"visible",timeout:25000});
    r.asserzioni.comuneSelezionato = norm(await nome.innerText()).toLowerCase().includes(norm(info.nome).toLowerCase());
    if (!r.asserzioni.comuneSelezionato) throw Error("Comune selezionato non corrispondente");
    r.percorso.push({passo:"Comune scelto nella lista",url:page.url()});
    const vai = page.getByTestId("home-bonus-in-scadenza-vai");
    if (await vai.isVisible()) await vai.click({timeout:10000});
    else {
      const input = page.getByTestId("home-ricerca-input");
      await input.fill("bonus regionali");
      const risultati = page.getByTestId("home-ricerca-risultati");
      await risultati.waitFor({state:"visible",timeout:15000});
      // Il nome accessibile può includere l'icona finale (font a uso privato).
      // Ancorare il testo evita di cliccare il pulsante "Salva ... per dopo".
      const primario = risultati.getByRole("button",{name:/^Bonus e contributi(?:\s+[\uE000-\uF8FF])?$/i});
      const alternativa = risultati.getByRole("button",{name:/^Bonus e contributi della Regione e del Comune(?:\s+[\uE000-\uF8FF])?$/i});
      await primario.or(alternativa).click({timeout:10000});
    }
    await page.getByTestId("bonus-screen").waitFor({state:"visible",timeout:20000});
    r.percorso.push({passo:"Bonus e contributi tramite navigazione UI",url:page.url()});
    const scheda = page.getByTestId("bonus-" + b.id);
    const att = attesoReale(b);
    const trovata = await scheda.waitFor({ state:"visible", timeout:8000 }).then(()=>true).catch(()=>false);
    r.asserzioni.statoAtteso = att.stato;
    if (!trovata) {
      r.asserzioni.assenteComeAtteso = !att.visibile;
      r.esito = att.visibile ? "misura_assente" : (r.errori.length ? "difformita" : "verificata");
      if (att.visibile) r.errori.push("Scheda non visibile, ID " + b.id);
      return r;
    }
    if (!att.visibile) {r.esito="difformita";r.errori.push("Misura ancora visibile oltre il termine atteso");return r;}
    const blocco = norm(await scheda.innerText());
    r.asserzioni.titolo = blocco.includes(norm(b.titolo));
    for (const [k,v] of Object.entries({requisiti:b.perChi,cosa:b.cosa,quando:b.quando,comeSiChiede:b.comeSiChiede,nota:b.nota})) r.asserzioni[k] = !v || blocco.includes(norm(v));
    r.asserzioni.fonteEtichetta = blocco.includes(norm(b.fonte.label));
    r.asserzioni.controllatoIl = blocco.includes("Controllato il " + b.verificatoIl);
    const etichetta = (att.stato==="in-scadenza" && b.scade) ? "In scadenza: ultimo giorno " + archivio.dataScadenzaLeggibile(b.scade) : (att.stato==="scaduto" && b.scade) ? "Scaduto il " + archivio.dataScadenzaLeggibile(b.scade) : archivio.STATO_BONUS[att.stato]?.etichetta;
    r.asserzioni.stato = Boolean(etichetta && blocco.includes(etichetta));
    const so = scadenzaOraria(b.quando);
    if (so && so.data === b.scade) {
      const passata = so.data < OGGI || (so.data === OGGI && so.ora <= ORA);
      r.asserzioni.scadenzaOraria = { ...so, passataOra: passata };
      if (passata && /In scadenza: ultimo giorno/i.test(blocco)) {
        r.asserzioni.statoOrarioCoerente = false;
        r.osservazioni = ["Termine orario passato, ma il badge indica ancora In scadenza"];
      }
    } else r.asserzioni.scadenzaOraria = "ora non ricavata con certezza: non dedotta";
    const f = path.join(OUT,"schermate",b.id+"__"+comuneSlug+"__"+vp+".png");
    await scheda.screenshot({path:f,timeout:10000});
    r.schermata = path.relative(OUT,f);
    // Il click viene intercettato: si verifica la destinazione URL senza consultare né inviare dati all'ente.
    const link = scheda.getByRole("link",{name:"Apri la fonte: "+b.fonte.label,exact:true});
    const href = await link.getAttribute("href",{timeout:3000}).catch(()=>null);
    if (href && href.startsWith("http")) r.asserzioni.linkFonte = urlNorm(href) === urlNorm(b.fonte.url);
    else {
      const hostApp = new URL(BASE).host;
      await ctx.route("**/*",route => route.request().isNavigationRequest() && new URL(route.request().url()).host !== hostApp ? route.abort() : route.continue());
      const richiesta = ctx.waitForEvent("request",{predicate:q=>{try{return q.isNavigationRequest() && urlNorm(q.url())===urlNorm(b.fonte.url);}catch{return false;}},timeout:5000}).catch(()=>null);
      await link.click({timeout:5000});
      r.asserzioni.linkFonte = Boolean(await richiesta);
    }
    const falliti = Object.entries(r.asserzioni).filter(([,v])=>v===false).map(([k])=>k);
    if (falliti.length) r.errori.push("Asserzioni fallite: " + falliti.join(", "));
    r.esito = falliti.length || r.errori.length ? "difformita" : "verificata";
  } catch (e) { r.esito = "accesso_fallito"; r.errori.push(String(e.message || e).slice(0, 300)); }
  finally { await ctx.close(); }
  return r;
}

// intestazioni della home: impronta del deploy (il sito non espone un ID di deploy: si registrano ETag e Last-Modified)
try { const h = await fetch(BASE + "/", { method: "HEAD" }); rapporto.deploy = { etag: h.headers.get("etag"), lastModified: h.headers.get("last-modified"), date: h.headers.get("date"), nota: "ID deploy Netlify non esposto dal sito" }; } catch (e) { rapporto.deploy = { errore: String(e.message) }; }

// Controllo minimo obbligatorio anche quando non si deve testare alcuna misura.
for (const domain of [...new Set([BASE, ...(BASE === "https://tutelapp.it" ? ["https://www.tutelapp.it"] : [])])]) {
  const ctx=await browser.newContext({locale:"it-IT",timezoneId:TZ});
  const p=await ctx.newPage();
  let errore=null;
  try { const response=await p.goto(domain,{waitUntil:"domcontentloaded",timeout:30000}); if(!response?.ok()) throw Error("HTTP "+response?.status()); await p.getByTestId("comuni-search").waitFor({state:"visible",timeout:20000}); }
  catch(e){errore=String(e.message).slice(0,300);}
  rapporto.salute.push({dominio:domain,urlFinale:p.url(),esito:errore?"accesso_fallito":"verificata",errore}); await ctx.close();
}
for (const { b, c } of coppie) for (const vp of ["desktop", "mobile"]) {
  rapporto.risultati.push(await verificaUna(b, c, vp));
  await new Promise(r => setTimeout(r, PAUSA)); // limite di carico
}
// Pilot separato: non cambia copertura, asserzioni o conteggi dei bonus.
// Solo nelle esecuzioni automatiche (non nei lotti espliciti per Comune o ID).
if (auto && !IDS) rapporto.rubriche = await verificaRubriche({browser,base:BASE,viewport:VIEWPORT,tz:TZ,pausa:PAUSA});
await browser.close();

const conta = k => rapporto.risultati.filter(r => r.esito === k).length;
rapporto.totali = { combinazioni: rapporto.risultati.length, verificata: conta("verificata"), difformita: conta("difformita"), misura_assente: conta("misura_assente"), accesso_fallito: conta("accesso_fallito") };
rapporto.limiti = ["Copertura campionaria: dettaglio delle coppie non pianificate e dei Comuni per misura in copertura. Solo le combinazioni effettivamente riuscite sono verificate.", "La verifica UI non rilegge le fonti istituzionali; SHA = riferimento del codice test, non commit del deploy.", "I risultati con ora non ricavata richiedono controllo manuale. Un esito tecnico positivo non autorizza pubblicazioni."];
fs.writeFileSync(path.join(OUT, "rapporto.json"), JSON.stringify(rapporto, null, 2));

const md = [`# Verifica app pubblicata — ${rapporto.oraLocale}`, "", `- Sito: ${BASE} · commit repository: ${COMMIT}`, `- Deploy: ${JSON.stringify(rapporto.deploy)}`, `- Totali: **${rapporto.totali.verificata} verificate** · ${rapporto.totali.difformita} difformità · ${rapporto.totali.misura_assente} assenti · ${rapporto.totali.accesso_fallito} accessi falliti (su ${rapporto.totali.combinazioni})`, `- Coppie misura/Comune non pianificate: ${nonTestate}; nessuna altra coppia può considerarsi verificata.`, `- Salute dei domini: ${JSON.stringify(rapporto.salute)}`, `- Copertura: ${JSON.stringify(copertura)}`, "", "| Misura | Comune | Schermo | Esito | Note |", "|---|---|---|---|---|",
  ...rapporto.risultati.map(r => `| ${r.id} | ${r.comune} | ${r.viewport} | ${r.esito} | ${[...(r.errori || []), ...(r.osservazioni || [])].join("; ") || "—"} |`), "", "## Limiti", ...rapporto.limiti.map(l => "- " + l), ""].join("\n");
const mdRubriche = rapporto.rubriche ? ["","## Pilot rubriche (separato dai bonus)",`- Totale: ${rapporto.rubriche.totali.verificate}/${rapporto.rubriche.totali.combinazioni} verificate`, "| Tema | Comune | Schermo | Esito | Note |", "|---|---|---|---|---|", ...rapporto.rubriche.risultati.map(r=>`| ${r.id} | ${r.comune} | ${r.viewport} | ${r.esito} | ${r.errori.join("; ") || "—"} |`), rapporto.rubriche.limite, ""].join("\n") : "";
fs.writeFileSync(path.join(OUT, "rapporto.md"), md + mdRubriche);
console.log(md + mdRubriche);
process.exitCode = rapporto.salute.some(x=>x.esito!=="verificata") || rapporto.totali.difformita || rapporto.totali.misura_assente || rapporto.totali.accesso_fallito || rapporto.rubriche?.risultati.some(r=>r.esito!=="verificata") ? 1 : 0;
