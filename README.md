# VeriDino

Progetto del team **Universo 7** per Beautiful Hack 2026, hackathon "Cure più veloci e sicure", Challenge 2 "Farmaci Online Sicuri".

VeriDino aiuta a riconoscere i canali di vendita online di medicinali autorizzati e allena le famiglie a fare i controlli giusti prima di comprare.

> VeriDino non vende prodotti, non consiglia farmaci e non fa diagnosi. Per ogni dubbio rivolgiti al farmacista o al medico. In emergenza chiama il 112.

## Fonti dei dati
- Ministero della Salute, elenco dei soggetti autorizzati alla vendita online di medicinali senza obbligo di prescrizione (art. 112-quater D.Lgs. 219/2006).
- AIFA Open Data (CC BY 4.0), se usati.
- Tutti i siti e gli annunci delle demo sono **simulati** (domini `.example`).

## Avvio e test
Web app statica, senza dipendenze. Serve un server locale (i moduli JS non funzionano da `file://`), anche offline:

```sh
python3 -m http.server 8000   # poi apri http://localhost:8000
npm test                      # test dello Scudo + test anti-regole
```

Struttura: `js/contenuti.js` (unico file dei testi), `js/scudo.js` (verifica deterministica), `js/viste.js` (HTML), `js/app.js` (percorsi ed eventi), `js/preferenze.js` (dati solo locali), `data/elenco.json` (elenco sintetico), `img/` (versioni leggere degli asset in `brand/`).

## Licenza
[PolyForm Noncommercial 1.0.0](LICENSE). L'uso commerciale non è consentito.

## Uso dell'AI
Le regole di progetto per gli assistenti AI sono in `.kiro/steering/` e in `AGENTS.md`.
