/**
 * Cena 1 — A entrada `n` (0–5s). A fila de caixas cresce 8 → 64; selo
 * "n = tamanho da entrada". Apresenta o ator que atravessa o B-roll.
 */
import { interpolate, useCurrentFrame } from 'remotion';
import {
  CaptionText,
  CodeBadge,
  SceneBackground,
  SceneLayout,
  SceneSlide,
} from '../../../lib';
import { theme } from '../theme';
import { InputRow } from '../components/InputRow';

export const Scene1Entry: React.FC = () => {
  const frame = useCurrentFrame();

  // n cresce de 8 → 64 entre os frames 24 e 110 (degraus).
  const count = Math.round(
    interpolate(frame, [24, 110], [8, 64], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );

  return (
    <SceneSlide exitAt={138}>
      <SceneLayout justify="space-between" bg={theme.colors.bg}>
        <SceneBackground variant="grid" bg={theme.colors.bg} />

        <div style={{ position: 'relative', zIndex: 1, marginTop: 40 }}>
          <CaptionText
            text="Big O mede como o custo cresce"
            sub="quando a entrada cresce"
            size="title"
            color={theme.colors.textPrimary}
            neon={0.4}
          />
        </div>

        <div
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 32,
          }}
        >
          <InputRow count={count} delay={24} color={theme.colors.n} />
          <CodeBadge
            value={`n = ${count}`}
            color={theme.colors.n}
            delay={28}
            fontSize={28}
          />
        </div>

        <div style={{ position: 'relative', zIndex: 1, marginBottom: 40 }}>
          <CodeBadge
            value="n = tamanho da entrada"
            color={theme.colors.accent}
            delay={70}
            fontSize={24}
          />
        </div>
      </SceneLayout>
    </SceneSlide>
  );
};
