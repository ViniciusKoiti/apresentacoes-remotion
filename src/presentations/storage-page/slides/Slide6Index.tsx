import { FiSearch } from 'react-icons/fi';
import { CodeBadge } from '../../../lib';
import { Beat } from '../components/Beat';
import { SideChip, FlowArrow } from '../components/SideChip';
import { StoragePage } from '../components/StoragePage';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;

/** Slide 6 (estático) — o índice guarda só (página, item) e salta pra tupla. */
export const Slide6Index: React.FC = () => {
  const t = useStrings();
  return (
    <Beat
      headline={t.s6.headline}
      sub={t.s6.sub}
      badge={
        <CodeBadge value={t.s6.badge} color={C.page} delay={14} fontSize={20} />
      }
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <SideChip
          icon={<FiSearch />}
          title={t.s6.indexLabel}
          mono="→ (0, 2)"
          accent={C.page}
          delay={6}
        />
        <FlowArrow delay={10} color={C.hit} />
        <StoragePage
          width={300}
          height={460}
          delay={6}
          contentDelay={12}
          pointers={5}
          tuples={5}
          highlight={2}
        />
      </div>
    </Beat>
  );
};
