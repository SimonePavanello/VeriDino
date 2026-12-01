# Regole dell'hackathon (vincolanti)

Progetto per Beautiful Hack 2026, "Cure più veloci e sicure", Challenge 2. Se violi una di queste regole il progetto **non viene valutato**. Se una richiesta le viola, rifiutala e spiega il motivo. Se hai un dubbio, segnalalo invece di procedere.

## Divieti assoluti
- **Nessun nome commerciale di farmaci, integratori o prodotti sanitari, e nessun nome di azienda o marchio**, nemmeno nei dati di test, nei commenti, nei nomi di file e nei messaggi di commit. I **principi attivi** (es. "ibuprofene") sono ammessi. Dai dataset AIFA importare solo `CODICE_AIC`, `PA_ASSOCIATI`, `FORNITURA`: mai `DENOMINAZIONE`, `DESCRIZIONE`, `RAGIONE_SOCIALE`, `CODICE_DITTA`. Mai accettare in input un nome commerciale.
- **Nessun sito o dominio reale** in scenari, test e demo, nemmeno come esempio negativo. Si usano solo domini `.example`. Le uniche eccezioni sono i link istituzionali: salute.gov.it, aifa.gov.it, ema.europa.eu, normattiva.it, eur-lex.europa.eu.
- **Niente prezzi, sconti, confronti tra offerte, link d'acquisto o pulsanti "compra" funzionanti.** Non si indica mai dove comprare.
- **Niente consigli sui farmaci**: non si suggerisce, confronta, dosa, modifica o sospende niente. Niente diagnosi e nessuna interpretazione di sintomi.
- **Nessun aiuto ad aggirare la ricetta** o a ottenere farmaci non autorizzati.
- **Nessun contenuto commerciale**: niente pubblicità, monetizzazione, tracciamento o raccolta dati a fini di marketing.
- **Nessun dato reale di persone o dati sanitari.** Si usano solo dati aperti da fonti ufficiali oppure dati sintetici.
- **Nessuno scraping di salute.gov.it** (ha protezione anti-bot e non è open data).

## Obblighi
- **Il verdetto su un venditore deriva SOLO dal confronto deterministico con l'elenco ufficiale caricato.** L'AI o un LLM non decidono e non influenzano mai il verdetto e non giudicano venditori reali.
- **Esiti dello Scudo solo con testi fissi**, presi dal file dei contenuti e mai generati a runtime:
  - "Risulta nell'elenco consultato il [data]."
  - "Non risulta nell'elenco consultato il [data]." (solo con l'elenco nazionale completo e autorizzato)
  - "Non verificabile con i dati disponibili: apri il registro ufficiale del Ministero." (default se la copertura è parziale)
- **Mai usare "truffa", "illegale", "falso" o "sospetto" riferiti a un sito.** Usa "elementi da verificare". Colori dell'esito (decisione del team, 1/12): verde acqua del brandbook solo per "risulta", ambra per "non verificabile" e "non risulta". Mai rosso, croci o segni di accusa, nessuna spunta di approvazione; il colore non è mai l'unico segnale, il testo fisso resta.
- **In ogni schermata di esito e sulla carta stampabile** devono comparire:
  - "Non è un consiglio d'acquisto";
  - "L'assenza da un elenco non prova un illecito";
  - "Nel dubbio chiedi al farmacista o al medico";
  - "Emergenza: 112".
- **Negli scenari di allenamento**: etichetta visibile "Allenamento di famiglia – sito simulato", anche nel testo del messaggio WhatsApp.
- **Licenza**: PolyForm Noncommercial 1.0.0. Controlla che le dipendenze abbiano licenze compatibili e aggiungi le attribuzioni nel README, compreso il CSV Puglia CC BY 4.0 se viene usato.
- **Il codice si scrive solo durante l'evento** (1/12/2026, dalle 10:30). Non importare codice preparato prima.

## Prima di ogni consegna
Esegui il test anti-regole. Deve verificare:
- che nel bundle ci siano solo domini `.example` o istituzionali;
- che non ci siano pattern di prezzo (€, decimali, "sconto", "offerta");
- che non compaiano termini dell'elenco vietato;
- che ogni esito abbia i 4 disclaimer;
- che ogni stringa mostrata venga dal file dei contenuti.

Una persona che non ha scritto i testi rilegge poi tutto riga per riga.
