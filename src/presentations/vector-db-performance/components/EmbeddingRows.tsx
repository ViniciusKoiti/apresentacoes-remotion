/**
 * Três itens virando embeddings. A primeira linha é a QUERY do usuário
 * (ciano — é a protagonista que atravessa o vídeo até o grafo HNSW);
 * a segunda é semanticamente próxima (roxo, vetor numericamente
 * parecido); a terceira é distante (cinza). É a intuição central:
 * distância = significado.
 */
import { CodeBadge, useStagger, useAnimateIn } from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

type Item = { text: string; vector: string; accent: string; tag?: string };

// Vetores e cores são fixos; o texto vem do dicionário (protagonista da
// narrativa: query ciano + vizinho roxo + distante cinza).
const VECTORS = [
  '[ 0.82, -0.41, 0.20, … ]',
  '[ 0.79, -0.38, 0.24, … ]',
  '[-0.55, 0.91, -0.67, … ]',
];

const Row: React.FC<{
  text: string;
  vector: string;
  accent: string;
  tag?: string;
  delay: number;
}> = ({ text, vector, accent, tag, delay }) => {
  const anim = useAnimateIn(delay, 18);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 28,
        width: '100%',
        justifyContent: 'space-between',
        ...anim.style,
      }}
    >
      <div style={{ position: 'relative' }}>
        <div
          style={{
            padding: '18px 26px',
            borderRadius: 14,
            backgroundColor: theme.colors.card,
            border: `1.5px solid ${tag ? accent : theme.colors.cardBorder}`,
            boxShadow: tag ? `0 0 28px ${accent}33` : undefined,
            fontSize: 28,
            fontWeight: 600,
            color: theme.colors.textPrimary,
            whiteSpace: 'nowrap',
          }}
        >
          {text}
        </div>
        {tag && (
          <span
            style={{
              position: 'absolute',
              top: -14,
              left: 18,
              padding: '2px 10px',
              borderRadius: 6,
              backgroundColor: accent,
              color: theme.colors.bg,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: '0.02em',
            }}
          >
            {tag}
          </span>
        )}
      </div>
      <span style={{ color: accent, fontSize: 30, fontWeight: 700 }}>→</span>
      <CodeBadge
        value={vector}
        color={accent}
        delay={delay + 8}
        fontSize={22}
      />
    </div>
  );
};

export const EmbeddingRows: React.FC = () => {
  const t = useStrings();
  const items: Item[] = [
    {
      text: t.terms.query,
      vector: VECTORS[0],
      accent: theme.colors.query,
      tag: t.terms.yourSearch,
    },
    { text: t.terms.neighbor, vector: VECTORS[1], accent: theme.colors.vector },
    {
      text: t.terms.distant,
      vector: VECTORS[2],
      accent: theme.colors.textSecondary,
    },
  ];
  const delays = useStagger(items.length, 14, 10);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 36,
        width: '100%',
        maxWidth: 880,
      }}
    >
      {items.map((item, i) => (
        <Row key={item.text} {...item} delay={delays[i]} />
      ))}
    </div>
  );
};
