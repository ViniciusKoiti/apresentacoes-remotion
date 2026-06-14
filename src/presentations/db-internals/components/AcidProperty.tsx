import { SceneLayout, useAnimateIn } from '../../../lib';

const FONT =
  'system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif';
const MONO =
  '"SF Mono", "Fira Code", "Cascadia Code", "Courier New", monospace';

const ACID_COLOR = '#38bdf8';

interface Props {
  /** A letra da propriedade (A, C, I, D). */
  letter: string;
  /** Nome da propriedade (Atomicity, Consistency...). */
  name: string;
  /** Uma frase curta, em linguagem simples. */
  definition: string;
}

/**
 * Cena de uma propriedade ACID — versão enxuta: letra grande, nome e uma frase.
 * Sem código, sem consequência: máximo respiro para caber confortável em ~5s.
 */
export const AcidProperty: React.FC<Props> = ({ letter, name, definition }) => {
  const letterIn = useAnimateIn(0, 18, 24);
  const nameIn = useAnimateIn(12, 16, 16);
  const defIn = useAnimateIn(26, 18, 14);

  return (
    <SceneLayout justify="center" style={{ gap: 24 }}>
      <span
        style={{
          ...letterIn.style,
          fontSize: 200,
          fontWeight: 800,
          color: ACID_COLOR,
          fontFamily: MONO,
          lineHeight: 1,
          textShadow: `0 0 60px ${ACID_COLOR}55`,
        }}
      >
        {letter}
      </span>
      <span
        style={{
          ...nameIn.style,
          fontSize: 52,
          fontWeight: 800,
          color: '#f5f7fa',
          fontFamily: FONT,
        }}
      >
        {name}
      </span>
      <span
        style={{
          ...defIn.style,
          fontSize: 30,
          color: '#aab2c0',
          fontFamily: FONT,
          lineHeight: 1.45,
          textAlign: 'center',
          maxWidth: 760,
        }}
      >
        {definition}
      </span>
    </SceneLayout>
  );
};
