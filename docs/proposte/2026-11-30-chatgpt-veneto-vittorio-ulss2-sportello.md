# Proposta di integrazione — sportello ULSS 2 per esenzioni a Vittorio Veneto

- Data verifica: 30/11/2026
- Autore: ChatGPT
- Comune: Vittorio Veneto (TV)
- File applicativo proposto: `frontend/src/config/comuni/demo/vittorio-veneto.ts`
- PR: #423 (draft)
- Stato: **proposta documentale; nessuna modifica applicativa applicata**

## Risultato verificato

La pagina ufficiale ULSS 2 «Sportelli Amministrativi di Distretto – Pieve di Soligo» elenca lo sportello di Vittorio Veneto e specifica che gli uffici registrano le esenzioni per patologia e reddito.

Recapiti e accesso pubblicati:
- sede: Piazza Foro Boario 9, 31029 Vittorio Veneto;
- telefono: 0438 665920;
- email: amministrativo.vittorio@aulss2.veneto.it;
- apertura al pubblico: lunedì–venerdì, 08:30–12:00;
- contatto telefonico: lunedì–venerdì, 08:30–10:00;
- accesso allo sportello previo appuntamento.

Per la registrazione delle esenzioni, la pagina indica:
- documento d'identità;
- tessera sanitaria cartacea;
- certificazione medica di esenzione;
- autocertificazione del reddito o dello stato di disoccupazione, secondo il caso.

La pagina dichiara ultimo aggiornamento **20/03/2026**. È stata consultata il 30/11/2026 tramite il risultato indicizzato del dominio istituzionale; l'apertura diretta della pagina ha restituito HTTP 403. Non sono stati aggiunti codici di esenzione o procedure per invalidità civile/da lavoro non riportati in questa pagina.

Fonte: ULSS 2 Marca Trevigiana, «Sportelli Amministrativi di Distretto – Pieve di Soligo»:
https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo

## Patch proposta

Aggiungere in `puntiSupporto` della scheda Vittorio Veneto un punto dedicato allo sportello, lasciando intatti i collegamenti già presenti alle pagine ULSS 2 per invalidità civile e invalidità/infortunio sul lavoro:

```ts
{
  icon: "medkit-outline",
  title: "ULSS 2 · Sportello amministrativo Vittorio Veneto",
  subtitle: "Per registrare esenzioni per patologia o reddito. Porta documento d'identità, tessera sanitaria cartacea e, secondo il caso, certificazione medica o autocertificazione di reddito/stato di disoccupazione. Piazza Foro Boario 9 · Tel. 0438 665920 · amministrativo.vittorio@aulss2.veneto.it. Lun–ven 8:30–12:00; contatto telefonico lun–ven 8:30–10:00. Accesso su appuntamento.",
  action: {
    type: "web",
    value: "https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo",
  },
},
```

## Limiti e prossimi passi

1. Applicare la patch in un checkout locale con modifica chirurgica, senza riscrivere il file completo.
2. Non usare questa pagina come prova della procedura per esenzione da invalidità civile o da lavoro: mantenere distinti i due percorsi già collegati.
3. Verificare l'avviso accessibile della issue #270 nella preview; la scheda resta parziale.
4. Non conteggiare Vittorio Veneto come completo: restano da verificare bonus comunali e di Ambito, associazioni e destinatario «Scrivi al tuo Comune», oltre alla verifica visiva UI.

Nessuna email inviata; nessun merge, pubblicazione o deploy manuale.
