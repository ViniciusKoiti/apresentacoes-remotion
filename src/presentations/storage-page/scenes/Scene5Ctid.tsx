import { CodeBadge, SceneSlide } from '../../../lib';
import { Beat } from '../components/Beat';
import { StoragePage } from '../components/StoragePage';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;

/**
 * Cada tupla tem um endereço: `ctid = (página, offset)`. A tupla-alvo acende em
 * verde e ganha o badge `ctid (0, 2)`; o item pointer correspondente também.
 */
export const Scene5Ctid: React.FC = () => {
  const t = useStrings();
  return (
    <SceneSlide enter exitAt={138}>
      <Beat
        headline={t.s5.headline}
        sub={t.s5.sub}
        badge={
          <CodeBadge
            value={t.s5.formula}
            color={C.hit}
            delay={60}
            fontSize={24}
          />
        }
      >
        <StoragePage
          width={360}
          height={540}
          delay={6}
          contentDelay={16}
          pointers={5}
          tuples={5}
          highlight={2}
          ctidLabel="ctid (0, 2)"
          showSize
        />
      </Beat>
    </SceneSlide>
  );
};
