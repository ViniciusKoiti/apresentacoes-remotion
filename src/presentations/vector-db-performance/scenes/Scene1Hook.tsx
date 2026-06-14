import {
  SceneLayout,
  CaptionText,
  CodeBadge,
  StampMark,
  SceneSlide,
} from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const STAMP_AT = 10;

/**
 * Hook invertido: a dor concreta primeiro — a query já está na tela no
 * frame 0 e o carimbo ✗ bate no primeiro meio segundo. A promessa
 * ("buscar por significado") vem depois, como pergunta.
 */
export const Scene1Hook: React.FC = () => {
  const t = useStrings();

  return (
    <SceneSlide exitAt={82}>
      <SceneLayout justify="center">
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 48,
          }}
        >
          <StampMark at={STAMP_AT} color={theme.colors.danger}>
            <CodeBadge
              value={t.scene1.like}
              color={theme.colors.slow}
              delay={0}
              fontSize={30}
            />
          </StampMark>
          <CaptionText
            text={t.scene1.notFound}
            size="body"
            delayIn={STAMP_AT + 4}
            color={theme.colors.textSecondary}
          />
          <CaptionText
            text={t.scene1.question}
            size="headline"
            delayIn={40}
            fitWidth={920}
          />
        </div>
      </SceneLayout>
    </SceneSlide>
  );
};
