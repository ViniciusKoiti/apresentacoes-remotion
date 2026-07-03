import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  CodeBadge,
  AnimatedGraph,
  CameraRig,
  MONO,
} from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;

// Layout do B-Tree (coordenadas do svg). Caminho escolhido pelo id = 42:
// raiz "30" (42 ≥ 30 → direita) → interno "50" (42 < 50 → esquerda) → folha "42".
const ROOT = { x: 450, y: 70 };
const INT_R = { x: 690, y: 250 }; // interno escolhido
const LEAF = { x: 560, y: 430 }; // folha escolhida (contém 42)

/**
 * VIRADA / DROP (frame 150 global). CORTE SECO — sem SceneSlide/whoosh: a tela
 * do full scan vermelho (O(n), problema) corta seco para a DESCIDA na árvore
 * (solução). A cada nível o ator escolhe UM galho; os irmãos ficam apagados e o
 * espaço de busca despenca.
 *
 * PROFUNDIDADE: kit de movimento 2.5D (CameraRig push-in) dando profundidade à
 * hierarquia raiz→interno→folha ao longo do beat mais longo (240 frames), sem o
 * custo do WebGL 3D. O caminho escolhido acende (glow + packets roxos); os
 * galhos irmãos ficam sem accent (dim) — foco dirigido via o próprio grafo (em
 * vez de <FocusGroup>, que embrulha JSX, não nós dentro do <svg>).
 */
export const Scene2Descent: React.FC = () => {
  const t = useStrings();
  const frame = useCurrentFrame();

  // O ator id = 42 desce: raiz (8→55) → interno (70→116) → folha (116→130).
  const DESCENT = [8, 55, 70, 116, 130, 190];
  const tokenX = interpolate(
    frame,
    DESCENT,
    [ROOT.x, ROOT.x, INT_R.x, INT_R.x, LEAF.x, LEAF.x],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );
  const tokenY = interpolate(
    frame,
    DESCENT,
    [ROOT.y, ROOT.y, INT_R.y, INT_R.y, LEAF.y, LEAF.y],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );
  // Entra QUASE INSTANTÂNEO no corte (0→5): a chave âmbar "42" bate na raiz
  // exatamente quando o drop/network-break toca — ancoragem visual imediata no
  // frame 150/151, enquanto os nós do grafo (mola da lib) preenchem atrás nos
  // ~15 frames seguintes. Some (128–142) ao pousar na folha, que assume o estado
  // final (evita o "42" duplicado token+folha sobrepostos).
  const tokenIn = interpolate(frame, [0, 5, 128, 142], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    // 2.5D: push-in leve conforme a busca desce os níveis (profundidade real).
    <CameraRig zoom={0.14} rampFrames={240} driftY={14}>
      <AbsoluteFill>
        <SceneBackground variant="grid" accents={[C.tree, C.path]} />
        <SceneLayout justify="center" bg="transparent">
          <div
            style={{
              position: 'relative',
              zIndex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 26,
            }}
          >
            <CaptionText text={t.scene2.headline} size="title" fitWidth={940} />

            <AnimatedGraph
              width={900}
              height={520}
              nodeStagger={8}
              nodes={[
                // Raiz (separador 30) — delay 0: VISÍVEL no corte seco (frame 150
                // global). O drop/network-break bate junto com a árvore, não numa
                // tela vazia (o entrance lento anterior foi o bug corrigido).
                {
                  id: 'root',
                  x: ROOT.x,
                  y: ROOT.y,
                  r: 46,
                  label: '30',
                  labelFont: 'mono',
                  sublabel: t.scene2.node.root,
                  accent: C.tree,
                  delay: 0,
                },
                // Esqueleto da árvore aparece cedo (stagger curto) pra estar legível
                // logo no corte; a DESCIDA gradual vem depois via packets + token.
                {
                  id: 'intL',
                  x: 180,
                  y: INT_R.y,
                  r: 42,
                  label: '15',
                  labelFont: 'mono',
                  delay: 4,
                  pulse: false,
                },
                // Nível interno — escolhido (50) acende roxo; já visível no corte.
                {
                  id: 'intR',
                  x: INT_R.x,
                  y: INT_R.y,
                  r: 46,
                  label: '50',
                  labelFont: 'mono',
                  sublabel: t.scene2.node.internal,
                  accent: C.path,
                  delay: 8,
                },
                // Folhas — a escolhida (42) é o ator âmbar; irmãs dim (aparecem cedo).
                {
                  id: 'leafA',
                  x: 110,
                  y: LEAF.y,
                  r: 38,
                  label: '8',
                  labelFont: 'mono',
                  delay: 6,
                  pulse: false,
                },
                {
                  id: 'leafB',
                  x: 300,
                  y: LEAF.y,
                  r: 38,
                  label: '20',
                  labelFont: 'mono',
                  delay: 8,
                  pulse: false,
                },
                // A folha-alvo entra TARDE (delay ~118) pra "assumir" o token que
                // desce e pousa nela (evita dois "42" sobrepostos). Raio maior pra
                // acomodar "42" + "folha" sem espremer os dois textos.
                {
                  id: 'leafC',
                  x: LEAF.x,
                  y: LEAF.y,
                  r: 52,
                  label: '42',
                  labelFont: 'mono',
                  sublabel: t.scene2.node.leaf,
                  accent: C.hero,
                  delay: 118,
                },
                {
                  id: 'leafD',
                  x: 800,
                  y: LEAF.y,
                  r: 38,
                  label: '58',
                  labelFont: 'mono',
                  delay: 10,
                  pulse: false,
                },
              ]}
              edges={[
                // Galhos NÃO escolhidos — planos, sem glow (galhos irmãos), cedo.
                { from: 'root', to: 'intL', delay: 4 },
                { from: 'intL', to: 'leafA', delay: 8 },
                { from: 'intL', to: 'leafB', delay: 10 },
                { from: 'intR', to: 'leafD', delay: 12 },
                // Caminho ESCOLHIDO — a aresta raiz→interno já desenha no corte
                // (glow roxo); os packets de luz descem depois (ritmo da descida).
                {
                  from: 'root',
                  to: 'intR',
                  color: C.path,
                  glow: true,
                  packets: { color: C.path, delay: 34, durationInFrames: 46 },
                  delay: 4,
                },
                // Aresta interno→folha desenha conforme o token desce o 2º nível.
                {
                  from: 'intR',
                  to: 'leafC',
                  color: C.path,
                  glow: true,
                  packets: { color: C.path, delay: 100, durationInFrames: 46 },
                  delay: 78,
                },
              ]}
            >
              {/* O ATOR id = 42 descendo (rendered no svg, por cima dos nós). */}
              <g opacity={tokenIn}>
                <circle
                  cx={tokenX}
                  cy={tokenY}
                  r={26}
                  fill={`${C.hero}22`}
                  stroke={C.hero}
                  strokeWidth={3}
                  style={{ filter: `drop-shadow(0 0 10px ${C.hero})` }}
                />
                <text
                  x={tokenX}
                  y={tokenY + 8}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={22}
                  fontWeight={800}
                  fill={C.hero}
                >
                  42
                </text>
              </g>
            </AnimatedGraph>

            <CodeBadge
              value={t.scene2.badge}
              color={C.path}
              delay={150}
              fontSize={20}
            />
          </div>
        </SceneLayout>
      </AbsoluteFill>
    </CameraRig>
  );
};
