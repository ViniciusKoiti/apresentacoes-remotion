import { Html5Audio, Sequence, staticFile, interpolate } from 'remotion';

/**
 * Trilha do OutputVsInputVideo — REUSO da faixa calma da série "banco por
 * dentro" na variante *slowed* (`storage-page/main.mp3`, que já é o
 * `db-internals/main.mp3` esticado a 0.85×). Escolhida por ser a mais
 * calma/ambiente nos primeiros ~25s: o slow suaviza os transientes (attacks
 * menos marcados), casando com o tom editorial "diário de engenharia" —
 * explicativo, não-hype. NÃO é o esquema tensão→drop: este vídeo é didático
 * (barato→caro é uma *explicação*, não um problema→solução), então usamos um
 * BED ÚNICO calmo do começo ao fim.
 *
 * A faixa foi trimada/leveladada offline para `music/output-vs-input/main.mp3`
 * (22.0s = 660 frames): fade-in 0.5s + fade-out 0.6s já gravados no arquivo, e
 * ganho +1.2 dB para o corpo assentar em ~−17 dBFS RMS (alvo das diretrizes).
 * Aqui no componente reforçamos o envelope (redundância barata) e aplicamos
 * dips de ~3 dB sob as janelas de SFX mais cheias.
 *
 * Áudio é agnóstico de idioma (sem narração) → o mesmo AudioTrack serve pt/en/es.
 *
 * Frame map (30fps, 660 frames):
 *   hook     0–104  · input 105–269 · output 270–479 · table 480–599 · cta 600–659
 *
 * Gated por `music`, mas o vídeo renderiza JÁ COM a trilha por padrão
 * (regra 10 — inclusive a variante Reel).
 */

const BED_BASE = 0.9; // nível do corpo (faixa já levelada a ~−17 dBFS no arquivo) — mais alto p/ ficar claramente audível
const BED_DIP = 0.62; // ~−3 dB sob janelas de SFX cheias

export const AudioTrack: React.FC<{ music?: boolean }> = ({ music = true }) => {
  if (!music) return null;

  return (
    <>
      {/* Bed único calmo — fade-in ~15f, corpo, dip leve na virada (250–270)
          e nas barras (504–576), fade-out ~18f pro silêncio (loop invisível). */}
      <Html5Audio
        src={staticFile('music/output-vs-input/main.mp3')}
        volume={(frame) =>
          interpolate(
            frame,
            [0, 15, 250, 270, 300, 504, 576, 642, 660],
            [
              0,
              BED_BASE,
              BED_BASE,
              BED_DIP,
              BED_BASE,
              BED_BASE,
              BED_DIP,
              BED_BASE,
              0,
            ],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
          )
        }
      />

      {/* ── HOOK 0–104 ───────────────────────────────────────────────── */}
      {/* Pop seco — "1 request" se parte (~frame 8) */}
      <Sequence from={8} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.6} />
      </Sequence>
      {/* Pop leve — os $ de input/output surgem (~frame 40) */}
      <Sequence from={40} durationInFrames={18}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.45} />
      </Sequence>

      {/* ── INPUT 105–269 ────────────────────────────────────────────── */}
      {/* Whoosh suave — corte de cena para input (frame 105) */}
      <Sequence from={102} durationInFrames={28}>
        <Html5Audio src={staticFile('sfx/whoosh.mp3')} volume={0.42} />
      </Sequence>
      {/* Whoosh suave — a seta única de input (~frame 130) */}
      <Sequence from={130} durationInFrames={26}>
        <Html5Audio src={staticFile('sfx/whoosh.mp3')} volume={0.38} />
      </Sequence>

      {/* ── OUTPUT 270–479 — a virada barato→caro ────────────────────── */}
      {/* Riser curto e suave terminando no corte (frames 250–270) */}
      <Sequence from={250} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/riser.mp3')} volume={0.5} />
      </Sequence>
      {/* Toque seco no 270 — card-pop em volume baixo (NÃO network-break: agressivo) */}
      <Sequence from={270} durationInFrames={18}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.52} />
      </Sequence>
      {/* Geração token-a-token — um pop por token (~310, 344, 378) */}
      {[310, 344, 378].map((f) => (
        <Sequence key={`tok-${f}`} from={f} durationInFrames={14}>
          <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.3} />
        </Sequence>
      ))}

      {/* ── TABLE 480–599 — barras crescendo ─────────────────────────── */}
      {/* Whoosh suave — corte de cena para a tabela (frame 480) */}
      <Sequence from={477} durationInFrames={26}>
        <Html5Audio src={staticFile('sfx/whoosh.mp3')} volume={0.4} />
      </Sequence>
      {/* Pop escalonado por barra a partir de ~504, uma a cada ~9 frames */}
      {[504, 513, 522, 531, 540, 549, 558, 567, 576].map((f) => (
        <Sequence key={`bar-${f}`} from={f} durationInFrames={12}>
          <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.36} />
        </Sequence>
      ))}

      {/* ── TAKEAWAY 600–659 ─────────────────────────────────────────── */}
      {/* Whoosh suave — corte de cena para o CTA (frame 600) */}
      <Sequence from={597} durationInFrames={24}>
        <Html5Audio src={staticFile('sfx/whoosh.mp3')} volume={0.36} />
      </Sequence>
      {/* Click leve — CTA (~frame 600) */}
      <Sequence from={600} durationInFrames={18}>
        <Html5Audio src={staticFile('sfx/button-click.mp3')} volume={0.55} />
      </Sequence>
    </>
  );
};
