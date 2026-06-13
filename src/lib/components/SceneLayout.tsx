import { AbsoluteFill } from 'remotion';

const FONT_DEFAULT =
  'system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif';

interface Props {
  children: React.ReactNode;
  /** Alinhamento vertical dos filhos. Default: 'center'. */
  justify?: 'center' | 'flex-start' | 'flex-end' | 'space-between';
  /** Cor de fundo. Default: #111318 (dark). */
  bg?: string;
  /** Família de fonte. Default: system-ui stack. */
  font?: string;
  /** Padding interno. Default: '72px 64px'. */
  padding?: string;
  style?: React.CSSProperties;
}

/**
 * Wrapper mínimo de cena — AbsoluteFill com padding e flexbox vertical.
 *
 * Diferença em relação a <VideoScene>: não força título animado no topo.
 * Use quando o layout da cena é 100% custom e você só quer o container.
 *
 * @example
 * <SceneLayout justify="space-between">
 *   <MeuHeader />
 *   <MeuDiagrama />
 * </SceneLayout>
 *
 * @example — tema claro
 * <SceneLayout bg="#ffffff" font='"Inter", sans-serif'>
 *   <Conteudo />
 * </SceneLayout>
 */
export const SceneLayout: React.FC<Props> = ({
  children,
  justify = 'center',
  bg = '#111318',
  font = FONT_DEFAULT,
  padding = '72px 64px',
  style,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: bg,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: justify,
        alignItems: 'center',
        padding,
        fontFamily: font,
        ...style,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
