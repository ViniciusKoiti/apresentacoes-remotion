import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import {
  SceneBackground,
  SceneLayout,
  CaptionText,
  CodeBadge,
  BarChart,
  AnimatedGraph,
  CameraRig,
  CameraShake,
  useCountUp,
  useAnimateIn,
  useLocale,
  INTL_LOCALE,
  MONO,
  type GraphNodeDef,
  type GraphEdgeDef,
} from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/* ──────────────────────────────────────────────────────────────────────────
 * Cena 2 — COMPARAÇÃO LADO A LADO (frames globais 120–779 / locais 0–659).
 *
 * Funde as antigas cenas RLE + Huffman + payoff numa só: a MESMA mensagem-ator
 * `AAAAA BBB CC` (vermelha, no topo) se divide em DUAS colunas que rodam EM
 * PARALELO — RLE (ciano) colapsando corridas à esquerda, Huffman (roxo)
 * montando a árvore à direita. Os dois mecanismos animam ao mesmo tempo (o
 * miolo, ~local 80–190, tem ambos rodando); o RLE "snapa" rápido e o Huffman
 * "delibera" (assimetria honesta dos dois algoritmos). Depois que assentam, o
 * <BarChart> embaixo (Original 80 · RLE 48 · Huffman 15) quantifica o payoff
 * na MESMA tela (diretriz 3 — payoff concentrado). Números consistentes contando
 * só as 10 LETRAS (espaços = decorativos): Original 10×8=80; RLE 3 corridas×16=48;
 * Huffman payload real = 5·1 + 3·2 + 2·2 = 15 (códigos A=0, B=10, C=11).
 *
 * Entrada em CORTE SECO (sem enter-slide) sobre o drop @120 (diretriz 7). Não
 * há mais push interno — é cena única.
 *
 * Sincronia de áudio (todos em frame LOCAL → global = +120):
 *   - merges RLE:    local 70 / 110 / 150  → global 190 / 230 / 270 (pops)
 *   - fusões árvore: local 180 / 250       → global 300 / 370        (ticks)
 *   - count-up BarChart assenta local 486 / 502 / 518 → global 606 / 622 / 638
 *     (BarChart delay=460, stagger=16, grow=26) — pops do payoff REUSADOS.
 * ────────────────────────────────────────────────────────────────────────── */

const CHART_W = 720;
const SPLIT_W = 960;

/* ── Coluna RLE: corridas que colapsam (lógica reaproveitada de Scene2Rle) ── */

const RUN_STEP = 38;
const RUN_CHIP_W = 34;
const RUN_H = 54;

const chipBase: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: RUN_CHIP_W,
  height: RUN_H,
  borderRadius: 9,
  fontFamily: MONO,
  fontWeight: 800,
  fontSize: 24,
};

/**
 * Uma corrida que colapsa: chips vermelhos iguais e ADJACENTES deslizam ao
 * centro e somem enquanto o chip ciano `5A`/`3B`/`2C` cresce no lugar.
 * (Mesma animação do antigo Scene2Rle, agora compacta e empilhável.)
 */
const RunGroup: React.FC<{
  sym: string;
  count: number;
  mergeFrame: number;
  appearStart: number;
}> = ({ sym, count, mergeFrame, appearStart }) => {
  const frame = useCurrentFrame();

  const collapse = interpolate(
    frame,
    [mergeFrame, mergeFrame + 12],
    [0, 1],
    clamp,
  );
  const mergedIn = interpolate(
    frame,
    [mergeFrame + 6, mergeFrame + 22],
    [0, 1],
    clamp,
  );
  const mergedScale = interpolate(
    frame,
    [mergeFrame + 6, mergeFrame + 22],
    [0.7, 1],
    clamp,
  );

  const center = (count - 1) / 2;
  const width = count * RUN_STEP;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height: RUN_H,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* chips vermelhos individuais — colapsam ao centro e somem */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: RUN_STEP - RUN_CHIP_W,
          opacity: 1 - collapse,
        }}
      >
        {Array.from({ length: count }).map((_, j) => {
          const appear = interpolate(
            frame,
            [appearStart + j * 4, appearStart + 12 + j * 4],
            [0, 1],
            clamp,
          );
          const tx = -(j - center) * RUN_STEP * collapse;
          return (
            <div
              key={j}
              style={{
                ...chipBase,
                transform: `translateX(${tx}px) scale(${0.85 + 0.15 * appear})`,
                opacity: appear,
                background: `${C.full}22`,
                border: `2px solid ${C.full}`,
                color: C.full,
              }}
            >
              {sym}
            </div>
          );
        })}
      </div>

      {/* chip fundido ciano: contagem + símbolo */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: mergedIn,
          transform: `scale(${mergedScale})`,
        }}
      >
        <div
          style={{
            ...chipBase,
            width: 'auto',
            padding: '0 14px',
            background: `${C.run}22`,
            border: `2px solid ${C.run}`,
            color: C.run,
            boxShadow: `0 0 18px ${C.run}55`,
          }}
        >
          {count}
          {sym}
        </div>
      </div>
    </div>
  );
};

/** As corridas da mensagem-ator, empilhadas verticalmente na coluna RLE. */
const RUNS = [
  { sym: 'A', count: 5, mergeFrame: 70, appearStart: 24 },
  { sym: 'B', count: 3, mergeFrame: 110, appearStart: 40 },
  { sym: 'C', count: 2, mergeFrame: 150, appearStart: 56 },
];

/* ── Coluna Huffman: árvore de frequência (reaproveitada de Scene3Huffman,
 *    recoordenada para caber compacta na coluna) ─────────────────────────── */

const HUFF_W = 440;
const HUFF_H = 330;

const HUFF_NODES: GraphNodeDef[] = [
  // raiz (topo)
  {
    id: 'root',
    x: 220,
    y: 36,
    r: 30,
    label: '10',
    accent: C.tree,
    labelColor: C.textPrimary,
    delay: 250,
  },
  // nó interno (B+C) — os dois menores
  {
    id: 'n1',
    x: 318,
    y: 150,
    r: 27,
    label: '5',
    accent: C.tree,
    labelColor: C.textPrimary,
    delay: 180,
  },
  // folha A — mais frequente / protagonista (âmbar), código mais curto
  {
    id: 'A',
    x: 100,
    y: 250,
    r: 30,
    label: 'A',
    sublabel: '5',
    accent: C.accent,
    labelColor: C.accent,
    delay: 120,
    chip: { text: '0', color: C.win, mono: true, delay: 290, fontSize: 20 },
  },
  {
    id: 'B',
    x: 250,
    y: 256,
    r: 27,
    label: 'B',
    sublabel: '3',
    accent: C.tree,
    labelColor: C.tree,
    delay: 80,
    chip: { text: '10', color: C.win, mono: true, delay: 296, fontSize: 20 },
  },
  {
    id: 'C',
    x: 372,
    y: 256,
    r: 27,
    label: 'C',
    sublabel: '2',
    accent: C.tree,
    labelColor: C.tree,
    delay: 80,
    chip: { text: '11', color: C.win, mono: true, delay: 300, fontSize: 20 },
  },
];

const HUFF_EDGES: GraphEdgeDef[] = [
  { from: 'n1', to: 'C', glow: true, color: C.tree, delay: 180 }, // fusão 1 (tick ~g300)
  { from: 'n1', to: 'B', glow: true, color: C.tree, delay: 180 },
  { from: 'root', to: 'A', glow: true, color: C.tree, delay: 250 }, // fusão 2 (tick ~g370)
  { from: 'root', to: 'n1', glow: true, color: C.tree, delay: 250 },
];

/* ── Resultado em bits de uma coluna (count-up + causa) ────────────────────── */

const BitsResult: React.FC<{
  color: string;
  to: number;
  unit: string;
  cause: string;
  countDelay: number;
  causeDelay: number;
}> = ({ color, to, unit, cause, countDelay, causeDelay }) => {
  const locale = useLocale();
  const bits = useCountUp(countDelay, 26, 0, to);
  const num = useAnimateIn(countDelay, 16);
  const lower = useAnimateIn(causeDelay, 16);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
      }}
    >
      <span
        style={{
          ...num.style,
          fontSize: 40,
          fontWeight: 800,
          color,
          fontFamily: theme.mono,
          textShadow: `0 0 16px ${color}55`,
        }}
      >
        {bits.toLocaleString(INTL_LOCALE[locale])} {unit}
      </span>
      <span
        style={{
          ...lower.style,
          fontSize: 22,
          color: C.textSecondary,
          textAlign: 'center',
          lineHeight: 1.25,
          maxWidth: 380,
        }}
      >
        {cause}
      </span>
    </div>
  );
};

/* ── Cabeçalho de coluna (rótulo + recap do mecanismo) ─────────────────────── */

const ColumnHead: React.FC<{
  label: string;
  color: string;
  recap: string;
  enterDelay: number;
}> = ({ label, color, recap, enterDelay }) => {
  const head = useAnimateIn(enterDelay, 16);
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 10,
      }}
    >
      <span
        style={{
          ...head.style,
          fontSize: 30,
          fontWeight: 800,
          color,
          letterSpacing: 0.5,
        }}
      >
        {label}
      </span>
      <CodeBadge
        value={recap}
        color={color}
        delay={enterDelay + 6}
        fontSize={20}
      />
    </div>
  );
};

const Column: React.FC<{
  color: string;
  children: React.ReactNode;
}> = ({ color, children }) => (
  <div
    style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 14,
      padding: '20px 16px',
      borderRadius: 18,
      border: `1.5px solid ${color}33`,
      background: `${color}0d`,
    }}
  >
    {children}
  </div>
);

export const Scene2Compare: React.FC = () => {
  const t = useStrings();
  const frame = useCurrentFrame();

  // O ator no topo: a mesma mensagem vermelha (entrada em corte seco).
  const msgIn = interpolate(frame, [0, 14], [0, 1], clamp);

  return (
    <AbsoluteFill>
      {/* Shake moderado no frame LOCAL 0 = corte seco + drop @120 global
          (network-break no áudio). Push-in bem sutil (zoom 0.08) ao longo dos
          660 frames da cena longa — não estoura em 22s. */}
      <CameraShake at={0} amplitude={12} decayFrames={18}>
        <CameraRig zoom={0.08} rampFrames={660} driftX={14} driftY={10}>
          <SceneBackground variant="grid" accents={[C.run, C.tree]} />
          <SceneLayout justify="center" bg="transparent">
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 22,
                width: '100%',
              }}
            >
              <CaptionText text={t.scene4.title} size="title" fitWidth={980} />

              {/* Ator: a MESMA mensagem no topo — se divide nas duas colunas. */}
              <div
                style={{
                  display: 'flex',
                  gap: 6,
                  opacity: msgIn,
                  transform: `translateY(${(1 - msgIn) * -12}px)`,
                }}
              >
                {[...'AAAAA BBB CC'].map((ch, i) => (
                  <div
                    key={i}
                    style={{
                      width: 30,
                      height: 38,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: 7,
                      background: `${C.full}${ch === ' ' ? '11' : '22'}`,
                      border: `2px solid ${C.full}${ch === ' ' ? '44' : 'ff'}`,
                      color: ch === ' ' ? `${C.full}88` : C.full,
                      fontFamily: MONO,
                      fontWeight: 800,
                      fontSize: 20,
                    }}
                  >
                    {ch === ' ' ? '·' : ch}
                  </div>
                ))}
              </div>

              {/* Split lado a lado: RLE (ciano) | Huffman (roxo) — em PARALELO. */}
              <div
                style={{
                  display: 'flex',
                  gap: 28,
                  width: SPLIT_W,
                  justifyContent: 'center',
                  alignItems: 'stretch',
                }}
              >
                {/* Coluna esquerda — RLE: corridas colapsam (empilhadas) */}
                <Column color={C.run}>
                  <ColumnHead
                    label="RLE"
                    color={C.run}
                    recap="AAAAA → 5A"
                    enterDelay={10}
                  />
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 18,
                      height: HUFF_H,
                      justifyContent: 'center',
                    }}
                  >
                    {RUNS.map((r) => (
                      <RunGroup
                        key={r.sym}
                        sym={r.sym}
                        count={r.count}
                        mergeFrame={r.mergeFrame}
                        appearStart={r.appearStart}
                      />
                    ))}
                  </div>
                  <BitsResult
                    color={C.run}
                    to={48}
                    unit={t.scene4.unit}
                    cause={t.scene4.causeRle}
                    countDelay={155}
                    causeDelay={185}
                  />
                </Column>

                {/* Coluna direita — Huffman: árvore de baixo pra cima */}
                <Column color={C.tree}>
                  <ColumnHead
                    label="Huffman"
                    color={C.tree}
                    recap="A → 0"
                    enterDelay={18}
                  />
                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <AnimatedGraph
                      width={HUFF_W}
                      height={HUFF_H}
                      nodes={HUFF_NODES}
                      edges={HUFF_EDGES}
                    />
                  </div>
                  <BitsResult
                    color={C.tree}
                    to={15}
                    unit={t.scene4.unit}
                    cause={t.scene4.causeHuffman}
                    countDelay={295}
                    causeDelay={330}
                  />
                </Column>
              </div>

              {/* Payoff quantificado na MESMA tela — count-up assenta nos pops
              globais 606/622/638 (delay 460 + grow 26 + stagger 16). */}
              <BarChart
                width={CHART_W}
                height={280}
                unit={t.scene4.unit}
                delay={460}
                stagger={16}
                growDuration={26}
                labelSize={22}
                bars={[
                  { label: t.scene4.originalLabel, value: 80, color: C.full },
                  { label: 'RLE', value: 48, color: C.run },
                  { label: 'Huffman', value: 15, color: C.tree },
                ]}
              />
            </div>
          </SceneLayout>
        </CameraRig>
      </CameraShake>
    </AbsoluteFill>
  );
};
