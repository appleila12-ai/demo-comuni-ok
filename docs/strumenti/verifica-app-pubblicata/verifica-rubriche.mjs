// Pilot nazionale, sola lettura. Non apre la domanda INPS, non compila né invia lettere.
// Le fonti devono essere rilette separatamente prima di validare una bozza.
const normalizza = s => String(s ?? "").normalize("NFC").replace(/\s+/g," ").trim();
const CASO = {
  id: "permessi-104-lettera",
  ricerca: "permessi 104",
  comuni: [{slug:"sarzana",nome:"Sarzana",variante:"aderente"},{slug:"trani",nome:"Trani",variante:"dimostrativa"}],
  bottone: /^Lettera per il datore di lavoro(?:\s+[\uE000-\uF8FF])?$/i,
  testiRicerca: ["Permessi 104 al lavoro","3 giorni di permesso retribuito al mese"],
  testiForm: ["Comunicare i permessi 104 al datore di lavoro","Chi lavora nel settore privato fa domanda online all'INPS; chi lavora nel pubblico la presenta alla propria amministrazione.","I 3 giorni al mese si possono dividere tra più familiari, ma restano 3 in totale."],
  fonte: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.50098.indennit-per-permessi-fruiti-dai-lavoratori-per-assistere-familiari-disabili-in-situazione-di-gravit-o-fruiti-dai-lavoratori-disabili.html",
};
export async function verificaRubriche({browser, base, viewport, tz, pausa}) {
  const risultati = [];
  for (const comune of CASO.comuni) for (const vp of ["desktop","mobile"]) {
    const r = {id:CASO.id,comune:comune.slug,variante:comune.variante,viewport:vp,percorso:[],asserzioni:{},errori:[],esito:null,fonteDaRileggere:CASO.fonte};
    let ctx;
    try {
      ctx = await browser.newContext({viewport:viewport[vp],locale:"it-IT",timezoneId:tz,isMobile:vp==="mobile"});
      const p = await ctx.newPage();
      p.on("pageerror", e => r.errori.push("pageerror: "+String(e.message).slice(0,200)));
      const resp = await p.goto(base+"/",{waitUntil:"domcontentloaded",timeout:45000});
      if(!resp?.ok()) throw Error("Home HTTP "+resp?.status());
      r.percorso.push({passo:"Home",url:p.url()});
      const cerca = p.getByTestId("comuni-search");
      await cerca.waitFor({state:"visible",timeout:20000});
      await cerca.fill(comune.nome);
      await p.getByTestId("comuni-item-"+comune.slug).click({timeout:20000});
      const nome = p.getByTestId("comune-home-nome");
      await nome.waitFor({state:"visible",timeout:25000});
      r.asserzioni.comune = normalizza(await nome.innerText()).toLowerCase().includes(comune.nome.toLowerCase());
      if(!r.asserzioni.comune) throw Error("Comune non corrispondente");
      r.percorso.push({passo:"Comune scelto",url:p.url()});
      await p.getByTestId("home-ricerca-input").fill(CASO.ricerca);
      const risultatiUI = p.getByTestId("home-ricerca-risultati");
      await risultatiUI.waitFor({state:"visible",timeout:15000});
      const testo = normalizza(await risultatiUI.innerText());
      CASO.testiRicerca.forEach((v,i)=>{r.asserzioni["ricerca_"+i]=testo.includes(normalizza(v));});
      await risultatiUI.getByRole("button",{name:CASO.bottone}).click({timeout:10000});
      r.percorso.push({passo:"Lettera per il datore di lavoro",url:p.url()});
      const form=p.getByTestId("lettera-form");
      const presente=await form.waitFor({state:"visible",timeout:15000}).then(()=>true).catch(()=>false);
      if(!presente){r.esito="misura_assente";r.errori.push("Modulo lettera non visibile");}
      else {
        const u=new URL(p.url());
        r.asserzioni.percorso=u.pathname==="/lettere"&&u.searchParams.get("id")==="permessi-104";
        const s=normalizza(await form.innerText());
        CASO.testiForm.forEach((v,i)=>{r.asserzioni["form_"+i]=s.includes(normalizza(v));});
        r.asserzioni.pdfVisibile=await p.getByTestId("lettera-pdf").isVisible();
        const fallite=Object.entries(r.asserzioni).filter(([,v])=>v===false).map(([k])=>k);
        if(fallite.length)r.errori.push("Asserzioni fallite: "+fallite.join(", "));
        r.esito=r.errori.length?"difformita":"verificata";
      }
    } catch(e){r.esito="accesso_fallito";r.errori.push(String(e.message||e).slice(0,300));}
    finally{if(ctx)await ctx.close();}
    risultati.push(r);
    await new Promise(resolve=>setTimeout(resolve,pausa));
  }
  return {risultati,totali:{combinazioni:risultati.length,verificate:risultati.filter(r=>r.esito==="verificata").length},limite:"Solo pilot permessi 104, due Comuni e due viewport. Nessun altro tema o Comune verificato; la fonte non è riletta dal test."};
}
