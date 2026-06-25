import { FiHardDrive } from 'react-icons/fi';
import { CodeBadge, SceneSlide } from '../../../lib';
import { Beat } from '../components/Beat';
import { SideChip, FlowArrow } from '../components/SideChip';
import { StoragePage } from '../components/StoragePage';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;

/**
 * O banco lê o BLOCO inteiro, não a linha: um I/O do disco traz a página de
 * 8 KB cheia de uma vez. Mesmo ator do hook, agora preenchido.
 */
export const Scene2ReadBlock: React.FC = () => {
  const t = useStrings();
  return (
    <SceneSlide enter exitAt={108}>
      <Beat
        headline={t.s2.headline}
        sub={t.s2.sub}
        badge={
          <CodeBadge
            value={t.s2.badge}
            color={C.page}
            delay={40}
            fontSize={22}
          />
        }
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <SideChip
            icon={<FiHardDrive />}
            title="I/O"
            mono="8192 bytes"
            accent={C.textSecondary}
            delay={14}
          />
          <FlowArrow delay={22} color={C.page} />
          <StoragePage
            width={300}
            height={460}
            delay={20}
            contentDelay={30}
            pointers={6}
            tuples={5}
            showSize
          />
        </div>
      </Beat>
    </SceneSlide>
  );
};
