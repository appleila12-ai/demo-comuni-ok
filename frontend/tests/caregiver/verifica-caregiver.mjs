// Prova il nuovo contenuto indicizzato con il motore reale, senza dipendenze Expo.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CAREGIVER_NAZIONALE, CAREGIVER_STATO, isCaregiverNazionale } from "../../src/lib/caregiverNazionale.ts";
const base = fileURLToPath(new URL("../../", import.meta.url));
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "caregiver-search-"));
try {
  assert.equal(CAREGIVER_NAZIONALE.length, 2);
  assert.equal(new Set(CAREGIVER_NAZIONALE.map(c => c.id)).size, 2);
  assert.match(CAREGIVER_STATO, /non ancora verificata/);
  assert.ok(CAREGIVER_NAZIONALE.every(c => c.body.length <= 170), "Il riepilogo di ricerca non deve troncare informazioni decisive");
  assert.ok(CAREGIVER_NAZIONALE.every(c => isCaregiverNazionale(c.id)));
  assert.equal(isCaregiverNazionale("trasporto"), false);
  assert.match(CAREGIVER_NAZIONALE[0].body, /non per le famiglie/);
  assert.match(CAREGIVER_NAZIONALE[1].body, /1\.200 euro al trimestre/);
  assert.match(CAREGIVER_NAZIONALE[1].body, /Non è un importo fisso/);
  assert.ok(CAREGIVER_NAZIONALE.every(c => c.fonte.startsWith("https://www.gazzettaufficiale.it/")));
  const source = fs.readFileSync(path.join(base, "src/lib/ricerca.ts"), "utf8").replace(/^import .*$/gm, "");
  const contenuti = JSON.parse(fs.readFileSync(path.join(base, "src/content/contenuti-base.json"), "utf8"));
  const head = `const CONTENUTI_BASE:any=${JSON.stringify(contenuti)};
const comune:any={slug:"milano",regione:"Lombardia"}; const LETTERE:any[]=[];
const bonusDelComune=()=>({locali:[],regionali:[],nazionali:[]});const lavoroDelComune=()=>({locali:[],regionali:[],nazionali:[]});
const associazioniDelComune=()=>({});const AREE:any[]=[];
const getHelpCards=(_:any)=>${JSON.stringify(CAREGIVER_NAZIONALE)}; export { comune };
`;
  fs.writeFileSync(path.join(dir, "ricerca.ts"), head + source);
  const { cerca, comune } = await import(path.join(dir, "ricerca.ts"));
  const prove = [
    ["riconoscimento caregiver familiare 2027", "riconoscimento-caregiver-nazionale"],
    ["contributo caregiver nazionale 2027", "contributo-caregiver-nazionale"],
    ["riconoscimento caregiver familiare", "riconoscimento-caregiver-nazionale"],
    ["contributo caregiver nazionale", "contributo-caregiver-nazionale"],
    ["bonus caregiver 400 euro", "contributo-caregiver-nazionale"],
  ];
  for (const [slug, regione] of [["milano", "Lombardia"], ["rovereto", "Trentino-Alto Adige"], ["comune-minimo", "Sicilia"]]) {
    comune.slug=slug; comune.regione=regione;
    for (const [q, id] of prove) {
      const results = cerca(q);
      console.log(slug, q, results.slice(0,3).map(r => r.id).join(", "));
      assert.ok(results.slice(0,3).some(r => r.id === "aiuto-" + id && r.route === "/territorio"), q);
    }
  }
  console.log("Caregiver: 15 prove di ricerca e controlli dello stato superati.");
} finally {
  fs.rmSync(dir, { recursive: true, force: true });
}
