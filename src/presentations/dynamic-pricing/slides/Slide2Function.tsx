import { FiDollarSign } from 'react-icons/fi';
import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  CodeBadge,
  HeroToken,
} from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;

/**
 * Slide 2 (estático) — TESE pro dev: preço não é uma coluna GRAVADA numa tabela;
 * é a SAÍDA de uma função que roda a cada request. A célula `preço` da tabela é
 * riscada (vermelho) → vira uma caixa-função roxa `f()` que EMITE o token âmbar.
 * Reenquadra: preço = computado, não armazenado. Badge mono `preço = f(sinais)`.
 */
export const Slide2Function: React.FC = () => {
  const t = useStrings();

  const rows = [
    ['A1', '350'],
    ['A2', '620'],
    ['A3', '890'],
  ];

  return (
    <SceneLayout bg="transparent" justify="center">
      <SceneBackground variant="grid" accents={[C.indigo]} />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 40,
        }}
      >
        <CaptionText
          text={t.carousel.c2.title}
          size="title"
          delayIn={2}
          fitWidth={980}
          color={C.textPrimary}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
          {/* Tabela com a coluna `preço` riscada — NÃO é gravado */}
          <div
            style={{
              borderRadius: 16,
              overflow: 'hidden',
              border: `1.5px solid ${C.textSecondary}33`,
              fontFamily: theme.mono,
            }}
          >
            <div
              style={{
                display: 'flex',
                background: `${C.demand}1f`,
                color: C.demand,
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              <span style={{ width: 120, padding: '12px 18px' }}>seat</span>
              <span
                style={{
                  width: 130,
                  padding: '12px 18px',
                  textDecoration: 'line-through',
                }}
              >
                price
              </span>
            </div>
            {rows.map((r, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  background: C.card,
                  color: C.textSecondary,
                  fontSize: 24,
                }}
              >
                <span style={{ width: 120, padding: '12px 18px' }}>{r[0]}</span>
                <span
                  style={{
                    width: 130,
                    padding: '12px 18px',
                    color: C.demand,
                    textDecoration: 'line-through',
                    opacity: 0.8,
                  }}
                >
                  {r[1]}
                </span>
              </div>
            ))}
          </div>

          <span style={{ fontSize: 44, color: C.indigo }}>→</span>

          {/* Caixa-função roxa f() que emite o token */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14,
              padding: '28px 36px',
              borderRadius: 22,
              background: C.card,
              border: `2px solid ${C.indigo}`,
              boxShadow: `0 0 26px ${C.indigo}55`,
            }}
          >
            <span
              style={{
                fontFamily: theme.mono,
                fontSize: 52,
                fontWeight: 800,
                color: C.indigo,
                textShadow: `0 0 16px ${C.indigo}88`,
              }}
            >
              f()
            </span>
            <span style={{ fontSize: 30, color: C.indigo }}>↓</span>
            <HeroToken size={84} glyph={<FiDollarSign />} delay={8} />
          </div>
        </div>

        <CodeBadge
          value="preço = f(sinais)"
          color={C.hero}
          fontSize={28}
          delay={10}
        />

        <CaptionText
          text={t.carousel.c2.sub}
          size="body"
          delayIn={14}
          fitWidth={980}
          color={C.textSecondary}
        />
      </div>
    </SceneLayout>
  );
};
