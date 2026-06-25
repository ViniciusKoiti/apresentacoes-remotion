import { CodeBadge, SceneSlide } from '../../../lib';
import { Beat } from '../components/Beat';
import { StoragePage } from '../components/StoragePage';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;

/**
 * O protagonista no auge: a página aberta em camadas — page header, array de
 * item pointers descendo, espaço livre no meio e tuplas subindo. Os rótulos de
 * anatomia (i18n) aparecem ao lado de cada camada.
 */
export const Scene3Anatomy: React.FC = () => {
  const t = useStrings();
  return (
    <SceneSlide enter exitAt={138}>
      <Beat
        headline={t.s3.headline}
        sub={t.s3.sub}
        badge={
          <CodeBadge
            value={t.s3.badge}
            color={C.pointer}
            delay={70}
            fontSize={20}
          />
        }
      >
        <StoragePage
          width={360}
          height={560}
          delay={6}
          contentDelay={18}
          pointers={5}
          tuples={3}
          labels={t.s3.label}
          showSize
        />
      </Beat>
    </SceneSlide>
  );
};
