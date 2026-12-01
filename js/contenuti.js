// VeriDino – FILE UNICO DEI CONTENUTI.
// Ogni testo mostrato nell'interfaccia sta qui. Le viste non contengono testi propri.
// Regole: niente nomi commerciali, prezzi, domini reali (solo .example e siti istituzionali),
// niente consigli sui medicinali. Gli esiti dello Scudo sono testi fissi.

export const REGISTRO_MINISTERO = 'https://www.salute.gov.it/LogoCommercioElettronico/CercaSitoEComm';

export const C = {
  app: {
    nome: 'VeriDino',
    sottotitolo: 'Allenamento di famiglia per riconoscere le farmacie online autorizzate',
    noscript: 'Per usare VeriDino attiva JavaScript nel browser.',
    saltaAlContenuto: 'Vai al contenuto',
    altLogo: 'Dinosauro medico verde con occhiali, camice chiuso da un cerotto e capsule sul dorso',
  },

  nav: {
    inizio: 'Inizio',
    impostazioni: 'Impostazioni di lettura',
    indietro: 'Indietro',
    continua: 'Continua',
    ascolta: 'Ascolta',
    ferma: 'Ferma la lettura',
    stampa: 'Stampa la carta',
    navigazione: 'Navigazione principale',
  },

  // Quattro avvisi obbligatori: in ogni esito e sulla carta. Non modificarli né abbreviarli.
  disclaimer: [
    'Non è un consiglio d\'acquisto',
    'L\'assenza da un elenco non prova un illecito',
    'Nel dubbio chiedi al farmacista o al medico',
    'Emergenza: 112',
  ],
  disclaimerTitolo: 'Da ricordare',
  disclaimerIcone: ['info', 'elenco', 'chiedi', 'emergenza'],

  benvenuto: {
    titolo: 'Benvenuto in VeriDino',
    testo: [
      'VeriDino ti aiuta a controllare le fonti e ad allenarti con esempi simulati.',
      'Non vende prodotti e non consiglia medicinali. Non sostituisce il farmacista o il medico.',
      'Non serve registrarsi. Non chiediamo dati personali.',
    ],
    invito: 'Vuoi adattare la lettura e i comandi alle tue preferenze?',
    configura: 'Configura',
    salta: 'Salta per ora',
  },

  home: {
    titolo: 'Cosa vuoi fare?',
    gestiTitolo: 'I 3 gesti',
    azioni: {
      verifica: { icona: 'sito', titolo: 'Verifica un sito', testo: 'Incolla un link e confrontalo con l\'elenco caricato.' },
      impara: { icona: 'impara', titolo: 'Impara con un esempio', testo: 'Prova un sito simulato e cerca gli elementi da verificare.' },
      patto: { icona: 'patto', titolo: 'Prepara un allenamento per un familiare', testo: 'Scegli 3 esempi e mandali con un link.' },
      aic: { icona: 'aic', titolo: 'Controlla un codice AIC', testo: 'Scopri se la confezione richiede la ricetta.' },
      guardaroba: { icona: 'guardaroba', titolo: 'Vesti il tuo dinosauro', testo: 'Completa le lezioni e sblocca nuovi abiti per la mascotte.' },
      carta: { icona: 'carta', titolo: 'Carta dei 3 gesti', testo: 'Una carta a caratteri grandi da stampare.' },
      impostazioni: { icona: 'lettura', titolo: 'Impostazioni di lettura', testo: 'Testo, contrasto, movimento e audio.' },
    },
  },

  gesti: [
    { id: 'cerca', icona: 'img/gesto-cerca.svg', titolo: 'Cerca il logo comune UE', testo: 'Le farmacie online autorizzate lo mostrano sul sito.' },
    { id: 'apri', icona: 'img/gesto-apri.svg', titolo: 'Toccalo: deve aprire salute.gov.it', testo: 'Il logo vero porta al sito del Ministero della Salute.' },
    { id: 'confronta', icona: 'img/gesto-confronta.svg', titolo: 'Confronta l\'indirizzo lettera per lettera', testo: 'L\'indirizzo nella pagina del Ministero deve essere identico.' },
  ],
  gestiChiusura: 'Nel dubbio, chiedi al farmacista.',

  preferenze: {
    titolo: 'Impostazioni di lettura',
    intro: 'Scegli come preferisci leggere e usare VeriDino. Puoi cambiare tutto quando vuoi.',
    passo: 'Scelta {n} di {tot}',
    anteprima: 'Anteprima: così apparirà il testo.',
    locale: 'Le tue scelte restano solo su questo dispositivo. Non le inviamo a nessuno e non finiscono nei link.',
    voci: {
      testo: {
        titolo: 'Dimensione del testo',
        opzioni: { grande: 'Grande', 'piu-grande': 'Più grande', 'molto-grande': 'Molto grande' },
      },
      contrasto: {
        titolo: 'Contrasto',
        opzioni: { standard: 'Standard', alto: 'Alto contrasto' },
      },
      movimento: {
        titolo: 'Movimento',
        opzioni: { standard: 'Animazioni leggere', ridotto: 'Nessuna animazione' },
      },
      audio: {
        titolo: 'Audio di lettura',
        aiuto: 'Il pulsante Ascolta legge il testo ad alta voce solo quando lo tocchi.',
        opzioni: { si: 'Mostra il pulsante Ascolta', no: 'Nascondi il pulsante Ascolta' },
      },
    },
    riepilogoTitolo: 'Riepilogo delle tue scelte',
    cambia: 'Cambia',
    conferma: 'Conferma e vai all\'inizio',
    salva: 'Salvato.',
    cancella: 'Cancella preferenze e allenamenti salvati',
    cancellato: 'Fatto. Preferenze e allenamenti salvati sono stati cancellati da questo dispositivo.',
  },

  scudo: {
    titolo: 'Verifica un sito',
    istruzione: 'Confrontiamo il dominio con l\'elenco consultato.',
    limite: 'Il controllo guarda solo l\'indirizzo. Non apre il sito e non guarda i prodotti. Il testo che incolli non viene salvato.',
    etichetta: 'Incolla il link della farmacia online',
    bottone: 'Verifica il link',
    datiTitolo: 'Elenco consultato',
    fonte: 'Fonte: {fonte}',
    data: 'Aggiornato al: {data}',
    copertura: {
      demo: 'Copertura: elenco di dimostrazione simulato. Contiene solo siti inventati, con indirizzo che finisce in .example.',
      parziale: 'Copertura: parziale. Non contiene tutti i venditori autorizzati.',
      nazionale: 'Copertura: elenco nazionale completo.',
    },
    esitoTitolo: 'Esito del confronto',
    dominioControllato: 'Dominio controllato:',
    erroreVuoto: 'Scrivi o incolla un link prima di continuare.',
    illeggibile: 'Non trovo un indirizzo web in quello che hai scritto. Incolla il link completo, per esempio quello copiato dalla barra del browser.',
    multipli: 'Nel testo ci sono più indirizzi. Incollane uno alla volta.',
    erroreDati: 'Non riesco a caricare l\'elenco. Apri il registro ufficiale del Ministero.',
    registro: 'apri il registro ufficiale del Ministero',
    registroLink: 'Apri il registro ufficiale del Ministero',
    nuova: 'Controlla un altro link',
    altrePercorsi: 'Altro che puoi fare',
    // Esempi simulati per la demo: un tocco compila il campo e avvia il confronto.
    esempiTitolo: 'Prova con un sito simulato',
    esempi: [
      { valore: 'https://www.farmacia-luna.example', etichetta: 'Sito simulato presente nell\'elenco' },
      { valore: 'https://farmacia-lunna.example', etichetta: 'Sito simulato sosia, assente dall\'elenco' },
    ],
  },

  // Spiegazioni fisse dell'esito: cosa vuol dire e cosa no. Mai un giudizio sul sito.
  significato: {
    // Titolo-guida neutro sopra l'esito: dice dove guardare, non giudica il sito.
    guida: {
      risulta: { titolo: 'È nell\'elenco', sotto: 'Fai comunque i 3 gesti qui sotto.' },
      'non-risulta': { titolo: 'Fermati e chiedi al farmacista', sotto: 'Non è nell\'elenco nazionale.' },
      'non-verificabile': { titolo: 'Fermati e chiedi al farmacista', sotto: 'Non lo troviamo nei dati che abbiamo.' },
    },
    titolo: 'Cosa vuol dire',
    risulta: 'L\'indirizzo che hai incollato è scritto nell\'elenco consultato. Non è una garanzia sul sito, sui prodotti o sull\'acquisto.',
    'non-risulta': 'L\'indirizzo che hai incollato non è scritto nell\'elenco nazionale consultato a quella data.',
    'non-verificabile': 'L\'elenco caricato non contiene tutti i venditori autorizzati. Con questi dati non possiamo dire se l\'indirizzo è registrato.',
    lettereTitolo: 'L\'indirizzo, lettera per lettera',
    lettereAiuto: 'Confrontalo con quello scritto nella pagina del Ministero: deve essere identico.',
    passiTitolo: 'Cosa fare adesso',
  },

  // Esiti fissi dello Scudo. {data} è la data dell'elenco consultato. Non modificarli.
  esiti: {
    risulta: 'Risulta nell\'elenco consultato il {data}.',
    'non-risulta': 'Non risulta nell\'elenco consultato il {data}.',
    'non-verificabile': 'Non verificabile con i dati disponibili: apri il registro ufficiale del Ministero.',
  },

  // Controllo del codice AIC: legge solo il campo FORNITURA dei dati AIFA.
  aic: {
    titolo: 'Controlla un codice AIC',
    istruzione: 'Il codice AIC è il numero di 9 cifre stampato sulla confezione, vicino alla scritta A.I.C.',
    limite: 'Il controllo legge solo se la confezione richiede la ricetta, secondo i dati AIFA. Non valuta il medicinale e non è un consiglio. Il codice non viene salvato.',
    principioAttivo: 'Non cerchiamo per principio attivo: lo stesso principio attivo può avere confezioni con e senza ricetta.',
    etichetta: 'Codice AIC',
    bottone: 'Verifica il codice',
    datiTitolo: 'Dati consultati',
    fonte: 'Fonte: {fonte}',
    data: 'Aggiornato al: {data}',
    copertura: 'Copertura: tutte le {n} confezioni presenti nel file AIFA.',
    esitoTitolo: 'Esito del controllo',
    vuoto: 'Scrivi il codice AIC prima di continuare.',
    formato: 'Il codice AIC ha 9 cifre, senza lettere né spazi in mezzo. Controlla e riprova.',
    erroreDati: 'Non riesco a caricare i dati AIFA. Riprova più tardi.',
    nuova: 'Controlla un altro codice',
    verificaSito: 'Verifica un sito',
    altMascotte: 'Dinosauro medico consulta un foglio su una cartelletta',
  },

  // Esiti fissi del controllo AIC. Non modificarli.
  esitiAic: {
    ricetta: 'richiede ricetta: non può essere venduto online',
    'senza-ricetta': 'senza ricetta: online solo da venditori autorizzati, verifica il sito',
    'non-verificabile': 'Non posso verificare questo codice nei dati caricati.',
  },

  allenamento: {
    etichetta: 'Allenamento di famiglia – sito simulato',
    impara: {
      titolo: 'Impara con un esempio',
      intro: 'Ti mostriamo un sito o un messaggio inventato. Tu cerchi cosa controllare. Poi ti spieghiamo.',
      comeTitolo: 'Come funziona',
      passi: [
        'Guarda l\'esempio: è simulato, nessun sito è vero.',
        'Tocca le parti che ti sembrano da verificare.',
        'Scopri cosa guardare e perché.',
      ],
      sceltaTitolo: 'Oppure scegli un esempio',
      inizia: 'Inizia dal primo esempio',
    },
    patto: {
      titolo: 'Prepara un allenamento per un familiare',
      intro: [
        'Il patto: tu prepari 3 prove, il tuo familiare le fa con calma quando vuole.',
        'Scegli 3 esempi diversi. Tu vedrai solo se l\'allenamento è completato.',
      ],
      legenda: 'Scegli 3 esempi',
      contatore: 'Hai scelto {n} esempi su 3.',
      errore: 'Scegli esattamente 3 esempi.',
      crea: 'Crea il link',
      linkTitolo: 'Ecco il link da mandare',
      linkEtichetta: 'Link dell\'allenamento',
      condividi: 'Condividi il link',
      copia: 'Copia il link',
      copiato: 'Link copiato. Ora incollalo nella chat.',
      messaggio: 'Allenamento di famiglia – sito simulato. Ti ho preparato 3 prove per riconoscere le farmacie online autorizzate. Aprile con calma:',
    },
    inizio: {
      titolo: 'Ti hanno preparato un allenamento',
      testo: [
        'Vedrai {tot} esempi simulati. Nessuno di questi siti esiste davvero.',
        'In ogni esempio tocca le parti che secondo te sono da verificare. Poi tocca "Ho finito di guardare".',
        'Non c\'è fretta e non ci sono voti.',
      ],
      via: 'Inizia la prima prova',
    },
    prova: 'Prova {n} di {tot}',
    domanda: 'Cosa controlleresti prima di fidarti?',
    istruzione: 'Tocca le parti che ti sembrano da verificare. Puoi toccarle di nuovo per togliere il segno.',
    tipi: { sito: 'Una pagina di un sito', post: 'Un post sui social', messaggio: 'Un messaggio sul telefono' },
    daSegnare: 'Tocca per segnare',
    segnato: 'Segnato da verificare',
    contatore: { zero: 'Non hai ancora segnato niente.', uno: 'Hai segnato 1 parte.', piu: 'Hai segnato {n} parti.' },
    finito: 'Mostrami cosa guardare',
    lezione: {
      titolo: 'Ecco cosa guardiamo insieme',
      trovato: 'Hai visto questo',
      sfuggito: 'Ti è sfuggito questo, eccolo',
      ok: 'Queste parti non erano indizi',
      tuttiTrovati: 'Hai visto tutti gli elementi da verificare.',
      gesto: 'Il gesto da ricordare',
      prossima: 'Vai alla prova successiva',
      fine: 'Concludi l\'allenamento',
      altro: 'Prova il prossimo esempio',
      elenco: 'Torna agli esempi',
      altMascotte: 'Dinosauro medico indica una scheda con forme semplici',
    },
    fine: {
      titolo: 'Allenamento completato',
      testo: 'Grazie per il tempo che ci hai dedicato. Ricorda i 3 gesti.',
      misura: 'Nella prima prova hai notato {a} indizi su {ta}. Nella terza ne hai notati {b} su {tb}.',
      avvisa: 'Avvisa chi ti ha mandato il link',
      messaggio: 'Allenamento di famiglia – sito simulato: allenamento completato.',
      inviato: 'Messaggio copiato. Ora incollalo nella chat.',
    },
    linkNonValido: 'Questo link di allenamento non è completo. Chiedi di mandartelo di nuovo.',
  },

  guardaroba: {
    titolo: 'Il guardaroba del dinosauro',
    intro: 'Completa una lezione per raccogliere un punto corso. Ogni esempio dà il punto una sola volta, qualunque sia la risposta. I punti non si spendono e non si perdono.',
    progressiTitolo: 'Il tuo percorso',
    punti: 'Punti corso raccolti: {n}.',
    lezioni: 'Lezioni completate: {n}.',
    puntoGuadagnato: 'Hai raccolto 1 punto corso.',
    abitoSbloccato: 'Hai sbloccato un nuovo abito: {nome}.',
    vai: 'Apri il guardaroba',
    scegli: 'Scegli un abito da indossare',
    salva: 'Indossa l’abito scelto',
    salvato: 'Il dinosauro indossa l’abito scelto.',
    base: { nome: 'Camice classico', descrizione: 'Il camice bianco chiuso dal cerotto.' },
    mantellina: { nome: 'Mantellina della curiosità', descrizione: 'Una mantellina verde acqua con fodera corallo.' },
    gilet: { nome: 'Gilet a righe', descrizione: 'Un gilet corallo e crema sopra il camice.' },
    pioggia: { nome: 'Giacca da pioggia', descrizione: 'Una giacca gialla leggera sopra il camice.' },
    bloccato: 'Completa ancora {n} lezioni per sbloccare questo abito.',
    altMascotte: 'Dinosauro medico con l’abito selezionato',
  },

  // Scenari simulati scritti a mano. Domini solo .example. Nessun prodotto reale.
  scenari: [
    {
      id: 'logo',
      descrizione: 'Un sito mostra il logo UE. Ma porta davvero al Ministero?',
      titolo: 'Il logo copiato',
      tipo: 'sito',
      gesto: 'apri',
      parti: [
        { id: 'indirizzo', testo: 'Indirizzo: farmacia-stella-online.example', indizio: false, spiegazione: 'L\'indirizzo da solo non basta: va confrontato con la pagina del Ministero.' },
        { id: 'logo', testo: 'Logo comune UE. Se lo tocchi si apre: farmacia-stella-online.example/logo.png', indizio: true, spiegazione: 'Il logo vero apre una pagina di salute.gov.it. Questo apre solo un\'immagine dello stesso sito.' },
        { id: 'catalogo', testo: 'Prodotti per la casa e per la cura della persona', indizio: false, spiegazione: 'Una descrizione generica: da sola non dice niente.' },
        { id: 'contatti', testo: 'Contatti: solo un modulo, nessun indirizzo della sede', indizio: true, spiegazione: 'Un venditore autorizzato indica chi è e dove si trova.' },
      ],
      lezione: 'Il logo si può copiare come una figurina. Quello che non si può copiare è dove porta. Toccalo sempre: deve aprire una pagina di salute.gov.it.',
    },
    {
      id: 'sosia',
      descrizione: 'Un sito che sembra quello di una farmacia che conosci.',
      titolo: 'Il sito sosia',
      tipo: 'sito',
      gesto: 'confronta',
      parti: [
        { id: 'indirizzo', testo: 'Indirizzo: farmacia-lunna.example', indizio: true, spiegazione: 'Nella pagina del Ministero c\'è farmacia-luna.example. Qui c\'è una "n" in più.' },
        { id: 'logo', testo: 'Logo comune UE. Se lo tocchi si apre salute.gov.it con scritto: farmacia-luna.example', indizio: false, spiegazione: 'Il logo apre il sito giusto. Ma l\'indirizzo scritto lì va confrontato con quello del sito.' },
        { id: 'colori', testo: 'Colori e grafica uguali a un sito che conosci', indizio: true, spiegazione: 'Copiare la grafica è facile. Un aspetto familiare non è una garanzia.' },
        { id: 'orari', testo: 'Orari del servizio clienti: dal lunedì al venerdì', indizio: false, spiegazione: 'Un\'informazione normale.' },
      ],
      lezione: 'Un sito sosia cambia una sola lettera. Leggi l\'indirizzo lettera per lettera e confrontalo con quello scritto nella pagina del Ministero.',
    },
    {
      id: 'ricetta',
      descrizione: 'Un sito propone un medicinale senza ricetta.',
      titolo: 'Il medicinale senza ricetta',
      tipo: 'sito',
      gesto: 'cerca',
      parti: [
        { id: 'promessa', testo: '"Il medicinale per la pressione, anche senza ricetta"', indizio: true, spiegazione: 'I medicinali che richiedono la ricetta non si possono vendere online in Italia.' },
        { id: 'domande', testo: '"Nessuna domanda, nessun questionario"', indizio: true, spiegazione: 'Saltare le domande del medico o del farmacista non è un servizio: è un elemento da verificare.' },
        { id: 'logo', testo: 'Nessun logo comune UE nella pagina', indizio: true, spiegazione: 'Senza logo manca il primo gesto: non c\'è niente da toccare e confrontare.' },
        { id: 'spedizione', testo: 'Spedizione con corriere', indizio: false, spiegazione: 'Un\'informazione normale.' },
      ],
      lezione: 'Online si possono vendere solo medicinali senza obbligo di ricetta, e solo da venditori autorizzati. Se un sito ti offre di saltare la ricetta, fermati e chiedi al farmacista o al medico.',
    },
    {
      id: 'social',
      descrizione: 'Un post sui social che mette fretta.',
      titolo: 'Il post con fretta',
      tipo: 'post',
      gesto: 'cerca',
      parti: [
        { id: 'autore', testo: 'Pubblicato da: un profilo che non conosci', indizio: false, spiegazione: 'Da solo non dice chi vende: guarda gli altri elementi.' },
        { id: 'fretta', testo: '"Ultimi pezzi! Solo fino a stasera!"', indizio: true, spiegazione: 'La fretta serve a non farti pensare. Un venditore serio ti lascia il tempo.' },
        { id: 'discreta', testo: '"Spedizione discreta, pacco anonimo"', indizio: true, spiegazione: 'Perché nascondere cosa c\'è nel pacco? È un elemento da verificare.' },
        { id: 'link', testo: 'Link: link-breve.example/x7k', indizio: true, spiegazione: 'Un link accorciato nasconde l\'indirizzo vero. Non puoi confrontarlo.' },
      ],
      lezione: 'Sui social chiunque può pubblicare. Fretta, pacchi anonimi e link accorciati sono tre segnali per fermarsi. Le farmacie autorizzate hanno un sito con il logo comune UE.',
    },
    {
      id: 'messaggio',
      descrizione: 'Un messaggio che non aspettavi.',
      titolo: 'Il messaggio privato',
      tipo: 'messaggio',
      gesto: 'confronta',
      parti: [
        { id: 'mittente', testo: 'Da: numero che non hai in rubrica', indizio: true, spiegazione: 'Una farmacia non ti scrive da un numero sconosciuto per proporti medicinali.' },
        { id: 'saluto', testo: '"Buongiorno, le scriviamo dalla sua farmacia di fiducia"', indizio: true, spiegazione: 'Dire "la sua farmacia" senza un nome serve a sembrare familiari.' },
        { id: 'link', testo: '"Confermi il suo ordine qui: conferma-ordini-salute.example"', indizio: true, spiegazione: 'Non hai fatto nessun ordine. Non toccare link che non aspettavi.' },
        { id: 'firma', testo: '"Cordiali saluti"', indizio: false, spiegazione: 'Una formula di cortesia: non dice niente.' },
      ],
      lezione: 'Se un messaggio arriva senza che tu l\'abbia chiesto, non toccare il link. Chiama la tua farmacia al numero che conosci già.',
    },
    {
      id: 'carenze',
      descrizione: 'Un sito promette un medicinale che non trovi.',
      titolo: 'Non lo trovi in farmacia?',
      tipo: 'sito',
      gesto: 'apri',
      parti: [
        { id: 'titolo', testo: '"Non lo trovi in farmacia? Noi ce l\'abbiamo"', indizio: true, spiegazione: 'Quando un medicinale manca, chi vende senza autorizzazione sfrutta la preoccupazione.' },
        { id: 'estero', testo: '"Arriva direttamente dall\'estero, senza attese"', indizio: true, spiegazione: 'Un medicinale che arriva senza controlli può non essere quello che dice.' },
        { id: 'logo', testo: 'Logo comune UE. Se lo tocchi non succede niente', indizio: true, spiegazione: 'Il logo vero si tocca e apre una pagina di salute.gov.it.' },
        { id: 'faq', testo: 'Domande frequenti sulla consegna', indizio: false, spiegazione: 'Una sezione normale.' },
      ],
      lezione: 'Se un medicinale manca, chiedi al farmacista: conosce le alternative autorizzate. Chi promette di averlo sempre usa la tua preoccupazione.',
    },
  ],

  carta: {
    titolo: 'Carta dei 3 gesti',
    sottotitolo: 'Prima di comprare un medicinale online',
    istruzioni: 'Stampala e tienila vicino al telefono o al computer.',
  },

  fonti: {
    titolo: 'Fonti',
    voci: [
      'D.Lgs. 219/2006, art. 112-quater: vendita online dei soli medicinali senza obbligo di prescrizione, con logo comune.',
      'Ministero della Salute: elenco dei soggetti autorizzati alla vendita online.',
    ],
  },
};

/** Sostituisce i segnaposto {nome} con i valori dati. */
export function t(testo, valori = {}) {
  return testo.replace(/\{(\w+)\}/g, (_, k) => (k in valori ? String(valori[k]) : `{${k}}`));
}

/** Data dell'elenco in formato italiano (es. 1/12/2026). */
export function dataIt(iso) {
  const [a, m, g] = String(iso).split('-').map(Number);
  return a && m && g ? `${g}/${m}/${a}` : String(iso);
}
