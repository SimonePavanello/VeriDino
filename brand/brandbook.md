# Brandbook VeriDino

## Idea della mascotte

Un piccolo dinosauro medico accompagna le famiglie nell’allenamento e nella lettura dei controlli. Ha gli occhiali tondi, le spine a forma di capsule e un cerotto che chiude il camice. Le capsule sono un tratto grafico del personaggio: non rappresentano una valutazione o un’indicazione sui medicinali.

La mascotte invita a osservare e confrontare. Non pronuncia diagnosi, non dà consigli e non attribuisce giudizi a persone o venditori.

## Tavolozza

| Ruolo | Colore | Uso |
|---|---|---|
| Inchiostro profondo | `#123C46` | Testo, contorni, focus e icone |
| Verde acqua | `#16877F` | Dettagli e superfici secondarie |
| Verde chiaro | `#B9D879` | Corpo della mascotte e campiture decorative |
| Crema | `#FFF9EF` | Sfondo principale |
| Corallo | `#EF8068` | Accenti decorativi, mai unico segnale di stato |
| Cerotto | `#F2C36B` | Dettaglio del camice |

Per il testo normale usare l’inchiostro profondo su sfondo crema o bianco e verificare il contrasto AA nel componente finale. Verde chiaro, corallo e cerotto sono colori decorativi: non usarli da soli per testi, errori o risultati.

## Tipografia e forma

- Preferire un carattere sans serif già disponibile nel sistema, con forme aperte e leggibili.
- Nell’interfaccia usare testo di base di almeno 20 px, righe brevi e spaziatura comoda.
- Usare contorni pieni, forme arrotondate e pochi dettagli. Mantenere il cerotto e le capsule riconoscibili anche in piccolo.
- Evitare ombre e dettagli sottili nei controlli; riservare le sfumature leggere alle illustrazioni.

## Pose e casi d’uso

| File | Uso previsto | Testo alternativo suggerito |
|---|---|---|
| `assets/mascotte-logo.png` | Marchio illustrato e schermata iniziale | Dinosauro medico verde con occhiali, camice chiuso da un cerotto e capsule sul dorso |
| `assets/mascotte-spiega.png` | Spiegazione di un indizio o accompagnamento del quiz | Dinosauro medico indica una scheda con forme semplici |
| `assets/mascotte-elenco.png` | Accompagnamento neutro a un riscontro basato sull’elenco | Dinosauro medico consulta un foglio su una cartelletta |
| `assets/mascotte-non-verificabile.png` | Accompagnamento a dati insufficienti o copertura parziale | Dinosauro medico mostra un foglio e apre una mano |
| `img/favicon.png` | Icona scheda e preferiti | Primo piano del dinosauro medico su fondo verde acqua chiaro |

Le pose sono accompagnamento visivo. Il risultato deve dipendere dal confronto deterministico con l’elenco caricato e deve essere espresso dal testo fisso previsto nel file unico dei contenuti. La mascotte non approva un venditore e non segnala che un medicinale sia adatto o non adatto.

## Allenamento, ricompense e movimento

- Un punto corso viene assegnato una sola volta al completamento di ciascun esempio, qualunque sia la risposta. I punti non diminuiscono e non ci sono classifiche.
- Gli abiti sono ricompense cosmetiche sbloccate a tappe. Non ci sono acquisti o valuta reale; i punti non vengono spesi.
- La mascotte può fare un piccolo cenno gentile quando appare la spiegazione. L’animazione non segnala errore o successo e si disattiva con la preferenza di movimento ridotto o con l’impostazione del dispositivo.
- Quando si sbaglia, il messaggio resta gentile e testuale. Nessun inciampo, caduta, scherno o animazione punitiva.

Per ogni schermata di esito riutilizzare dal file unico dei contenuti i quattro disclaimer obbligatori, senza riscriverli o abbreviarli. In caso di copertura parziale usare l’esito di non verificabilità. L’esito di assenza è ammesso solo con elenco nazionale completo e autorizzato.

## Icone dei tre gesti

- `assets/gesto-cerca.svg`: osserva il logo comune UE.
- `assets/gesto-apri.svg`: tocca il logo e controlla la destinazione istituzionale.
- `assets/gesto-confronta.svg`: confronta l’indirizzo lettera per lettera.
- `assets/gesto-lettura.svg`: impostazioni di lettura e testo grande.

Le icone non sostituiscono le istruzioni scritte. Nei pulsanti includere un’etichetta visibile; se l’icona è decorativa, nasconderla alle tecnologie assistive (`aria-hidden="true"`). Se è l’unico contenuto visivo, fornire un nome accessibile chiaro.

## Accessibilità d’uso

- Tenere sempre visibili testo, istruzioni ed esiti; l’audio parte solo dopo un tocco esplicito.
- Non comunicare stati o indizi solo con colore, posa, animazione o suono. Affiancare agli indizi una lista testuale equivalente.
- Mantenere contrasto WCAG AA, focus da tastiera ben visibile e controlli grandi e distanziati.
- Assicurare che testo e layout restino leggibili allo zoom 200% e nel browser interno di WhatsApp.
- Ridurre o rimuovere animazioni se richiesto dal dispositivo e non usare lampeggi o movimenti rapidi.
- Usare una sola azione primaria per schermata. Non affidare l’orientamento a emoji o a dettagli minuti dell’illustrazione.

## Confini dei contenuti

- Gli esercizi sono simulati e riportano l’etichetta prevista dalle regole del progetto, anche nel testo condiviso.
- Non introdurre nomi commerciali, prezzi, domini reali negli esempi o indicazioni su dove reperire prodotti.
- Nessuna illustrazione deve suggerire diagnosi, efficacia, dosaggio o scelta di medicinali.
- Per le farmacie, usare solo stati neutrali collegati alla copertura dell’elenco; verde acqua per «risulta» e ambra per «non verificabile» o «non risulta», sempre con il testo fisso; niente rosso, croci, spunte o semafori.
- Non aggiungere testi di schermata a questo documento: le stringhe visibili restano nel file unico dei contenuti.

## File

Le quattro pose della mascotte sono PNG trasparenti generati come concept illustrativi. Le icone dei gesti sono SVG leggeri, con tratti modificabili tramite `currentColor`. Tutti i file sono raccolti in `brand/assets/`.
