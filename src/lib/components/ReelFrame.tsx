/**
 * @reusable — sem dependências de tema ou projeto.
 *
 * Enquadra uma composição existente na área segura de Reels/Stories
 * (9:16 — 1080×1920). A UI do Instagram cobre o topo (ícones de câmera
 * e áudio) e a base (legenda, ações), então o conteúdo fica numa faixa
 * central e as margens recebem só a cor de fundo.
 *
 * O conteúdo é escalado **preservando o aspect ratio** (fit, nunca stretch)
 * e centralizado na faixa segura. Como as composições reutilizadas são
 * `<AbsoluteFill>`, sem isto elas esticariam para preencher a faixa (que é
 * mais alta que o 4:5 de origem) e sairiam distorcidas na vertical.
 *
 * Uso típico: registrar uma segunda <Composition> 1080×1920 reutilizando
 * o mesmo componente do vídeo 4:5, sem tocar nas cenas:
 *
 * @example
 * const MeuVideoReel = () => (
 *   <ReelFrame contentWidth={meta.width} contentHeight={meta.height}>
 *     <MeuVideo />
 *   </ReelFrame>
 * );
 * // Root.tsx: <Composition id="MeuVideoReel" width={1080} height={1920} ... />
 */
import { AbsoluteFill, useVideoConfig } from 'remotion';

interface Props {
  children: React.ReactNode;
  /** Margem superior (zona dos ícones do Reels). Default: 140. */
  top?: number;
  /**
   * Margem inferior (zona de legenda/ações do Reels). Default: 360.
   * O overlay inferior de IG/TikTok come ~340–480px (pesquisa: Meta ~35% da
   * altura; docs/deep-research/melhorias-layout-videos.md, P1). Como o conteúdo
   * tem a largura do frame, a `scale` fica em 1.0 até a base passar de ~430px —
   * então subir de 260→360 tira o CTA da zona coberta sem encolher nada.
   */
  bottom?: number;
  /** Cor de fundo das margens. Default: #111318 (dark). */
  bg?: string;
  /** Largura nativa do conteúdo embrulhado (4:5). Default: 1080. */
  contentWidth?: number;
  /** Altura nativa do conteúdo embrulhado (4:5). Default: 1350. */
  contentHeight?: number;
}

export const ReelFrame: React.FC<Props> = ({
  children,
  top = 140,
  bottom = 360,
  bg = '#111318',
  contentWidth = 1080,
  contentHeight = 1350,
}) => {
  const { width, height } = useVideoConfig();

  // Faixa segura: largura total do frame, altura entre as margens.
  const bandWidth = width;
  const bandHeight = height - top - bottom;

  // Fit preservando proporção — nunca estica; cabe pela dimensão mais apertada.
  const scale = Math.min(bandWidth / contentWidth, bandHeight / contentHeight);

  return (
    <AbsoluteFill style={{ backgroundColor: bg }}>
      <AbsoluteFill
        style={{
          top,
          bottom,
          left: 0,
          right: 0,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: contentWidth,
            height: contentHeight,
            transform: `scale(${scale})`,
            transformOrigin: 'center',
          }}
        >
          {children}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
