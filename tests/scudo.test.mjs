import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { estraiIndirizzo, normalizza, verifica } from '../js/scudo.js';

const demo = JSON.parse(readFileSync(new URL('../data/elenco.json', import.meta.url)));
const parziale = { ...demo, copertura: 'parziale' };
const stato = (t, e = demo) => verifica(t, e).stato;

test('estrae il primo indirizzo da un messaggio', () => {
  assert.equal(estraiIndirizzo('Guarda qui: farmacia-luna-offerte.example!!'), 'farmacia-luna-offerte.example');
  assert.equal(estraiIndirizzo('ciao nonna, come stai?'), null);
  assert.equal(estraiIndirizzo(''), null);
  assert.equal(estraiIndirizzo(undefined), null);
});

test('normalizza schema, www, porta, percorso, maiuscole e punto finale', () => {
  for (const v of ['https://WWW.Farmacia-Luna.example:8080/prodotti?x=1', 'farmacia-luna.example.', 'http://www2.farmacia-luna.example/']) {
    assert.equal(normalizza(v).host, 'farmacia-luna.example', v);
  }
});

test('il trucco utente@dominio porta al dominio vero', () => {
  assert.equal(normalizza('https://farmacia-luna.example@altro-sito.example/').host, 'altro-sito.example');
  assert.equal(stato('https://farmacia-luna.example@altro-sito.example/'), 'non-risulta');
});

test('indirizzi non leggibili', () => {
  assert.equal(stato('nessun link qui'), 'illeggibile');
  assert.equal(stato('http://192.168.1.1/login'), 'illeggibile');
});

test('presente nell\'elenco: corrispondenza esatta', () => {
  const e = verifica('https://www.farmacia-luna.example/prodotti', demo);
  assert.equal(e.stato, 'risulta');
  assert.equal(e.corrispondenza, 'esatta');
  assert.equal(stato('PARAFARMACIA-MARE.example'), 'risulta');
});

test('sottodominio di un dominio in elenco: risulta, ma segnalato come corrispondenza di dominio', () => {
  const e = verifica('ordini.farmacia-luna.example', demo);
  assert.equal(e.stato, 'risulta');
  assert.equal(e.corrispondenza, 'dominio');
  assert.equal(verifica('shop.farmacia-del-ponte.example', demo).corrispondenza, 'esatta');
});

test('piattaforma condivisa: un altro negozio sulla stessa piattaforma NON risulta', () => {
  // "shop.farmacia-del-ponte.example" è registrato con il sottodominio: vale solo quello.
  assert.equal(stato('altro-negozio.farmacia-del-ponte.example'), 'non-risulta');
  assert.equal(stato('farmacia-del-ponte.example'), 'non-risulta');
});

test('dominio non in elenco con copertura demo: non risulta', () => {
  assert.equal(stato('farmacia-luna-offerte.example'), 'non-risulta');
});

test('copertura parziale: l\'assenza non diventa mai "non risulta"', () => {
  assert.equal(stato('farmacia-luna-offerte.example', parziale), 'non-verificabile');
  assert.equal(stato('farmacia-luna.example', parziale), 'risulta');
});

test('sosia: una lettera in più o in meno', () => {
  assert.equal(verifica('farmacia-lluna.example', demo).sosiaDi, 'farmacia-luna.example');
  assert.equal(verifica('farmacia-lun.example', demo).sosiaDi, 'farmacia-luna.example');
});

test('sosia: omoglifi (cirillico) e caratteri confondibili', () => {
  const e = verifica('https://farmаcia-luna.example', demo); // "а" cirillica
  assert.equal(e.stato, 'non-risulta');
  assert.equal(e.nonAscii, true);
  assert.equal(e.sosiaDi, 'farmacia-luna.example');
  assert.equal(verifica('farrnacia-luna.example', demo).sosiaDi, 'farmacia-luna.example'); // rn → m
  assert.equal(verifica('parafarmacia-mare.example', demo).sosiaDi, undefined); // presente: nessun sosia
});

test('nessun sosia segnalato su domini non simulati (mai accuse a siti reali)', () => {
  const reale = { ...demo, domini: [...demo.domini, 'farmacia-prova.test'] };
  assert.equal(verifica('farmacia-prova.test.', reale).stato, 'risulta');
  assert.equal(verifica('farmacia-prov.test', reale).sosiaDi, null);
});

test('dominio troppo diverso: nessun sosia', () => {
  assert.equal(verifica('salute-facile.example', demo).sosiaDi, null);
});

test('l\'esito riporta sempre fonte, data e copertura', () => {
  for (const t of ['farmacia-luna.example', 'xyz.example', 'niente']) {
    const e = verifica(t, demo);
    assert.equal(e.fonte, demo.fonte);
    assert.equal(e.data, demo.data);
    assert.equal(e.copertura, 'demo');
  }
});

test('suffissi a due livelli', () => {
  assert.equal(normalizza('https://shop.qzx-veridino-prova.co.uk/x').dominio, 'qzx-veridino-prova.co.uk');
});
