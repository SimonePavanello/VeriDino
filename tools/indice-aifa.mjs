// Genera data/aifa/indice-fornitura.json dal CSV AIFA ridotto (solo CODICE_AIC, PA_ASSOCIATI, FORNITURA).
// Uso: node tools/indice-aifa.mjs
// L'indice contiene solo codici AIC: niente principi attivi, nomi o aziende.
import { readFileSync, writeFileSync } from 'node:fs';
import { classifica, codifica } from '../js/aic.js';

const SORGENTE = new URL('../data/aifa/confezioni_fornitura.csv', import.meta.url);
const DESTINAZIONE = new URL('../data/aifa/indice-fornitura.json', import.meta.url);
const DATA_FILE = '2026-12-01';

const righe = readFileSync(SORGENTE, 'utf8').trim().split('\n');
const intestazione = righe.shift().split(';');
const iAic = intestazione.indexOf('CODICE_AIC');
const iForn = intestazione.indexOf('FORNITURA');
if (iAic < 0 || iForn < 0) throw new Error('Colonne CODICE_AIC/FORNITURA mancanti');

const gruppi = { ricetta: [], 'senza-ricetta': [] };
const visti = new Map();
let esclusi = 0;
for (const riga of righe) {
  const c = riga.split(';');
  const aic = c[iAic];
  const classe = classifica(c[iForn]);
  if (!/^\d{9}$/.test(aic) || !classe) { esclusi++; continue; }
  // Righe discordanti per lo stesso codice: il codice va in entrambi i gruppi e risulta non verificabile.
  if (visti.has(aic) && visti.get(aic) === classe) continue;
  visti.set(aic, classe);
  gruppi[classe].push(aic);
}

const indice = {
  fonte: 'AIFA Open Data, elenco confezioni con classe di fornitura (CC BY 4.0), dati modificati',
  data: DATA_FILE,
  copertura: 'aifa-completo',
  confezioni: righe.length,
  ricetta: codifica(gruppi.ricetta),
  'senza-ricetta': codifica(gruppi['senza-ricetta']),
};
writeFileSync(DESTINAZIONE, JSON.stringify(indice) + '\n');
console.log(`righe ${righe.length}, con ricetta ${gruppi.ricetta.length}, senza ricetta ${gruppi['senza-ricetta'].length}, escluse ${esclusi}`);
