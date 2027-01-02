// Destinatari della mail "Scrivi al tuo Comune" per i Comuni che NON hanno un'email nella scheda.
// Non sono i recapiti dei Servizi Sociali (quelli stanno nelle schede dei Comuni): sono indirizzi
// generici dell'ente a cui scrivere per chiedere di attivare TutelApp.
//
// Dove ci sono più possibilità si preferisce, in ordine: servizi sociali, protocollo, segreteria,
// sindaco, info, URP, affari generali, segretario comunale, responsabile per il digitale (rtd).
// Gli indirizzi di singole persone e di uffici non pertinenti (ragioneria, tributi, anagrafe,
// ufficio tecnico...) non si usano mai.
//
// Fonti: elenco Excel dei Comuni e file "contatti servizi sociali" forniti il 19/10/2026.
// Verificati solo nella forma (indirizzo generico, dominio del Comune): nessuna prova di consegna.
// Gli indirizzi di tipo "pec" sono PEC di protocollo: possono rifiutare mail da caselle non certificate.

export type Destinatario = {
  email: string;
  tipo: "ordinaria" | "pec";
  fonte: string;
};

export const DESTINATARI: Record<string, Destinatario> = {
  // Lerici (SP)
  "lerici": { email: "urp@comune.lerici.sp.it", tipo: "ordinaria", fonte: "sito del Comune di Lerici, piè di pagina (letto il 21/10/2026)" },
  // Arcola (SP)
  "arcola": { email: "distrettosociale@comune.arcola.sp.it", tipo: "ordinaria", fonte: "sito del Comune di Arcola, scheda Assistente Sociale, Ufficio Servizi Sociali e Ambito (agg. 11/02/2026, letta il 21/10/2026)" },
  // Aulla (MS)
  "aulla": { email: "sociale@comune.aulla.ms.it", tipo: "ordinaria", fonte: "sito del Comune di Aulla, Ufficio Servizi Sociali, Sanità e Sport (21/10/2026)" },
  // Riccò del Golfo di Spezia (SP)
  "levanto": { email: "politichesociali@comune.levanto.sp.it", tipo: "ordinaria", fonte: "Indirizzo generico dell'area Politiche sociali, pubblicato sul sito del Comune (letto il 22/10/2026)" },
  "ricco-del-golfo": { email: "protocollo@comune.riccodelgolfo.sp.it", tipo: "ordinaria", fonte: "Prefettura della Spezia (elenco del 30/11/2023) e IndicePA, concordi; da riconfermare sul sito del Comune" },
  // Sarzana (SP)
  "sarzana": { email: "urp@comune.sarzana.sp.it", tipo: "ordinaria", fonte: "sito del Comune di Sarzana, Ufficio Relazioni con il Pubblico (21/10/2026)" },
  // Ascoli Piceno (AP)
  "ascoli-piceno": { email: "rtd@comune.ap.it", tipo: "ordinaria", fonte: "elenco Excel dei Comuni" },
  // Benevento (BN)
  "benevento": { email: "transizione.digitale@comune.benevento.it", tipo: "ordinaria", fonte: "elenco Excel dei Comuni" },
  // Capannori (LU)
  "capannori": { email: "rtd@comune.capannori.lu.it", tipo: "ordinaria", fonte: "elenco Excel dei Comuni" },
  // Castelnuovo Magra (SP)
  "castelnuovo-magra": { email: "servizisociali@comune.castelnuovomagra.sp.it", tipo: "ordinaria", fonte: "sito del Comune di Castelnuovo Magra, avviso Servizi Sociali (11/09/2026)" },
  // Favara (AG)
  "favara": { email: "rtd@comune.favara.ag.it", tipo: "ordinaria", fonte: "elenco Excel dei Comuni" },
  // Manfredonia (FG)
  "manfredonia": { email: "segretario@comune.manfredonia.fg.it", tipo: "ordinaria", fonte: "elenco Excel dei Comuni" },
  // Marcianise (CE)
  "marcianise": { email: "info@comune.marcianise.ce.it", tipo: "ordinaria", fonte: "elenco Excel dei Comuni" },
  // Martina Franca (TA)
  "martina-franca": { email: "transizione.digitale@comune.martinafranca.ta.it", tipo: "ordinaria", fonte: "elenco Excel dei Comuni" },
  // Modena (MO)
  "modena": { email: "rtd@comune.modena.it", tipo: "ordinaria", fonte: "elenco Excel dei Comuni" },
  // Modica (RG)
  "modica": { email: "affarigenerali@comune.modica.rg.it", tipo: "ordinaria", fonte: "elenco Excel dei Comuni" },
  // Rovigo (RO)
  "rovigo": { email: "rtd@comune.rovigo.it", tipo: "ordinaria", fonte: "elenco Excel dei Comuni" },
  // Savona (SV)
  "savona": { email: "rtd@comune.savona.it", tipo: "ordinaria", fonte: "elenco Excel dei Comuni" },
  // Trento (TN)
  "trento": { email: "rtd@comune.trento.it", tipo: "ordinaria", fonte: "elenco Excel dei Comuni" },
  // Trieste (TS)
  "trieste": { email: "rtd@comune.trieste.it", tipo: "ordinaria", fonte: "elenco Excel dei Comuni" },
  // Verbania (VB)
  "verbania": { email: "rtd@comune.verbania.it", tipo: "ordinaria", fonte: "elenco Excel dei Comuni" },
  // Vezzano Ligure (SP)
  "vezzano-ligure": { email: "servizisociali@comune.vezzanoligure.sp.it", tipo: "ordinaria", fonte: "Ufficio Servizi Sociali del Comune: indirizzo concorde in più letture della pagina ufficiale (21/10/2026)" },
  // Vicenza (VI)
  "vicenza": { email: "segreteriadirezioneservizisociali@comune.vicenza.it", tipo: "ordinaria", fonte: "contatti servizi sociali" },
  // Vigevano (PV)
  "vigevano": { email: "rtd@comune.vigevano.pv.it", tipo: "ordinaria", fonte: "elenco Excel dei Comuni" },
  // Acerra (NA)
  "acerra": { email: "protocollo@pec.comune.acerra.na.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale), confermato da IPA (19/10/2026)" },
  // Acireale (CT)
  "acireale": { email: "protocollo.comune.acireale@pec.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Afragola (NA)
  "afragola": { email: "protocollo@pec.comune.afragola.na.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Agrigento (AG)
  "agrigento": { email: "servizio.protocollo@pec.comune.agrigento.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Alcamo (TP)
  "alcamo": { email: "comunedialcamo.protocollo@pec.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Alessandria (AL)
  "alessandria": { email: "protocollo@pec.comune.alessandria.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Agropoli (SA)
  "agropoli": { email: "protocollo@pec.comune.agropoli.sa.it", tipo: "pec", fonte: "PEC di protocollo indicata negli avvisi pubblicati sul sito del Comune di Agropoli (2023-2025), letta l'11/11/2026" },

  // Alghero (SS)
  "alghero": { email: "protocollo@pec.comune.alghero.ss.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Altamura (BA)
  "altamura": { email: "protocollo.generale@pec.comune.altamura.ba.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Ameglia (SP)
  "ameglia": { email: "servizisociali@comune.ameglia.sp.it", tipo: "ordinaria", fonte: "Ufficio Servizi Sociali del Comune: indirizzo concorde in più letture della pagina ufficiale (21/10/2026)" },
  // Andria (BT)
  "andria": { email: "protocollo@cert.comune.andria.bt.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Angri (SA)
  "angri": { email: "comune.angri@legalmail.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Anzio (RM)
  "anzio": { email: "protocollo.comuneanzio@pec.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Aosta (AO)
  "aosta": { email: "protocollo@comune.aosta.it", tipo: "ordinaria", fonte: "sito del Comune di Aosta, Ufficio protocollo (20/10/2026)" },
  // Aprilia (LT)
  "aprilia": { email: "protocollogenerale@pec.comune.aprilia.lt.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Ardea (RM)
  "ardea": { email: "uff.protocollo@pec.comune.ardea.rm.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Augusta (SR)
  "augusta": { email: "protocollocomunediaugusta@pointpec.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Avellino (AV)
  "avellino": { email: "ufficioprotocollo@cert.comune.avellino.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Aversa (CE)
  "aversa": { email: "protocollo@pec.comune.aversa.ce.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Avezzano (AQ)
  "avezzano": { email: "comune.avezzano.aq@postecert.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Bagheria (PA)
  "bagheria": { email: "protocollo@pec.comune.bagheria.pa.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Barcellona Pozzo di Gotto (ME)
  "barcellona-pozzo-di-gotto": { email: "comunebarcellonapdg@postecert.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Bari (BA)
  "bari": { email: "rip.serviziallapersona@comune.bari.it", tipo: "ordinaria", fonte: "Comune di Bari · colloquio con il servizio sociale: https://www.comune.bari.it/-/richiesta-colloquio-con-servizio-sociale-professionale (aggiornata 28/09/2026; controllata 11/11/2026)" },
  // Barletta (BT)
  "barletta": { email: "protocollo@cert.comune.barletta.bt.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Belluno (BL)
  "belluno": { email: "belluno.bl@cert.ip-veneto.net", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Godega di Sant'Urbano (TV)
  "godega-di-sant-urbano": { email: "segreteria@comunegodega.tv.it", tipo: "ordinaria", fonte: "Comune di Godega di Sant'Urbano, Ufficio Segreteria–Protocollo–Informazioni al pubblico (https://comune.godegadisanturbano.tv.it/it/unita_organizzative/ufficio-segreteria-protocollo-informazioni-al-pubblico; aggiornato 29/01/2026, letto 30/11/2026)" },
  // Biella (BI)
  "biella": { email: "protocollo@cert.comune.biella.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Masserano (BI)
  "masserano": { email: "comune.masserano.bi@legalmail.it", tipo: "pec", fonte: "sito del Comune di Masserano, pagina Il Municipio (letta il 04/11/2026): PEC dell'ente; il sito non pubblica un'email ordinaria, solo un modulo di contatto" },
  // Bisceglie (BT)
  "bisceglie": { email: "protocollogenerale@cert.comune.bisceglie.bt.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Bitonto (BA)
  "bitonto": { email: "protocollo.comunebitonto@pec.rupar.puglia.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Bologna (BO)
  "bologna": { email: "ProtocolloGenerale@pec.comune.bologna.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Bolzano (BZ)
  "bolzano": { email: "bz@legalmail.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Brescia (BS)
  "brescia": { email: "protocollogenerale@pec.comune.brescia.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Busto Arsizio (VA)
  "busto-arsizio": { email: "protocollo@comune.bustoarsizio.va.legalmail.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Cagliari (CA)
  "cagliari": { email: "protocollogenerale@comune.cagliari.legalmail.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Caltagirone (CT)
  "caltagirone": { email: "protocollo.caltagirone@pec.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Caltanissetta (CL)
  "caltanissetta": { email: "protocollo@pec.comune.caltanissetta.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Campi Bisenzio (FI)
  "campi-bisenzio": { email: "comune.campi-bisenzio@postacert.toscana.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Campobasso (CB)
  "campobasso": { email: "atsufficiodipiano@comune.campobasso.it", tipo: "ordinaria", fonte: "Ufficio di Piano ATS di Campobasso, avvisi pubblici dell'Ambito (ultimo 12/2024), letto il 19/12/2026" },
  // Cantù (CO)
  "cantu": { email: "comune.cantu@pec.regione.lombardia.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Carbonia (SU)
  "carbonia": { email: "comcarbonia@pec.comcarbonia.org", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Casalnuovo di Napoli (NA)
  "casalnuovo-di-napoli": { email: "protocollogen.casalnuovo.na@pec.actalis.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Cascina (PI)
  "cascina": { email: "protocollo@pec.comune.cascina.pi.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Caserta (CE)
  "caserta": { email: "postacertificata@pec.comune.caserta.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Casoria (NA)
  "casoria": { email: "protocollo@pec.comune.casoria.na.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Castellammare di Stabia (NA)
  "castellammare-di-stabia": { email: "protocollo.stabia@asmepec.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Catania (CT)
  "catania": { email: "comune.catania@pec.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Catanzaro (CZ)
  "catanzaro": { email: "ufficio.protocollo@certificata.comune.catanzaro.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Cava de' Tirreni (SA)
  "cava-de-tirreni": { email: "amministrazione@pec.comune.cavadetirreni.sa.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Cerignola (FG)
  "cerignola": { email: "protocollo.comune.cerignola@pec.rupar.puglia.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Cernusco sul Naviglio (MI)
  "cernusco-sul-naviglio": { email: "comune.cernuscosulnaviglio@pec.regione.lombardia.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Chieti (CH)
  "chieti": { email: "segretariato.sociale@comune.chieti.it", tipo: "ordinaria", fonte: "Carta dei servizi del Comune di Chieti, Segretariato Sociale, letta il 10/11/2026" },
  // Chioggia (VE)
  "chioggia": { email: "chioggia@pec.chioggia.org", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Civita Castellana (VT)
  "civita-castellana": { email: "comune.civitacastellana@legalmail.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  "calcata": { email: "protocollo@pec.comunecalcata.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (19/10/2026)" },
  "castel-sant-elia": { email: "protocollo@pec.comunecastelsantelia.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (19/10/2026)" },
  "corchiano": { email: "comunedicorchiano@legalmail.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (19/10/2026)" },
  "faleria": { email: "protocollo@pec.comunedifaleria.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (19/10/2026)" },
  "gallese": { email: "comunedigallese@legalmail.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (19/10/2026)" },
  "vasanello": { email: "comune.vasanello.vt@pec.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (19/10/2026)" },
  "vignanello": { email: "protocollo@pec.comunevignanello.eu", tipo: "pec", fonte: "elenco IPA dei domicili digitali (19/10/2026)" },
  // Civitanova Marche (MC)
  "civitanova-marche": { email: "comune.civitanovamarche@pec.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Collegno (TO)
  "collegno": { email: "posta@cert.comune.collegno.to.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Corato (BA)
  "corato": { email: "protocollo@pec.comune.corato.ba.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Corigliano-Rossano (CS)
  "corigliano-rossano": { email: "protocollo.coriglianorossano@asmepec.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Cosenza (CS)
  "cosenza": { email: "protocollo@pec.comune.cosenza.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale), confermato da IPA (19/10/2026)" },
  // Cremona (CR)
  "cremona": { email: "protocollo@comunedicremona.legalmail.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Crotone (KR)
  "crotone": { email: "protocollocomune@pec.comune.crotone.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Eboli (SA)
  "eboli": { email: "protocollo.eboli@legalmail.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Enna (EN)
  "enna": { email: "protocollo@pec.comune.enna.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Ercolano (NA)
  "ercolano": { email: "protocollo.ercolano@legalmail.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Ferrara (FE)
  "ferrara": { email: "comune.ferrara@cert.comune.fe.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Foggia (FG)
  "foggia": { email: "protocollo.generale@cert.comune.foggia.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Foligno (PG)
  "foligno": { email: "comune.foligno@postacert.umbria.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Fondi (LT)
  "fondi": { email: "comune.fondi@pecaziendale.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Forlì (FC)
  "forli": { email: "comune.forli@pec.comune.forli.fc.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Formia (LT)
  "formia": { email: "protocollo@pec.cittadiformia.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Francavilla Fontana (BR)
  "francavilla-fontana": { email: "comune.francavillafontana@pec.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Frattamaggiore (NA)
  "frattamaggiore": { email: "protocollo.frattamaggiore@asmepec.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Frosinone (FR)
  "frosinone": { email: "pec@pec.comune.frosinone.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Gallarate (VA)
  "gallarate": { email: "protocollo@pec.comune.gallarate.va.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Gela (CL)
  "gela": { email: "comune.gela@pec.comune.gela.cl.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Genova (GE)
  "genova": { email: "comunegenova@postemailcertificata.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Giugliano in Campania (NA)
  "giugliano-in-campania": { email: "protocollo@pec.comune.giugliano.na.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Gorizia (GO)
  "gorizia": { email: "comune.gorizia@certgov.fvg.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Gravina in Puglia (BA)
  "gravina-in-puglia": { email: "protocollo.gravinainpuglia@pec.rupar.puglia.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Grosseto (GR)
  "grosseto": { email: "comune.grosseto@postacert.toscana.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Imperia (IM)
  "imperia": { email: "protocollo@pec.comune.imperia.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Ladispoli (RM)
  "ladispoli": { email: "comunediladispoli@certificazioneposta.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Lamezia Terme (CZ)
  "lamezia-terme": { email: "protocollo@pec.comunelameziaterme.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Lanciano (CH)
  "lanciano": { email: "ambitosociale11@lanciano.eu", tipo: "ordinaria", fonte: "Ufficio di Piano ADS 11 Frentano, avviso pubblico 2026, letto il 20/12/2026" },
  // Latina (LT)
  "latina": { email: "protocollo@pec.comune.latina.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Lecce (LE)
  "lecce": { email: "protocollo@pec.comune.lecce.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Licata (AG)
  "licata": { email: "protocollo@cert.comune.licata.ag.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Livorno (LI)
  "livorno": { email: "comune.livorno@postacert.toscana.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Lucca (LU)
  "lucca": { email: "comune.lucca@postacert.toscana.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Ariano Irpino (AV)
  "ariano-irpino": { email: "protocollo.arianoirpino@asmepec.it", tipo: "pec", fonte: "PEC di protocollo indicata negli avvisi pubblici del Comune di Ariano Irpino (2025-2026), letta l'11/11/2026" },

  // Arezzo (AR)
  "arezzo": { email: "comune.arezzo@postacert.toscana.it", tipo: "pec", fonte: "pagina Protocollo e Archivio del Comune (PEC)" },
  // Firenze (FI)
  "firenze": { email: "protocollo@pec.comune.fi.it", tipo: "pec", fonte: "documentazione ufficiale del Comune (PEC del Protocollo generale)" },
  // Parma (PR)
  "parma": { email: "comunediparma@postemailcertificata.it", tipo: "pec", fonte: "PEC istituzionale pubblicata dal Comune" },
  // Ancona (AN)
  "ancona": { email: "comune.ancona@emarche.it", tipo: "pec", fonte: "IPA, area organizzativa omogenea del Comune" },
  // Torino (TO)
  "torino": { email: "protocollogenerale@cert.comune.torino.it", tipo: "pec", fonte: "IPA, PEC primaria dell'ente (aggiornamento dichiarato 8/9/2026)" },
  // Sondrio (SO)
  "sondrio": { email: "protocollo@cert.comune.sondrio.it", tipo: "pec", fonte: "pagina ufficiale del Comune" },
  // Isernia (IS)
  "isernia": { email: "comuneisernia@pec.it", tipo: "pec", fonte: "pagina comunale dedicata alla PEC" },
  // Fabrica di Roma (VT)
  "fabrica-di-roma": { email: "servizisociali.fabricadiroma@pec.it", tipo: "pec", fonte: "pagina Ufficio Servizi Sociali del sito del Comune (PEC dei Servizi Sociali)" },
  // Montefiascone (VT)
  "montefiascone": { email: "protocollo@pec.comune.montefiascone.vt.it", tipo: "pec", fonte: "piè di pagina del sito del Comune (PEC del protocollo)" },
  // Camogli (GE)
  "camogli": { email: "servizisociali@comune.camogli.ge.it", tipo: "ordinaria", fonte: "pagina Ufficio Servizi Sociali del sito del Comune" },
  // Arenzano (GE)
  "arenzano": { email: "servizisociali@comune.arenzano.ge.it", tipo: "ordinaria", fonte: "pagina Ufficio Servizi Sociali del sito del Comune" },
  // Recco (GE)
  "recco": { email: "protocollo@pec.comune.recco.ge.it", tipo: "pec", fonte: "sito del Comune, Ufficio Protocollo (PEC del protocollo)" },
  // Asti (AT)
  "asti": { email: "sindaco@comune.asti.it", tipo: "ordinaria", fonte: "indicato da Ilaria (Gabinetto del Sindaco)" },
  // Bergamo (BG)
  "bergamo": { email: "bergamofacile@comune.bergamo.it", tipo: "ordinaria", fonte: "indicato da Ilaria (URP / Contact Center)" },
  // Brindisi (BR)
  "brindisi": { email: "urp@comune.brindisi.it", tipo: "ordinaria", fonte: "indicato da Ilaria (URP)" },
  // Como (CO)
  "como": { email: "urp@comune.como.it", tipo: "ordinaria", fonte: "indicato da Ilaria (URP)" },
  // Cuneo (CN)
  "cuneo": { email: "urp@comune.cuneo.it", tipo: "ordinaria", fonte: "indicato da Ilaria (URP)" },
  // Fermo (FM)
  "fermo": { email: "urp@comune.fermo.it", tipo: "ordinaria", fonte: "indicato da Ilaria (URP)" },
  // Cesena (FC)
  "cesena": { email: "protocollo@comune.cesena.fc.it", tipo: "ordinaria", fonte: "indicato da Ilaria (Protocollo generale)" },
  // La Spezia (SP)
  "la-spezia": { email: "urp@comune.sp.it", tipo: "ordinaria", fonte: "indicato da Ilaria (URP)" },
  // L'Aquila (AQ)
  "laquila": { email: "urp@comune.gpa.it", tipo: "ordinaria", fonte: "indicato da Ilaria (URP)" },
  // Lecco (LC)
  "lecco": { email: "urp@comune.lecco.it", tipo: "ordinaria", fonte: "indicato da Ilaria (URP)" },
  // Lodi (LO)
  "lodi": { email: "urp@comune.lodi.it", tipo: "ordinaria", fonte: "indicato da Ilaria (URP)" },
  // Mantova (MN)
  "mantova": { email: "urp@comune.mantova.it", tipo: "ordinaria", fonte: "indicato da Ilaria (URP)" },
  // Nuoro (NU)
  "nuoro": { email: "urp@comune.nuoro.it", tipo: "ordinaria", fonte: "indicato da Ilaria (URP)" },
  // Oristano (OR)
  "oristano": { email: "urp@comune.oristano.it", tipo: "ordinaria", fonte: "indicato da Ilaria (URP)" },
  // Palermo (PA)
  "palermo": { email: "urp@comune.palermo.it", tipo: "ordinaria", fonte: "indicato da Ilaria (URP)" },
  // Pavia (PV)
  "pavia": { email: "urp@comune.pavia.it", tipo: "ordinaria", fonte: "indicato da Ilaria (URP)" },
  // Pesaro (PU)
  "pesaro": { email: "urp@comune.pesaro.pu.it", tipo: "ordinaria", fonte: "indicato da Ilaria (URP)" },
  // Urbino (PU)
  "urbino": { email: "redazione.cittadino@comune.urbino.ps.it", tipo: "ordinaria", fonte: "indicato da Ilaria (Redazione / Relazioni con il cittadino)" },
  // Piacenza (PC)
  "piacenza": { email: "urp@comune.piacenza.it", tipo: "ordinaria", fonte: "indicato da Ilaria (URP)" },
  // Teramo (TE)
  "teramo": { email: "urp@comune.teramo.it", tipo: "ordinaria", fonte: "indicato da Ilaria (URP)" },
  // Treviso (TV)
  "treviso": { email: "urp@comune.treviso.it", tipo: "ordinaria", fonte: "indicato da Ilaria (URP)" },
  // Verona (VR)
  "verona": { email: "urp@comune.verona.it", tipo: "ordinaria", fonte: "indicato da Ilaria (URP)" },
  // Viterbo (VT)
  "viterbo": { email: "urp@comune.viterbo.it", tipo: "ordinaria", fonte: "indicato da Ilaria (URP)" },
  // Iglesias (SU)
  "iglesias": { email: "urp@comune.iglesias.ca.it", tipo: "ordinaria", fonte: "indicato da Ilaria (URP)" },
  // Olbia (SS)
  "olbia": { email: "urp@comune.olbia.ot.it", tipo: "ordinaria", fonte: "indicato da Ilaria (URP)" },
  // Tempio Pausania (SS)
  "tempio-pausania": { email: "info@comune.tempiopausania.ot.it", tipo: "ordinaria", fonte: "indicato da Ilaria (Informazioni generali)" },
  // Tortolì (NU)
  "tortoli": { email: "protocollo@comuneditortoli.it", tipo: "ordinaria", fonte: "indicato da Ilaria (Protocollo)" },
  // Sanluri (SU)
  "sanluri": { email: "protocollo@comune.sanluri.su.it", tipo: "ordinaria", fonte: "indicato da Ilaria (Protocollo)" },
  // Villacidro (SU)
  "villacidro": { email: "protocollo@comune.villacidro.vs.it", tipo: "ordinaria", fonte: "indicato da Ilaria (Protocollo)" },
  // Lanusei (NU)
  "lanusei": { email: "protocollo@comune.lanusei.og.it", tipo: "ordinaria", fonte: "indicato da Ilaria, confermato il 27/10/2026 (protocollo)" },
  // Pietrasanta (LU)
  "pietrasanta": { email: "comune.pietrasanta@postacert.toscana.it", tipo: "pec", fonte: "pagina Ufficio sociale del sito del Comune (PEC generale)" },
  // Lucera (FG)
  "lucera": { email: "comune.lucera@anutelpec.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Luni (SP)
  "luni": { email: "urp@comune.luni.sp.it", tipo: "ordinaria", fonte: "sito del Comune di Luni, Ufficio Relazioni con il Pubblico (21/10/2026)" },
  // Macerata (MC)
  "macerata": { email: "comune.macerata@legalmail.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Marano di Napoli (NA)
  "marano-di-napoli": { email: "protocollo@pec.comune.marano.na.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Marino (RM)
  "marino": { email: "protocollo@pec.comune.marino.rm.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Massa (MS)
  "massa": { email: "comune.massa@postacert.toscana.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Matera (MT)
  "matera": { email: "comune.matera@cert.ruparbasilicata.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Mazara del Vallo (TP)
  "mazara-del-vallo": { email: "protocollo@pec.comune.mazaradelvallo.tp.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Merano (BZ)
  "merano": { email: "meran.merano@legalmail.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Messina (ME)
  "messina": { email: "protocollo@pec.comune.messina.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Milano (MI)
  "milano": { email: "protocollo@postacert.comune.milano.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Milazzo (ME)
  "milazzo": { email: "protocollogenerale@pec.comune.milazzo.me.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Misterbianco (CT)
  "misterbianco": { email: "protocollo.misterbianco@pec.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Molfetta (BA)
  "molfetta": { email: "protocollo@cert.comune.molfetta.ba.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Moncalieri (TO)
  "moncalieri": { email: "protocollo@cert.comune.moncalieri.to.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Monterotondo (RM)
  "monterotondo": { email: "comune.monterotondo.rm@pec.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Montesilvano (PE)
  "montesilvano": { email: "protocollo@comunemontesilvano.legalmail.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Monza (MB)
  "monza": { email: "monza@pec.comune.monza.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Napoli (NA)
  "napoli": { email: "protocollo@pec.comune.napoli.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Nardò (LE)
  "nardo": { email: "protocollo@pecnardo.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Nettuno (RM)
  "nettuno": { email: "protocollogenerale@pec.comune.nettuno.roma.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Nichelino (TO)
  "nichelino": { email: "protocollo@cert.comune.nichelino.to.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Nocera Inferiore (SA)
  "nocera-inferiore": { email: "protocollo@pec.comune.nocera-inferiore.sa.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Novara (NO)
  "novara": { email: "archivio@pec.comune.novara.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Padova (PD)
  "padova": { email: "protocollo.generale@pec.comune.padova.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Pagani (SA)
  "pagani": { email: "protocollo@comunedipagani.legalmail.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Partinico (PA)
  "partinico": { email: "protocollo@pec.comune.partinico.pa.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Paternò (CT)
  "paterno": { email: "sindaco@cert.comune.paterno.ct.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Perugia (PG)
  "perugia": { email: "comune.perugia@postacert.umbria.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Pescara (PE)
  "pescara": { email: "protocollo@pec.comune.pescara.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Pisa (PI)
  "pisa": { email: "comune.pisa@postacert.toscana.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Pistoia (PT)
  "pistoia": { email: "comune.pistoia@postacert.toscana.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Genzano di Roma (RM)
  "genzano-di-roma": { email: "protocollo@comunegenzanodiromapec.it", tipo: "pec", fonte: "PEC di protocollo indicata negli avvisi pubblici del Comune di Genzano di Roma (2024-2026), letta l'11/11/2026" },

  // Pomezia (RM)
  "pomezia": { email: "protocollo@pec.comune.pomezia.rm.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Pompei (NA)
  "pompei": { email: "protocollo@pec.comune.pompei.na.it", tipo: "pec", fonte: "PEC di protocollo indicata negli avvisi pubblici del Comune di Pompei (2026), letta l'11/11/2026" },
  // Pordenone (PN)
  "pordenone": { email: "comune.pordenone@certgov.fvg.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Portici (NA)
  "portici": { email: "protocollo@pec.comuneportici.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Potenza (PZ)
  "potenza": { email: "protocollo@pec.comune.potenza.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Pozzuoli (NA)
  "pozzuoli": { email: "info@pec2.comune.pozzuoli.na.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Prato (PO)
  "prato": { email: "comune.prato@postacert.toscana.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Quartu Sant'Elena (CA)
  "quartu-sant-elena": { email: "protocollo@pec.comune.quartusantelena.ca.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Ragusa (RG)
  "ragusa": { email: "protocollo@pec.comune.ragusa.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Ravenna (RA)
  "ravenna": { email: "comune.ravenna@legalmail.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Rende (CS)
  "rende": { email: "protocollo.rende@pec.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Rho (MI)
  "rho": { email: "pec.protocollo.comunerho@legalmail.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Rieti (RI)
  "rieti": { email: "protocollo@pec.comune.rieti.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Rimini (RN)
  "rimini": { email: "protocollo.generale@pec.comune.rimini.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Rivoli (TO)
  "rivoli": { email: "comune.rivoli.to@legalmail.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Roma (RM)
  "roma": { email: "protocollo.gabinettosindaco@pec.comune.roma.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Salerno (SA)
  "salerno": { email: "protocollo@pec.comune.salerno.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // San Benedetto del Tronto (AP)
  "san-benedetto-del-tronto": { email: "protocollo@cert-sbt.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // San Donà di Piave (VE)
  "san-dona-di-piave": { email: "protocollo.comune.sandonadipiave.ve@pecveneto.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // San Giorgio a Cremano (NA)
  "san-giorgio-a-cremano": { email: "protocollo.generale@cremano.telecompost.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // San Severo (FG)
  "san-severo": { email: "protocollo@pec.comune.san-severo.fg.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Sanremo (IM)
  "sanremo": { email: "comune.sanremo@legalmail.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Badalucco, Castellaro, Ceriana, Ospedaletti, Triora (IM)
  "badalucco": { email: "info@comunedibadalucco.it", tipo: "ordinaria", fonte: "sito del Comune di Badalucco, scheda Ufficio Relazioni con il Pubblico e Protocollo (letta il 02/01/2027)" },
  "castellaro": { email: "info@comunedicastellaro.it", tipo: "ordinaria", fonte: "sito del Comune di Castellaro, scheda Ufficio Relazioni con il Pubblico (letta il 02/01/2027)" },
  "ceriana": { email: "info@comune.ceriana.im.it", tipo: "ordinaria", fonte: "sito del Comune di Ceriana, sezione Contatti della pagina iniziale (letta il 02/01/2027)" },
  "ospedaletti": { email: "comune@pec.comune.ospedaletti.im.it", tipo: "pec", fonte: "sito del Comune di Ospedaletti, sezione Contatti: PEC dell'ente (letta il 02/01/2027)" },
  "triora": { email: "comunetriora@comune.triora.im.it", tipo: "ordinaria", fonte: "sito del Comune di Triora, scheda Ufficio Relazioni con il Pubblico e Protocollo (letta il 02/01/2027)" },
  // Santo Stefano di Magra (SP)
  "santo-stefano-di-magra": { email: "servizisociali@comune.santostefanodimagra.sp.it", tipo: "ordinaria", fonte: "Ufficio Servizi Sociali del Comune: indirizzo concorde in più letture della pagina ufficiale (21/10/2026)" },
  // Sassari (SS)
  "sassari": { email: "urp@comune.sassari.it", tipo: "ordinaria", fonte: "sito del Comune" },
  // Sassuolo (MO)
  "sassuolo": { email: "comune.sassuolo@cert.comune.sassuolo.mo.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Scafati (SA)
  "scafati": { email: "protocollo.scafati@asmepec.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Scandicci (FI)
  "scandicci": { email: "comune.scandicci@postacert.toscana.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Sciacca (AG)
  "sciacca": { email: "protocollo@comunedisciacca.telecompost.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Sesto Fiorentino (FI)
  "sesto-fiorentino": { email: "protocollo@pec.sesto-fiorentino.net", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Sesto San Giovanni (MI)
  "sesto-san-giovanni": { email: "comune.sestosg@legalmail.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Settimo Torinese (TO)
  "settimo-torinese": { email: "settimo@cert.comune.settimo-torinese.to.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Siena (SI)
  "siena": { email: "comune.siena@postacert.toscana.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Siracusa (SR)
  "siracusa": { email: "protocollo@comune.siracusa.legalmail.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Taranto (TA)
  "taranto": { email: "protocollo.comunetaranto@pec.rupar.puglia.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Guglionesi (CB)
  "guglionesi": { email: "ambito.termoli@comune.termoli.cb.it", tipo: "ordinaria", fonte: "pagina del Comune di Termoli sull'Ambito sociale, letta il 22/12/2026; Ambito Basso Molise (33 Comuni) confermato dal sito del Comune di Montenero di Bisaccia" },
  // San Martino in Pensilis (CB)
  "san-martino-in-pensilis": { email: "ambito.termoli@comune.termoli.cb.it", tipo: "ordinaria", fonte: "pagina del Comune di Termoli sull'Ambito sociale, letta il 22/12/2026; Ambito Basso Molise (33 Comuni) confermato dal sito del Comune di Montenero di Bisaccia" },
  // Agnone (IS)
  "agnone": { email: "info@ambitoagnone.it", tipo: "ordinaria", fonte: "avviso dell'Ambito Alto Molise del 13/02/2026 ed email dalla pagina Contatti di ambitoagnone.it, lette il 22/12/2026" },
  // Bagnoli del Trigno (IS)
  "bagnoli-del-trigno": { email: "ufficiodipiano@ambitosociale.isernia.it", tipo: "ordinaria", fonte: "avviso dell'Ambito Alto Molise del 13/02/2026 ed email dalla pagina Segretariato sociale di atsisernia.com, lette il 22/12/2026" },
  // Mondolfo (PU)
  "mondolfo": { email: "assistentesociale@comune.mondolfo.pu.it", tipo: "ordinaria", fonte: "pagina Contatti Comuni dell'ATS 6 e avviso Assegno di cura 2026 (telefono) su ambitofano.it, letti il 22/12/2026" },
  // San Costanzo (PU)
  "san-costanzo": { email: "assistentesociale@comune.san-costanzo.pu.it", tipo: "ordinaria", fonte: "pagina Contatti Comuni dell'ATS 6 su ambitofano.it, letta il 22/12/2026" },
  // Colli al Metauro (PU)
  "colli-al-metauro": { email: "assistentesociale@comune.collialmetauro.pu.it", tipo: "ordinaria", fonte: "pagina Contatti dell'ATS 7 su ambito7fossombrone.it, letta il 22/12/2026" },
  // Cartoceto (PU)
  "cartoceto": { email: "assistentesociale@comune.cartoceto.pu.it", tipo: "ordinaria", fonte: "pagina Contatti dell'ATS 7 su ambito7fossombrone.it, letta il 22/12/2026" },
  // Termoli (CB)
  "termoli": { email: "ambito.termoli@comune.termoli.cb.it", tipo: "ordinaria", fonte: "scheda dell'Ufficio di Piano ATS di Termoli sul sito del Comune, letta il 19/12/2026" },
  // Terni (TR)
  "terni": { email: "comune.terni@postacert.umbria.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Terracina (LT)
  "terracina": { email: "posta@pec.comune.terracina.lt.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Torre Annunziata (NA)
  "torre-annunziata": { email: "protocollo@pec.comune.torreannunziata.na.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Torre del Greco (NA)
  "torre-del-greco": { email: "protocollo.torredelgreco@asmepec.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Trani (BT)
  "trani": { email: "protocollo@cert.comune.trani.bt.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Trapani (TP)
  "trapani": { email: "protocollo@pec.comune.trapani.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Udine (UD)
  "udine": { email: "protocollo@pec.comune.udine.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Varese (VA)
  "varese": { email: "protocollo@comune.varese.legalmail.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Vasto (CH)
  "vasto": { email: "comune.vasto@legalmail.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Venezia (VE)
  "venezia": { email: "protocolloinformatico@pec.comune.venezia.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Vercelli (VC)
  "vercelli": { email: "protocollo@cert.comune.vercelli.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Vibo Valentia (VV)
  "vibo-valentia": { email: "protocollocomunevibo@pec.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale)" },
  // Vittoria (RG)
  "vittoria": { email: "protocollogenerale@pec.comune.vittoria.rg.it", tipo: "pec", fonte: "elenco PEC degli enti (protocollo generale), confermato da IPA (19/10/2026)" },
  // Reggio Calabria (RC)
  "reggio-calabria": { email: "urp@reggiocal.it", tipo: "ordinaria", fonte: "indicato da Ilaria (URP)" },
  // Reggio Emilia (RE)
  "reggio-emilia": { email: "comune.informa@comune.re.it", tipo: "ordinaria", fonte: "indicato da Ilaria (URP)" },

  // ---- Aggiunti il 20/10/2026 dall'elenco dei domicili digitali degli enti (IPA, Indice dei domicili digitali delle PA)
  // Venaria Reale (TO)
  "venaria-reale": { email: "protocollovenariareale@pec.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Monfalcone (GO)
  "monfalcone": { email: "comune.monfalcone@certgov.fvg.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Piombino (LI)
  "piombino": { email: "comunepiombino@postacert.toscana.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Casale Monferrato (AL)
  "casale-monferrato": { email: "protocollo@pec.comune.casale-monferrato.al.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Mascalucia (CT)
  "mascalucia": { email: "ced@pec.comunemascalucia.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Mirano (VE)
  "mirano": { email: "protocollo.comune.mirano.ve@pecveneto.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Montebelluna (TV)
  "montebelluna": { email: "protocollo.comune.montebelluna.tv@pecveneto.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Santa Maria Capua Vetere (CE)
  "santa-maria-capua-vetere": { email: "protocollo@santamariacv.postecert.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Gubbio (PG)
  "gubbio": { email: "comune.gubbio@postacert.umbria.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Massafra (TA)
  "massafra": { email: "protocollo@pec.comunedimassafra.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Vittorio Veneto (TV)
  "vittorio-veneto": { email: "pec.comune.vittorioveneto.tv@pecveneto.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Avola (SR)
  "avola": { email: "servizisociali@pec.comune.avola.sr.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Ostuni (BR)
  "ostuni": { email: "protocollo@cert.comune.ostuni.br.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Rosignano Marittimo (LI)
  "rosignano-marittimo": { email: "comune.rosignanomarittimo@postacert.toscana.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Grottaglie (TA)
  "grottaglie": { email: "comunegrottaglie@pec.rupar.puglia.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Bra (CN)
  "bra": { email: "comunebra@postecert.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Arzano (NA)
  "arzano": { email: "protocollo@pec.comune.arzano.na.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Sant'Antimo (NA)
  "sant-antimo": { email: "protocollo@pec.comune.santantimo.na.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Manduria (TA)
  "manduria": { email: "protocollo.manduria@pec.rupar.puglia.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Castelvetrano (TP)
  "castelvetrano": { email: "protocollo@pec.comune.castelvetrano.tp.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // San Lazzaro di Savena (BO)
  "san-lazzaro-di-savena": { email: "comune.sanlazzaro@cert.provincia.bo.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Corsico (MI)
  "corsico": { email: "ufficioprotocollo@cert.comune.corsico.mi.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Fasano (BR)
  "fasano": { email: "comunefasano@pec.rupar.puglia.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Nola (NA)
  "nola": { email: "comunenola@pec.comune.nola.na.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Riccione (RN)
  "riccione": { email: "comune.riccione@legalmail.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Adrano (CT)
  "adrano": { email: "protocollo@pec.comune.adrano.ct.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Pomigliano d'Arco (NA)
  "pomigliano-d-arco": { email: "comune.pomiglianodarco@legalmail.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Mugnano di Napoli (NA)
  "mugnano-di-napoli": { email: "protocollomugnano@pec.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Schio (VI)
  "schio": { email: "schio.vi@cert.ip-veneto.net", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Voghera (PV)
  "voghera": { email: "protocollo@cert.comune.voghera.pv.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Monreale (PA)
  "monreale": { email: "comune.monreale@pec.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Somma Vesuviana (NA)
  "somma-vesuviana": { email: "protocollo.generale@pec.sommavesuviana.info", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Cento (FE)
  "cento": { email: "comune.cento@cert.comune.cento.fe.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Melito di Napoli (NA)
  "melito-di-napoli": { email: "protocollogenerale@pec.comune.melito.na.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Castelfranco Emilia (MO)
  "castelfranco-emilia": { email: "comunecastelfrancoemilia@cert.comune.castelfranco-emilia.mo.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Canicattì (AG)
  "canicatti": { email: "protocollo@pec.comune.canicatti.ag.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Caivano (NA)
  "caivano": { email: "protocollo.caivano@asmepec.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Carini (PA)
  "carini": { email: "protocollo@pec.comune.carini.pa.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Limbiate (MB)
  "limbiate": { email: "comune.limbiate@pec.regione.lombardia.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // Formigine (MO)
  "formigine": { email: "comune.formigine@cert.comune.formigine.mo.it", tipo: "pec", fonte: "elenco IPA dei domicili digitali (20/10/2026)" },
  // ---- aggiunti il 05/11/2026 (Distretto 17 ASL 5, Ambito Carso Giuliano, Distretto Paullese)
  // Beverino (SP)
  "beverino": { email: "area.amministrativa@comune.beverino.sp.it", tipo: "ordinaria", fonte: "sito del Comune di Beverino, Protocollo e Messi (letto il 05/11/2026)" },
  // Bolano (SP)
  "bolano": { email: "servizisociali@comune.bolano.sp.it", tipo: "ordinaria", fonte: "sito del Comune di Bolano, Ufficio Servizi sociali (letto il 04/11/2026)" },
  // Bonassola (SP)
  "bonassola": { email: "affarigenerali@comune.bonassola.sp.it", tipo: "ordinaria", fonte: "sito del Comune di Bonassola, scheda Ufficio Servizi sociali (letto il 04/11/2026)" },
  // Borghetto di Vara (SP)
  "borghetto-di-vara": { email: "servizisociali@comune.borghettodivara.sp.it", tipo: "ordinaria", fonte: "sito del Comune di Borghetto di Vara, pagina Ambito territoriale sociale n. 60 (letto il 04/11/2026)" },
  // Brugnato (SP)
  "brugnato": { email: "affarigenerali@comune.brugnato.sp.it", tipo: "ordinaria", fonte: "sito del Comune di Brugnato, uffici e contatti: il servizio comprende il protocollo (letto il 04/11/2026)" },
  // Calice al Cornoviglio (SP)
  "calice-al-cornoviglio": { email: "info@comune.calicealcornoviglio.sp.it", tipo: "ordinaria", fonte: "sito del Comune di Calice al Cornoviglio, avviso contributo trasporto (letto il 04/11/2026)" },
  // Carrodano (SP)
  "carrodano": { email: "urp@comune.carrodano.sp.it", tipo: "ordinaria", fonte: "sito del Comune di Carrodano, telefono e posta elettronica: protocollo/URP (letto il 04/11/2026)" },
  // Deiva Marina (SP)
  "deiva-marina": { email: "comunedeivamarina@halleycert.it", tipo: "pec", fonte: "sito del Comune di Deiva Marina e Prefettura della Spezia, PEC generale (letto il 04/11/2026); l'email dell'ufficio è condivisa con Tributi e Turismo" },
  // Follo (SP)
  "follo": { email: "servizisociali@comune.follo.sp.it", tipo: "ordinaria", fonte: "sito del Comune di Follo, Ufficio Assistenti sociali (letto il 04/11/2026)" },
  // Framura (SP)
  "framura": { email: "protocollo@comune.framura.sp.it", tipo: "ordinaria", fonte: "sito del Comune di Framura, scheda Servizi sociali (letto il 04/11/2026)" },
  // Monterosso al Mare (SP)
  "monterosso-al-mare": { email: "protocollo@comune.monterosso.sp.it", tipo: "ordinaria", fonte: "sito del Comune di Monterosso al Mare e Prefettura della Spezia, protocollo (letto il 04/11/2026)" },
  // Pignone (SP)
  "pignone": { email: "info@comune.pignone.sp.it", tipo: "ordinaria", fonte: "sito del Comune di Pignone, contatto generale del Comune (letto il 05/11/2026)" },
  // Riomaggiore (SP)
  "riomaggiore": { email: "urp@comune.riomaggiore.sp.it", tipo: "ordinaria", fonte: "sito del Comune di Riomaggiore, Sportello di cittadinanza (letto il 04/11/2026)" },
  // Rocchetta di Vara (SP)
  "rocchetta-di-vara": { email: "protocollo@comune.rocchettadivara.sp.it", tipo: "ordinaria", fonte: "sito del Comune di Rocchetta di Vara, contatti (letto il 04/11/2026)" },
  // Sesta Godano (SP)
  "sesta-godano": { email: "protocollo@comune.sestagodano.sp.it", tipo: "ordinaria", fonte: "sito del Comune di Sesta Godano, Ufficio Servizi sociali (letto il 04/11/2026)" },
  // Vernazza (SP)
  "vernazza": { email: "protocollo@comune.vernazza.sp.it", tipo: "ordinaria", fonte: "Prefettura della Spezia, elenco PEO e PEC dei Comuni (letto il 04/11/2026)" },
  // Zignago (SP)
  "zignago": { email: "comune.zignago@legalmail.it", tipo: "pec", fonte: "sito del Comune di Zignago, sede comunale e PEC (letto il 04/11/2026)" },
  // Monrupino (TS)
  "monrupino": { email: "segreteria@com-monrupino.regione.fvg.it", tipo: "ordinaria", fonte: "sito del Comune di Monrupino, Segreteria (letto il 05/11/2026)" },
  // Muggia (TS)
  "muggia": { email: "ambito.sociale@comunedimuggia.ts.it", tipo: "ordinaria", fonte: "sito del Comune di Muggia, Ambito Carso Giuliano e contatti dell'ente gestore (letto il 04/11/2026)" },
  // San Dorligo della Valle (TS)
  "san-dorligo-della-valle": { email: "protocollo-protokol@sandorligo-dolina.it", tipo: "ordinaria", fonte: "sito del Comune di San Dorligo della Valle, protocollo (letto il 04/11/2026)" },
  // Sgonico (TS)
  "sgonico": { email: "protocollo@com-sgonico.regione.fvg.it", tipo: "ordinaria", fonte: "sito del Comune di Sgonico, servizi e protocollo (letto il 04/11/2026)" },
  // Pantigliate (MI)
  "pantigliate": { email: "servizisociali@comune.pantigliate.mi.it", tipo: "ordinaria", fonte: "sito del Comune di Pantigliate, Servizi sociali e servizi alla persona (letto il 04/11/2026)" },
  // Paullo (MI)
  "paullo": { email: "protocollo@comune.paullo.mi.it", tipo: "ordinaria", fonte: "sito del Comune di Paullo, protocollo (letto il 04/11/2026)" },
  // Peschiera Borromeo (MI)
  "peschiera-borromeo": { email: "servizisociali@comune.peschieraborromeo.mi.it", tipo: "ordinaria", fonte: "sito del Comune di Peschiera Borromeo, Servizi sociali e sociosanitari (letto il 04/11/2026)" },
  // Tribiano (MI)
  "tribiano": { email: "protocollo@comune.tribiano.mi.it", tipo: "ordinaria", fonte: "sito del Comune di Tribiano, Settore Sociale e Cultura (letto il 04/11/2026)" },
  // Duino Aurisina (TS)
  "duino-aurisina": { email: "serviziosociale@comune.duino-aurisina.ts.it", tipo: "ordinaria", fonte: "sito del Comune di Duino Aurisina, Servizi sociali – Ambito Carso Giuliano (letto il 04/11/2026)" },
  // Mediglia (MI)
  "mediglia": { email: "servizisociali@comune.mediglia.mi.it", tipo: "ordinaria", fonte: "sito del Comune di Mediglia, elenco uffici e recapiti (letto il 04/11/2026)" },
  // Collecchio (PR)
  "collecchio": { email: "protocollo@postacert.comune.collecchio.pr.it", tipo: "pec", fonte: "sito del Comune di Collecchio, pagina Servizi (PEC istituzionale, letta il 09/11/2026)" },
  // Fornovo di Taro (PR)
  "fornovo-di-taro": { email: "protocollo@postacert.comune.fornovo-di-taro.pr.it", tipo: "pec", fonte: "PEC del Comune da fonti istituzionali (Regione Emilia-Romagna, sito del Comune), verificata il 09/11/2026" },
  // Borgo Val di Taro (PR)
  "borgo-val-di-taro": { email: "protocollo@postacert.comune.borgo-val-di-taro.pr.it", tipo: "pec", fonte: "PEC del Comune da fonti istituzionali (Regione Emilia-Romagna, sito del Comune), verificata il 09/11/2026" },
  // Langhirano (PR)
  "langhirano": { email: "protocollo@postacert.comune.langhirano.pr.it", tipo: "pec", fonte: "PEC del Comune da fonti istituzionali (Regione Emilia-Romagna, sito del Comune), verificata il 09/11/2026" },
  // Lesignano de' Bagni (PR)
  "lesignano-de-bagni": { email: "protocollo@postacert.comune.lesignano-debagni.pr.it", tipo: "pec", fonte: "PEC del Comune da fonti istituzionali (Regione Emilia-Romagna, sito del Comune), verificata il 09/11/2026" },
  // Medesano (PR)
  "medesano": { email: "protocollo@postacert.comune.medesano.pr.it", tipo: "pec", fonte: "IndicePA, PEC del Comune (dataset consultato il 09/11/2026)" },
  // Carrara (MS)
  "carrara": { email: "comune.carrara@postecert.it", tipo: "pec", fonte: "PEC del Comune di Carrara indicata negli avvisi del Settore 8 Servizi Sociali, sito del Comune (letta l'11/11/2026)" },
  // Fiumicino (RM)
  "fiumicino": { email: "protocollo.generale@pec.comune.fiumicino.rm.it", tipo: "pec", fonte: "PEC di protocollo generale indicata negli avvisi dell'Area Welfare e Servizi Sociali, sito del Comune di Fiumicino (letta l'11/11/2026)" },
  // Velletri (RM)
  "velletri": { email: "ufficio.servizisociali@pec.comune.velletri.rm.it", tipo: "pec", fonte: "Regione Lazio, indirizzario Progetto di Vita, distretto RM 6.5 capofila Velletri (letto l'11/11/2026)" },
  // Spoleto (PG)
  "spoleto": { email: "comune.spoleto@postacert.umbria.it", tipo: "pec", fonte: "PEC del Comune di Spoleto indicata negli avvisi pubblicati sul sito del Comune (letta l'11/11/2026)" },
  // Jesi (AN)
  "jesi": { email: "protocollo.comune.jesi@legalmail.it", tipo: "pec", fonte: "PEC di protocollo indicata nell'informativa ai cittadini, sito del Comune di Jesi (letta l'11/11/2026)" },
  // Crema (CR)
  "crema": { email: "protocollo@comunecrema.telecompost.it", tipo: "pec", fonte: "PEC di protocollo indicata negli avvisi pubblicati sul sito del Comune di Crema (letta l'11/11/2026)" },
  // Tivoli (RM)
  "tivoli": { email: "info@pec.comune.tivoli.rm.it", tipo: "pec", fonte: "Regione Lazio, indirizzario Progetto di Vita, distretto RM 5.3 capofila Tivoli (letto l'11/11/2026)" },
  // Abbiategrasso (MI)
  "abbiategrasso": { email: "protocollo@comune.abbiategrasso.mi.it", tipo: "ordinaria", fonte: "indirizzo di protocollo indicato negli avvisi pubblicati sul sito del Comune di Abbiategrasso (letto l'11/11/2026)" },
  // Albano Laziale (RM)
  "albano-laziale": { email: "distrettorm6.2@comune.albanolaziale.rm.it", tipo: "ordinaria", fonte: "indirizzo del Distretto RM 6.2, Gestione associata dei Servizi Sociali, capofila Albano Laziale, indicato negli avvisi pubblici (letto l'11/11/2026)" },
  // Brugherio (MB)
  "brugherio": { email: "protocollo.brugherio@legalmail.it", tipo: "pec", fonte: "PEC del Comune di Brugherio indicata negli avvisi di gara del Comune (Gazzetta ufficiale UE, TED), letta l'11/11/2026" },
  // Carmagnola (TO)
  "carmagnola": { email: "protocollo@pec.cisa31.it", tipo: "pec", fonte: "Regione Piemonte, indirizzario degli enti gestori socio-assistenziali: C.I.S.A. 31 di Carmagnola (letto l'11/11/2026)" },
  // Cassino (FR)
  "cassino": { email: "servizio.protocollo@comunecassino.telecompost.it", tipo: "pec", fonte: "PEC del Comune di Cassino indicata negli avvisi sul sito del Comune (letta l'11/11/2026)" },
  // Chieri (TO)
  "chieri": { email: "protocollo@comune.chieri.to.it", tipo: "ordinaria", fonte: "indirizzo di protocollo indicato negli avvisi del Servizio Politiche Sociali, sito del Comune di Chieri (letto l'11/11/2026)" },
  // Ciampino (RM)
  "ciampino": { email: "protocollo@pec.comune.ciampino.roma.it", tipo: "pec", fonte: "PEC di protocollo indicata negli avvisi del Settore Servizi alla Persona, sito del Comune di Ciampino; riceve anche da mail semplice (letta l'11/11/2026)" },
  // Cisterna di Latina (LT)
  "cisterna-di-latina": { email: "mail@pec.comune.cisterna.latina.it", tipo: "pec", fonte: "PEC dell'Ente indicata nell'avviso del Comune di Cisterna di Latina, sito del Comune (letta l'11/11/2026)" },
  // Fonte Nuova (RM)
  "fonte-nuova": { email: "protocollo@cert.fonte-nuova.it", tipo: "pec", fonte: "PEC di protocollo indicata nei documenti dei Servizi Sociali del Comune di Fonte Nuova e nell'avviso TED del Comune (letta l'11/11/2026)" },
  // Marigliano (NA)
  "marigliano": { email: "protocollo@pec.comunemarigliano.it", tipo: "pec", fonte: "PEC di protocollo indicata negli avvisi dei Servizi Sociali, sito del Comune di Marigliano (letta l'11/11/2026)" },
  // Villaricca (NA)
  "villaricca": { email: "protocollo.villaricca@asmepec.it", tipo: "pec", fonte: "PEC di protocollo indicata negli avvisi del Comune di Villaricca (settore Servizi Socio-Assistenziali), sito del Comune (letta l'11/11/2026)" },
  // Mondragone (CE)
  "mondragone": { email: "protocollo@pec.comune.mondragone.ce.it", tipo: "pec", fonte: "PEC di protocollo del Comune di Mondragone indicata nell'avviso TED del 07/04/2026 (letta l'11/11/2026)" },
  // Casalecchio di Reno (BO)
  "casalecchio-di-reno": { email: "welfare@comune.casalecchio.bo.it", tipo: "ordinaria", fonte: "sito del Comune di Casalecchio di Reno, pagina Politiche Sociali (indirizzo riferito dalla dott.ssa Baudone il 13/11/2026; pagina non aperta dall'assistente perché il sito blocca la lettura automatica)" },
  // Lenola (LT)
  "lenola": { email: "servizisociali@comune.lenola.lt.it", tipo: "ordinaria", fonte: "sito del Comune di Lenola, pagina Area Affari generali, demografici e scolastico-educativi, voce Ufficio Servizi Sociali e Scolastico-Educativi (pagina aggiornata il 12/10/2023, letta il 13/11/2026)" },
  // Gragnano (NA), Quarto (NA), Maddaloni (CE): casella generale del Comune (nessuna casella dei Servizi Sociali sul sito)
  "gragnano": { email: "protocollo@comune.gragnano.na.it", tipo: "ordinaria", fonte: "sito del Comune di Gragnano, sezione Contatti: casella generale di protocollo (letta il 14/11/2026)" },
  "quarto": { email: "protocollogenerale@pec.comune.quarto.na.it", tipo: "pec", fonte: "sito del Comune di Quarto, sezione Contatti: PEC generale di protocollo (letta il 14/11/2026)" },
  "maddaloni": { email: "protocollo@comune.maddaloni.ce.it", tipo: "ordinaria", fonte: "sito del Comune di Maddaloni, sezione Contatti: casella generale di protocollo (letta il 14/11/2026)" },
};
