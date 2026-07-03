/**
 * DEMO da pipeline de vídeo COM IMAGENS — perfil/homenagem ao Fabio Akita.
 *
 * Objetivo: mostrar o caminho de mídia do canal (fotos royalty-free do Pixabay
 * como TEXTURA de fundo via <ImageBackground>: Ken Burns + scrim/tint/grade
 * neon), com o primeiro plano em texto neon. Fatos verificados por pesquisa
 * (carreira pública); SEM foto/voz do Akita (likeness) e SEM citação inventada
 * — os fundos são stock genérico (código, evento, hardware), não ele.
 *
 * Formato 9:16 (Short). PT-only de propósito (é um PoC do pipeline de imagem —
 * uma peça de produção ganharia i18n pt/en/es como as demais).
 */
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  interpolate,
  useCurrentFrame,
} from 'remotion';
import {
  SequenceBuilder,
  ImageBackground,
  FootageBackground,
  CaptionText,
  NeonText,
  neonBox,
  HUES,
} from '../../lib';

const IMG = {
  codeVert: staticFile(
    'images/akita-code/source-code-programming-screen-1568556.jpg',
  ),
  ide: staticFile(
    'images/akita-code/source-code-programming-screen-583537.jpg',
  ),
  conf: staticFile(
    'images/akita-conf/tech-conference-audience-stage-1853662.jpg',
  ),
  circuit: staticFile(
    'images/circuit-board-macro-cpu/circuit-board-macro-cpu-6939566.jpg',
  ),
};

// B-roll (vídeo) — usado onde o MOVIMENTO real agrega (digitar, plateia).
// As demais cenas ficam em imagem (Ken Burns) — o vídeo mistura os dois caminhos.
const FOOTAGE = {
  typing: staticFile(
    'footage/programmer-typing-code-screen/programmer-typing-code-screen-19183.mp4',
  ),
  conf: staticFile(
    'footage/tech-conference-audience/tech-conference-audience-81188.mp4',
  ),
};

/** Chip de estatística com moldura neon (forma → glow permitido). */
const StatChip: React.FC<{ children: React.ReactNode; color: string }> = ({
  children,
  color,
}) => (
  <div
    style={{
      ...neonBox(color, 0.9),
      borderRadius: 14,
      padding: '14px 26px',
      fontSize: 34,
      fontWeight: 700,
      color: '#f5f7fa',
      fontFamily: 'system-ui, sans-serif',
      background: 'rgba(8,10,16,0.45)',
      textAlign: 'center',
    }}
  >
    {children}
  </div>
);

const Stack: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 44,
      padding: '0 80px',
    }}
  >
    {children}
  </div>
);

// ── Cena 1 — Hook ───────────────────────────────────────────────────────────
const Scene1: React.FC = () => (
  <ImageBackground src={IMG.codeVert} tint={HUES.cyan} scrim={0.62} pan="up">
    <Stack>
      <CaptionText
        text="Ele programa desde 1990."
        size="headline"
        delayIn={0}
        fitWidth={900}
        neon
        color={HUES.cyan}
      />
      <StatChip color={HUES.cyan}>blog desde 2006 · +1000 posts</StatChip>
      <CaptionText
        text="Você sabe quem é?"
        size="title"
        delayIn={28}
        color="#f5f7fa"
      />
    </Stack>
  </ImageBackground>
);

// ── Cena 2 — Identidade ─────────────────────────────────────────────────────
const Scene2: React.FC = () => (
  <ImageBackground src={IMG.ide} tint={HUES.pink} scrim={0.66} pan="left">
    <Stack>
      <NeonText
        text="FABIO AKITA"
        fontSize={118}
        color={HUES.pink}
        emphasisAt={10}
        emphasisColor={HUES.amber}
      />
      <StatChip color={HUES.pink}>Ciência da Computação — USP</StatChip>
      <StatChip color={HUES.pink}>Fundou a Codeminer42 (2011)</StatChip>
    </Stack>
  </ImageBackground>
);

// ── Cena 3 — Comunidade ─────────────────────────────────────────────────────
const Scene3: React.FC = () => (
  <ImageBackground src={IMG.conf} tint={HUES.amber} scrim={0.6} pan="right">
    <Stack>
      <CaptionText
        text="Fundou a RubyConf Brasil"
        size="headline"
        delayIn={0}
        fitWidth={900}
        neon
        color={HUES.amber}
      />
      <StatChip color={HUES.amber}>
        escreveu um dos 1ºs livros de Rails em PT-BR
      </StatChip>
    </Stack>
  </ImageBackground>
);

// ── Cena 4 — Akitando ───────────────────────────────────────────────────────
const Scene4: React.FC = () => (
  <ImageBackground src={IMG.circuit} tint={HUES.green} scrim={0.64} pan="down">
    <Stack>
      <CaptionText
        text="Canal Akitando"
        size="title"
        delayIn={0}
        color="#f5f7fa"
      />
      <NeonText
        text="+500 MIL"
        fontSize={130}
        color={HUES.green}
        emphasisAt={12}
        emphasisColor={HUES.cyan}
      />
      <CaptionText
        text="inscritos em 2025"
        size="body"
        delayIn={24}
        color="#aab2c0"
      />
    </Stack>
  </ImageBackground>
);

// ── Cena 5 — Homenagem + CTA (fade pro loop) ────────────────────────────────
const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [66, 78], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <ImageBackground
        src={IMG.circuit}
        tint={HUES.cyan}
        scrim={0.74}
        pan="none"
      >
        <Stack>
          <CaptionText
            text="De Basic a Ruby: 35 anos de código."
            size="headline"
            delayIn={0}
            fitWidth={900}
            neon
            color={HUES.cyan}
          />
          <CaptionText
            text="Quem é a sua referência na engenharia?"
            size="title"
            delayIn={18}
            color={HUES.amber}
          />
        </Stack>
      </ImageBackground>
    </AbsoluteFill>
  );
};

const SCENES = [
  { id: 's1', durationSec: 4, component: <Scene1 /> },
  { id: 's2', durationSec: 4, component: <Scene2 /> },
  { id: 's3', durationSec: 4, component: <Scene3 /> },
  { id: 's4', durationSec: 3, component: <Scene4 /> },
  { id: 's5', durationSec: 3, component: <Scene5 /> },
];

interface Props {
  music?: boolean;
}

export const AkitaPerfilVideo: React.FC<Props> = ({ music = true }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0b0d12' }}>
      {music && (
        <Sequence from={0}>
          <Audio
            src={staticFile('music/storage-page/main.mp3')}
            startFrom={300}
            volume={(f) =>
              interpolate(f, [0, 16, 490, 539], [0, 0.5, 0.5, 0], {
                extrapolateRight: 'clamp',
              })
            }
          />
        </Sequence>
      )}
      <SequenceBuilder scenes={SCENES} fps={30} />
    </AbsoluteFill>
  );
};
