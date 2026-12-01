// Test anti-regole: da eseguire prima di ogni consegna (npm test).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import { C } from '../js/contenuti.js';
import * as V from '../js/viste.js';

const RADICE = new URL('..', import.meta.url).pathname;
const CARTELLE_BUNDLE = ['js', 'css', 'data'];
const FILE_BUNDLE = ['index.html'];

function fileBundle() {
  const out = FILE_BUNDLE.map((f) => join(RADICE, f));
  const visita = (d) => {
    for (const n of readdirSync(d)) {
      const p = join(d, n);
      if (statSync(p).isDirectory()) visita(p);
      else if (['.js', '.css', '.json', '.html', '.svg'].includes(extname(p))) out.push(p);
    }
  };
  for (const c of [...CARTELLE_BUNDLE, 'img']) visita(join(RADICE, c));
  return out.map((p) => {
    const testo = readFileSync(p, 'utf8');
    // Nei file JS contano le stringhe e i commenti, non i nomi di variabili (es. C.app, false).
    const visibile = extname(p) === '.js'
      ? (testo.match(/'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`|\/\/[^\n]*|\/\*[\s\S]*?\*\//g) ?? []).join('\n').replace(/\$\{[^}]*\}/g, '').replace(/=?["'](?:true|false)["']/g, '')
      : testo;
    return { p: p.slice(RADICE.length), testo: visibile };
  });
}
const BUNDLE = fileBundle();

// Tutte le stringhe dei contenuti, appiattite.
function stringhe(o, out = []) {
  if (typeof o === 'string') out.push(o);
  else if (o && typeof o === 'object') for (const v of Object.values(o)) stringhe(v, out);
  return out;
}
const CONTENUTI = stringhe(C);
const DATI = readFileSync(join(RADICE, 'data/elenco.json'), 'utf8');

const ISTITUZIONALI = ['salute.gov.it', 'aifa.gov.it', 'ema.europa.eu', 'normattiva.it', 'eur-lex.europa.eu'];
const TLD = 'it|com|net|org|eu|info|shop|store|online|site|me|io|co|uk|de|fr|es|ch|biz|app|ly|gl|link|xyz|top';
const RE_DOMINIO = new RegExp(`\\b(?:[a-z0-9-]+\\.)+(?:${TLD}|example)\\b`, 'gi');
// Suffissi pubblici nudi (lista nello Scudo): non sono siti.
const SUFFISSI = /^(?:co|org|ac|gov|com)\.(?:uk|au|nz|br|jp|mt|cy)$/;

test('nel bundle solo domini .example o istituzionali', () => {
  const problemi = [];
  for (const { p, testo } of BUNDLE) {
    if (p.endsWith('.svg')) continue; // xmlns w3.org: non è un sito mostrato
    for (const m of testo.matchAll(RE_DOMINIO)) {
      const d = m[0].toLowerCase();
      if (d.endsWith('.example') || SUFFISSI.test(d) || ISTITUZIONALI.some((i) => d === i || d.endsWith('.' + i))) continue;
      problemi.push(`${p}: ${d}`);
    }
  }
  assert.deepEqual(problemi, []);
});

test('nessun pattern di prezzo nei testi e nei dati', () => {
  const RE_PREZZO = /€|\beur\b|\bsconto|\bsconti|\bofferta|\bofferte|\bprezz|\bgratis|\d+[.,]\d{2}\b|\d+\s?%/i;
  const trovati = [...CONTENUTI, DATI].filter((s) => RE_PREZZO.test(s));
  assert.deepEqual(trovati, []);
});

test('nessun termine vietato nel bundle', () => {
  const VIETATI = /\b(truff\w*|illegal\w*|fals[oiae]\b|sospett\w*|compra\b|acquista\b|DENOMINAZIONE|RAGIONE_SOCIALE|CODICE_DITTA|wa\.me|whatsapp\.com)/i;
  const problemi = [];
  for (const { p, testo } of BUNDLE) {
    const m = testo.match(VIETATI);
    if (m) problemi.push(`${p}: ${m[0]}`);
  }
  assert.deepEqual(problemi, []);
});

const DISCLAIMER_ATTESI = [
  "Non è un consiglio d'acquisto",
  "L'assenza da un elenco non prova un illecito",
  'Nel dubbio chiedi al farmacista o al medico',
  'Emergenza: 112',
];
const esc = (s) => s.replace(/'/g, '&#39;');

test('i 4 disclaimer sono quelli previsti e compaiono in ogni esito e sulla carta', () => {
  assert.deepEqual(C.disclaimer, DISCLAIMER_ATTESI);
  const base = { host: 'x.example', dominio: 'x.example', data: '2026-12-01' };

  const base2 = { ...base, fonte: 'Elenco sintetico', copertura: 'demo' };
  const esiti = ['risulta', 'non-risulta', 'non-verificabile'].map((stato) => V.esitoScudo({ ...base2, stato }));
  const baseAic = { fonte: 'AIFA', data: '2026-12-01', copertura: 'aifa-completo', confezioni: 1 };
  esiti.push(...['ricetta', 'senza-ricetta', 'non-verificabile'].map((stato) => V.esitoAic({ ...baseAic, stato })));
  for (const html of [...esiti, V.carta().html]) {
    for (const d of DISCLAIMER_ATTESI) assert.ok(html.includes(esc(d)), `manca "${d}"`);
  }
});

test('l\'esito segue l\'ordine del workflow e il registro punta solo al Ministero', () => {
  const e = { host: 'x.example', data: '2026-12-01', fonte: 'Elenco sintetico', copertura: 'demo', stato: 'non-verificabile' };
  const html = V.esitoScudo(e);
  const pos = ['Non verificabile con i dati disponibili', 'x.example', 'Fonte: Elenco sintetico', 'Copertura:', esc(DISCLAIMER_ATTESI[0]), C.scudo.nuova]
    .map((s) => html.indexOf(s));
  assert.ok(pos.every((p, i) => p >= 0 && (i === 0 || p > pos[i - 1])), `ordine: ${pos}`);
  const link = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(link, ['https://www.salute.gov.it/LogoCommercioElettronico/CercaSitoEComm']);
  assert.equal((html.match(/<button(?![^>]*secondario)/g) ?? []).length, 1, 'una sola azione primaria');
});

test('gli esiti AIC sono i testi fissi previsti e non mostrano il codice', () => {
  assert.equal(C.esitiAic.ricetta, 'richiede ricetta: non può essere venduto online');
  assert.equal(C.esitiAic['senza-ricetta'], 'senza ricetta: online solo da venditori autorizzati, verifica il sito');
  const html = V.esitoAic({ fonte: 'AIFA', data: '2026-12-01', confezioni: 1, stato: 'ricetta', codice: '000367045' });
  assert.ok(!html.includes('000367045'));
  assert.equal((html.match(/<button(?![^>]*secondario)/g) ?? []).length, 1);
});

test('gli esiti dello Scudo sono i testi fissi previsti', () => {
  assert.equal(C.esiti.risulta, "Risulta nell'elenco consultato il {data}.");
  assert.equal(C.esiti['non-risulta'], "Non risulta nell'elenco consultato il {data}.");
  assert.equal(C.esiti['non-verificabile'], 'Non verificabile con i dati disponibili: apri il registro ufficiale del Ministero.');
});

test('ogni scenario e ogni condivisione riportano l\'etichetta dell\'allenamento simulato', () => {
  const etichetta = 'Allenamento di famiglia – sito simulato';
  assert.equal(C.allenamento.etichetta, etichetta);
  assert.ok(C.allenamento.patto.messaggio.startsWith(etichetta));
  assert.ok(C.allenamento.fine.messaggio.startsWith(etichetta));
  for (const sc of C.scenari) {
    for (const rivelato of [false, true]) assert.ok(V.prova(sc, new Set(), { audio: 'no' }, { rivelato }).html.includes(etichetta), sc.id);
    assert.ok(sc.parti.some((p) => p.indizio), `${sc.id}: nessun indizio`);
    for (const p of sc.parti) assert.ok(p.spiegazione, `${sc.id}/${p.id}: manca la spiegazione`);
  }
  assert.ok(C.scenari.length >= 6 && C.scenari.length <= 8);
});

test('ogni testo mostrato viene dal file dei contenuti', () => {
  // Le viste non devono contenere testo visibile scritto a mano tra i tag.
  for (const f of ['js/viste.js', 'js/app.js', 'index.html']) {
    const testo = readFileSync(join(RADICE, f), 'utf8');
    const liberi = [...testo.matchAll(/>([^<>${}`'"()=;]*[A-Za-zÀ-ú]{3,}[^<>${}`'"()=;]*)</g)]
      .map((m) => m[1].trim()).filter((s) => s && !CONTENUTI.includes(s) && !s.startsWith('VeriDino'));
    assert.deepEqual(liberi, [], f);
  }
  // L'unico testo statico (noscript) coincide con quello dei contenuti.
  assert.ok(readFileSync(join(RADICE, 'index.html'), 'utf8').includes(C.app.noscript));
});

test('esito: niente spunte, croci o rosso; il colore accompagna sempre il testo fisso', () => {
  const base = { host: 'x.example', data: '2026-12-01', fonte: 'Elenco sintetico', copertura: 'demo' };
  for (const stato of ['risulta', 'non-risulta', 'non-verificabile']) {
    const html = V.esitoScudo({ ...base, stato });
    assert.doesNotMatch(html, /[✓✔✗✘❌✅]/u, stato);
    assert.ok(html.includes(`esito-${stato}`), stato);
  }
  const css = readFileSync(join(RADICE, 'css/stile.css'), 'utf8');
  const blocco = css.slice(css.indexOf('.esito-risulta {'), css.indexOf('.esito .guida'));
  assert.doesNotMatch(blocco, /#(?:F00|FF0000|E5|D3|C0|B0)[0-9A-F]{0,4}\b|\bred\b/i);
});
