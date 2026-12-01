// VeriDino – video demo. Solo schermate reali dell'app con siti simulati (.example).
import { AbsoluteFill, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from 'remotion';

const K = { ink: '#123C46', acqua: '#16877F', verde: '#B9D879', crema: '#FFF9EF', corallo: '#EF8068', cerotto: '#F2C36B', tenue: '#F5EFE4', ambra: '#FCEBC4', acquaChiaro: '#DDF0EC' };
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", Arial, sans-serif';

const entra = (f, ritardo = 0, fps = 30) => spring({ frame: f - ritardo, fps, config: { damping: 18, mass: .7 } });

function Sfondo({ tinta = K.crema }) {
  const f = useCurrentFrame();
  const x = Math.sin(f / 60) * 40;
  return (
    <AbsoluteFill style={{ background: tinta }}>
      <div style={{ position: 'absolute', width: 900, height: 900, borderRadius: '50%', right: -250 + x, top: -300, background: K.verde, opacity: .25 }} />
      <div style={{ position: 'absolute', width: 600, height: 600, borderRadius: '50%', left: -200, bottom: -260 - x, background: K.cerotto, opacity: .22 }} />
    </AbsoluteFill>
  );
}

function Telefono({ immagini, cambio = 60 }) {
  const f = useCurrentFrame();
  const s = entra(f, 4);
  const y = interpolate(s, [0, 1], [80, 0]);
  return (
    <div style={{ position: 'absolute', right: 230, top: 70, width: 430, height: 930, borderRadius: 56, background: K.ink, padding: 14,
      boxShadow: '0 40px 90px rgba(18,60,70,.35)', transform: `translateY(${y}px) rotate(${interpolate(s, [0, 1], [4, 0])}deg)`, opacity: s }}>
      <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 44, overflow: 'hidden', background: K.crema }}>
        {immagini.map((src, i) => {
          const o = i === 0 ? 1 : interpolate(f, [cambio * i - 8, cambio * i + 8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return <Img key={src} src={staticFile(src)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', opacity: o }} />;
        })}
      </div>
    </div>
  );
}

function Testo({ occhiello, titolo, punti = [], colore = K.acqua }) {
  const f = useCurrentFrame();
  return (
    <div style={{ position: 'absolute', left: 150, top: 0, bottom: 0, width: 920, display: 'flex', flexDirection: 'column', justifyContent: 'center', fontFamily: FONT, color: K.ink }}>
      <div style={{ opacity: entra(f, 0), fontSize: 30, fontWeight: 800, letterSpacing: 3, textTransform: 'uppercase', color: colore }}>{occhiello}</div>
      <div style={{ opacity: entra(f, 5), transform: `translateY(${interpolate(entra(f, 5), [0, 1], [30, 0])}px)`, fontSize: 76, fontWeight: 850, lineHeight: 1.08, margin: '18px 0 34px' }}>{titolo}</div>
      {punti.map((p, i) => {
        const s = entra(f, 18 + i * 14);
        return (
          <div key={i} style={{ opacity: s, transform: `translateX(${interpolate(s, [0, 1], [-40, 0])}px)`, display: 'flex', gap: 22, alignItems: 'center', fontSize: 36, fontWeight: 600, margin: '10px 0' }}>
            <span style={{ flex: 'none', width: 52, height: 52, borderRadius: 26, background: colore, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 26, fontWeight: 800 }}>{i + 1}</span>
            <span>{p}</span>
          </div>
        );
      })}
    </div>
  );
}

const Scena = ({ tinta, occhiello, titolo, punti, immagini, cambio, colore }) => (
  <AbsoluteFill>
    <Sfondo tinta={tinta} />
    <Testo occhiello={occhiello} titolo={titolo} punti={punti} colore={colore} />
    <Telefono immagini={immagini} cambio={cambio} />
  </AbsoluteFill>
);

function Intro() {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = entra(f, 0, fps);
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', fontFamily: FONT, color: K.ink }}>
      <Sfondo />
      <Img src={staticFile('mascotte-logo.png')} style={{ width: 430, transform: `scale(${s}) translateY(${Math.sin(f / 10) * 4}px)` }} />
      <div style={{ fontSize: 130, fontWeight: 900, opacity: entra(f, 10), marginTop: -10 }}>VeriDino</div>
      <div style={{ fontSize: 44, fontWeight: 600, opacity: entra(f, 20), color: K.acqua }}>Il clic giusto, insieme.</div>
    </AbsoluteFill>
  );
}

function Problema() {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [10, 55], [0, 43], { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }));
  return (
    <AbsoluteFill style={{ fontFamily: FONT, color: K.ink, justifyContent: 'center', padding: '0 180px' }}>
      <Sfondo tinta={K.tenue} />
      <div style={{ position: 'relative', fontSize: 34, fontWeight: 800, letterSpacing: 3, color: K.acqua, opacity: entra(f, 0) }}>IL PROBLEMA</div>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'baseline', gap: 40, marginTop: 10 }}>
        <span style={{ fontSize: 300, fontWeight: 900, lineHeight: 1 }}>{n}%</span>
        <span style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.15, maxWidth: 900, opacity: entra(f, 20) }}>degli annunci illeciti di medicinali viene riconosciuto.</span>
      </div>
      <div style={{ position: 'relative', fontSize: 30, color: '#3E5C63', opacity: entra(f, 35), marginTop: 20 }}>Fonte: AIFA / progetto CAPSULE, gennaio 2024.</div>
      <div style={{ position: 'relative', fontSize: 44, fontWeight: 700, opacity: entra(f, 70), marginTop: 60 }}>
        Chi è meno esperto online è il più esposto. Spesso sono i nostri nonni.
      </div>
    </AbsoluteFill>
  );
}

function Gesti() {
  const f = useCurrentFrame();
  const g = [['gesto-cerca.svg', 'Cerca il logo comune UE'], ['gesto-apri.svg', 'Toccalo: deve aprire salute.gov.it'], ['gesto-confronta.svg', "Confronta l'indirizzo lettera per lettera"]];
  return (
    <AbsoluteFill style={{ fontFamily: FONT, color: K.ink, justifyContent: 'center', alignItems: 'center' }}>
      <Sfondo />
      <div style={{ position: 'relative', fontSize: 34, fontWeight: 800, letterSpacing: 3, color: K.acqua, opacity: entra(f, 0) }}>L'IDEA</div>
      <div style={{ position: 'relative', fontSize: 80, fontWeight: 900, opacity: entra(f, 4), margin: '10px 0 60px' }}>3 gesti, allenati in famiglia</div>
      <div style={{ position: 'relative', display: 'flex', gap: 50 }}>
        {g.map(([icona, t], i) => {
          const s = entra(f, 15 + i * 12);
          return (
            <div key={i} style={{ width: 460, padding: 44, borderRadius: 40, background: '#fff', boxShadow: '0 20px 50px rgba(18,60,70,.12)', opacity: s, transform: `translateY(${interpolate(s, [0, 1], [60, 0])}px)` }}>
              <div style={{ width: 120, height: 120, borderRadius: 32, background: K.tenue, display: 'grid', placeItems: 'center', color: K.ink }}>
                <Img src={staticFile(icona)} style={{ width: 84 }} />
              </div>
              <div style={{ fontSize: 30, fontWeight: 800, color: K.acqua, marginTop: 30 }}>{i + 1}</div>
              <div style={{ fontSize: 42, fontWeight: 800, lineHeight: 1.2 }}>{t}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: 'relative', fontSize: 40, fontWeight: 700, marginTop: 60, opacity: entra(f, 55) }}>Nel dubbio, chiedi al farmacista.</div>
    </AbsoluteFill>
  );
}

function Principi() {
  const f = useCurrentFrame();
  const p = ['Esito solo dal confronto con l\'elenco ufficiale: nessuna AI decide', 'Nessun account, nessun dato inviato: tutto resta sul telefono', 'Demo e allenamenti con siti simulati (.example)', 'Accessibile: testo grande, alto contrasto, audio su tocco', 'Dati aperti AIFA (CC BY 4.0) · Licenza PolyForm Noncommercial'];
  return (
    <AbsoluteFill style={{ fontFamily: FONT, color: K.ink, justifyContent: 'center', padding: '0 200px' }}>
      <Sfondo tinta={K.tenue} />
      <div style={{ position: 'relative', fontSize: 34, fontWeight: 800, letterSpacing: 3, color: K.acqua, opacity: entra(f, 0) }}>COME LO FACCIAMO</div>
      <div style={{ position: 'relative', fontSize: 76, fontWeight: 900, margin: '10px 0 40px', opacity: entra(f, 4) }}>Semplice, sicuro, senza vetrina</div>
      {p.map((t, i) => {
        const s = entra(f, 14 + i * 10);
        return <div key={i} style={{ position: 'relative', opacity: s, transform: `translateX(${interpolate(s, [0, 1], [-40, 0])}px)`, fontSize: 40, fontWeight: 650, margin: '14px 0', display: 'flex', gap: 24, alignItems: 'center' }}>
          <span style={{ width: 18, height: 18, borderRadius: 9, background: K.acqua, flex: 'none' }} />{t}</div>;
      })}
    </AbsoluteFill>
  );
}

function Chiusura() {
  const f = useCurrentFrame();
  const d = ["Non è un consiglio d'acquisto", "L'assenza da un elenco non prova un illecito", 'Nel dubbio chiedi al farmacista o al medico', 'Emergenza: 112'];
  return (
    <AbsoluteFill style={{ fontFamily: FONT, color: K.ink, alignItems: 'center', justifyContent: 'center' }}>
      <Sfondo />
      <Img src={staticFile('mascotte-spiega.png')} style={{ width: 300, opacity: entra(f, 0), transform: `scale(${entra(f, 0)})` }} />
      <div style={{ position: 'relative', fontSize: 100, fontWeight: 900, opacity: entra(f, 8) }}>VeriDino</div>
      <div style={{ position: 'relative', fontSize: 40, fontWeight: 600, color: K.acqua, opacity: entra(f, 14), marginBottom: 50 }}>Team Universo 7 · Beautiful Hack 2026</div>
      <div style={{ position: 'relative', display: 'flex', gap: 24 }}>
        {d.map((t, i) => <div key={i} style={{ opacity: entra(f, 24 + i * 6), width: 340, padding: '24px 26px', borderRadius: 26, background: '#fff', fontSize: 28, fontWeight: 750, lineHeight: 1.3, boxShadow: '0 12px 30px rgba(18,60,70,.10)' }}>{t}</div>)}
      </div>
    </AbsoluteFill>
  );
}

// [componente, durata in frame]
const SCENE = [
  [Intro, 110],
  [Problema, 190],
  [Gesti, 180],
  [() => <Scena occhiello="Verifica un sito" titolo="Incolla il link: lo confrontiamo con l'elenco" punti={['Un tocco su un esempio simulato', 'Titolo semplice: "È nell\'elenco"', 'Fonte, data e copertura sempre visibili']} immagini={['03-verifica.png', '04-risulta.png']} cambio={75} />, 210],
  [() => <Scena tinta={K.ambra} colore="#B7791F" occhiello="Il sito sosia" titolo={'Una lettera diversa? "Fermati e chiedi al farmacista"'} punti={['L\'indirizzo si legge lettera per lettera', 'Mai "truffa": solo cosa fare', 'Link diretto al registro del Ministero']} immagini={['05-nonverificabile.png', '06-lettere.png']} cambio={90} />, 220],
  [() => <Scena occhiello="Controlla un codice AIC" titolo="Serve la ricetta? Lo dicono i dati AIFA" punti={['9 cifre dalla confezione', '160.119 confezioni, dati aperti', 'Nessun nome, nessun consiglio']} immagini={['07-aic.png', '08-aic-ricetta.png']} cambio={80} />, 200],
  [() => <Scena occhiello="Impara con un esempio" titolo="Trova gli elementi da verificare" punti={['Siti, post e messaggi simulati', 'Tocca ciò che controlleresti', 'Lezione gentile in 30 secondi']} immagini={['09-prova.png', '10-lezione.png']} cambio={85} />, 210],
  [() => <Scena occhiello="Allenamento di famiglia" titolo="Il nipote prepara, la nonna si allena" punti={['3 prove mandate con un link WhatsApp', 'Prova 1 contro prova 3: si vede il progresso', 'Ogni lezione veste il dinosauro']} immagini={['11-patto.png', '12-guardaroba.png']} cambio={90} />, 220],
  [() => <Scena occhiello="Carta dei 3 gesti" titolo="Da stampare e tenere vicino al telefono" punti={['Caratteri grandi', 'Sempre con i 4 avvisi']} immagini={['13-carta.png']} />, 140],
  [Principi, 200],
  [Chiusura, 170],
];
export const DURATA = SCENE.reduce((a, [, d]) => a + d, 0);

export function Demo() {
  let inizio = 0;
  return (
    <AbsoluteFill style={{ background: K.crema }}>
      {SCENE.map(([C, d], i) => {
        const el = (
          <Sequence key={i} from={inizio} durationInFrames={d}>
            <Dissolvenza durata={d}><C /></Dissolvenza>
          </Sequence>
        );
        inizio += d;
        return el;
      })}
    </AbsoluteFill>
  );
}

function Dissolvenza({ durata, children }) {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 10, durata - 10, durata], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
}
