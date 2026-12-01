# VeriDino

Progetto del team **Universo 7** per Beautiful Hack 2026, hackathon "Cure più veloci e sicure", Challenge 2 "Farmaci Online Sicuri".

VeriDino aiuta a riconoscere i canali di vendita online di medicinali autorizzati e allena le famiglie a fare i controlli giusti prima di comprare.

> VeriDino non vende prodotti, non consiglia farmaci e non fa diagnosi. Per ogni dubbio rivolgiti al farmacista o al medico. In emergenza chiama il 112.

## Fonti dei dati
- Ministero della Salute, elenco dei soggetti autorizzati alla vendita online di medicinali senza obbligo di prescrizione (art. 112-quater D.Lgs. 219/2006).
- AIFA Open Data, «Elenco confezioni con classe di fornitura» (`confezioni_fornitura.csv`), © AIFA – Agenzia Italiana del Farmaco, licenza [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), scaricato da https://www.aifa.gov.it/open-data il 1/12/2026 (versione del file: 1/12/2026). File in `data/aifa/confezioni_fornitura.csv`, **modificato**: conservate solo le colonne `CODICE_AIC`, `PA_ASSOCIATI`, `FORNITURA` (nessuna denominazione, descrizione o azienda).
- Tutti i siti e gli annunci delle demo sono **simulati** (domini `.example`).

## Avvio e test
Web app statica, senza dipendenze. Serve un server locale (i moduli JS non funzionano da `file://`), anche offline:

```sh
python3 -m http.server 8000   # poi apri http://localhost:8000
npm test                      # test dello Scudo + test anti-regole
```

Controllo AIC: `js/aic.js` legge solo `FORNITURA` tramite una tabella esplicita. L'app carica `data/aifa/indice-fornitura.json` (solo codici, circa 340 KB), rigenerabile dal CSV con `node tools/indice-aifa.mjs`.

Struttura: `js/contenuti.js` (unico file dei testi), `js/scudo.js` (verifica deterministica), `js/viste.js` (HTML), `js/app.js` (percorsi ed eventi), `js/preferenze.js` (dati solo locali), `data/elenco.json` (elenco sintetico), `img/` (versioni leggere degli asset in `brand/`).

## Video demo
Guarda il video: https://youtu.be/VW9U8tBmizc · App online: https://simonepavanello.github.io/VeriDino/ · Presentazione: https://simonepavanello.github.io/VeriDino/presentazione/

`video/veridino-demo.mp4` (68 s, 1920×1080), generato con [Remotion](https://www.remotion.dev) dalle schermate reali dell'app con siti simulati. Sorgenti in `video/src/`; per rigenerarlo: `cd video && npm install && npm run render`. Remotion è usato solo per produrre il video e non fa parte dell'app; è soggetto alla propria licenza (gratuita per singoli e piccoli team).

## Licenza
[PolyForm Noncommercial 1.0.0](LICENSE). L'uso commerciale non è consentito.

## Uso dell'AI
Le regole di progetto per gli assistenti AI sono in `.kiro/steering/` e in `AGENTS.md`.
