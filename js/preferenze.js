// VeriDino – preferenze e progressi salvati SOLO sul dispositivo (localStorage).
// Nessun invio, nessun account. Mai nei link condivisi.

const CHIAVE_PREF = 'veridino.preferenze';
const CHIAVE_PRIMO = 'veridino.primoAccesso';
const CHIAVE_ALLENA = 'veridino.allenamento';
const VERSIONE = 1;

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

export function cancellaTutto() {
  try { for (const k of [CHIAVE_PREF, CHIAVE_PRIMO, CHIAVE_ALLENA]) localStorage.removeItem(k); } catch { /* niente da fare */ }
}
