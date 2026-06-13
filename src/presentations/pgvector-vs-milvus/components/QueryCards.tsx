/**
 * A consulta revela a filosofia: no pgvector a busca vetorial é uma
 * cláusula SQL convivendo com WHERE/JOIN; no Milvus é uma API dedicada
 * com filtro escalar próprio.
 */
import { AnimatedCard } from '../../../lib';
import { theme } from '../theme';

const PG_SQL = `SELECT *
FROM produtos
WHERE loja_id = 42
ORDER BY embedding <=> $1
LIMIT 10;`;

const MILVUS_API = `client.search(
  "produtos",
  data=[query],
  filter="loja_id == 42",
  limit=10,
)`;

const CodeCard: React.FC<{
  delay: number;
  accent: string;
  title: string;
  code: string;
  footer: string;
}> = ({ delay, accent, title, code, footer }) => (
  <AnimatedCard delay={delay} accentColor={accent} width={440}>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <span
        style={{
          fontSize: 26,
          fontWeight: 800,
          color: accent,
          fontFamily: theme.mono,
        }}
      >
        {title}
      </span>
      <pre
        style={{
          margin: 0,
          padding: '20px 22px',
          borderRadius: 12,
          backgroundColor: '#10141d',
          border: `1px solid ${theme.colors.cardBorder}`,
          fontFamily: theme.mono,
          fontSize: 20,
          lineHeight: 1.55,
          color: theme.colors.textPrimary,
          whiteSpace: 'pre',
        }}
      >
        {code}
      </pre>
      <span
        style={{
          fontSize: 20,
          fontWeight: 500,
          color: theme.colors.textSecondary,
          lineHeight: 1.4,
        }}
      >
        {footer}
      </span>
    </div>
  </AnimatedCard>
);

export const QueryCards: React.FC = () => (
  <div style={{ display: 'flex', gap: 32, alignItems: 'stretch' }}>
    <CodeCard
      delay={8}
      accent={theme.colors.pg}
      title="pgvector"
      code={PG_SQL}
      footer="SQL puro — JOINs, transações e vetores na mesma query"
    />
    <CodeCard
      delay={28}
      accent={theme.colors.milvus}
      title="Milvus"
      code={MILVUS_API}
      footer="API dedicada — filtro escalar próprio, sem JOIN relacional"
    />
  </div>
);
