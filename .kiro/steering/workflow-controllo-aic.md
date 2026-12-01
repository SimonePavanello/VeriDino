# Workflow: controllo del codice AIC

## Stato e perimetro

Questa funzione è un extra facoltativo e separato dal controllo del sito della farmacia, che resta il percorso principale. Può essere attivata solo se l’MVP è stabile entro le 13:30 e il mentor approva l’uso dei dati AIFA. La sola progettazione di questo flusso non abilita la funzione.

Il controllo legge il campo `FORNITURA` associato al codice AIC. Non valuta sicurezza, qualità, efficacia o appropriatezza di un medicinale e non dà indicazioni terapeutiche. Non deve essere chiamato “valutazione del farmaco” né trasformarsi in un consiglio d’acquisto.

## Dati ammessi

- Fonte prevista: `confezioni_fornitura.csv` di AIFA, licenza CC BY 4.0.
- Importare esclusivamente `CODICE_AIC`, `PA_ASSOCIATI` e `FORNITURA`.
- Il controllo usa il codice AIC come chiave e il valore `FORNITURA` per determinare il testo fisso.
- `PA_ASSOCIATI` non è una chiave per dedurre l’esito e non viene mostrato.
- Non importare, conservare o mostrare `DENOMINAZIONE`, `DESCRIZIONE`, `RAGIONE_SOCIALE`, `CODICE_DITTA` o altri campi.
- Registrare fonte, data di estrazione, versione del file e copertura. Dichiarare l’attribuzione CC BY 4.0 nel README se il CSV viene usato.
- La demo deve poter usare una copia locale dei dati e restare offline. Non fare richieste ad AIFA durante l’inserimento.

## Punto d’ingresso

Il controllo del sito resta l’azione principale preselezionata nella schermata iniziale. Quando la funzione AIC è autorizzata e pronta, offrire come percorso secondario **Controlla un codice AIC**. Non chiedere mai il nome commerciale, il principio attivo o una fotografia della confezione.

## Percorso utente

### 1. Spiegazione breve

Mostrare che il controllo legge la classificazione di fornitura presente nei dati AIFA per un codice AIC. Rendere visibili fonte, data e copertura prima che la persona proceda. Una sola azione primaria: **Continua**.

Le frasi d’interfaccia sono contenuti fissi: inserirle tutte nel file unico dei contenuti prima di mostrarle. Non generare spiegazioni con un modello AI.

### 2. Inserimento del codice

- Un solo campo testuale con etichetta visibile **Codice AIC** e pulsante **Verifica il codice**.
- Accettare solo un codice AIC. Non accettare o cercare un nome commerciale o un principio attivo.
- Rimuovere solo spazi iniziali e finali. Non eliminare zeri iniziali né reinterpretare il codice.
- Se il campo è vuoto o non corrisponde al formato previsto dalla fonte, spiegare come correggerlo con un messaggio statico dal file dei contenuti.
- Non mantenere il codice in cronologia, localStorage, hash del link, log o backend. Tenerlo solo in memoria per il tempo necessario al confronto e poi cancellarlo.
- Non usare OCR, fotocamera, screenshot o input vocale.

### 3. Confronto deterministico

Confrontare il codice inserito con `CODICE_AIC` nel dataset caricato e leggere il valore corrispondente in `FORNITURA`. Nessun LLM, classificatore o inferenza sul principio attivo può partecipare al confronto o modificare l’esito.

Prima del rilascio, definire e testare una tabella esplicita che mappi i valori effettivi di `FORNITURA` nei due esiti ammessi. Valore mancante, sconosciuto o ambiguo, codice non trovato, righe discordanti o dati scaduti producono un esito non verificabile; non interpretarli come “senza ricetta”.

Se il codice non è trovato, questo non prova che il medicinale non esista o non sia autorizzato: descrive soltanto i limiti dei dati caricati.

### 4. Esito

La schermata mostra il testo fisso determinato dal campo `FORNITURA`, poi fonte, data e copertura. Non mostra codice riformattato, nome, principio attivo, azienda, descrizione, dosaggio, confezione o immagini del prodotto.

#### Campo `FORNITURA` indica obbligo di ricetta

Mostrare soltanto il messaggio previsto:

> richiede ricetta: non può essere venduto online

Non aggiungere suggerimenti su come ottenere il prodotto o aggirare l’obbligo.

#### Campo `FORNITURA` indica assenza di obbligo di ricetta

Mostrare soltanto il messaggio previsto:

> senza ricetta: online solo da venditori autorizzati, verifica il sito

Il messaggio non approva un venditore specifico. Se la persona vuole controllare il sito, offrire il percorso distinto **Verifica un sito**, che usa il registro dei venditori e la propria fonte, data e copertura.

#### Codice o dato non verificabile

Usare un messaggio statico dal file unico dei contenuti, per esempio: **Non posso verificare questo codice nei dati caricati.** Non sostituirlo con una deduzione basata sul nome, sul principio attivo o su una confezione simile.

### 5. Disclaimer e mascotte

Ogni schermata con un esito mostra per intero, con le formulazioni già presenti nel file unico dei contenuti:

- Non è un consiglio d'acquisto
- L'assenza da un elenco non prova un illecito
- Nel dubbio chiedi al farmacista o al medico
- Emergenza: 112

Stessa grammatica visiva del controllo sito (decisione del team, 1/12): verde acqua e posa con la cartelletta per «senza ricetta»; ambra e posa con il foglio per «richiede ricetta» e «non verificabile», con un titolo-guida breve preso dal file dei contenuti. Mai rosso, croci, spunte, pollici o semafori; il testo fisso resta sempre visibile e il colore non è mai l’unico segnale. Le capsule sul dorso restano un tratto grafico del personaggio, non una rappresentazione del prodotto controllato.

## Principio attivo

Non offrire una ricerca per principio attivo. Se la persona chiede il controllo per principio attivo, mostrare solo il messaggio fisso **Lo stesso principio attivo può avere confezioni con e senza ricetta.** Non cercare, confrontare o dedurre un esito.

## Accessibilità

- Testo sempre visibile, dimensione di base almeno 20 px, contrasto WCAG AA e zoom al 200% senza perdita di contenuto.
- Un’azione primaria per schermata, campo e pulsanti grandi, etichettati e utilizzabili da tastiera.
- Focus visibile, ordine di lettura coerente e nomi dei controlli comprensibili alle tecnologie assistive.
- Stato ed esito sono espressi in testo, non solo con colore, icona, posa, movimento o audio.
- Audio facoltativo, avviato soltanto dopo un tocco. Compatibilità con il browser interno di WhatsApp e funzionamento offline.

## Stringhe e condizioni di rilascio

- Tutte le stringhe visibili, comprese etichette, errori, esiti, spiegazioni e disclaimer, risiedono in un solo file di contenuti.
- I due esiti di fornitura sono testi fissi; il codice non li compone con nomi o campi del dataset.
- Prima dell’attivazione verificare stabilità dell’MVP, approvazione del mentor, licenza e attribuzione dei dati, tabella dei valori `FORNITURA` e copertura del dataset.
- In assenza anche di una sola condizione, lasciare il percorso non disponibile e continuare a mostrare il controllo del sito come azione principale.
