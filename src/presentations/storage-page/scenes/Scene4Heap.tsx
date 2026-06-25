import { CodeBadge, SceneSlide } from '../../../lib';
import { Beat } from '../components/Beat';
import { StoragePage } from '../components/StoragePage';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;

/**
 * A página enche de tuplas (suas linhas gravadas) e o espaço livre quase fecha.
 * Páginas-fantasma atrás sugerem o heap: a pilha de páginas da tabela.
 */
export const Scene4Heap: React.FC = () => {
  const t = useStrings();
  return (
    <SceneSlide enter exitAt={108}>
      <Beat
        headline={t.s4.headline}
        sub={t.s4.sub}
        badge={
          <CodeBadge
            value={t.s4.badge}
            color={C.tuple}
            delay={50}
            fontSize={20}
          />
        }
      >
        <div style={{ position: 'relative' }}>
          {/* pilha do heap — páginas atrás */}
          {[2, 1].map((d) => (
            <div
              key={d}
              style={{
                position: 'absolute',
                inset: 0,
                transform: `translate(${d * 16}px, ${d * 16}px)`,
                borderRadius: 16,
                background: C.card,
                border: `2px solid ${C.page}3a`,
                zIndex: -d,
              }}
            />
          ))}
          <StoragePage
            width={340}
            height={540}
            delay={6}
            contentDelay={16}
            pointers={6}
            tuples={6}
            showSize
          />
        </div>
      </Beat>
    </SceneSlide>
  );
};
