// Le mie scadenze: la persona inserisce poche date, l'app calcola le scadenze
// e le mette nel calendario del telefono. Usata in "La mia pratica" e nella pagina /scadenze.

import { useCallback, useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";
import { useFocusEffect, useRouter } from "expo-router";

import { colors, radius, spacing, topics } from "@/src/theme";
import { comune } from "@/src/config/comune";
import { scaricaFile } from "@/src/lib/documenti";
import {
  TIPI,
  calcolaEventi,
  creaIcs,
  daIso,
  daTestoItaliano,
  daTestoOra,
  giorniDaOggi,
  inItaliano,
  tipoInfo,
  type Scadenza,
  type TipoScadenza,
} from "@/src/lib/scadenze";
import { Avviso, Bottone, paginaStili } from "@/src/components/Pagina";
import { CampoData } from "@/src/components/CampoData";
import { ContattiUtili } from "@/src/components/ContattiUtili";
import { PromemoriaSezione } from "@/src/components/PromemoriaSezione";
import { InvitoCopia } from "@/src/components/CopiaSicurezza";
import { aggiornaPromemoria } from "@/src/lib/promemoriaApp";
import { togliDataPasso } from "@/src/lib/diario";
import { caricaAgenda, caricaAgendaConDiario, salvaDateIndipendenti } from "@/src/lib/agenda";
import { passoDaScadenza } from "@/src/lib/diarioCore";


export function ScadenzeSezione({ mostraTitolo = true, revisione = 0, onAggiornato }: { mostraTitolo?: boolean; revisione?: number; onAggiornato?: () => void }) {
  const [lista, setLista] = useState<Scadenza[]>([]);
  const [aperto, setAperto] = useState<TipoScadenza | null>(null);
  const [testoData, setTestoData] = useState("");
  const [titolo, setTitolo] = useState("");
  const [testoOra, setTestoOra] = useState("");
  const [nota, setNota] = useState("");
  const [errore, setErrore] = useState("");
  const [messaggio, setMessaggio] = useState("");
  const [conferma, setConferma] = useState("");
  const [invito, setInvito] = useState(false);
  const router = useRouter();
  // Incontri per cui la persona ha già scritto "Com'è andato?"
  const [raccontati, setRaccontati] = useState<Set<string>>(new Set());

  useFocusEffect(useCallback(() => {
    let attivo = true;
    (async () => {
      const { lista: date, diario: d } = await caricaAgendaConDiario();
      if (!attivo) return;
      setRaccontati(new Set(d.voci.map(v => v.appuntamentoId).filter(Boolean) as string[]));
      setLista(date);
    })();
    return () => { attivo = false; };
  }, [revisione]));

  const salva = async (nuova: Scadenza[]): Promise<boolean> => {
    const ok = await salvaDateIndipendenti(nuova);
    if (!ok) { setMessaggio("Non sono riuscito a salvare le date sul telefono. Riprova."); return false; }
    setLista(await caricaAgenda());
    // dopo il salvataggio gli avvisi sul telefono si riallineano alle nuove date
    // Un problema dei promemoria non annulla il salvataggio locale.
    try { await aggiornaPromemoria(); } catch { setMessaggio("La data è salvata; non sono riuscito ad aggiornare i promemoria."); }
    return true;
  };

  const eventi = useMemo(() => calcolaEventi(lista), [lista]);

  const apri = (t: TipoScadenza) => {
    setAperto(aperto === t ? null : t);
    setTestoData("");
    setTitolo("");
    setTestoOra("");
    setNota("");
    setErrore("");
    setMessaggio("");
    setConferma("");
    setInvito(false);
  };

  const aggiungi = async () => {
    if (!aperto) return;
    const info = tipoInfo(aperto);
    let data = "";
    if (info.chiedeData) {
      const iso = daTestoItaliano(testoData);
      if (!iso) {
        setErrore("Scegli o scrivi la data: giorno/mese/anno, per esempio 15/03/2026.");
        return;
      }
      data = iso;
    }
    if (aperto === "isee" && lista.some((s) => s.tipo === "isee")) {
      setAperto(null);
      return;
    }
    let ora: string | undefined;
    if (aperto === "altro" && testoOra.trim()) {
      const o = daTestoOra(testoOra);
      if (!o) {
        setErrore("Scrivi l'ora così: 9:30 (oppure lascia vuoto).");
        return;
      }
      ora = o;
    }
    const nuova: Scadenza = {
      id: `${aperto}-${Date.now()}`,
      tipo: aperto,
      data,
      titolo: aperto === "altro" ? titolo : undefined,
      ora,
      nota: aperto === "altro" && nota.trim() ? nota.trim().slice(0, 200) : undefined,
    };
    if (!await salva([...lista.filter((s) => aperto === "altro" || s.tipo !== aperto), nuova])) {
      setErrore("Non sono riuscito a salvare la data. Riprova."); return;
    }
    const nome = aperto === "altro" ? titolo.trim() || "Appuntamento" : info.titolo;
    setConferma(`Aggiunto: «${nome}»${data ? `, ${inItaliano(daIso(data)!)}` : ""}. Lo trovi nell'elenco qui sopra, in ordine di data.`);
    setAperto(null);
    setInvito(true);
  };

  const togli = async (idEvento: string) => {
    const idScadenza = eventi.find((e) => e.id === idEvento)?.scadenzaId
      ?? lista.filter((s) => idEvento.startsWith(s.id + "-")).sort((a, b) => b.id.length - a.id.length)[0]?.id;
    if (idScadenza) {
      const passo = passoDaScadenza(idScadenza);
      if (passo) {
        // La data appartiene al diario: non scrivere l'agenda del Comune.
        if (!await togliDataPasso(passo)) {
          setMessaggio("Non sono riuscito a togliere la data. Riprova.");
          return;
        }
        setLista(await caricaAgenda());
        onAggiornato?.();
      } else {
        await salva(lista.filter((s) => s.id !== idScadenza));
      }
    }
  };

  const esporta = async () => {
    try {
      await scaricaFile("TutelApp-scadenze.ics", creaIcs(eventi, comune.nome), "text/calendar");
      setMessaggio(
        "Fatto! Apri il file scaricato: il telefono ti chiederà di aggiungere le date al calendario, con un promemoria prima di ognuna.",
      );
    } catch {
      setMessaggio("Non è stato possibile creare il file del calendario.");
    }
  };

  return (
    <View testID="scadenze-sezione">
      {mostraTitolo && <Text style={paginaStili.titoloSezione}>Le mie scadenze</Text>}
      <Text style={[paginaStili.piccolo, { marginBottom: spacing.sm }]}>
        Inserisci le date che conosci e i tuoi appuntamenti: TutelApp calcola date indicative e
        puoi aggiungerle al calendario del telefono. Se vuoi, nell'app installata ti ricorda anche
        con avvisi gentili (vedi in fondo).
      </Text>

      {/* Scadenze calcolate */}
      {eventi.length > 0 && (
        <View style={{ marginBottom: spacing.md }} testID="scadenze-elenco">
          {eventi.map((e) => {
            const g = giorniDaOggi(e.data);
            const passata = g < 0;
            const vicina = g >= 0 && g <= e.anticipo;
            return (
              <View
                key={e.id}
                style={[
                  paginaStili.card,
                  styles.evento,
                  vicina && { borderColor: colors.brandPrimaryDark, borderWidth: 1.5 },
                  passata && { opacity: 0.6 },
                ]}
              >
                <View style={styles.eventoTop}>
                  <View style={styles.flex}>
                    <Text style={styles.eventoData}>
                      {inItaliano(e.data)}
                      {e.ora ? ` · ore ${e.ora}` : ""}
                    </Text>
                    <Text style={styles.eventoTitolo}>{e.titolo}</Text>
                  </View>
                  <View style={[styles.badge, vicina && { backgroundColor: colors.brandPrimaryDark }]}>
                    <Text style={[styles.badgeText, vicina && { color: "#FFFFFF" }]}>
                      {passata ? "passata" : g === 0 ? "oggi" : `tra ${g} giorni`}
                    </Text>
                  </View>
                </View>
                <Text style={paginaStili.piccolo}>{e.spiegazione}</Text>
                {e.incontro && e.portare?.length ? (
                  <Text style={paginaStili.piccolo}>Cosa porto: {e.portare.join(", ")}</Text>
                ) : null}
                {e.incontro && e.chiedere?.length ? (
                  <Text style={paginaStili.piccolo}>Cosa chiedo: {e.chiedere.join(" · ")}</Text>
                ) : null}
                {e.incontro && passata && e.scadenzaId && !raccontati.has(e.scadenzaId) ? (
                  <Bottone
                    label="Com'è andato?"
                    icon="create-outline"
                    variante="vuoto"
                    onPress={() => router.push(`/dopo-incontro?id=${encodeURIComponent(e.scadenzaId!)}` as any)}
                    testID={`scadenze-come-${e.id}`}
                  />
                ) : null}
                <Pressable accessibilityRole="button" onPress={() => togli(e.id)} hitSlop={8} style={styles.togli}>
                  <Ionicons name="trash-outline" size={14} color={colors.onSurfaceSecondary} />
                  <Text style={styles.togliText}>Togli</Text>
                </Pressable>
              </View>
            );
          })}
          {messaggio ? <Text style={styles.messaggio}>{messaggio}</Text> : null}
          <Bottone
            label="Aggiungi al calendario del telefono"
            icon="calendar-outline"
            onPress={esporta}
            testID="scadenze-ics"
          />
        </View>
      )}

      {conferma ? (
        <Text style={styles.conferma} accessibilityLiveRegion="polite" testID="scadenze-conferma">
          {conferma}
        </Text>
      ) : null}
      {invito ? <InvitoCopia onCalendario={esporta} onChiudi={() => setInvito(false)} /> : null}
      <Bottone
        label="Preparo un incontro"
        icon="clipboard-outline"
        variante="vuoto"
        onPress={() => router.push("/prepara-incontro" as any)}
        testID="scadenze-prepara"
      />
      <Text style={paginaStili.titoloSezione}>
        {eventi.length > 0 ? "Aggiungi un'altra data" : "Cosa vuoi ricordare?"}
      </Text>
      {TIPI.map((t) => {
        const on = aperto === t.tipo;
        return (
          <View key={t.tipo} style={[styles.tipo, on && styles.tipoOn]}>
            <Pressable
              onPress={() => apri(t.tipo)}
              style={styles.tipoRiga}
              accessibilityRole="button"
              accessibilityState={{ expanded: on }}
              testID={`scadenze-tipo-${t.tipo}`}
            >
              <View style={[styles.icona, { backgroundColor: topics.salute.soft }]}>
                <Ionicons name={t.icon as any} size={20} color={colors.onSurface} />
              </View>
              <Text style={styles.tipoTitolo}>{t.titolo}</Text>
              <Ionicons name={on ? "chevron-up" : "add-circle-outline"} size={20} color={colors.brandPrimaryDark} />
            </Pressable>
            {on && (
              <View style={styles.form}>
                <Text style={paginaStili.piccolo}>{t.aiuto}</Text>
                {t.tipo === "altro" && (
                  <TextInput
                    value={titolo}
                    onChangeText={setTitolo}
                    placeholder="Cosa devi ricordare (es. visita INPS)"
                    placeholderTextColor="#9A9284"
                    style={styles.input}
                    accessibilityLabel="Cosa devi ricordare"
                    testID="scadenze-titolo"
                  />
                )}
                {t.chiedeData && (
                  <>
                    <Text style={styles.domanda}>{t.domanda}</Text>
                    <CampoData
                      valore={testoData}
                      onChange={(v) => {
                        setTestoData(v);
                        setErrore("");
                      }}
                      label={t.domanda}
                      scorciatoie={t.tipo === "altro"}
                      testID="scadenze-data"
                    />
                  </>
                )}
                {t.tipo === "altro" && (
                  <>
                    <Text style={styles.domanda}>A che ora? (facoltativo)</Text>
                    <TextInput
                      value={testoOra}
                      onChangeText={(v) => {
                        setTestoOra(v);
                        setErrore("");
                      }}
                      placeholder="es. 9:30"
                      placeholderTextColor="#9A9284"
                      keyboardType="numbers-and-punctuation"
                      style={styles.input}
                      accessibilityLabel="Ora dell'appuntamento, facoltativa"
                      testID="scadenze-ora"
                    />
                    <Text style={styles.domanda}>Una nota (facoltativa)</Text>
                    <TextInput
                      value={nota}
                      onChangeText={setNota}
                      placeholder="es. portare gli esami e la tessera sanitaria"
                      placeholderTextColor="#9A9284"
                      style={styles.input}
                      maxLength={200}
                      accessibilityLabel="Nota dell'appuntamento, facoltativa"
                      testID="scadenze-nota"
                    />
                  </>
                )}
                {errore ? <Text style={styles.errore}>{errore}</Text> : null}
                <Bottone label="Aggiungi" icon="checkmark" onPress={aggiungi} testID="scadenze-aggiungi" />
              </View>
            )}
          </View>
        );
      })}

      <ContattiUtili />

      <PromemoriaSezione />

      <Avviso style={{ marginTop: spacing.md }}>
        Le date restano solo su questo dispositivo. I calcoli sono un promemoria: per
        ricorsi e rinnovi fai sempre riferimento a quanto scritto nei tuoi documenti e chiedi
        conferma a un patronato.
      </Avviso>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  evento: { padding: spacing.md, marginBottom: spacing.sm },
  eventoTop: { flexDirection: "row", alignItems: "flex-start", gap: spacing.sm, marginBottom: 6 },
  eventoData: { fontSize: 12, fontWeight: "800", color: colors.brandPrimaryDark, textTransform: "uppercase", letterSpacing: 0.4 },
  eventoTitolo: { fontSize: 15, fontWeight: "800", color: colors.onSurface, marginTop: 2 },
  badge: { backgroundColor: colors.surfaceSecondary, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 4 },
  badgeText: { fontSize: 12, fontWeight: "800", color: colors.onSurface },
  togli: { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 8, alignSelf: "flex-start" },
  togliText: { fontSize: 12, color: colors.onSurfaceSecondary, textDecorationLine: "underline" },
  tipo: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.sm,
    overflow: "hidden",
  },
  tipoOn: { borderColor: colors.brandPrimaryDark },
  tipoRiga: { flexDirection: "row", alignItems: "center", gap: spacing.md, padding: spacing.md },
  icona: { width: 38, height: 38, borderRadius: radius.md, alignItems: "center", justifyContent: "center" },
  tipoTitolo: { flex: 1, fontSize: 15, fontWeight: "700", color: colors.onSurface },
  form: { paddingHorizontal: spacing.md, paddingBottom: spacing.md, gap: 6 },
  domanda: { fontSize: 14, fontWeight: "800", color: colors.onSurface, marginTop: 6 },
  input: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.onSurface,
  },
  errore: { fontSize: 13, fontWeight: "700", color: colors.brandPrimaryDark },
  conferma: { fontSize: 14, fontWeight: "700", lineHeight: 20, color: colors.brandPrimaryDark, marginBottom: spacing.sm },
  messaggio: { fontSize: 13, lineHeight: 18, color: colors.onSurface, textAlign: "center", marginBottom: 4 },
});
