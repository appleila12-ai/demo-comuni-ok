// Comuni DIMOSTRATIVI: enti reali che non hanno (ancora) aderito a TutelApp.
// Servono per le demo online. L'app mostra in ogni pagina iniziale l'avviso
// "Versione dimostrativa". Per nasconderli tutti: EXPO_PUBLIC_COMUNI_DEMO=no.
// Quando un Comune aderisce: sposta il suo file in `comuni/`, togli
// `dimostrativo: true` e aggiungilo all'elenco principale.

import type { ComuneConfig } from "../types";
import { acerra } from "./acerra";
import { acireale } from "./acireale";
import { adrano } from "./adrano";
import { afragola } from "./afragola";
import { agropoli } from "./agropoli";
import { agrigento } from "./agrigento";
import { alba } from "./alba";
import { albanoLaziale } from "./albano-laziale";
import { albenga } from "./albenga";
import { alcamo } from "./alcamo";
import { alessandria } from "./alessandria";
import { alghero } from "./alghero";
import { altamura } from "./altamura";
import { ameglia } from "./ameglia";
import { ancona } from "./ancona";
import { andria } from "./andria";
import { angri } from "./angri";
import { anzio } from "./anzio";
import { aosta } from "./aosta";
import { aprilia } from "./aprilia";
import { arcola } from "./arcola";
import { ardea } from "./ardea";
import { arezzo } from "./arezzo";
import { arianoIrpino } from "./ariano-irpino";
import { arzano } from "./arzano";
import { ascoliPiceno } from "./ascoli-piceno";
import { asti } from "./asti";
import { augusta } from "./augusta";
import { avellino } from "./avellino";
import { aversa } from "./aversa";
import { avezzano } from "./avezzano";
import { avola } from "./avola";
import { badalucco } from "./badalucco";
import { bagheria } from "./bagheria";
import { bajardo } from "./bajardo";
import { barcellonaPozzoDiGotto } from "./barcellona-pozzo-di-gotto";
import { bari } from "./bari";
import { barletta } from "./barletta";
import { bassanoDelGrappa } from "./bassano-del-grappa";
import { battipaglia } from "./battipaglia";
import { belluno } from "./belluno";
import { benevento } from "./benevento";
import { bergamo } from "./bergamo";
import { biella } from "./biella";
import { bisceglie } from "./bisceglie";
import { bitonto } from "./bitonto";
import { bollate } from "./bollate";
import { bologna } from "./bologna";
import { bolzano } from "./bolzano";
import { bra } from "./bra";
import { brescia } from "./brescia";
import { brindisi } from "./brindisi";
import { brugherio } from "./brugherio";
import { bustoArsizio } from "./busto-arsizio";
import { cagliari } from "./cagliari";
import { caivano } from "./caivano";
import { calolziocorte } from "./calolziocorte";
import { caltagirone } from "./caltagirone";
import { caltanissetta } from "./caltanissetta";
import { campiBisenzio } from "./campi-bisenzio";
import { campobasso } from "./campobasso";
import { canicatti } from "./canicatti";
import { cantu } from "./cantu";
import { capannori } from "./capannori";
import { caprarola } from "./caprarola";
import { carbonia } from "./carbonia";
import { carini } from "./carini";
import { carpi } from "./carpi";
import { carrara } from "./carrara";
import { casalecchioDiReno } from "./casalecchio-di-reno";
import { casaleMonferrato } from "./casale-monferrato";
import { casalnuovoDiNapoli } from "./casalnuovo-di-napoli";
import { casatenovo } from "./casatenovo";
import { cascina } from "./cascina";
import { caserta } from "./caserta";
import { casoria } from "./casoria";
import { cassino } from "./cassino";
import { castelSanGiovanni } from "./castel-san-giovanni";
import { castelfrancoEmilia } from "./castelfranco-emilia";
import { castelfrancoVeneto } from "./castelfranco-veneto";
import { castellammareDiStabia } from "./castellammare-di-stabia";
import { castellaro } from "./castellaro";
import { castelnuovoMagra } from "./castelnuovo-magra";
import { castelvetrano } from "./castelvetrano";
import { catania } from "./catania";
import { catanzaro } from "./catanzaro";
import { cavaDeTirreni } from "./cava-de-tirreni";
import { cento } from "./cento";
import { ceriana } from "./ceriana";
import { cerignola } from "./cerignola";
import { cernuscoSulNaviglio } from "./cernusco-sul-naviglio";
import { cerveteri } from "./cerveteri";
import { cesanoMaderno } from "./cesano-maderno";
import { cesena } from "./cesena";
import { chiavari } from "./chiavari";
import { chieri } from "./chieri";
import { chieti } from "./chieti";
import { chioggia } from "./chioggia";
import { ciampino } from "./ciampino";
import { ciniselloBalsamo } from "./cinisello-balsamo";
import { cisternaDiLatina } from "./cisterna-di-latina";
import { cittaDiCastello } from "./citta-di-castello";
import { civitaCastellana } from "./civita-castellana";
import { civitanovaMarche } from "./civitanova-marche";
import { civitavecchia } from "./civitavecchia";
import { collegno } from "./collegno";
import { colognoMonzese } from "./cologno-monzese";
import { como } from "./como";
import { conegliano } from "./conegliano";
import { corato } from "./corato";
import { coriglianoRossano } from "./corigliano-rossano";
import { corsico } from "./corsico";
import { cortemaggiore } from "./cortemaggiore";
import { cosenza } from "./cosenza";
import { crema } from "./crema";
import { cremona } from "./cremona";
import { crotone } from "./crotone";
import { cuneo } from "./cuneo";
import { desio } from "./desio";
import { duinoAurisina } from "./duino-aurisina";
import { eboli } from "./eboli";
import { empoli } from "./empoli";
import { enna } from "./enna";
import { ercolano } from "./ercolano";
import { faenza } from "./faenza";
import { fano } from "./fano";
import { fasano } from "./fasano";
import { favara } from "./favara";
import { ferentino } from "./ferentino";
import { fermo } from "./fermo";
import { ferrara } from "./ferrara";
import { fiorenzuolaDArda } from "./fiorenzuola-d-arda";
import { firenze } from "./firenze";
import { fiumicino } from "./fiumicino";
import { foggia } from "./foggia";
import { foligno } from "./foligno";
import { fondi } from "./fondi";
import { forli } from "./forli";
import { formia } from "./formia";
import { formigine } from "./formigine";
import { francavillaFontana } from "./francavilla-fontana";
import { frascati } from "./frascati";
import { frattamaggiore } from "./frattamaggiore";
import { frosinone } from "./frosinone";
import { galbiate } from "./galbiate";
import { gallarate } from "./gallarate";
import { gela } from "./gela";
import { genzanoDiRoma } from "./genzano-di-roma";
import { genova } from "./genova";
import { giudicarie } from "./giudicarie";
import { giuglianoInCampania } from "./giugliano-in-campania";
import { gorizia } from "./gorizia";
import { gravinaInPuglia } from "./gravina-in-puglia";
import { grosseto } from "./grosseto";
import { grugliasco } from "./grugliasco";
import { grottaglie } from "./grottaglie";
import { gubbio } from "./gubbio";
import { guidoniaMontecelio } from "./guidonia-montecelio";
import { iglesias } from "./iglesias";
import { imola } from "./imola";
import { imperia } from "./imperia";
import { isernia } from "./isernia";
import { jesi } from "./jesi";
import { jesolo } from "./jesolo";
import { laSpezia } from "./la-spezia";
import { ladispoli } from "./ladispoli";
import { lameziaTerme } from "./lamezia-terme";
import { lanciano } from "./lanciano";
import { lanusei } from "./lanusei";
import { laquila } from "./laquila";
import { latina } from "./latina";
import { lecce } from "./lecce";
import { lecco } from "./lecco";
import { legnago } from "./legnago";
import { legnano } from "./legnano";
import { lerici } from "./lerici";
import { levanto } from "./levanto";
import { licata } from "./licata";
import { limbiate } from "./limbiate";
import { lissone } from "./lissone";
import { livorno } from "./livorno";
import { lodi } from "./lodi";
import { lucca } from "./lucca";
import { arenzano } from "./arenzano";
import { moliniDiTriora } from "./molini-di-triora";
import { montaltoCarpasio } from "./montalto-carpasio";
import { ospedaletti } from "./ospedaletti";
import { pompeiana } from "./pompeiana";
import { recco } from "./recco";
import { camogli } from "./camogli";
import { parma } from "./parma";
import { pietrasanta } from "./pietrasanta";
import { lucera } from "./lucera";
import { luni } from "./luni";
import { macerata } from "./macerata";
import { maddaloni } from "./maddaloni";
import { magenta } from "./magenta";
import { manduria } from "./manduria";
import { manfredonia } from "./manfredonia";
import { mantova } from "./mantova";
import { maranoDiNapoli } from "./marano-di-napoli";
import { marcianise } from "./marcianise";
import { marino } from "./marino";
import { marsala } from "./marsala";
import { masserano } from "./masserano";
import { martinaFranca } from "./martina-franca";
import { mascalucia } from "./mascalucia";
import { massa } from "./massa";
import { aulla } from "./aulla";
import { massafra } from "./massafra";
import { matera } from "./matera";
import { mazaraDelVallo } from "./mazara-del-vallo";
import { melitoDiNapoli } from "./melito-di-napoli";
import { merano } from "./merano";
import { merate } from "./merate";
import { messina } from "./messina";
import { milano } from "./milano";
import { milazzo } from "./milazzo";
import { mira } from "./mira";
import { mirano } from "./mirano";
import { misterbianco } from "./misterbianco";
import { modena } from "./modena";
import { modica } from "./modica";
import { modugno } from "./modugno";
import { molfetta } from "./molfetta";
import { moncalieri } from "./moncalieri";
import { monfalcone } from "./monfalcone";
import { monopoli } from "./monopoli";
import { monreale } from "./monreale";
import { montebelluna } from "./montebelluna";
import { monterotondo } from "./monterotondo";
import { montesilvano } from "./montesilvano";
import { monza } from "./monza";
import { mugnanoDiNapoli } from "./mugnano-di-napoli";
import { napoli } from "./napoli";
import { nardo } from "./nardo";
import { nepi } from "./nepi";
import { nettuno } from "./nettuno";
import { nichelino } from "./nichelino";
import { noceraInferiore } from "./nocera-inferiore";
import { nola } from "./nola";
import { novara } from "./novara";
import { nuoro } from "./nuoro";
import { ocre } from "./ocre";
import { olbia } from "./olbia";
import { oristano } from "./oristano";
import { ortona } from "./ortona";
import { osimo } from "./osimo";
import { ostuni } from "./ostuni";
import { padernoDugnano } from "./paderno-dugnano";
import { padova } from "./padova";
import { pagani } from "./pagani";
import { palermo } from "./palermo";
import { parabiago } from "./parabiago";
import { partinico } from "./partinico";
import { paterno } from "./paterno";
import { pavia } from "./pavia";
import { perugia } from "./perugia";
import { pesaro } from "./pesaro";
import { pescara } from "./pescara";
import { piacenza } from "./piacenza";
import { pinerolo } from "./pinerolo";
import { pioltello } from "./pioltello";
import { piombino } from "./piombino";
import { pisa } from "./pisa";
import { pistoia } from "./pistoia";
import { podenzano } from "./podenzano";
import { pomezia } from "./pomezia";
import { pompei } from "./pompei";
import { pomiglianoDArco } from "./pomigliano-d-arco";
import { pontedera } from "./pontedera";
import { pordenone } from "./pordenone";
import { portici } from "./portici";
import { portovenere } from "./portovenere";
import { potenza } from "./potenza";
import { pozzuoli } from "./pozzuoli";
import { prato } from "./prato";
import { quarto } from "./quarto";
import { quartuSantElena } from "./quartu-sant-elena";
import { ragusa } from "./ragusa";
import { rapallo } from "./rapallo";
import { ravenna } from "./ravenna";
import { reggioCalabria } from "./reggio-calabria";
import { reggioEmilia } from "./reggio-emilia";
import { rende } from "./rende";
import { rho } from "./rho";
import { riccione } from "./riccione";
import { riccoDelGolfo } from "./ricco-del-golfo";
import { rieti } from "./rieti";
import { rimini } from "./rimini";
import { rivaLigure } from "./riva-ligure";
import { rivoli } from "./rivoli";
import { roma } from "./roma";
import { rosignanoMarittimo } from "./rosignano-marittimo";
import { rottofreno } from "./rottofreno";
import { rovereto } from "./rovereto";
import { rovigo } from "./rovigo";
import { rozzano } from "./rozzano";
import { salerno } from "./salerno";
import { sanBenedettoDelTronto } from "./san-benedetto-del-tronto";
import { sanBonifacio } from "./san-bonifacio";
import { sanDonaDiPiave } from "./san-dona-di-piave";
import { sanDonatoMilanese } from "./san-donato-milanese";
import { sanGiorgioACremano } from "./san-giorgio-a-cremano";
import { sanGiulianoMilanese } from "./san-giuliano-milanese";
import { sanLazzaroDiSavena } from "./san-lazzaro-di-savena";
import { sanSevero } from "./san-severo";
import { sanluri } from "./sanluri";
import { sanremo } from "./sanremo";
import { santAntimo } from "./sant-antimo";
import { santaMariaCapuaVetere } from "./santa-maria-capua-vetere";
import { santoStefanoAlMare } from "./santo-stefano-al-mare";
import { santoStefanoDiMagra } from "./santo-stefano-di-magra";
import { saronno } from "./saronno";
import { sassari } from "./sassari";
import { sassuolo } from "./sassuolo";
import { savona } from "./savona";
import { scafati } from "./scafati";
import { scandicci } from "./scandicci";
import { schio } from "./schio";
import { sciacca } from "./sciacca";
import { segrate } from "./segrate";
import { senigallia } from "./senigallia";
import { seregno } from "./seregno";
import { sestoFiorentino } from "./sesto-fiorentino";
import { sestoSanGiovanni } from "./sesto-san-giovanni";
import { sestriLevante } from "./sestri-levante";
import { busalla } from "./busalla";
import { cogoleto } from "./cogoleto";
import { cairoMontenotte } from "./cairo-montenotte";
import { finaleLigure } from "./finale-ligure";
import { settimoTorinese } from "./settimo-torinese";
import { siena } from "./siena";
import { siracusa } from "./siracusa";
import { sommaVesuviana } from "./somma-vesuviana";
import { sondrio } from "./sondrio";
import { spinea } from "./spinea";
import { spoleto } from "./spoleto";
import { taggia } from "./taggia";
import { taranto } from "./taranto";
import { tarquinia } from "./tarquinia";
import { tempioPausania } from "./tempio-pausania";
import { teramo } from "./teramo";
import { termoli } from "./termoli";
import { cartoceto } from "./cartoceto";
import { colliAlMetauro } from "./colli-al-metauro";
import { sanCostanzo } from "./san-costanzo";
import { mondolfo } from "./mondolfo";
import { bagnoliDelTrigno } from "./bagnoli-del-trigno";
import { agnone } from "./agnone";
import { sanMartinoInPensilis } from "./san-martino-in-pensilis";
import { guglionesi } from "./guglionesi";
import { terni } from "./terni";
import { terracina } from "./terracina";
import { molaDiBari } from "./mola-di-bari";
import { gragnano } from "./gragnano";
import { sarno } from "./sarno";
import { mondragone } from "./mondragone";
import { fonteNuova } from "./fonte-nuova";
import { lenola } from "./lenola";
import { monteSanBiagio } from "./monte-san-biagio";
import { sperlonga } from "./sperlonga";
import { sanFeliceCirceo } from "./san-felice-circeo";
import { campodimele } from "./campodimele";
import { carmagnola } from "./carmagnola";
import { garbagnateMilanese } from "./garbagnate-milanese";
import { abbiategrasso } from "./abbiategrasso";
import { marigliano } from "./marigliano";
import { triora } from "./triora";
import { villaricca } from "./villaricca";
import { tivoli } from "./tivoli";
import { torino } from "./torino";
import { torreAnnunziata } from "./torre-annunziata";
import { torreDelGreco } from "./torre-del-greco";
import { tortoli } from "./tortoli";
import { trani } from "./trani";
import { trapani } from "./trapani";
import { trento } from "./trento";
import { treviglio } from "./treviglio";
import { treviso } from "./treviso";
import { trieste } from "./trieste";
import { udine } from "./udine";
import { urbino } from "./urbino";
import { valmadrera } from "./valmadrera";
import { varese } from "./varese";
import { vasto } from "./vasto";
import { velletri } from "./velletri";
import { venariaReale } from "./venaria-reale";
import { venezia } from "./venezia";
import { verbania } from "./verbania";
import { vercelli } from "./vercelli";
import { verona } from "./verona";
import { fabricaDiRoma } from "./fabrica-di-roma";
import { montefiascone } from "./montefiascone";
import { vetralla } from "./vetralla";
import { vezzanoLigure } from "./vezzano-ligure";
import { viareggio } from "./viareggio";
import { viboValentia } from "./vibo-valentia";
import { vicenza } from "./vicenza";
import { vigevano } from "./vigevano";
import { villacidro } from "./villacidro";
import { vimercate } from "./vimercate";
import { viterbo } from "./viterbo";
import { vittoria } from "./vittoria";
import { vittorioVeneto } from "./vittorio-veneto";
import { voghera } from "./voghera";
import { beverino } from "./beverino";
import { bolano } from "./bolano";
import { bonassola } from "./bonassola";
import { borghettoDiVara } from "./borghetto-di-vara";
import { brugnato } from "./brugnato";
import { caliceAlCornoviglio } from "./calice-al-cornoviglio";
import { carrodano } from "./carrodano";
import { deivaMarina } from "./deiva-marina";
import { follo } from "./follo";
import { framura } from "./framura";
import { monterossoAlMare } from "./monterosso-al-mare";
import { pignone } from "./pignone";
import { riomaggiore } from "./riomaggiore";
import { rocchettaDiVara } from "./rocchetta-di-vara";
import { sestaGodano } from "./sesta-godano";
import { vernazza } from "./vernazza";
import { zignago } from "./zignago";
import { monrupino } from "./monrupino";
import { muggia } from "./muggia";
import { sanDorligoDellaValle } from "./san-dorligo-della-valle";
import { sgonico } from "./sgonico";
import { pantigliate } from "./pantigliate";
import { paullo } from "./paullo";
import { peschieraBorromeo } from "./peschiera-borromeo";
import { tribiano } from "./tribiano";
import { fornovoDiTaro } from "./fornovo-di-taro";
import { collecchio } from "./collecchio";
import { borgoValDiTaro } from "./borgo-val-di-taro";
import { medesano } from "./medesano";
import { langhirano } from "./langhirano";
import { lesignanoDeBagni } from "./lesignano-de-bagni";
import { calcata } from "./calcata";
import { castelSantElia } from "./castel-sant-elia";
import { corchiano } from "./corchiano";
import { faleria } from "./faleria";
import { gallese } from "./gallese";
import { vallerano } from "./vallerano";
import { vasanello } from "./vasanello";
import { vignanello } from "./vignanello";

export const COMUNI_DEMO: ComuneConfig[] = [
  acerra,
  acireale,
  adrano,
  afragola,
  agrigento,
  agropoli,
  alba,
  albanoLaziale,
  albenga,
  alcamo,
  alessandria,
  alghero,
  altamura,
  ameglia,
  ancona,
  andria,
  angri,
  anzio,
  aosta,
  aprilia,
  arcola,
  ardea,
  arezzo,
  arianoIrpino,
  arzano,
  ascoliPiceno,
  asti,
  augusta,
  avellino,
  aversa,
  avezzano,
  avola,
  badalucco,
  bagheria,
  bajardo,
  barcellonaPozzoDiGotto,
  bari,
  barletta,
  bassanoDelGrappa,
  battipaglia,
  belluno,
  benevento,
  bergamo,
  biella,
  bisceglie,
  bitonto,
  bollate,
  bologna,
  bolzano,
  bra,
  brescia,
  brindisi,
  brugherio,
  bustoArsizio,
  cagliari,
  caivano,
  calolziocorte,
  caltagirone,
  caltanissetta,
  campiBisenzio,
  campobasso,
  canicatti,
  cantu,
  capannori,
  caprarola,
  carbonia,
  carini,
  carpi,
  carrara,
  casalecchioDiReno,
  casaleMonferrato,
  casalnuovoDiNapoli,
  casatenovo,
  cascina,
  caserta,
  casoria,
  cassino,
  castelSanGiovanni,
  castelfrancoEmilia,
  castelfrancoVeneto,
  castellammareDiStabia,
  castellaro,
  castelnuovoMagra,
  castelvetrano,
  catania,
  catanzaro,
  cavaDeTirreni,
  cento,
  ceriana,
  cerignola,
  cernuscoSulNaviglio,
  cerveteri,
  cesanoMaderno,
  cesena,
  chiavari,
  chieri,
  chieti,
  chioggia,
  ciampino,
  ciniselloBalsamo,
  cisternaDiLatina,
  cittaDiCastello,
  civitaCastellana,
  civitanovaMarche,
  civitavecchia,
  collegno,
  colognoMonzese,
  como,
  conegliano,
  corato,
  coriglianoRossano,
  corsico,
  cortemaggiore,
  cosenza,
  crema,
  cremona,
  crotone,
  cuneo,
  desio,
  duinoAurisina,
  eboli,
  empoli,
  enna,
  ercolano,
  faenza,
  fano,
  fasano,
  favara,
  ferentino,
  fermo,
  ferrara,
  fiorenzuolaDArda,
  firenze,
  fiumicino,
  foggia,
  foligno,
  fondi,
  forli,
  formia,
  formigine,
  francavillaFontana,
  frascati,
  frattamaggiore,
  frosinone,
  galbiate,
  gallarate,
  gela,
  genova,
  genzanoDiRoma,
  giudicarie,
  giuglianoInCampania,
  gorizia,
  gravinaInPuglia,
  grosseto,
  grugliasco,
  grottaglie,
  gubbio,
  guidoniaMontecelio,
  iglesias,
  imola,
  imperia,
  isernia,
  jesi,
  jesolo,
  laSpezia,
  ladispoli,
  lameziaTerme,
  lanciano,
  lanusei,
  laquila,
  latina,
  lecce,
  lecco,
  legnago,
  legnano,
  lerici,
  levanto,
  licata,
  limbiate,
  lissone,
  livorno,
  lodi,
  lucca,
  arenzano,
  moliniDiTriora,
  montaltoCarpasio,
  ospedaletti,
  pompeiana,
  recco,
  camogli,
  parma,
  pietrasanta,
  lucera,
  luni,
  macerata,
  maddaloni,
  magenta,
  manduria,
  manfredonia,
  mantova,
  maranoDiNapoli,
  marcianise,
  marino,
  marsala,
  masserano,
  martinaFranca,
  mascalucia,
  massa,
  aulla,
  massafra,
  matera,
  mazaraDelVallo,
  melitoDiNapoli,
  merano,
  merate,
  messina,
  milano,
  milazzo,
  mira,
  mirano,
  misterbianco,
  modena,
  modica,
  modugno,
  molfetta,
  moncalieri,
  monfalcone,
  monopoli,
  monreale,
  montebelluna,
  monterotondo,
  montesilvano,
  monza,
  mugnanoDiNapoli,
  napoli,
  nardo,
  nepi,
  nettuno,
  nichelino,
  noceraInferiore,
  nola,
  novara,
  nuoro,
  ocre,
  olbia,
  oristano,
  ortona,
  osimo,
  ostuni,
  padernoDugnano,
  padova,
  pagani,
  palermo,
  parabiago,
  partinico,
  paterno,
  pavia,
  perugia,
  pesaro,
  pescara,
  piacenza,
  pinerolo,
  pioltello,
  piombino,
  pisa,
  pistoia,
  podenzano,
  pomezia,
  pompei,
  pomiglianoDArco,
  pontedera,
  pordenone,
  portici,
  portovenere,
  potenza,
  pozzuoli,
  prato,
  quarto,
  quartuSantElena,
  ragusa,
  rapallo,
  ravenna,
  reggioCalabria,
  reggioEmilia,
  rende,
  rho,
  riccione,
  riccoDelGolfo,
  rieti,
  rimini,
  rivaLigure,
  rivoli,
  roma,
  rosignanoMarittimo,
  rottofreno,
  rovereto,
  rovigo,
  rozzano,
  salerno,
  sanBenedettoDelTronto,
  sanBonifacio,
  sanDonaDiPiave,
  sanDonatoMilanese,
  sanGiorgioACremano,
  sanGiulianoMilanese,
  sanLazzaroDiSavena,
  sanSevero,
  sanluri,
  sanremo,
  santAntimo,
  santaMariaCapuaVetere,
  santoStefanoAlMare,
  santoStefanoDiMagra,
  saronno,
  sassari,
  sassuolo,
  savona,
  scafati,
  scandicci,
  schio,
  sciacca,
  segrate,
  senigallia,
  seregno,
  sestoFiorentino,
  sestoSanGiovanni,
  sestriLevante,
  busalla,
  cogoleto,
  cairoMontenotte,
  finaleLigure,
  settimoTorinese,
  siena,
  siracusa,
  sommaVesuviana,
  sondrio,
  spinea,
  spoleto,
  taggia,
  taranto,
  tarquinia,
  tempioPausania,
  teramo,
  termoli,
  cartoceto,
  colliAlMetauro,
  sanCostanzo,
  mondolfo,
  bagnoliDelTrigno,
  agnone,
  sanMartinoInPensilis,
  guglionesi,
  terni,
  terracina,
  molaDiBari,
  gragnano,
  sarno,
  mondragone,
  fonteNuova,
  lenola,
  monteSanBiagio,
  sperlonga,
  sanFeliceCirceo,
  campodimele,
  carmagnola,
  garbagnateMilanese,
  abbiategrasso,
  marigliano,
  triora,
  villaricca,
  tivoli,
  torino,
  torreAnnunziata,
  torreDelGreco,
  tortoli,
  trani,
  trapani,
  trento,
  treviglio,
  treviso,
  trieste,
  udine,
  urbino,
  valmadrera,
  varese,
  vasto,
  velletri,
  venariaReale,
  venezia,
  verbania,
  vercelli,
  verona,
  fabricaDiRoma,
  montefiascone,
  vetralla,
  vezzanoLigure,
  viareggio,
  viboValentia,
  vicenza,
  vigevano,
  villacidro,
  vimercate,
  viterbo,
  vittoria,
  vittorioVeneto,
  voghera,
  beverino,
  bolano,
  bonassola,
  borghettoDiVara,
  brugnato,
  caliceAlCornoviglio,
  carrodano,
  deivaMarina,
  follo,
  framura,
  monterossoAlMare,
  pignone,
  riomaggiore,
  rocchettaDiVara,
  sestaGodano,
  vernazza,
  zignago,
  monrupino,
  muggia,
  sanDorligoDellaValle,
  sgonico,
  pantigliate,
  paullo,
  peschieraBorromeo,
  tribiano,
  fornovoDiTaro,
  collecchio,
  borgoValDiTaro,
  medesano,
  langhirano,
  lesignanoDeBagni,
  calcata,
  castelSantElia,
  corchiano,
  faleria,
  gallese,
  vallerano,
  vasanello,
  vignanello,
];
