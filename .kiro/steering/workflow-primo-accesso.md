# Workflow del primo accesso e preferenze di accessibilità

Questo documento guida la progettazione del primo avvio e delle impostazioni di VeriDino. Integra `AGENTS.md` e le direttive in `progetto.md` e `regole-hackathon.md`; in caso di conflitto prevalgono le regole vincolanti dell’hackathon.

## Principi

- Non chiedere nome, data di nascita, diagnosi, tipo di disabilità, farmaci assunti o altri dati sanitari o identificativi.
- Chiedere come la persona preferisce usare l’interfaccia, non perché abbia bisogno di una certa impostazione. Ogni opzione è facoltativa, spiegata in parole semplici e modificabile in seguito.
- Non subordinare l’accesso alle funzioni a un questionario. Offrire sempre “Salta per ora” e partire da impostazioni leggibili e accessibili.
- Salvare le preferenze solo sul dispositivo, senza account, backend, telemetria o uso per marketing. Non sincronizzarle né inserirle nei link condivisi.
- Rispettare, quando possibile, le preferenze già impostate nel dispositivo, per esempio contrasto elevato e riduzione delle animazioni. Rendere comunque disponibili i controlli nell’app.

## Percorso al primo avvio

1. **Benvenuto e scopo.** Spiegare in poche righe che l’app aiuta a controllare le fonti e ad allenarsi con esempi simulati. Chiarire che non vende né consiglia prodotti e non sostituisce farmacista o medico.
2. **Accesso immediato.** Presentare le tre azioni principali: “Verifica un sito”, “Impara con un esempio” e “Impostazioni di lettura”. Nessuna registrazione o dato personale.
3. **Invito facoltativo alle preferenze.** Proporre la configurazione con una frase non stigmatizzante, ad esempio: “Vuoi adattare la lettura e i comandi alle tue preferenze?”. Mostrare “Configura” e “Salta per ora” con pari evidenza.
4. **Scelte una per schermata.** Usare controlli grandi, etichette comprensibili, anteprima immediata e comandi “Indietro” e “Continua”. Permettere di mantenere il valore iniziale senza obbligare a selezionare un profilo.
5. **Riepilogo e conferma.** Riassumere le preferenze in forma leggibile, consentire di cambiarle e indicare chiaramente che restano su questo dispositivo e si possono modificare o cancellare dalle impostazioni.
6. **Ritorno all’app.** Aprire la schermata iniziale. Nei successivi accessi non ripetere l’introduzione; lasciare sempre disponibile “Impostazioni di lettura”.

## Preferenze configurabili

Offrire impostazioni indipendenti, senza etichette come “profilo disabilità” o profili predefiniti che deducano una condizione:

- **Dimensione del testo:** standard già grande e opzioni per ingrandire; layout che si adatta senza tagliare contenuti allo zoom 200%.
- **Contrasto:** tema ad alto contrasto selezionabile; informazioni mai comunicate solo con il colore.
- **Movimento:** animazioni ridotte o disattivate.
- **Audio di lettura:** facoltativo e avviato soltanto dopo un’azione esplicita. Il testo resta sempre visibile e completo; nessuna riproduzione automatica.
- **Modalità di lettura:** frasi brevi, linguaggio semplice e spaziatura confortevole; questa modalità deve essere la base dell’interfaccia, non un requisito da attivare.
- **Comandi:** compatibilità da tastiera, focus ben visibile e controlli utilizzabili con tecnologie assistive. Non chiedere quale lettore di schermo venga usato.

Non chiedere di specificare cecità, sordità, difficoltà motorie, cognitive o altre condizioni. Le preferenze sopra descritte bastano a personalizzare l’esperienza senza raccogliere informazioni sulla salute.

## Schermata iniziale e percorsi

- **Verifica un sito:** campo per incollare un link, istruzione chiara su cosa viene confrontato, fonte, data e copertura dei dati visibili prima dell’esito. Il risultato dipende esclusivamente dal confronto deterministico con l’elenco caricato; se la copertura è parziale usare l’esito fisso previsto in `AGENTS.md`. Non registrare il testo incollato nei log. Non mostrare giudizi generati o attribuire illeciti a venditori.
- **Impara con un esempio:** esercizi brevi, scritti a mano e chiaramente etichettati come simulati, con indizi presentati sia visivamente sia in una lista testuale. Dare un riscontro gentile e una spiegazione fissa. Nessun esempio deve usare un dominio reale.
- **Impostazioni di lettura:** raggiungibili dalla schermata iniziale e da ogni schermata, con controlli per cambiare o cancellare le preferenze locali.
- **Storico, se incluso nell’MVP:** solo locale e cancellabile. Conservare il minimo necessario (data, tipo di controllo, esito fisso e riferimento a fonte/data); evitare link incollati, codici prodotto e testo libero. Non inviare lo storico altrove.

## Dati e perimetro del prodotto

- La verifica del venditore usa solo un elenco ufficiale caricato e una corrispondenza deterministica. La copertura e la data devono essere dichiarate; non simulare un elenco nazionale completo se i dati sono parziali.
- La pagina ministeriale di ricerca non è un dataset open data: non effettuare scraping. Qualsiasi snapshot richiede l’autorizzazione prevista dalle decisioni di progetto.
- La ricerca di medicinali tramite codice AIC è un’opzione separata e subordinata all’approvazione del mentor e alla stabilità dell’MVP; accetta solo il codice previsto, non nomi commerciali. Non mostrare nome, azienda o dosaggio.
- La ricerca di integratori è fuori scope secondo le direttive correnti. Un risultato assente da un registro non dimostra che un prodotto sia illecito, un medicinale o un integratore.
- Non fornire consigli terapeutici, diagnosi, istruzioni su ricette o indicazioni d’acquisto. Per dubbi rimandare al farmacista o al medico.

## Architettura e piano incrementale per l’MVP

La repo al momento contiene documentazione e licenza, ma non un prototipo applicativo visibile. Prima di scegliere framework o aggiungere dipendenze, mantenere l’implementazione statica e leggera come richiesto dalle direttive. Separare le responsabilità in modo semplice:

- **Contenuti:** un solo modulo per testi dell’interfaccia, scenari simulati, spiegazioni, esiti fissi, disclaimer e fonti.
- **Preferenze e storico:** stato locale sul dispositivo, versionato e cancellabile; nessun account o servizio remoto.
- **Verifica sito:** normalizzazione e confronto deterministici separati dalla presentazione, con metadati di copertura, fonte e data associati al dataset.
- **Interfaccia:** componenti semantici, tastiera e lettori di schermo supportati come percorso base, con impostazioni di lettura condivise tra le schermate.

Ordine di lavoro consigliato:

1. Definire schermata iniziale, primo avvio facoltativo e impostazioni; mantenere disponibile subito il percorso principale.
2. Costruire l’esercizio didattico con soli scenari sintetici e contenuti approvati.
3. Implementare la verifica del sito solo dopo aver stabilito quale elenco sia autorizzato e quale copertura si possa dichiarare. Non sostituire i dati mancanti con scraping o giudizi.
4. Aggiungere lo storico locale minimo e la cancellazione delle preferenze e dello storico.
5. Valutare la ricerca medicinali tramite codice AIC soltanto se l’MVP è stabile e il mentor approva. La ricerca di integratori resta fuori scope secondo le istruzioni attuali.

Queste sono indicazioni di progettazione, non autorizzano a raccogliere dati sanitari né ad allargare il perimetro definito dalle regole.

## Requisiti di interazione e accessibilità

- Testo sempre visibile, con dimensione di base almeno 20 px, contrasto WCAG AA e zoom al 200% senza perdita di contenuto o funzione.
- Percorso completo da tastiera; ordine di focus coerente, focus visibile, titoli e nomi dei controlli comprensibili ai lettori di schermo, errori descritti in testo.
- Pulsanti e aree attive grandi, distanziati e con etichette esplicite; una sola azione primaria per schermata.
- Non affidare istruzioni, stato o indizi solo a icone, colore, animazione o audio. Fornire sempre una resa testuale equivalente.
- Compatibilità con il browser interno usato per aprire i link condivisi: nessuna funzione essenziale deve dipendere dall’installazione della PWA o dall’audio.

## Verifiche manuali suggerite (non eseguire senza richiesta)

- Completare il primo accesso, saltarlo e riaprire l’app: verificare che non venga chiesto di nuovo e che le preferenze persistano solo sul dispositivo.
- Cambiare, cancellare e reimpostare le preferenze; verificare che nessuna scelta sia codificata nel link condiviso.
- Usare solo tastiera e verificare focus, ordine, attivazione dei controlli e assenza di trappole.
- Provare un lettore di schermo con titoli, etichette, stato degli esiti e messaggi di errore.
- Ingrandire il testo e la pagina fino al 200%, attivare contrasto elevato e riduzione movimento; verificare che testi e controlli non si sovrappongano o scompaiano.
- Aprire i percorsi da un browser interno e con audio disattivato: tutte le istruzioni e gli esiti devono restare comprensibili.
