// VeriDino – avvio, percorsi (hash) ed eventi. Nessuna rete oltre al file dell'elenco locale.

import { C, t } from './contenuti.js';
import { verifica } from './scudo.js';
import { verificaAic } from './aic.js';
import * as V from './viste.js';
import * as P from './preferenze.js';

const app = document.getElementById('app');
const testata = document.getElementById('testata');
let prefs = P.caricaPreferenze();
let elenco = null;
let indiceAic; // caricato solo quando serve (undefined = non ancora, null = errore)

// Stato temporaneo in memoria (mai salvato: niente testo incollato, niente link).
const stato = { selezionati: new Set(), rivelato: false, chiaveProva: '', esito: null, errore: '', valore: '', patto: null, messaggio: '', feedbackPunti: '', guardarobaMessaggio: '', aic: { esito: null, errore: '' } };

async function caricaIndiceAic() {
  if (indiceAic !== undefined) return;
  try {
    const r = await fetch('data/aifa/indice-fornitura.json');
    indiceAic = r.ok ? await r.json() : null;
  } catch { indiceAic = null; }
}

async function caricaElenco() {
  try {
    const r = await fetch('data/elenco.json', { cache: 'no-cache' });
    elenco = r.ok ? await r.json() : null;
  } catch { elenco = null; }
}

function idsValidi(testo) {
  const ids = String(testo || '').split(',').filter(Boolean);
  return ids.length >= 1 && ids.every((id) => V.scenarioPerId(id)) && new Set(ids).size === ids.length ? ids : null;
}

function nuovaProva(chiave) {
  if (stato.chiaveProva !== chiave) {
    stato.chiaveProva = chiave;
    stato.selezionati = new Set();
    stato.rivelato = false;
    stato.feedbackPunti = '';
  }
}

function vista() {
  const parti = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const [r, a1, a2] = parti;
  switch (r) {
    case undefined:
      return P.primoAccessoFatto() ? V.home(elenco, prefs, stato, P.caricaCollezione()) : V.benvenuto();
    case 'preferenze': {
      if (a1 === 'riepilogo') return V.preferenzaRiepilogo(prefs);
      const n = Number(a1);
      if (n >= 1 && n <= 4) return V.preferenzaPasso(n, prefs);
      return V.impostazioni(prefs, stato.messaggio);
    }
    case 'verifica':
      return V.scudo(elenco, prefs, stato, { collezione: P.caricaCollezione() });
    case 'guardaroba':
      return V.guardaroba(P.caricaCollezione(), stato.guardarobaMessaggio);
    case 'impara': {
      const sc = a1 && V.scenarioPerId(a1);
      if (!sc) return V.imparaElenco(P.caricaCollezione());
      nuovaProva(`impara/${a1}`);
      return V.prova(sc, stato.selezionati, prefs, { rivelato: stato.rivelato, feedbackPunti: stato.feedbackPunti, collezione: P.caricaCollezione() });
    }
    case 'patto':
      return V.patto(stato.patto ?? {});
    case 'allena': {
      const ids = idsValidi(a1);
      if (!ids) return V.linkNonValido();
      const base = `#/allena/${ids.join(',')}`;
      if (!a2) return V.allenaInizio(ids, base, P.caricaCollezione());
      if (a2 === 'fine') return V.allenaFine(P.caricaAllenamento(ids.join(',')), stato.messaggio, P.caricaCollezione());
      const n = Number(a2);
      if (!(n >= 1 && n <= ids.length)) return V.linkNonValido();
      nuovaProva(`allena/${ids.join(',')}/${n}`);
      const avanti = n === ids.length ? `${base}/fine` : `${base}/${n + 1}`;
      return V.prova(V.scenarioPerId(ids[n - 1]), stato.selezionati, prefs,
        { rivelato: stato.rivelato, n, tot: ids.length, avanti, fine: n === ids.length, feedbackPunti: stato.feedbackPunti, collezione: P.caricaCollezione() });
    }
    case 'aic':
      return indiceAic === undefined ? { titolo: C.aic.titolo, html: '' } : V.aic(indiceAic, prefs, stato.aic);
    case 'carta':
      return V.carta();
    default:
      return P.primoAccessoFatto() ? V.home(elenco, prefs, stato) : V.benvenuto();
  }
}

function disegna({ focus = true } = {}) {
  fermaAudio();
  const v = vista();
  document.title = v.titolo === C.app.nome ? C.app.nome : `${v.titolo} – ${C.app.nome}`;
  app.innerHTML = v.html;
  const r = (location.hash.match(/^#\/(\w+)/) || [])[1] || '';
  const attiva = r === 'aic' ? '#/aic' : (r === 'impara' || r === 'allena' || r === 'patto') ? '#/impara' : r === 'preferenze' ? '#/preferenze' : r === 'verifica' ? '#/verifica' : r === '' ? '#/' : '';
  testata.querySelectorAll('.barra a').forEach((a) => (a.getAttribute('href') === attiva ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  // Ritardo progressivo delle lettere (impostato via CSSOM: la CSP non ammette attributi style).
  app.querySelectorAll('.lettera').forEach((el, i) => el.style.setProperty('--i', Math.min(i, 40)));
  if (focus) app.querySelector('[tabindex="-1"]')?.focus({ preventScroll: false });
}

/* ---------- Audio: solo dopo un tocco esplicito ---------- */

function fermaAudio() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}

function ascolta(bottone) {
  if (!('speechSynthesis' in window)) return;
  const synth = window.speechSynthesis;
  if (bottone.getAttribute('aria-pressed') === 'true') {
    synth.cancel();
    bottone.setAttribute('aria-pressed', 'false');
    bottone.textContent = C.nav.ascolta;
    return;
  }
  const zona = bottone.closest('[data-leggi]') ?? app.querySelector('[data-leggi]') ?? app;
  const u = new SpeechSynthesisUtterance(zona.innerText);
  u.lang = 'it-IT';
  u.rate = 0.9;
  u.onend = () => { bottone.setAttribute('aria-pressed', 'false'); bottone.textContent = C.nav.ascolta; };
  synth.cancel();
  synth.speak(u);
  bottone.setAttribute('aria-pressed', 'true');
  bottone.textContent = C.nav.ferma;
}

/* ---------- Condivisione: Web Share se c'è, altrimenti copia ---------- */

async function condividi(bottone) {
  const testo = bottone.dataset.testo;
  const link = bottone.dataset.link;
  const completo = link ? `${testo} ${link}` : testo;
  try {
    if (navigator.share) { await navigator.share(link ? { text: testo, url: link } : { text: testo }); return; }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(completo); } catch { /* il link resta visibile nel campo */ }
  stato.messaggio = link ? C.allenamento.patto.copiato : C.allenamento.fine.inviato;
  const s = app.querySelector('[role="status"].stato');
  if (s) s.textContent = stato.messaggio;
}

/* ---------- Eventi ---------- */

app.addEventListener('click', (ev) => {
  const el = ev.target.closest('[data-azione]');
  if (!el) return;
  switch (el.dataset.azione) {
    case 'primo-accesso':
    case 'salta':
      P.segnaPrimoAccesso();
      if (el.dataset.azione === 'salta') { ev.preventDefault(); disegna(); }
      break;
    case 'conferma-preferenze':
      P.salvaPreferenze(prefs);
      P.segnaPrimoAccesso();
      break;
    case 'segna': {
      const id = el.dataset.parte;
      if (stato.selezionati.has(id)) stato.selezionati.delete(id); else stato.selezionati.add(id);
      disegna({ focus: false });
      app.querySelector(`[data-parte="${CSS.escape(id)}"]`)?.focus();
      break;
    }
    case 'finito': {
      stato.rivelato = true;
      const m = stato.chiaveProva.match(/^allena\/([^/]+)\/(\d+)$/);
      let idCorso = m ? m[1].split(',')[Number(m[2]) - 1] : stato.chiaveProva.match(/^impara\/([^/]+)$/)?.[1];
      if (m) {
        const sc = V.scenarioPerId(m[1].split(',')[Number(m[2]) - 1]);
        const indizi = sc.parti.filter((p) => p.indizio);
        P.salvaProva(m[1], Number(m[2]) - 1, indizi.filter((p) => stato.selezionati.has(p.id)).length, indizi.length);
      }
      const premio = idCorso ? P.registraLezione(idCorso) : null;
      stato.feedbackPunti = '';
      if (premio?.nuovoPunto) {
        stato.feedbackPunti = C.guardaroba.puntoGuadagnato;
        if (premio.nuovoAbito) {
          const abito = C.guardaroba[premio.nuovoAbito];
          stato.feedbackPunti += ` ${t(C.guardaroba.abitoSbloccato, { nome: abito.nome })}`;
        }
      }
      disegna();
      break;
    }
    case 'nuova-aic':
      stato.aic = { esito: null, errore: '' };
      disegna({ focus: false });
      app.querySelector('#codice')?.focus();
      break;
    case 'nuova-verifica':
      Object.assign(stato, { esito: null, errore: '', valore: '' });
      disegna({ focus: false });
      app.querySelector('#link')?.focus();
      break;
    case 'cancella':
      P.cancellaTutto();
      prefs = P.predefinite();
      P.applicaPreferenze(prefs);
      stato.messaggio = C.preferenze.cancellato;
      disegna({ focus: false });
      stato.messaggio = '';
      break;
    case 'esempio-aic': {
      const campo = app.querySelector('#codice');
      if (campo) { campo.value = el.dataset.valore; campo.form.requestSubmit(); }
      break;
    }
    case 'esempio': {
      const campo = app.querySelector('#link');
      if (campo) { campo.value = el.dataset.valore; campo.form.requestSubmit(); }
      break;
    }
    case 'ascolta': ascolta(el); break;
    case 'condividi': condividi(el); break;
    case 'stampa': window.print(); break;
  }
});

app.addEventListener('change', (ev) => {
  const el = ev.target;
  if (el.dataset.pref) {
    prefs = { ...prefs, [el.dataset.pref]: el.value };
    P.applicaPreferenze(prefs);
    if (!/^#\/preferenze\/\d/.test(location.hash)) P.salvaPreferenze(prefs); // pagina impostazioni: salvataggio immediato
    if (el.dataset.pref === 'audio') { disegna({ focus: false }); app.querySelector(`[data-pref="audio"][value="${el.value}"]`)?.focus(); }
  }
  if (el.name === 'scenario') {
    const n = app.querySelectorAll('input[name="scenario"]:checked').length;
    const c = app.querySelector('#patto-contatore');
    if (c) c.textContent = C.allenamento.patto.contatore.replace('{n}', n);
  }
});

app.addEventListener('submit', (ev) => {
  ev.preventDefault();
  const form = ev.target;
  if (form.dataset.azione === 'verifica') {
    const valore = form.link.value;
    if (!valore.trim()) {
      Object.assign(stato, { errore: C.scudo.erroreVuoto, esito: null, valore: '' });
      disegna({ focus: false });
      app.querySelector('#link')?.focus();
      return;
    }
    // Il testo incollato resta solo in memoria per il tempo del confronto: non viene salvato né registrato.
    const esito = elenco ? verifica(valore, elenco) : null;
    if (esito && (esito.stato === 'illeggibile' || esito.stato === 'multipli')) {
      // Non è un esito sul sito: si resta sul campo con un messaggio di correzione.
      Object.assign(stato, { esito: null, errore: C.scudo[esito.stato], valore });
      disegna({ focus: false });
      app.querySelector('#link')?.focus();
      return;
    }
    Object.assign(stato, { esito, errore: '', valore: '' });
    disegna({ focus: false });
    app.querySelector('.esito')?.focus();
  }
  if (form.dataset.azione === 'verifica-aic') {
    // Il codice resta solo in memoria per il confronto: niente hash, localStorage o log.
    const esito = verificaAic(form.codice.value, indiceAic);
    form.codice.value = '';
    if (esito.stato === 'vuoto' || esito.stato === 'formato') {
      stato.aic = { esito: null, errore: C.aic[esito.stato] };
      disegna({ focus: false });
      app.querySelector('#codice')?.focus();
      return;
    }
    stato.aic = { esito, errore: '' };
    disegna({ focus: false });
    app.querySelector('.esito')?.focus();
  }
  if (form.dataset.azione === 'guardaroba') {
    stato.guardarobaMessaggio = P.indossaAbito(form.elements.abito?.value) ? C.guardaroba.salvato : '';
    disegna({ focus: false });
    app.querySelector('[role="status"]')?.focus();
  }
  if (form.dataset.azione === 'crea-patto') {
    const scelti = [...form.querySelectorAll('input[name="scenario"]:checked')].map((i) => i.value);
    if (scelti.length !== 3) {
      stato.patto = { scelti, errore: C.allenamento.patto.errore };
    } else {
      const base = location.href.split('#')[0];
      stato.patto = { scelti, link: `${base}#/allena/${scelti.join(',')}` };
    }
    disegna({ focus: false });
    (app.querySelector('#link-allena') ?? app.querySelector('.errore'))?.focus();
  }
});

window.addEventListener('hashchange', () => {
  stato.aic = { esito: null, errore: '' };
  stato.feedbackPunti = '';
  stato.guardarobaMessaggio = '';
  if (location.hash.startsWith('#/aic') && indiceAic === undefined) caricaIndiceAic().then(() => disegna());
  Object.assign(stato, { esito: null, errore: '', valore: '' }); // uscendo dalla schermata il testo si cancella
  if (!location.hash.startsWith('#/patto')) stato.patto = null;
  stato.messaggio = '';
  disegna();
});

// "Vai al contenuto" sposta il focus senza cambiare l'hash (che contiene il percorso).
testata.addEventListener('click', (ev) => {
  if (!ev.target.closest('.salta')) return;
  ev.preventDefault();
  app.querySelector('h1')?.focus();
});

P.applicaPreferenze(prefs);
testata.innerHTML = V.intestazione();
Promise.all([caricaElenco(), location.hash.startsWith('#/aic') ? caricaIndiceAic() : null]).then(() => disegna({ focus: false }));
