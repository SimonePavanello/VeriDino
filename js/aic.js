// VeriDino – controllo del codice AIC: lettura deterministica del campo FORNITURA (dati AIFA, CC BY 4.0).
// Modulo puro, senza rete. Non valuta il medicinale: dice solo se la confezione richiede la ricetta.

// Tabella esplicita dei valori di FORNITURA presenti nel file AIFA del 1/12/2026.
// Ogni valore non elencato (vuoto, "N.D.", nuovo) resta fuori dall'indice: esito non verificabile.
export const MAPPA_FORNITURA = {
  'Medicinali soggetti a prescrizione medica': 'ricetta',
  'Medicinali soggetti a prescrizione medica da rinnovare volta per volta': 'ricetta',
  'Medicinali soggetti a prescrizione medica speciale con Ricetta Ministeriale a Ricalco': 'ricetta',
  'Medicinali soggetti a prescrizione medica limitativa, vendibili al pubblico su prescrizione di centri ospedalieri o di specialisti': 'ricetta',
  'Medicinali soggetti a prescrizione medica limitativa, da rinnovare volta per volta, vendibili al pubblico su prescrizione di centri ospedalieri o di specialisti': 'ricetta',
  'Medicinali soggetti a prescrizione medica limitativa, utilizzabili esclusivamente in ambiente ospedaliero o in una struttura ad esso assimilabile': 'ricetta',
  'Medicinali soggetti a prescrizione medica limitativa, utilizzabili esclusivamente dallo specialista': 'ricetta',
  'Medicinali non soggetti a prescrizione medica ma non da banco': 'senza-ricetta',
  'Medicinali non soggetti a prescrizione medica, da banco.': 'senza-ricetta',
};

export const classifica = (fornitura) => MAPPA_FORNITURA[String(fornitura ?? '').trim()] ?? null;

// Formato del codice AIC nella fonte: 9 cifre. Si tolgono solo gli spazi iniziali e finali.
const RE_AIC = /^\d{9}$/;

/* Codifica compatta dell'indice: codici ordinati, differenze in base 36 separate da virgole. */
export function codifica(codici) {
  const ordinati = [...new Set(codici.map(Number))].sort((a, b) => a - b);
  let prec = 0;
  return ordinati.map((c) => { const d = c - prec; prec = c; return d.toString(36); }).join(',');
}
export function decodifica(testo) {
  const out = new Set();
  let c = 0;
  for (const d of String(testo || '').split(',')) { if (!d) continue; c += parseInt(d, 36); out.add(c); }
  return out;
}

const caricati = new WeakMap();
function insiemi(indice) {
  if (!caricati.has(indice)) {
    caricati.set(indice, { ricetta: decodifica(indice.ricetta), senza: decodifica(indice['senza-ricetta']) });
  }
  return caricati.get(indice);
}

/**
 * indice: { fonte, data, copertura, ricetta: "<codifica>", "senza-ricetta": "<codifica>" }
 * stato: "ricetta" | "senza-ricetta" | "non-verificabile" | "vuoto" | "formato"
 * "vuoto" e "formato" non sono esiti: la UI resta sul campo con un messaggio di correzione.
 */
export function verificaAic(input, indice) {
  const meta = { fonte: indice.fonte, data: indice.data, copertura: indice.copertura, confezioni: indice.confezioni };
  const codice = typeof input === 'string' ? input.trim() : '';
  if (!codice) return { stato: 'vuoto', ...meta };
  if (!RE_AIC.test(codice)) return { stato: 'formato', ...meta };
  const n = Number(codice);
  const { ricetta, senza } = insiemi(indice);
  const r = ricetta.has(n);
  const s = senza.has(n);
  if (r === s) return { stato: 'non-verificabile', ...meta }; // assente o discordante
  return { stato: r ? 'ricetta' : 'senza-ricetta', ...meta };
}
