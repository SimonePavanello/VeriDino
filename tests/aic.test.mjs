import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { MAPPA_FORNITURA, classifica, codifica, decodifica, verificaAic } from '../js/aic.js';

const indice = JSON.parse(readFileSync(new URL('../data/aifa/indice-fornitura.json', import.meta.url)));
const csv = readFileSync(new URL('../data/aifa/confezioni_fornitura.csv', import.meta.url), 'utf8').trim().split('\n');
const righe = csv.slice(1).map((r) => r.split(';'));
const stato = (c, i = indice) => verificaAic(c, i).stato;

test('il CSV conserva solo le tre colonne ammesse', () => {
  assert.equal(csv[0], 'CODICE_AIC;PA_ASSOCIATI;FORNITURA');
  assert.ok(righe.every((r) => r.length === 3));
});

test('la tabella di FORNITURA copre tutti i valori del file, tranne quelli non utilizzabili', () => {
  const nonMappati = [...new Set(righe.map((r) => r[2]))].filter((v) => !classifica(v));
  assert.deepEqual(nonMappati.sort(), ['', 'N.D.']);
  for (const [v, c] of Object.entries(MAPPA_FORNITURA)) assert.equal(c, /^Medicinali soggetti/.test(v) ? 'ricetta' : 'senza-ricetta', v);
});

test('ogni codice del file dà l\'esito previsto dalla sua FORNITURA', () => {
  for (const [aic, , forn] of righe) {
    assert.equal(stato(aic), classifica(forn) ?? 'non-verificabile', aic);
  }
});

test('codifica e decodifica sono inverse e conservano gli zeri iniziali come numeri', () => {
  const codici = ['000367045', '012745093', '000367058'];
  assert.deepEqual([...decodifica(codifica(codici))], codici.map(Number).sort((a, b) => a - b));
});

test('input: solo spazi esterni tolti, 9 cifre esatte', () => {
  const [aic] = righe[0];
  assert.equal(stato(`  ${aic}  `), stato(aic));
  assert.equal(stato(''), 'vuoto');
  assert.equal(stato('   '), 'vuoto');
  for (const x of ['12345678', '1234567890', 'A' + aic.slice(1), aic.slice(0, 4) + ' ' + aic.slice(4), 'ibuprofene']) {
    assert.equal(stato(x), 'formato', x);
  }
  assert.equal(stato(aic.slice(1)), 'formato'); // niente zeri aggiunti o tolti
});

test('codice assente o righe discordanti: non verificabile', () => {
  assert.equal(stato('999999999'), 'non-verificabile');
  const disc = { ...indice, ricetta: codifica(['000000001']), 'senza-ricetta': codifica(['000000001']) };
  assert.equal(stato('000000001', disc), 'non-verificabile');
});

test('l\'indice contiene solo codici: nessun testo dal dataset', () => {
  assert.deepEqual(Object.keys(indice).sort(), ['confezioni', 'copertura', 'data', 'fonte', 'ricetta', 'senza-ricetta']);
  assert.match(indice.ricetta, /^[0-9a-z,]+$/);
  assert.match(indice['senza-ricetta'], /^[0-9a-z,]+$/);
  assert.equal(indice.confezioni, righe.length);
});

test('l\'esito porta sempre fonte, data e copertura', () => {
  for (const c of [righe[0][0], '999999999', 'x']) {
    const e = verificaAic(c, indice);
    assert.equal(e.fonte, indice.fonte);
    assert.equal(e.data, indice.data);
    assert.equal(e.confezioni, indice.confezioni);
  }
});
