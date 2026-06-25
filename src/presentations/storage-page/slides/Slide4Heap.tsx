import { CodeBadge } from '../../../lib';
import { Beat } from '../components/Beat';
import { StoragePage } from '../components/StoragePage';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;

/** Slide 4 (estático) — a página cheia de tuplas; o heap como pilha de páginas. */
export const Slide4Heap: React.FC = () => {
  const t = useStrings();
  return (
    <Beat
      headline={t.s4.headline}
      sub={t.s4.sub}
      badge={
        <CodeBadge
          value={t.s4.badge}
          color={C.tuple}
          delay={14}
          fontSize={20}
        />
      }
    >
      <div style={{ position: 'relative' }}>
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
          contentDelay={12}
          pointers={6}
          tuples={6}
        />
      </div>
    </Beat>
  );
};
