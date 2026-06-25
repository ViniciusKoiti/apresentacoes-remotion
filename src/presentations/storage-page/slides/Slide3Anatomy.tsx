import { CodeBadge } from '../../../lib';
import { Beat } from '../components/Beat';
import { StoragePage } from '../components/StoragePage';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;

/** Slide 3 (estático) — anatomia da página, com rótulos das camadas. */
export const Slide3Anatomy: React.FC = () => {
  const t = useStrings();
  return (
    <Beat
      headline={t.s3.headline}
      sub={t.s3.sub}
      badge={
        <CodeBadge
          value={t.s3.badge}
          color={C.pointer}
          delay={14}
          fontSize={20}
        />
      }
    >
      <StoragePage
        width={360}
        height={560}
        delay={6}
        contentDelay={12}
        pointers={5}
        tuples={3}
        labels={t.s3.label}
      />
    </Beat>
  );
};
