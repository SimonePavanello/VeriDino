// VeriDino – preferenze e progressi salvati SOLO sul dispositivo (localStorage).
// Nessun invio, nessun account. Mai nei link condivisi.

const CHIAVE_PREF = 'veridino.preferenze';
const CHIAVE_PRIMO = 'veridino.primoAccesso';
const CHIAVE_ALLENA = 'veridino.allenamento';
const CHIAVE_COLLEZIONE = 'veridino.collezione';
const VERSIONE = 1;

export const ABITI = [
  { id: 'base', immagine: 'img/mascotte-logo.webp', soglia: 0 },
  { id: 'mantellina', immagine: 'img/mascotte-abito-mantellina.png', soglia: 2 },
  { id: 'gilet', immagine: 'img/mascotte-abito-gilet.png', soglia: 4 },
  { id: 'pioggia', immagine: 'img/mascotte-abito-pioggia.png', soglia: 6 },
];

export const VALORI = {
  testo: ['grande', 'piu-grande', 'molto-grande'],
  contrasto: ['standard', 'alto'],
  movimento: ['standard', 'ridotto'],
  audio: ['si', 'no'],
};

function leggi(chiave) {
  try { return JSON.parse(localStorage.getItem(chiave)); } catch { return null; }
}
function scrivi(chiave, valore) {
  try { localStorage.setItem(chiave, JSON.stringify(valore)); } catch { /* memoria non disponibile: si continua senza salvare */ }
}

function media(q) {
  try { return window.matchMedia(q).matches; } catch { return false; }
}

/** Valori iniziali: rispettano le impostazioni del dispositivo quando disponibili. */
export function predefinite() {
  return {
    testo: 'grande',
    contrasto: media('(prefers-contrast: more)') || media('(forced-colors: active)') ? 'alto' : 'standard',
    movimento: media('(prefers-reduced-motion: reduce)') ? 'ridotto' : 'standard',
    audio: 'si',
  };
}

export function caricaPreferenze() {
  const p = { ...predefinite() };
  const salvate = leggi(CHIAVE_PREF);
  if (salvate && salvate.v === VERSIONE) {
    for (const k of Object.keys(VALORI)) if (VALORI[k].includes(salvate[k])) p[k] = salvate[k];
  }
  return p;
}

export function salvaPreferenze(p) {
  const out = { v: VERSIONE };
  for (const k of Object.keys(VALORI)) if (VALORI[k].includes(p[k])) out[k] = p[k];
  scrivi(CHIAVE_PREF, out);
}

export function applicaPreferenze(p, root = document.documentElement) {
  root.dataset.testo = p.testo;
  root.dataset.contrasto = p.contrasto;
  root.dataset.movimento = p.movimento;
  root.dataset.audio = p.audio;
}

export const primoAccessoFatto = () => leggi(CHIAVE_PRIMO) === true;
export const segnaPrimoAccesso = () => scrivi(CHIAVE_PRIMO, true);

/** Progressi dell'allenamento: solo conteggi, nessun link o testo libero. */
export function caricaAllenamento(set) {
  const a = leggi(CHIAVE_ALLENA);
  return a && a.set === set && Array.isArray(a.prove) ? a : { set, prove: [] };
}
export function salvaProva(set, indice, trovati, totali) {
  const a = caricaAllenamento(set);
  a.prove[indice] = { trovati, totali };
  scrivi(CHIAVE_ALLENA, a);
}

function normalizzaCollezione(salvata) {
  const completate = Array.isArray(salvata?.completate)
    ? [...new Set(salvata.completate.filter((id) => typeof id === 'string' && /^[a-z0-9-]+$/.test(id)))]
    : [];
  const punti = completate.length;
  const sbloccati = ABITI.filter((abito) => punti >= abito.soglia).map((abito) => abito.id);
  const indossato = sbloccati.includes(salvata?.indossato) ? salvata.indossato : 'base';
  return { completate, punti, sbloccati, indossato };
}

/** Punti e abiti cosmetici: solo sul dispositivo, senza collegamento a identità o link. */
export function caricaCollezione() {
  const salvata = leggi(CHIAVE_COLLEZIONE);
  return normalizzaCollezione(salvata?.v === VERSIONE ? salvata : null);
}

/** Una lezione completata dà un punto una sola volta per scenario, indipendentemente dalle risposte. */
export function registraLezione(id) {
  const prima = caricaCollezione();
  if (!id || prima.completate.includes(id)) {
    return { collezione: prima, nuovoPunto: false, nuovoAbito: '' };
  }
  const completate = [...prima.completate, id];
  const dopo = normalizzaCollezione({ v: VERSIONE, completate, indossato: prima.indossato });
  scrivi(CHIAVE_COLLEZIONE, { v: VERSIONE, completate: dopo.completate, indossato: dopo.indossato });
  const nuovoAbito = ABITI.find((abito) => abito.soglia === dopo.punti && !prima.sbloccati.includes(abito.id))?.id ?? '';
  return { collezione: dopo, nuovoPunto: true, nuovoAbito };
}

/** Seleziona un abito già sbloccato; non spende né sottrae punti. */
export function indossaAbito(id) {
  const collezione = caricaCollezione();
  if (!collezione.sbloccati.includes(id)) return false;
  scrivi(CHIAVE_COLLEZIONE, { v: VERSIONE, completate: collezione.completate, indossato: id });
  return true;
}

export function cancellaTutto() {
  try { for (const k of [CHIAVE_PREF, CHIAVE_PRIMO, CHIAVE_ALLENA, CHIAVE_COLLEZIONE]) localStorage.removeItem(k); } catch { /* niente da fare */ }
}
