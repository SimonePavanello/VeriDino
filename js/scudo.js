// VeriDino – Scudo: verifica deterministica di un indirizzo web contro un elenco.
// Modulo puro, senza dipendenze e senza accesso alla rete: funziona in browser e in Node.
// Il verdetto dipende SOLO dal confronto con l'elenco passato. Nessuna AI, nessun giudizio.

// Suffissi a due livelli più comuni. Limite dichiarato: non è la Public Suffix List completa.
const SUFFISSI_DUE_LIVELLI = new Set([
  'co.uk', 'org.uk', 'ac.uk', 'gov.uk', 'com.au', 'co.nz', 'com.br', 'co.jp', 'com.mt', 'com.cy',
]);

// Caratteri che a colpo d'occhio sembrano lettere latine (omoglifi) e cifre/lettere confondibili.
const CONFONDIBILI = {
  'а': 'a', 'е': 'e', 'о': 'o', 'р': 'p', 'с': 'c', 'х': 'x', 'у': 'y', 'і': 'i', 'ј': 'j',
  'ӏ': 'l', 'ԁ': 'd', 'ɡ': 'g', 'ո': 'n', 'ս': 'u', 'ν': 'v', 'ο': 'o', 'α': 'a', 'ϲ': 'c',
  '0': 'o', '1': 'l', 'i': 'l', '|': 'l',
};

// Riconosce un indirizzo dentro un testo libero (messaggio, post, link completo).
const RE_INDIRIZZO =
  /(?:https?:\/\/)?(?:[^\s/@:]+(?::[^\s/@]*)?@)?(?:[\p{L}\p{N}](?:[\p{L}\p{N}-]*[\p{L}\p{N}])?\.)+[\p{L}]{2,}(?::\d{1,5})?(?:[/?#][^\s]*)?/iu;

const PUNTEGGIATURA_FINALE = /[.,;:!?)\]}»"'’]+$/u;

/** Estrae tutti gli indirizzi web presenti nel testo. */
export function estraiIndirizzi(testo) {
  if (typeof testo !== 'string') return [];
  const re = new RegExp(RE_INDIRIZZO.source, 'giu');
  return [...testo.normalize('NFKC').matchAll(re)].map((m) => m[0].replace(PUNTEGGIATURA_FINALE, ''));
}

/** Estrae il primo indirizzo web presente nel testo, o null. */
export function estraiIndirizzo(testo) {
  return estraiIndirizzi(testo)[0] ?? null;
}

/**
 * Normalizza un indirizzo: host in minuscolo (punycode per i caratteri non latini),
 * senza schema, credenziali, porta, percorso, punto finale e "www.".
 * Restituisce { host, dominio, unicode, nonAscii } oppure null se non leggibile.
 */
export function normalizza(indirizzo) {
  if (!indirizzo) return null;
  let s = String(indirizzo).trim();
  if (!/^https?:\/\//i.test(s)) s = 'http://' + s;
  let url;
  try { url = new URL(s); } catch { return null; }
  let host = url.hostname.toLowerCase().replace(/\.$/, '');
  if (!host.includes('.') || /^[\d.]+$/.test(host)) return null; // niente IP o host senza punto
  host = host.replace(/^www\d*\./, '');
  const parti = host.split('.');
  const ultimeDue = parti.slice(-2).join('.');
  const n = SUFFISSI_DUE_LIVELLI.has(ultimeDue) ? 3 : 2;
  const dominio = parti.slice(-n).join('.');
  // Forma leggibile (per i controlli sui sosia): si ricava dal testo originale.
  const grezzo = String(indirizzo).normalize('NFKC').toLowerCase()
    .replace(/^https?:\/\//, '').replace(/^[^/@]*@/, '').split(/[/:?#]/)[0]
    .replace(/\.$/, '').replace(/^www\d*\./, '');
  return { host, dominio, unicode: grezzo, nonAscii: host.split('.').some((p) => p.startsWith('xn--')) };
}

/** "Scheletro" di un dominio: omoglifi e caratteri confondibili ridotti a una forma comune. */
export function scheletro(testo) {
  return [...testo.toLowerCase()].map((c) => CONFONDIBILI[c] ?? c).join('')
    .replace(/rn/g, 'm').replace(/vv/g, 'w').replace(/-/g, '');
}

function distanza(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
  }
  return d[a.length][b.length];
}

const indici = new WeakMap();
function indice(elenco) {
  if (!indici.has(elenco)) {
    const host = new Map();
    const dominio = new Map();
    for (const voce of elenco.domini ?? []) {
      const n = normalizza(voce);
      if (!n) continue;
      host.set(n.host, voce);
      // Corrispondenza per sottodominio solo se la voce è registrata sul dominio stesso:
      // una voce "negozio.piattaforma.example" non deve far risultare ogni altro negozio della piattaforma.
      if (n.host === n.dominio && !dominio.has(n.dominio)) dominio.set(n.dominio, voce);
    }
    indici.set(elenco, { host, dominio });
  }
  return indici.get(elenco);
}

// I "sosia" si segnalano SOLO tra domini simulati: mai su siti reali (regole dell'hackathon).
const SIMULATO = /\.example$/;

function cercaSosia(n, elenco) {
  if (!SIMULATO.test(n.dominio)) return null;
  const sk = scheletro(n.unicode.replace(/\.example$/, ''));
  for (const voce of indice(elenco).host.keys()) {
    if (!SIMULATO.test(voce) || voce === n.host) continue;
    const skVoce = scheletro(voce.replace(/\.example$/, ''));
    const soglia = skVoce.length > 12 ? 2 : 1;
    if (sk === skVoce || distanza(n.host.replace(/\.example$/, ''), voce.replace(/\.example$/, '')) <= soglia) {
      return voce;
    }
  }
  return null;
}

/**
 * Verifica un testo/indirizzo contro un elenco.
 * elenco: { fonte, data, copertura: "demo" | "parziale" | "nazionale", domini: [string] }
 * Esito: { stato, host?, dominio?, corrispondenza?, voce?, sosiaDi?, nonAscii?, fonte, data, copertura }
 * stato: "risulta" | "non-risulta" | "non-verificabile" | "illeggibile" | "multipli"
 *  - "non-risulta" solo con l'elenco nazionale completo e autorizzato ("nazionale");
 *    con copertura demo o parziale l'assenza è sempre "non-verificabile".
 *  - "multipli": il testo contiene più indirizzi diversi; si chiede di incollarne uno.
 *  - sosiaDi è un indizio ausiliario per gli esercizi (solo domini .example): non cambia lo stato.
 */
export function verifica(input, elenco) {
  const meta = { fonte: elenco.fonte, data: elenco.data, copertura: elenco.copertura };
  const trovati = estraiIndirizzi(input).map(normalizza).filter(Boolean);
  if (new Set(trovati.map((n) => n.host)).size > 1) return { stato: 'multipli', ...meta };
  const n = trovati[0];
  if (!n) return { stato: 'illeggibile', ...meta };

  const idx = indice(elenco);
  const base = { host: n.host, dominio: n.dominio, nonAscii: n.nonAscii, ...meta };
  if (idx.host.has(n.host)) {
    return { ...base, stato: 'risulta', corrispondenza: 'esatta', voce: idx.host.get(n.host) };
  }
  if (idx.dominio.has(n.dominio)) {
    return { ...base, stato: 'risulta', corrispondenza: 'dominio', voce: idx.dominio.get(n.dominio) };
  }
  const completo = elenco.copertura === 'nazionale';
  return { ...base, stato: completo ? 'non-risulta' : 'non-verificabile', sosiaDi: cercaSosia(n, elenco) };
}
