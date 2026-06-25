/**
 * Cena 2 — O(1) vs O(n) (5–10s). A MESMA fila: em cima, acesso direto ao
 * primeiro item (verde, 1 passo); embaixo, varredura item a item (vermelho,
 * contador subindo até n). Dobrou a entrada, dobrou o trabalho.
 */
import { interpolate, useCurrentFrame } from 'remotion';
import {
  CaptionText,
  CodeBadge,
  SceneBackground,
  SceneLayout,
  SceneSlide,
  useCountUp,
} from '../../../lib';
import { theme } from '../theme';
import { InputRow } from '../components/InputRow';

const N = 24;

export const Scene2Access: React.FC = () => {
  const frame = useCurrentFrame();

  // Varredura: pinta de 0 → N entre frames 70 e 140.
  const scanned = Math.round(
    interpolate(frame, [70, 140], [0, N], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );
  const scanSteps = useCountUp(70, 70, 0, N);

  return (
    <SceneSlide enter exitAt={138}>
      <SceneLayout justify="space-between" bg={theme.colors.bg}>
        <SceneBackground variant="grid" bg={theme.colors.bg} />

        {/* O(1) — acesso direto */}
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 20,
            marginTop: 24,
          }}
        >
          <CaptionText
            text="Pegar o 1º item"
            size="body"
            color={theme.colors.textSecondary}
          />
          <InputRow
            count={N}
            highlightIndex={0}
            highlightColor={theme.colors.fast}
            boxSize={52}
            gap={12}
            delay={6}
          />
          <CodeBadge
            value="O(1) — 1 passo, não importa n"
            color={theme.colors.fast}
            delay={24}
            fontSize={26}
          />
        </div>

        {/* O(n) — varredura */}
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 20,
            marginBottom: 24,
          }}
        >
          <CaptionText
            text="Procurar varrendo tudo"
            size="body"
            color={theme.colors.textSecondary}
          />
          <InputRow
            count={N}
            scannedCount={scanned}
            scanColor={theme.colors.scan}
            boxSize={52}
            gap={12}
            delay={6}
          />
          <CodeBadge
            value={`O(n) — ${scanSteps} de ${N} passos`}
            color={theme.colors.scan}
            delay={24}
            fontSize={26}
          />
        </div>
      </SceneLayout>
    </SceneSlide>
  );
};
