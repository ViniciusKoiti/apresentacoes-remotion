/**
 * Demo/preview dos componentes novos (backlog Tier 1) — não publicável.
 * Quatro cenas rotuladas pra comparar no Studio e decidir como cada um entra
 * nos próximos vídeos:
 *
 *   1. TerminalWindow   — digitação + output (série CLI-IA)
 *   2. CodeWalkthrough  — foco dirigido por passos em código (padrão Fireship)
 *   3. CallStack        — recursão empilhando/desempilhando (Cap 3 da série)
 *   4. Peso de aresta   — grafo ponderado do Dijkstra (Cap 7 da série)
 */
import { AbsoluteFill } from 'remotion';
import { SequenceBuilder } from './SequenceBuilder';
import { CaptionText } from './CaptionText';
import { TerminalWindow } from './TerminalWindow';
import { CodeWalkthrough } from './CodeWalkthrough';
import { CallStack } from './CallStack';
import { Hud } from './Hud';
import { AnimatedGraph } from '../graph';
import { SceneBackground } from '../fx';
import { useCountUp } from '../hooks/useCountUp';
import { HUES, palette } from '../theme/palette';

const Frame: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children,
}) => (
  <AbsoluteFill>
    <SceneBackground variant="grid" width={1080} height={1920} />
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 56,
        padding: '160px 70px 220px',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <CaptionText text={title} size="title" delayIn={2} />
      {children}
    </AbsoluteFill>
  </AbsoluteFill>
);

/** 1 — Terminal: o comando da série CLI-IA rodando. */
const SceneTerminal: React.FC = () => (
  <Frame title="1 · TerminalWindow">
    <TerminalWindow
      title="~/meu-projeto"
      width={920}
      lines={[
        { text: 'claude "resuma este repositório"' },
        { text: 'Lendo 42 arquivos…', out: true },
        { text: '✓ 12.480 tokens de entrada', out: true, color: HUES.cyan },
        { text: '✓ resposta em 3,2s', out: true, color: HUES.green },
      ]}
    />
  </Frame>
);

/** 2 — CodeWalkthrough: busca binária com foco por passos. */
const SceneWalkthrough: React.FC = () => (
  <Frame title="2 · CodeWalkthrough">
    <CodeWalkthrough
      fontSize={26}
      code={`def busca(lista, alvo):\n  lo, hi = 0, len(lista) - 1\n  while lo <= hi:\n    mid = (lo + hi) // 2\n    if lista[mid] == alvo:\n      return mid\n    if lista[mid] < alvo:\n      lo = mid + 1\n    else:\n      hi = mid - 1`}
      highlight={[{ token: 'mid', color: HUES.amber }]}
      steps={[
        { at: 45, lines: [2, 2], note: 'dois ponteiros nas bordas' },
        { at: 90, lines: [4, 4], note: 'olha o MEIO', color: HUES.amber },
        {
          at: 135,
          lines: [7, 10],
          note: 'descarta metade a cada passo',
          color: HUES.purple,
        },
      ]}
    />
  </Frame>
);

/** 3 — CallStack: fib(4) empilhando até o caso-base e voltando. */
const SceneCallStack: React.FC = () => {
  const depth = useCountUp(10, 70, 0, 4);
  return (
    <Frame title="3 · CallStack">
      <CallStack
        caption="call stack"
        frames={[
          { label: 'fib(4)', pushAt: 10 },
          { label: 'fib(3)', pushAt: 30 },
          { label: 'fib(2)', pushAt: 50 },
          {
            label: 'fib(1)',
            pushAt: 70,
            base: true,
            popAt: 105,
            returns: '1',
          },
        ]}
      />
      <Hud label="profundidade" value={depth} color={HUES.purple} delay={10} />
    </Frame>
  );
};

/** 4 — Grafo ponderado: as arestas agora carregam o PESO (Dijkstra). */
const SceneWeightedGraph: React.FC = () => (
  <Frame title="4 · peso de aresta (Dijkstra)">
    <AnimatedGraph
      width={900}
      height={760}
      nodes={[
        { id: 'ini', x: 150, y: 380, label: 'INÍCIO', accent: HUES.cyan },
        { id: 'a', x: 460, y: 140, label: 'A' },
        { id: 'b', x: 460, y: 620, label: 'B' },
        { id: 'fim', x: 780, y: 380, label: 'FIM', accent: HUES.green },
      ]}
      edges={[
        { from: 'ini', to: 'a', label: '6', curve: -20 },
        {
          from: 'ini',
          to: 'b',
          label: '2',
          labelColor: HUES.green,
          color: HUES.green,
          glow: true,
          curve: 20,
          packets: true,
        },
        { from: 'a', to: 'fim', label: '1', curve: -20 },
        {
          from: 'b',
          to: 'fim',
          label: '3',
          labelColor: HUES.green,
          color: HUES.green,
          glow: true,
          curve: 20,
          packets: true,
        },
      ]}
    />
    <CaptionText
      text="o caminho barato acende: 2 + 3 < 6 + 1"
      size="body"
      delayIn={50}
      color={palette.textSecondary}
    />
  </Frame>
);

export const NOVOS_COMPONENTES_DEMO_FRAMES = 660; // 4 cenas

export const NovosComponentesDemo: React.FC = () => (
  <SequenceBuilder
    transition="slide"
    scenes={[
      { id: 'terminal', durationSec: 6, component: <SceneTerminal /> },
      { id: 'walkthrough', durationSec: 6, component: <SceneWalkthrough /> },
      { id: 'callstack', durationSec: 5, component: <SceneCallStack /> },
      { id: 'grafo-peso', durationSec: 5, component: <SceneWeightedGraph /> },
    ]}
  />
);
