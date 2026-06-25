import { FiSearch } from 'react-icons/fi';
import { CodeBadge, SceneSlide } from '../../../lib';
import { Beat } from '../components/Beat';
import { SideChip, FlowArrow } from '../components/SideChip';
import { StoragePage } from '../components/StoragePage';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;

/**
 * Por que importa: o índice guarda só `(página, item)` e salta direto pra
 * tupla certa — 1 página lida, não a tabela toda. Fecha o loop do ator.
 */
export const Scene6Index: React.FC = () => {
  const t = useStrings();
  return (
    <SceneSlide enter exitAt={108}>
      <Beat
        headline={t.s6.headline}
        sub={t.s6.sub}
        badge={
          <CodeBadge
            value={t.s6.badge}
            color={C.page}
            delay={46}
            fontSize={20}
          />
        }
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <SideChip
            icon={<FiSearch />}
            title={t.s6.indexLabel}
            mono="→ (0, 2)"
            accent={C.page}
            delay={14}
          />
          <FlowArrow delay={24} color={C.hit} />
          <StoragePage
            width={300}
            height={460}
            delay={20}
            contentDelay={30}
            pointers={5}
            tuples={5}
            highlight={2}
            showSize
          />
        </div>
      </Beat>
    </SceneSlide>
  );
};
