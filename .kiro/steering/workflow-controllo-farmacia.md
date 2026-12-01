# Workflow: controllo del sito della farmacia

## Scopo e limite del risultato

Questa è l’azione principale della schermata iniziale e risulta selezionata all’apertura. La persona incolla l’indirizzo del sito che vuole controllare. L’app normalizza il dominio e lo confronta in modo deterministico con l’elenco caricato.

Il risultato risponde solo alla domanda «il dominio confrontato risulta nell’elenco consultato?». Non certifica il sito, la transazione, i prodotti o la sicurezza della navigazione e non è un consiglio d’acquisto. Non chiamare mai un sito “valido” in assoluto e non trasformare la corrispondenza in un invito a procedere con un acquisto.

Il controllo è locale: non apre il link, non visita il sito, non invia il testo a un servizio, non lo registra nei log e non lo salva nella cronologia. Funziona con i dati già caricati, anche offline.

## Dati e copertura

- Ogni elenco porta con sé fonte, data di aggiornamento e copertura. Queste informazioni sono visibili prima dell’invio e nel risultato.
- L’elenco sintetico `.example` è solo per la dimostrazione e non rappresenta farmacie reali. Nell’interfaccia va dichiarato come simulato.
- Gli elenchi pubblici di farmacie e parafarmacie non forniscono gli URL né attestano l’autorizzazione alla vendita online.
- La pagina di ricerca del Ministero non è un dataset open data scaricabile. Non effettuare scraping. Un eventuale snapshot richiede l’autorizzazione del mentor e deve mostrare fonte e data.
- Il collegamento istituzionale previsto per consultare il registro è `https://www.salute.gov.it/LogoCommercioElettronico/CercaSitoEComm`.
- Se la copertura è parziale, l’assenza di una corrispondenza produce sempre il risultato fisso di non verificabilità. Il risultato di assenza è ammesso solo con un elenco nazionale completo e autorizzato.

## Percorso principale

### 1. Schermata iniziale

Mostrare come azione primaria e già selezionata **Verifica un sito**. Lasciare disponibili gli altri percorsi, senza farli apparire come passaggi necessari.

Elementi:

- titolo e breve spiegazione del controllo;
- campo grande con etichetta visibile «Incolla il link della farmacia online»;
- istruzione breve: «Confrontiamo il dominio con l’elenco consultato»;
- fonte, data e copertura dell’elenco attivo;
- un solo pulsante primario: «Verifica il link».

Le frasi d’interfaccia qui indicate sono proposte di contenuto. Prima di essere mostrate devono essere inserite nel file unico dei contenuti, senza duplicarle nei componenti.

### 2. Inserimento

La persona incolla un link completo o un testo che contiene un solo link, poi attiva «Verifica il link».

- Accettare solo testo incollato o digitato; non chiedere il nome commerciale di un prodotto.
- Non aprire il link, non scaricare la pagina e non verificare il contenuto del sito.
- Se non si trova un indirizzo leggibile, restare sul campo, spiegare in modo semplice cosa correggere e consentire un nuovo tentativo.
- Se il testo contiene più indirizzi, chiedere di incollarne uno alla volta. Non scegliere in silenzio il primo.
- Conservare il testo solo in memoria durante il controllo; cancellarlo dalla schermata quando la persona esce o avvia un nuovo controllo.

### 3. Normalizzazione e confronto

Il confronto usa solo il modulo deterministico `js/scudo.js` e l’elenco caricato. Nessun modello AI, classificatore o somiglianza visiva decide o modifica il risultato.

Il controllo considera schema, maiuscole, `www`, credenziali prima di `@`, porta, percorso, punto finale e punycode. La somiglianza tra caratteri confondibili è un indizio ausiliario limitato ai domini simulati e non cambia l’esito. La corrispondenza accetta l’host registrato e applica le regole del modulo per il dominio radice e i sottodomini. Non estendere una voce relativa a un sottodominio a tutti gli altri sottodomini.

Le somiglianze tra domini simulati possono essere usate soltanto negli esercizi. Nel controllo principale non trasformarle in un’accusa o in un verdetto. Se in futuro il confronto viene modificato, mantenere il test deterministico e documentarne i limiti.

### 4. Schermata di risultato

In cima, un titolo-guida semplice e fisso per chi ha poca dimestichezza (decisione del team, 1/12): «È nell'elenco» oppure «Fermati e chiedi al farmacista», con una riga di spiegazione. Indica cosa fare, non giudica il sito. Poi mostrare in quest’ordine:

1. il testo fisso corrispondente allo stato;
2. il dominio normalizzato controllato, scritto come testo selezionabile;
3. fonte, data e copertura dell’elenco;
4. i quattro disclaimer obbligatori, sempre tutti visibili;
5. una sola azione primaria per proseguire, per esempio «Controlla un altro link».

Colori (decisione del team, 1/12): verde acqua del brandbook per «risulta», ambra per «non verificabile» e «non risulta», accompagnati da icone neutre (cartelletta trovata, registro da aprire). Non usare rosso, croci, spunte o semafori: il colore orienta ma non approva e non accusa, e non è mai l’unico segnale. La mascotte può accompagnare il messaggio con una posa neutra, ma non pronuncia né altera l’esito. Testo, fonte e data restano comprensibili anche senza immagini o audio.

#### Dominio presente

Mostrare soltanto il testo fisso:

> Risulta nell'elenco consultato il [data].

Il dato significa che il confronto ha trovato una corrispondenza nell’elenco caricato alla data indicata. Non presentarlo come certificazione o garanzia.

#### Dominio assente

Usare questo testo solo se la copertura è nazionale, completa e autorizzata:

> Non risulta nell'elenco consultato il [data].

Non aggiungere etichette o conclusioni sul sito. In qualunque altro caso usare lo stato di non verificabilità.

#### Dati insufficienti o copertura non completa

È lo stato predefinito per un dominio assente quando la copertura è parziale, sintetica o non autorizzata:

> Non verificabile con i dati disponibili: apri il registro ufficiale del Ministero.

Il testo dell’azione «apri il registro ufficiale del Ministero» deve puntare soltanto alla pagina istituzionale prevista dal progetto. Nessun altro dominio è ammesso negli esempi o nelle schermate simulate.

#### Testo illeggibile

Non è un esito sul sito. Mostrare un messaggio di correzione vicino al campo, scelto dal file unico dei contenuti, e consentire di riprovare. Non mostrare uno dei tre esiti di confronto.

### 5. Disclaimer obbligatori

In ogni schermata di esito mostrare esattamente tutte queste frasi, prese dal file unico dei contenuti:

- Non è un consiglio d'acquisto
- L'assenza da un elenco non prova un illecito
- Nel dubbio chiedi al farmacista o al medico
- Emergenza: 112

La carta stampabile deve riportare le stesse quattro frasi.

## Uso della mascotte

- **Spiegazione del quiz:** posa esplicativa mentre la lista testuale degli indizi resta presente.
- **Corrispondenza nell’elenco:** posa calma e neutra, senza spunte o segni di approvazione.
- **Non verificabile:** posa con foglio e mano aperta, senza allarme o giudizio.
- **Dominio assente con elenco completo:** mantenere la stessa neutralità; la frase fissa porta l’informazione.

Le capsule sul dorso sono parte del personaggio e non vanno usate come icone di prodotto, suggerimento o giudizio sui medicinali. Nessuna posa deve comunicare che un medicinale sia adatto o non adatto.

## Accessibilità e comportamento

- Testo sempre visibile, con dimensione di base almeno 20 px, contrasto WCAG AA e zoom al 200% senza perdita di contenuto.
- Un’azione primaria per schermata; pulsanti e campo grandi, etichettati e utilizzabili da tastiera.
- Focus visibile, ordine di lettura coerente e nomi dei controlli comprensibili alle tecnologie assistive.
- L’esito non dipende da colore, icona, posa, animazione o audio. Se un indizio è evidenziato, presentare anche la lista testuale equivalente.
- L’audio è facoltativo e parte solo dopo un tocco. Non nascondere mai il testo.
- Rispettare contrasto elevato e riduzione delle animazioni impostati sul dispositivo, quando possibile.
- Verificare che il flusso funzioni nel browser interno di WhatsApp, senza dipendere dall’installazione della PWA.

## Contenuti e criteri di accettazione

- Tutte le stringhe visibili, inclusi etichette, errori, esiti e disclaimer, risiedono in un solo file di contenuti. La UI usa chiavi di contenuto e non genera testi a runtime.
- I tre testi di esito sono immutabili; la data è inserita soltanto nel segnaposto previsto.
- Ogni risultato mostra fonte, data e copertura.
- Una corrispondenza è sempre deterministica; la copertura incompleta non produce mai il testo di assenza.
- Il link incollato non viene trasmesso, registrato o conservato.
- I domini di test e demo usano esclusivamente `.example`; non includere siti reali negli esempi.
- Ogni schermata di esito contiene i quattro disclaimer per intero.

## Allineamento richiesto prima di collegare la UI

Nel codice attuale `js/scudo.js`, una mancata corrispondenza con `copertura: "demo"` produce `non-risulta`. Questo non deve diventare l’esito visibile: con dati sintetici o di copertura parziale, la UI deve mostrare il testo fisso di non verificabilità. Aggiornare la logica o introdurre una mappatura esplicita e testarla prima di rendere disponibile il controllo principale.

La normalizzazione in `js/scudo.js` usa un elenco limitato di suffissi a due livelli, non una Public Suffix List completa. Prima del confronto su un elenco reale, allineare la gestione del dominio radice al requisito di progetto e verificarla con casi sintetici.
