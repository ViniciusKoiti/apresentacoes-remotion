import { FiHardDrive } from 'react-icons/fi';
import { CodeBadge } from '../../../lib';
import { Beat } from '../components/Beat';
import { SideChip, FlowArrow } from '../components/SideChip';
import { StoragePage } from '../components/StoragePage';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;

/** Slide 2 (estático) — o banco lê o bloco inteiro: I/O → página de 8 KB. */
export const Slide2ReadBlock: React.FC = () => {
  const t = useStrings();
  return (
    <Beat
      headline={t.s2.headline}
      sub={t.s2.sub}
      badge={
        <CodeBadge value={t.s2.badge} color={C.page} delay={12} fontSize={22} />
      }
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <SideChip
          icon={<FiHardDrive />}
          title="I/O"
          mono="8192 bytes"
          accent={C.textSecondary}
          delay={6}
        />
        <FlowArrow delay={10} color={C.page} />
        <StoragePage
          width={300}
          height={460}
          delay={6}
          contentDelay={12}
          pointers={6}
          tuples={5}
        />
      </div>
    </Beat>
  );
};
