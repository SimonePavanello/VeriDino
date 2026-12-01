// VeriDino – viste. Funzioni pure che restituiscono HTML.
// Nessun testo scritto qui: ogni stringa visibile arriva da contenuti.js.

import { C, t, dataIt, REGISTRO_MINISTERO } from './contenuti.js';
import { ABITI } from './preferenze.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const icona = (nome, classe = 'ic') => `<img class="${classe}" src="img/ic-${nome}.svg" alt="" aria-hidden="true" width="48" height="48">`;
const paragrafi = (lista) => lista.map((p) => `<p>${esc(p)}</p>`).join('');

export const scenarioPerId = (id) => C.scenari.find((s) => s.id === id);
const immagineAbito = (collezione) => ABITI.find((a) => a.id === collezione?.indossato)?.immagine ?? ABITI[0].immagine;

function ascolta(prefs) {
  if (prefs.audio !== 'si') return '';
  return `<button type="button" class="secondario ascolta" data-azione="ascolta" aria-pressed="false">${esc(C.nav.ascolta)}</button>`;
}

export function intestazione() {
  return `
  <a class="salta" href="#contenuto">${esc(C.app.saltaAlContenuto)}</a>
  <header class="testata">
    <a class="marchio" href="#/"><img src="img/mascotte-logo.webp" alt="" width="40" height="40">${esc(C.app.nome)}</a>
  </header>
  <nav class="barra" aria-label="${esc(C.nav.navigazione)}">
    ${C.nav.barra.map((b) => b.home
      ? `<a href="${b.href}" class="barra-home"><span class="faccina"><img src="img/mascotte-faccina.webp" alt="" width="96" height="96"></span><span>${esc(b.etichetta)}</span></a>`
      : `<a href="${b.href}">${icona(b.icona)}<span>${esc(b.etichetta)}</span></a>`).join('')}
  </nav>`;
}

export function disclaimer() {
  return `<aside class="avvisi" aria-labelledby="avvisi-titolo">
    <h2 id="avvisi-titolo">${esc(C.disclaimerTitolo)}</h2>
    <ul class="griglia-avvisi">${C.disclaimer.map((d, i) => `<li>${icona(C.disclaimerIcone[i])}<span>${esc(d)}</span></li>`).join('')}</ul>
  </aside>`;
}

/** Griglia di card d'azione con icona, titolo e breve testo. */
function cardAzioni(voci) {
  const a = C.home.azioni;
  return `<ul class="griglia">${voci.map(([k, h]) => `
    <li><a class="card" href="${h}" data-azione="primo-accesso">${icona(a[k].icona, 'ic ic-card')}<strong>${esc(a[k].titolo)}</strong><span>${esc(a[k].testo)}</span></a></li>`).join('')}
  </ul>`;
}

/** Barra d'azione che resta visibile in basso: Ascolta + azione principale. */
function barraAzioni(prefs, primaria) {
  return `<div class="azioni-fisse">${ascolta(prefs)}${primaria}</div>`;
}

function gestiCompatti() {
  return `<ol class="gesti-compatti">${C.gesti.map((g) => `
    <li><img src="${esc(g.icona)}" alt="" aria-hidden="true"><span>${esc(g.titolo)}</span></li>`).join('')}</ol>`;
}

function gesti() {
  return `<ol class="gesti">${C.gesti.map((g) => `
    <li><img src="${esc(g.icona)}" alt="" aria-hidden="true"><div><strong>${esc(g.titolo)}</strong><span>${esc(g.testo)}</span></div></li>`).join('')}
  </ol><p class="chiusura">${esc(C.gestiChiusura)}</p>`;
}

/* ---------- Primo accesso e inizio ---------- */

export function benvenuto() {
  const b = C.benvenuto;
  return { titolo: b.titolo, html: `
    <img class="mascotte" src="img/mascotte-logo.webp" alt="${esc(C.app.altLogo)}" width="240" height="240">
    <h1 tabindex="-1">${esc(b.titolo)}</h1>
    ${paragrafi(b.testo)}
    ${azioniPrincipali()}
    <section class="invito">
      <h2>${esc(b.invito)}</h2>
      <div class="pari">
        <a class="bottone" href="#/preferenze/1" data-azione="primo-accesso">${esc(b.configura)}</a>
        <a class="bottone" href="#/" data-azione="salta">${esc(b.salta)}</a>
      </div>
    </section>` };
}

function azioniPrincipali(tutte = false) {
  const voci = [['verifica', '#/verifica'], ['impara', '#/impara']];
  if (tutte) voci.push(['patto', '#/patto'], ['carta', '#/carta']);
  voci.push(['impostazioni', '#/preferenze']);
  return cardAzioni(voci);
}

export function home(elenco, prefs, stato, collezione) {
  const h = C.home;
  const voci = [
    ['verifica', '#/verifica', 'hub-verifica'],
    ['aic', '#/aic', 'hub-aic'],
    ['impara', '#/impara', 'hub-impara'],
  ];
  return { titolo: h.titolo, html: `
    <section class="home-hub" aria-labelledby="hub-titolo">
      <h1 id="hub-titolo" tabindex="-1">${esc(h.titolo)}</h1>
      <p class="hub-intro">${esc(h.intro)}</p>
      <div class="hub-mappa">
        <svg class="hub-linee" viewBox="0 0 1000 540" preserveAspectRatio="none" aria-hidden="true">
          <g class="tubo tubo-verifica"><path class="bordo-tubo" d="M500 260 H430 C365 260 355 125 205 125"/><path class="colore-tubo" d="M500 260 H430 C365 260 355 125 205 125"/><path class="riflesso-tubo" d="M500 256 H430 C369 256 359 121 205 121"/></g>
          <g class="tubo tubo-aic"><path class="bordo-tubo" d="M500 260 H570 C635 260 645 125 795 125"/><path class="colore-tubo" d="M500 260 H570 C635 260 645 125 795 125"/><path class="riflesso-tubo" d="M500 256 H570 C631 256 641 121 795 121"/></g>
          <g class="tubo tubo-impara"><path class="bordo-tubo" d="M500 260 V465"/><path class="colore-tubo" d="M500 260 V465"/><path class="riflesso-tubo" d="M496 260 V465"/></g>
          <circle class="raccordo" cx="205" cy="125" r="13"/><circle class="raccordo" cx="795" cy="125" r="13"/><circle class="raccordo" cx="500" cy="465" r="13"/>
          <circle class="snodo" cx="500" cy="260" r="18"/>
        </svg>
        ${voci.map(([k, href, cls]) => `<a class="hub-card ${cls}" href="${href}" data-azione="primo-accesso">
          <span class="hub-icona"><img class="ic ic-hub" src="${esc(C.home.azioni[k].iconaHub)}" alt="" aria-hidden="true" width="64" height="64"></span>
          <strong>${esc(C.home.azioni[k].titolo)}</strong><span>${esc(C.home.azioni[k].testo)}</span>
        </a>`).join('')}
        <div class="hub-mascotte">
          <img src="img/mascotte-home.png" alt="${esc(h.mascotteAlt)}" width="720" height="720">
        </div>
      </div>
    </section>
    <section class="hub-altri" aria-labelledby="hub-altri-titolo">
      <h2 id="hub-altri-titolo">${esc(h.collegamentiTitolo)}</h2>
      ${cardAzioni([['guardaroba', '#/guardaroba'], ['patto', '#/patto'], ['carta', '#/carta']])}
    </section>` };
}

/* ---------- Preferenze ---------- */

const VOCI_PREF = ['testo', 'contrasto', 'movimento', 'audio'];

function gruppoPreferenza(chiave, prefs) {
  const v = C.preferenze.voci[chiave];
  return `<fieldset class="scelta">
    <legend>${esc(v.titolo)}</legend>
    ${v.aiuto ? `<p class="aiuto">${esc(v.aiuto)}</p>` : ''}
    ${Object.entries(v.opzioni).map(([val, etichetta]) => `
      <label class="opzione"><input type="radio" name="${chiave}" value="${val}" data-pref="${chiave}" ${prefs[chiave] === val ? 'checked' : ''}> ${esc(etichetta)}</label>`).join('')}
  </fieldset>`;
}

/** Primo accesso: una scelta per schermata, con anteprima. */
export function preferenzaPasso(n, prefs) {
  const chiave = VOCI_PREF[n - 1];
  const p = C.preferenze;
  const indietro = n === 1 ? '#/' : `#/preferenze/${n - 1}`;
  const avanti = n === VOCI_PREF.length ? '#/preferenze/riepilogo' : `#/preferenze/${n + 1}`;
  return { titolo: p.voci[chiave].titolo, html: `
    <p class="passo">${esc(t(p.passo, { n, tot: VOCI_PREF.length }))}</p>
    <h1 tabindex="-1">${esc(p.voci[chiave].titolo)}</h1>
    ${gruppoPreferenza(chiave, prefs)}
    <p class="anteprima">${esc(p.anteprima)}</p>
    <div class="navigazione-passi">
      <a class="bottone secondario" href="${indietro}">${esc(C.nav.indietro)}</a>
      <a class="bottone" href="${avanti}">${esc(C.nav.continua)}</a>
    </div>` };
}

export function preferenzaRiepilogo(prefs) {
  const p = C.preferenze;
  return { titolo: p.riepilogoTitolo, html: `
    <h1 tabindex="-1">${esc(p.riepilogoTitolo)}</h1>
    <dl class="riepilogo">${VOCI_PREF.map((k, i) => `
      <div><dt>${esc(p.voci[k].titolo)}</dt><dd>${esc(p.voci[k].opzioni[prefs[k]])} <a href="#/preferenze/${i + 1}">${esc(p.cambia)}</a></dd></div>`).join('')}
    </dl>
    <p>${esc(p.locale)}</p>
    <a class="bottone" href="#/" data-azione="conferma-preferenze">${esc(p.conferma)}</a>` };
}

/** Pagina impostazioni sempre raggiungibile: tutte le scelte insieme, salvate subito. */
export function impostazioni(prefs, messaggio = '') {
  const p = C.preferenze;
  return { titolo: p.titolo, html: `
    <h1 tabindex="-1">${esc(p.titolo)}</h1>
    <p>${esc(p.intro)}</p>
    ${VOCI_PREF.map((k) => gruppoPreferenza(k, prefs)).join('')}
    <p class="anteprima">${esc(p.anteprima)}</p>
    <p>${esc(p.locale)}</p>
    <p role="status" class="stato">${esc(messaggio)}</p>
    <button type="button" class="secondario" data-azione="cancella">${esc(p.cancella)}</button>` };
}

/* ---------- Scudo ---------- */

function datiElenco(elenco, id) {
  const s = C.scudo;
  return `<section class="dati" aria-labelledby="${id}">
      <h2 id="${id}">${esc(s.datiTitolo)}</h2>
      <ul class="righe-icona">
        <li>${icona('fonte')}<span>${esc(t(s.fonte, { fonte: elenco.fonte }))}</span></li>
        <li>${icona('data')}<span>${esc(t(s.data, { data: dataIt(elenco.data) }))}</span></li>
        <li>${icona('copertura')}<span>${esc(s.copertura[elenco.copertura] ?? s.copertura.parziale)}</span></li>
      </ul>
    </section>`;
}

const linkRegistro = (testo, classe = '') =>
  `<a${classe ? ` class="${classe}"` : ''} href="${REGISTRO_MINISTERO}" target="_blank" rel="noopener">${esc(testo)}</a>`;

/** Schermata del controllo: modulo (con eventuale errore vicino al campo) oppure esito. */
export function scudo(elenco, prefs, { esito = null, errore = '', valore = '' } = {}, { altri = false, collezione = null } = {}) {
  const s = C.scudo;
  if (!elenco) {
    return { titolo: s.titolo, html: `<h1 tabindex="-1">${esc(s.titolo)}</h1>
      <p class="errore" role="alert">${esc(s.erroreDati)}</p><p>${linkRegistro(s.registroLink)}</p>` };
  }
  if (esito) return { titolo: s.esitoTitolo, html: esitoScudo(esito, prefs, collezione) };

  const percorsi = altri ? `<section aria-labelledby="altri-titolo">
      <h2 id="altri-titolo">${esc(s.altrePercorsi)}</h2>
      ${cardAzioni([['guardaroba', '#/guardaroba'], ['patto', '#/patto'], ['carta', '#/carta']])}
    </section>` : '';

  return { titolo: s.titolo, html: `
    <div class="eroe">
      <img class="mascotte-eroe" src="${esc(immagineAbito(collezione))}" alt="" width="120" height="120">
      <div>
        <h1 tabindex="-1">${esc(s.titolo)}</h1>
        <p class="sottotesto">${esc(s.istruzione)}</p>
      </div>
    </div>
    <form class="modulo scheda-modulo" data-azione="verifica" novalidate>
      <label for="link">${esc(s.etichetta)}</label>
      <input id="link" name="link" type="text" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false"
        ${errore ? 'aria-invalid="true" aria-describedby="link-errore"' : ''} value="${esc(valore)}">
      ${errore ? `<p id="link-errore" class="errore">${esc(errore)}</p>` : ''}
      <div class="esempi" role="group" aria-labelledby="esempi-titolo">
        <p id="esempi-titolo" class="esempi-titolo">${esc(s.esempiTitolo)}</p>
        ${s.esempi.map((x) => `<button type="button" class="esempio" data-azione="esempio" data-valore="${esc(x.valore)}">
          ${icona('sito')}<span><strong class="indirizzo">${esc(x.valore.replace(/^https?:\/\/(www\.)?/, ''))}</strong><span>${esc(x.etichetta)}</span></span></button>`).join('')}
      </div>
      ${datiElenco(elenco, 'dati-titolo')}
      <button type="submit" class="pieno">${esc(s.bottone)}</button>
      <p class="nota">${esc(s.limite)}</p>
    </form>
    ${percorsi}` };
}

/** Esito: solo per "risulta", "non-risulta", "non-verificabile". Ordine fissato dal workflow. */
export function esitoScudo(e, prefs = { audio: 'no' }, collezione = null) {
  const s = C.scudo;
  const M = C.significato;
  const fisso = t(C.esiti[e.stato], { data: dataIt(e.data) });
  // Nel testo di non verificabilità la frase d'azione è il link al registro istituzionale.
  const testo = e.stato === 'non-verificabile'
    ? esc(fisso).replace(esc(s.registro), linkRegistro(s.registro))
    : esc(fisso);
  const posa = e.stato === 'non-verificabile' ? 'non-verificabile' : 'elenco';
  const lettere = [...String(e.host ?? '')].map((c) =>
    `<span class="lettera${c === '.' || c === '-' ? ' segno-lettera' : ''}">${esc(c)}</span>`).join('');
  return `<section class="esito esito-${esc(e.stato)}" data-leggi aria-labelledby="esito-titolo" tabindex="-1">
    <div class="esito-testa">
      <h1 id="esito-titolo" class="visivamente-nascosto">${esc(s.esitoTitolo)}</h1>
      <p class="guida"><img src="img/esito-${e.stato === 'risulta' ? 'elenco' : 'registro'}.svg" alt="" aria-hidden="true" width="48" height="48"><span><strong>${esc(M.guida[e.stato].titolo)}</strong><span>${esc(M.guida[e.stato].sotto)}</span></span></p>
      <img class="mascotte-esito" src="img/mascotte-${posa}.webp" alt="" width="200" height="200">
      <p class="esito-testo">${testo}</p>
    </div>
    <div class="esito-corpo">
      <section class="blocco card-piatta" aria-labelledby="lettere-titolo">
        <h2 id="lettere-titolo" class="con-icona">${icona('lettere')}${esc(M.lettereTitolo)}</h2>
        <p class="lettere" aria-hidden="true">${lettere}</p>
        <p class="aiuto"><span class="visivamente-nascosto">${esc(s.dominioControllato)} </span><span class="indirizzo">${esc(e.host)}</span> · ${esc(M.lettereAiuto)}</p>
      </section>
      <section class="blocco card-piatta" aria-labelledby="significato-titolo">
        <h2 id="significato-titolo" class="con-icona">${icona('significato')}${esc(M.titolo)}</h2>
        <p>${esc(M[e.stato])}</p>
      </section>
      ${datiElenco(e, 'esito-dati')}
      <section class="blocco" aria-labelledby="passi-titolo">
        <h2 id="passi-titolo" class="con-icona">${icona('passi')}${esc(M.passiTitolo)}</h2>
        ${gestiCompatti()}
      </section>
      ${disclaimer()}
      ${barraAzioni(prefs, `<button type="button" data-azione="nuova-verifica">${esc(s.nuova)}</button>`)}
    </div>
  </section>`;
}

/* ---------- Codice AIC ---------- */

function datiAic(ind, id) {
  const A = C.aic;
  return `<section class="dati" aria-labelledby="${id}">
      <h2 id="${id}">${esc(A.datiTitolo)}</h2>
      <ul class="righe-icona">
        <li>${icona('fonte')}<span>${esc(t(A.fonte, { fonte: ind.fonte }))}</span></li>
        <li>${icona('data')}<span>${esc(t(A.data, { data: dataIt(ind.data) }))}</span></li>
        <li>${icona('copertura')}<span>${esc(t(A.copertura, { n: Number(ind.confezioni).toLocaleString('it-IT') }))}</span></li>
      </ul>
    </section>`;
}

export function aic(indice, prefs, { esito = null, errore = '' } = {}) {
  const A = C.aic;
  if (!indice) return { titolo: A.titolo, html: `<h1 tabindex="-1">${esc(A.titolo)}</h1><p class="errore" role="alert">${esc(A.erroreDati)}</p>` };
  if (esito) return { titolo: A.esitoTitolo, html: esitoAic(esito, prefs) };
  return { titolo: A.titolo, html: `
    <h1 tabindex="-1">${esc(A.titolo)}</h1>
    <p>${esc(A.istruzione)}</p>
    <details class="info-card">
      <summary>${icona('info')}<span>${esc(A.info.titolo)}</span></summary>
      <h2>${esc(A.info.cosaTitolo)}</h2>
      <p>${esc(A.info.cosa)}</p>
      <h2>${esc(A.info.doveTitolo)}</h2>
      <ul>${A.info.dove.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>
      <p class="nota">${esc(A.info.nota)}</p>
    </details>
    <p class="nota">${esc(A.limite)}</p>
    <form class="modulo" data-azione="verifica-aic" novalidate>
      <label for="codice">${esc(A.etichetta)}</label>
      <input id="codice" name="codice" type="text" inputmode="numeric" autocomplete="off" spellcheck="false" maxlength="20"
        ${errore ? 'aria-invalid="true" aria-describedby="codice-errore"' : ''}>
      ${errore ? `<p id="codice-errore" class="errore">${esc(errore)}</p>` : ''}
      <div class="esempi" role="group" aria-labelledby="esempi-aic-titolo">
        <p id="esempi-aic-titolo" class="esempi-titolo">${esc(A.esempiTitolo)}</p>
        ${A.esempi.map((x) => `<button type="button" class="esempio" data-azione="esempio-aic" data-valore="${esc(x.valore)}">
          ${icona('aic')}<span><strong class="indirizzo">${esc(x.valore)}</strong><span>${esc(x.etichetta)}</span></span></button>`).join('')}
      </div>
      ${datiAic(indice, 'aic-dati')}
      <button type="submit">${esc(A.bottone)}</button>
    </form>
    <p>${esc(A.principioAttivo)}</p>` };
}

/** Esito AIC: testo fisso, fonte/data/copertura, 4 avvisi, una sola azione primaria. Il codice non è mostrato. */
export function esitoAic(e, prefs = { audio: 'no' }) {
  const A = C.aic;
  const g = C.guidaAic[e.stato];
  const ok = e.stato === 'senza-ricetta';
  // Stessa grammatica visiva del controllo sito: verde acqua / ambra, icone neutre, mai rosso o croci.
  return `<section class="esito ${ok ? 'esito-risulta' : 'esito-non-verificabile'}" data-leggi aria-labelledby="esito-titolo" tabindex="-1">
    <div class="esito-testa">
      <h1 id="esito-titolo" class="visivamente-nascosto">${esc(A.esitoTitolo)}</h1>
      <p class="guida"><img src="img/${ok ? 'esito-elenco' : 'esito-registro'}.svg" alt="" aria-hidden="true" width="48" height="48"><span><strong>${esc(g.titolo)}</strong><span>${esc(g.sotto)}</span></span></p>
      <img class="mascotte-esito" src="img/mascotte-${ok ? 'elenco' : 'non-verificabile'}.webp" alt="" width="200" height="200">
      <p class="esito-testo">${esc(C.esitiAic[e.stato])}</p>
    </div>
    <div class="esito-corpo">
      ${ok ? `<p><a class="bottone secondario pieno" href="#/verifica">${esc(A.verificaSito)}</a></p>` : ''}
      ${datiAic(e, 'esito-dati')}
      ${disclaimer()}
      ${barraAzioni(prefs, `<button type="button" data-azione="nuova-aic">${esc(A.nuova)}</button>`)}
    </div>
  </section>`;
}

/* ---------- Allenamento ---------- */

function scenarioCornice(sc, selezionati) {
  const a = C.allenamento;
  const parti = sc.parti.map((p) => {
    const sel = selezionati.has(p.id);
    return `<li><button type="button" class="parte" data-azione="segna" data-parte="${esc(p.id)}" aria-pressed="${sel}">
      <span class="parte-testo">${esc(p.testo)}</span>
      <span class="parte-stato" aria-hidden="true">${esc(sel ? a.segnato : a.daSegnare)}</span></button></li>`;
  }).join('');
  return `<figure class="simulato tipo-${esc(sc.tipo)}">
    <figcaption><span class="etichetta-simulato">${esc(a.etichetta)}</span><span class="tipo">${icona(sc.tipo)}${esc(a.tipi[sc.tipo])}</span></figcaption>
    <ul class="parti">${parti}</ul>
  </figure>`;
}

function contatore(n) {
  const c = C.allenamento.contatore;
  return t(n === 0 ? c.zero : n === 1 ? c.uno : c.piu, { n });
}

function progressiHtml(collezione = {}, { link = true } = {}) {
  const g = C.guardaroba;
  const punti = collezione.punti ?? 0;
  const lezioni = collezione.completate?.length ?? 0;
  return `<section class="progressione" aria-labelledby="progressi-titolo">
    <h2 id="progressi-titolo" class="visivamente-nascosto">${esc(g.progressiTitolo)}</h2>
    <p class="chip">${icona('impara')}${esc(punti === 1 ? g.punto : t(g.punti, { n: punti }))}</p>
    <p class="chip">${icona('passi')}${esc(lezioni === 1 ? g.lezione : t(g.lezioni, { n: lezioni }))}</p>
    ${link ? `<a class="chip chip-link" href="#/guardaroba">${icona('guardaroba')}${esc(g.vai)}</a>` : ''}
  </section>`;
}

export function imparaElenco(collezione = {}) {
  const I = C.allenamento.impara;
  return { titolo: I.titolo, html: `
    <h1 tabindex="-1">${esc(I.titolo)}</h1>
    <p class="sottotesto">${esc(I.intro)}</p>
    ${progressiHtml(collezione)}
    <section class="come" aria-labelledby="come-titolo">
      <h2 id="come-titolo">${esc(I.comeTitolo)}</h2>
      <ol class="passi">${I.passi.map((p) => `<li>${esc(p)}</li>`).join('')}</ol>
      <a class="bottone" href="#/impara/${esc(C.scenari[0].id)}">${esc(I.inizia)}</a>
    </section>
    <h2>${esc(I.sceltaTitolo)}</h2>
    <ul class="griglia">${C.scenari.map((s) => `
      <li><a class="card" href="#/impara/${esc(s.id)}">${icona(s.tipo, 'ic ic-card')}<strong>${esc(s.titolo)}</strong><span>${esc(s.descrizione)}</span></a></li>`).join('')}
    </ul>
    <h2>${esc(I.altroTitolo)}</h2>
    ${cardAzioni([['guardaroba', '#/guardaroba'], ['patto', '#/patto'], ['carta', '#/carta']])}` };
}

/** Una prova: ricerca degli indizi oppure (rivelato) la lezione. */
export function prova(sc, selezionati, prefs, { rivelato = false, n = null, tot = null, avanti = null, fine = false, feedbackPunti = '', collezione = null } = {}) {
  const a = C.allenamento;
  const intestazioneProva = n ? `<p class="passo">${esc(t(a.prova, { n, tot }))}</p>` : '';
  if (!rivelato) {
    return { titolo: sc.titolo, html: `
      ${intestazioneProva || `<p class="passo">${esc(sc.titolo)}</p>`}
      <h1 tabindex="-1">${esc(a.domanda)}</h1>
      <p class="sottotesto">${esc(a.istruzione)}</p>
      ${scenarioCornice(sc, selezionati)}
      <p role="status" class="contatore">${esc(contatore(selezionati.size))}</p>
      ${barraAzioni({ audio: 'no' }, `<button type="button" data-azione="finito">${esc(a.finito)}</button>`)}` };
  }
  const L = a.lezione;
  const gesto = C.gesti.find((g) => g.id === sc.gesto);
  const gruppo = (titolo, parti, classe) => parti.length ? `
      <h2>${esc(titolo)}</h2>
      <ul class="lezione-lista">${parti.map((p) => `<li class="${classe}"><strong>${esc(p.testo)}</strong><span>${esc(p.spiegazione)}</span></li>`).join('')}</ul>` : '';
  const indizi = sc.parti.filter((p) => p.indizio);
  const visti = indizi.filter((p) => selezionati.has(p.id));
  const sfuggiti = indizi.filter((p) => !selezionati.has(p.id));

  let azioni;
  if (avanti) {
    azioni = `<a class="bottone" href="${avanti}">${esc(fine ? L.fine : L.prossima)}</a>`;
  } else {
    const i = C.scenari.indexOf(sc);
    const succ = C.scenari[i + 1];
    azioni = succ
      ? `<a class="bottone" href="#/impara/${esc(succ.id)}">${esc(L.altro)}</a>`
      : `<a class="bottone" href="#/impara">${esc(L.elenco)}</a>`;
  }
  return { titolo: L.titolo, html: `
    ${intestazioneProva}
    <section data-leggi>
      <div class="eroe">
        <img class="mascotte-eroe${prefs.movimento === 'ridotto' ? '' : ' mascotte-lezione'}" src="${esc(immagineAbito(collezione))}" alt="" width="120" height="120">
        <div>
          <h1 tabindex="-1">${esc(L.titolo)}</h1>
          <p class="etichetta-simulato">${esc(a.etichetta)}</p>
        </div>
      </div>
      <p class="lezione">${esc(sc.lezione)}</p>
      ${feedbackPunti ? `<p role="status" class="stato feedback-corso">${esc(feedbackPunti)}</p>` : ''}
      <p class="gesto"><img src="${esc(gesto.icona)}" alt="" aria-hidden="true"><span><span class="piccolo">${esc(L.gesto)}</span>${esc(gesto.titolo)}</span></p>
      ${sfuggiti.length ? '' : `<p class="stato">${esc(L.tuttiTrovati)}</p>`}
      ${gruppo(L.trovato, visti, 'trovato')}
      ${gruppo(L.sfuggito, sfuggiti, 'sfuggito')}
      ${gruppo(L.ok, sc.parti.filter((p) => !p.indizio), 'neutro')}
    </section>
    ${barraAzioni(prefs, azioni)}` };
}

export function patto({ scelti = [], link = '', errore = '', messaggio = '' } = {}) {
  const P = C.allenamento.patto;
  const corpo = link ? `
    <h2>${esc(P.linkTitolo)}</h2>
    <label for="link-allena">${esc(P.linkEtichetta)}</label>
    <input id="link-allena" type="text" readonly value="${esc(link)}">
    <button type="button" data-azione="condividi" data-testo="${esc(P.messaggio)}" data-link="${esc(link)}">${esc(P.condividi)}</button>
    <p role="status" class="stato">${esc(messaggio)}</p>` : `
    <form class="modulo" data-azione="crea-patto" novalidate>
      <fieldset class="scelta" ${errore ? 'aria-describedby="patto-errore"' : ''}>
        <legend>${esc(P.legenda)}</legend>
        ${C.scenari.map((s) => `<label class="opzione"><input type="checkbox" name="scenario" value="${esc(s.id)}" ${scelti.includes(s.id) ? 'checked' : ''}>${icona(s.tipo)} ${esc(s.titolo)}</label>`).join('')}
      </fieldset>
      <p role="status" class="stato" id="patto-contatore">${esc(t(P.contatore, { n: scelti.length }))}</p>
      ${errore ? `<p id="patto-errore" class="errore" role="alert">${esc(errore)}</p>` : ''}
      <button type="submit">${esc(P.crea)}</button>
    </form>`;
  return { titolo: P.titolo, html: `<h1 tabindex="-1">${esc(P.titolo)}</h1>${paragrafi(P.intro)}${corpo}` };
}

export function allenaInizio(ids, base, collezione = null) {
  const I = C.allenamento.inizio;
  return { titolo: I.titolo, html: `
    <img class="mascotte piccola" src="${esc(immagineAbito(collezione))}" alt="" width="140" height="140">
    <h1 tabindex="-1">${esc(I.titolo)}</h1>
    <p class="etichetta-simulato">${esc(C.allenamento.etichetta)}</p>
    ${paragrafi(I.testo.map((p) => t(p, { tot: ids.length })))}
    <a class="bottone" href="${base}/1">${esc(I.via)}</a>` };
}

export function allenaFine(dati, messaggio = '', collezione = {}) {
  const F = C.allenamento.fine;
  const [p1, , p3] = dati.prove ?? [];
  const misura = p1 && p3 ? `<p>${esc(t(F.misura, { a: p1.trovati, ta: p1.totali, b: p3.trovati, tb: p3.totali }))}</p>` : '';
  return { titolo: F.titolo, html: `
    <img class="mascotte" src="${esc(immagineAbito(collezione))}" alt="" width="200" height="200">
    <h1 tabindex="-1">${esc(F.titolo)}</h1>
    <p>${esc(F.testo)}</p>
    ${progressiHtml(collezione)}
    ${misura}
    ${gesti()}
    <button type="button" data-azione="condividi" data-testo="${esc(F.messaggio)}" data-link="">${esc(F.avvisa)}</button>
    <p role="status" class="stato">${esc(messaggio)}</p>` };
}

export function guardaroba(collezione, messaggio = '') {
  const G = C.guardaroba;
  const attuale = ABITI.find((a) => a.id === collezione.indossato) ?? ABITI[0];
  const abiti = ABITI.map((abito) => {
    const copy = G[abito.id];
    const img = `<img src="${esc(abito.immagine)}" alt="" width="96" height="96">`;
    if (!collezione.sbloccati.includes(abito.id)) {
      const n = abito.soglia - collezione.punti;
      return `<li class="abito bloccato"><div class="abito-card">${img}<strong>${esc(copy.nome)}</strong><span class="stato-abito">${icona('info')}${esc(n === 1 ? G.bloccatoUno : t(G.bloccato, { n }))}</span></div></li>`;
    }
    const su = attuale.id === abito.id;
    return `<li class="abito"><label class="abito-card"><input type="radio" name="abito" value="${esc(abito.id)}" ${su ? 'checked' : ''}>${img}<strong>${esc(copy.nome)}</strong><span>${esc(su ? G.indossato : copy.descrizione)}</span></label></li>`;
  }).join('');
  return { titolo: G.titolo, html: `
    <div class="eroe eroe-compatto">
      <img class="mascotte-eroe" src="${esc(attuale.immagine)}" alt="${esc(G.altMascotte)}" width="96" height="96">
      <div><h1 tabindex="-1">${esc(G.titolo)}</h1><p class="sottotesto">${esc(G.intro)}</p></div>
    </div>
    ${progressiHtml(collezione, { link: false })}
    <form class="guardaroba-form" data-azione="guardaroba">
      <fieldset class="scelta-piatta">
        <legend>${esc(G.scegli)}</legend>
        <ul class="armadio">${abiti}</ul>
      </fieldset>
      <p role="status" class="stato">${esc(messaggio)}</p>
      <div class="azioni-fisse"><button type="submit">${esc(G.salva)}</button></div>
    </form>` };
}

export function linkNonValido() {
  return { titolo: C.allenamento.inizio.titolo, html: `<h1 tabindex="-1">${esc(C.allenamento.inizio.titolo)}</h1><p class="errore">${esc(C.allenamento.linkNonValido)}</p>` };
}

/* ---------- Carta stampabile ---------- */

export function carta() {
  const K = C.carta;
  return { titolo: K.titolo, html: `
    <article class="carta">
      <h1 tabindex="-1">${esc(K.titolo)}</h1>
      <p class="sottotitolo">${esc(K.sottotitolo)}</p>
      ${gesti()}
      ${disclaimer()}
      <p class="fonti">${esc(C.fonti.voci[0])}</p>
    </article>
    <p class="non-stampa">${esc(K.istruzioni)}</p>
    <button type="button" class="non-stampa" data-azione="stampa">${esc(C.nav.stampa)}</button>` };
}
