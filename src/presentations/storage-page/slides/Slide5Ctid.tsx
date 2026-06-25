import { CodeBadge } from '../../../lib';
import { Beat } from '../components/Beat';
import { StoragePage } from '../components/StoragePage';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;

/** Slide 5 (estático) — o endereço da tupla: ctid = (página, offset). */
export const Slide5Ctid: React.FC = () => {
  const t = useStrings();
  return (
    <Beat
      headline={t.s5.headline}
      sub={t.s5.sub}
      badge={
        <CodeBadge
          value={t.s5.formula}
          color={C.hit}
          delay={14}
          fontSize={24}
        />
      }
    >
      <StoragePage
        width={360}
        height={540}
        delay={6}
        contentDelay={12}
        pointers={5}
        tuples={5}
        highlight={2}
        ctidLabel="ctid (0, 2)"
      />
    </Beat>
  );
};
