/**
 * @reusable — sem dependências de tema ou projeto.
 * Funciona em qualquer composição Remotion.
 *
 * Layout padrão de cena: título animado no topo + área de conteúdo no centro.
 * Todos os valores de cor e fonte têm defaults dark, mas são 100% sobrescrevíveis.
 *
 * Para adaptar a outro tema, passe as props: `bg`, `titleColor`, `subColor`, `font`.
 */
import { AbsoluteFill } from 'remotion';
import { useAnimateIn } from '../hooks/useAnimateIn';

const FONT_DEFAULT =
  'system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif';

interface Props {
  /** Título principal da cena — animado com fade-in + slide-up. */
  title: string;
  /** Subtítulo opcional — animado com leve delay após o título. */
  sub?: string;
  /** Frame em que o título começa a aparecer. Default: 0. */
  titleDelay?: number;
  /** Conteúdo visual centralizado abaixo do título. */
  children?: React.ReactNode;
  /** Cor de fundo. Default: #111318 (dark). */
  bg?: string;
  /** Padding interno. Default: '72px 64px'. */
  padding?: string;
  /** Cor do título. Default: #f5f7fa. */
  titleColor?: string;
  /** Cor do subtítulo. Default: #aab2c0. */
  subColor?: string;
  /** Tamanho do título em px. Default: 52. */
  titleSize?: number;
  /** Alinhamento do texto. Default: 'center'. */
  align?: 'center' | 'left';
  /** Família de fonte. Default: system-ui stack. */
  font?: string;
}

/**
 * Template completo de cena para vídeos técnicos.
 *
 * Resolve o padrão repetitivo de todo vídeo Remotion:
 * título animado no topo + área de conteúdo flexível no centro.
 *
 * @example — uso mínimo
 * <VideoScene title="Como funciona o cache?">
 *   <MeuDiagrama />
 * </VideoScene>
 *
 * @example — tema claro customizado
 * <VideoScene
 *   title="Introdução"
 *   sub="Um overview de 30 segundos"
 *   bg="#ffffff"
 *   titleColor="#1a1a2e"
 *   subColor="#666"
 *   font='"Inter", sans-serif'
 *   titleSize={64}
 * >
 *   <MeuConteudo />
 * </VideoScene>
 */
export const VideoScene: React.FC<Props> = ({
  title,
  sub,
  titleDelay = 0,
  children,
  bg = '#111318',
  padding = '72px 64px',
  titleColor = '#f5f7fa',
  subColor = '#aab2c0',
  titleSize = 52,
  align = 'center',
  font = FONT_DEFAULT,
}) => {
  const titleAnim = useAnimateIn(titleDelay);
  const subAnim = useAnimateIn(titleDelay + 12, 18);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bg,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding,
        fontFamily: font,
        boxSizing: 'border-box',
      }}
    >
      <div style={{ width: '100%', maxWidth: 920, marginTop: 40 }}>
        <p
          style={{
            margin: 0,
            fontSize: titleSize,
            fontWeight: 700,
            color: titleColor,
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
            textAlign: align,
            ...titleAnim.style,
          }}
        >
          {title}
        </p>
        {sub && (
          <p
            style={{
              margin: '20px 0 0',
              fontSize: 32,
              fontWeight: 400,
              color: subColor,
              lineHeight: 1.5,
              textAlign: align,
              ...subAnim.style,
            }}
          >
            {sub}
          </p>
        )}
      </div>

      {children && (
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
          }}
        >
          {children}
        </div>
      )}
    </AbsoluteFill>
  );
};
