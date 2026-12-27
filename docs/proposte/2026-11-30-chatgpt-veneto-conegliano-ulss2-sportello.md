# Proposta di integrazione — sportello ULSS 2 per esenzioni a Conegliano

- Data verifica: 30/11/2026
- Autore: ChatGPT
- Comune: Conegliano (TV)
- File applicativo proposto: `frontend/src/config/comuni/demo/conegliano.ts`
- PR: #423 (draft)
- Stato: **proposta documentale; nessuna modifica applicativa applicata**

## Risultato verificato

La pagina ufficiale ULSS 2 «Sportelli Amministrativi di Distretto – Pieve di Soligo» (ultimo aggiornamento dichiarato 20/03/2026) elenca lo sportello di Conegliano:
- sede: Via Galvani 4, 31015 Conegliano (TV);
- telefono: 0438 663920;
- email: amministrativo.conegliano@aulss2.veneto.it;
- apertura al pubblico: lunedì 09:00–12:00 e 15:00–17:00; martedì 09:00–12:00; mercoledì 09:00–12:00 e 15:00–17:00; giovedì e venerdì 09:00–12:00;
- la pagina indica che gli uffici amministrativi di Conegliano sono aperti al pubblico senza appuntamento.

Tra le attività elencate figura la «Registrazione Esenzioni patologia/reddito». La pagina indica come documenti: documento d'identità, tessera sanitaria cartacea, certificazione medica di esenzione e autocertificazione del reddito/stato di disoccupazione, secondo il caso.

La fonte non specifica codici di esenzione né descrive la procedura per invalidità civile o da lavoro. La proposta non modifica né sostituisce i collegamenti già presenti per questi percorsi.

Fonte: ULSS 2 Marca Trevigiana, «Sportelli Amministrativi di Distretto – Pieve di Soligo»:
https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo

Consultata il 30/11/2026 tramite il risultato indicizzato del dominio istituzionale; apertura diretta della pagina: HTTP 403.

## Patch proposta

Aggiungere in `puntiSupporto` della scheda Conegliano, mantenendo gli attuali punti generali ULSS 2 e invalidità da lavoro:

```ts
{
  icon: "medkit-outline",
  title: "ULSS 2 · Sportello amministrativo Conegliano",
  subtitle: "Per registrare esenzioni per patologia o reddito. Porta documento d'identità, tessera sanitaria cartacea e, secondo il caso, certificazione medica o autocertificazione di reddito/stato di disoccupazione. Via Galvani 4 · Tel. 0438 663920 · amministrativo.conegliano@aulss2.veneto.it. Lun 9:00–12:00 e 15:00–17:00; Mar 9:00–12:00; Mer 9:00–12:00 e 15:00–17:00; Gio e Ven 9:00–12:00. Accesso senza appuntamento.",
  action: {
    type: "web",
    value: "https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo",
  },
},
```

## Limiti e prossimi passi

1. Applicare la patch in checkout locale con modifica chirurgica, senza riscrivere il file completo.
2. Non dedurre codici di esenzione o procedure per invalidità civile/da lavoro dalla pagina dello sportello.
3. Verificare l'avviso accessibile della issue #270 in una preview accessibile.
4. Conegliano resta **parziale**: il punto ULSS colma solo un recapito operativo per patologia/reddito; restano da verificare bonus comunali e di Ambito, associazioni e destinatario «Scrivi al tuo Comune».

Nessuna email inviata; nessun merge, pubblicazione o deploy manuale.
