# Progetto: VeriDino (team Universo 7)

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
