# 01/01/2027 – Pilot rubriche quotidiane

- Ramo: strumenti/2027-01-01-verifica-rubriche-pilot; classe da calcolare; nessun file protetto modificato.
- Base: 7449428f96838c2179ca12a80b953b1ecd404219.
- Rapporto 31/12/2026: https://github.com/appleila12-ai/demo-comuni-ok/actions/runs/52973012425 — 4/4 bonus, 0 difformità, 0 accessi falliti; esecuzione alle 14:27 ora di Roma, non disponibile prima della rubrica mattutina.
- Verifica manuale live 01/01: Sarzana (aderente) e Trani (demo), ricerca “permessi 104” → Lettera per il datore di lavoro → https://tutelapp.it/lettere?id=permessi-104. Confermati testo, domanda INPS/PA, tre giorni totali condivisibili e pulsante PDF. Nessun dato personale digitato, nessun invio, PDF non scaricato.
- Fonti INPS: https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.50098.indennit-per-permessi-fruiti-dai-lavoratori-per-assistere-familiari-disabili-in-situazione-di-gravit-o-fruiti-dai-lavoratori-disabili.html; consultato 01/01/2027. Per limite complessivo e alternanza, circolare INPS n. 100 del 18/09/2026; https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.09.legge-104-permessi-e-superamento-dei-limiti-previsti.html.
- Modulo nuovo per verifica UI a due viewport e due varianti, aggiunge sezione separata al rapporto esistente, non modifica criteri o conteggi bonus. Il workflow protetto rimane intatto.
- Controlli: sintassi del modulo verificata con parser JavaScript; CI, classe e test Playwright completi NON verificati. Non pubblicare prima dei controlli e dell'ok manuale. Ramo preparato senza terza PR aperta: #480 e #485 sono già bozze ChatGPT.
- Cosa manca: estendere progressivamente a congedi, scuola, esenzioni e riforma; verificare storico social; ritardo di GitHub schedule; prova mobile e CI del nuovo pilot. Nessuna rimozione dati.
