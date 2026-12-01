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
# Progetto: VeriDino (team Universo 7)

## Workflow e accessibilità
- Segui il workflow del primo accesso e le preferenze accessibili descritte in [`.kiro/steering/workflow-primo-accesso.md`](.kiro/steering/workflow-primo-accesso.md).
- Il documento integra queste regole, non le sostituisce: in caso di conflitto prevalgono i vincoli dell’hackathon riportati qui.

Repo: https://github.com/SimonePavanello/VeriDino. Licenza: PolyForm Noncommercial 1.0.0.

## Decisioni del 1/12
- Elenco venditori online: pagina ufficiale Ministero `https://www.salute.gov.it/LogoCommercioElettronico/CercaSitoEComm` (POST: `reg`, `prv`, `com`, `tipologia`, `web_add`, `denominazione`, `TODO=Cerca`, paginazione `PAGE_NUMBER`/`TOTAL_PAGES`, 10 righe/pagina; dettaglio GET `?useMode=getDettaglio&VOLID=...`). Non è open data scaricabile: snapshot una tantum solo con OK del mentor, richieste lente, fonte e data visibili. Gli open data "Farmacie"/"Parafarmacie" di dati.salute.gov.it NON contengono URL né autorizzazione online.
- Check prodotto (opzionale, solo se MVP stabile entro 13:30 e con OK mentor): input **solo codice AIC** → esito dal campo `FORNITURA` di `confezioni_fornitura.csv` AIFA (CC BY 4.0): "richiede ricetta: non può essere venduto online" / "senza ricetta: online solo da venditori autorizzati, verifica il sito". Mai mostrare nome, azienda, dosaggio. Per principio attivo solo messaggio fisso: lo stesso principio attivo può avere confezioni con e senza ricetta (es. ibuprofene: 617 confezioni, 157 con ricetta, dato AIFA 1/12/2026).
- Integratori: fuori scope (registro pieno di marchi).
- Scenario extra di allenamento: "Non lo trovi in farmacia? Noi ce l'abbiamo" (sfruttamento delle carenze).

## Obiettivo
Allenare le famiglie a riconoscere le farmacie online autorizzate, con i giovani che proteggono i parenti più fragili. Il nucleo sono i 3 gesti:
1. cerca il logo comune UE;
2. cliccalo: deve aprire salute.gov.it;
3. confronta l'indirizzo lettera per lettera.

Nel dubbio, chiedi al farmacista.

## Moduli (MVP)
1. **Allenamento di famiglia (cuore)**
   - Patto nonna+nipote (14+). Nessun account: lo stato è nell'hash del link e in localStorage.
   - 6–8 scenari simulati scritti a mano (logo copiato, sito sosia con una lettera diversa, offerta di un medicinale che di solito richiede ricetta, post social con urgenza o "spedizione discreta", messaggio privato), inviati con un normale link WhatsApp.
   - La nonna tocca gli indizi, poi riceve una lezione di 30 secondi.
   - Misura: prova 1 vs prova 3 su scenari con indizi diversi.
   - Il nipote vede solo "allenamento completato".
2. **Scudo (supporto)**
   - Campo di testo "incolla il link" come percorso principale (Web Share Target solo come extra su Android).
   - Normalizzazione deterministica del dominio: Public Suffix List/eTLD+1, punycode, confusables, `utente@dominio`, www, porta, path.
   - Match esatto sull'elenco, 3 esiti a testo fisso. Circa 20 test automatici.
3. **Carta "3 gesti"** stampabile, a caratteri grandi.

## Vincoli tecnici
- Web app statica e leggera. Deve funzionare nel **browser interno di WhatsApp**: testo sempre visibile, audio (speechSynthesis it-IT) solo dopo un tocco, nessuna dipendenza dalla PWA installata.
- Nessun backend con dati utente e nessun log del testo incollato. La demo deve funzionare **offline**.
- Accessibilità: testo ≥20px, contrasto WCAG AA, zoom 200%, navigazione da tastiera, un'azione per schermata. Gli indizi evidenziati vanno sempre accompagnati da una lista testuale equivalente.
- Tono gentile ("Ecco cosa guardiamo insieme", "Ti è sfuggito questo, eccolo"). Niente punteggi umilianti, classifiche o emoji paternalistiche.
- Dati: elenco sintetico di default. Usare il CSV Regione Puglia (CC BY 4.0) o l'elenco nazionale solo se autorizzati, sempre con data e copertura visibili.
- Le stringhe dell'interfaccia, gli scenari e gli esiti stanno in un unico file contenuti.

## Fuori scope (non riproporre)
Bot Telegram, estensione browser, OCR o screenshot, input vocale, generazione AI di contenuti a runtime, analisi di annunci reali, dashboard estesa, mappe, multilingua.

## Priorità e tempi
- MVP prima delle extra.
- Feature freeze alle **14:00**, poi video di riserva.
- Invio del form entro le **15:45** (deadline alle 16:00).
- Davanti a una scelta tra soluzioni equivalenti, preferisci la più semplice e robusta in demo.

## Fonti citabili
- AIFA/CAPSULE, gennaio 2024: solo il 43% degli annunci illeciti viene riconosciuto.
- D.Lgs. 219/2006 art. 112-quater (vendita online solo SOP, logo comune), introdotto dal D.Lgs. 17/2014.
- 69%: "dato della pagina della challenge".
- Non inventare altri numeri.
