/**
 * @reusable — sem dependências de tema ou projeto.
 *
 * Enquadra uma composição existente na área segura de Reels/Stories
 * (9:16 — 1080×1920). A UI do Instagram cobre o topo (ícones de câmera
 * e áudio) e a base (legenda, ações), então o conteúdo fica numa faixa
 * central e as margens recebem só a cor de fundo.
 *
 * Uso típico: registrar uma segunda <Composition> 1080×1920 reutilizando
 * o mesmo componente do vídeo 4:5, sem tocar nas cenas:
 *
 * @example
 * const MeuVideoReel = () => (
 *   <ReelFrame>
 *     <MeuVideo />
 *   </ReelFrame>
 * );
 * // Root.tsx: <Composition id="MeuVideoReel" width={1080} height={1920} ... />
 */
import { AbsoluteFill } from 'remotion';

interface Props {
  children: React.ReactNode;
  /** Margem superior (zona dos ícones do Reels). Default: 140. */
  top?: number;
  /** Margem inferior (zona de legenda/ações do Reels). Default: 260. */
  bottom?: number;
  /** Cor de fundo das margens. Default: #111318 (dark). */
  bg?: string;
}

export const ReelFrame: React.FC<Props> = ({
  children,
  top = 140,
  bottom = 260,
  bg = '#111318',
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: bg }}>
      <div
        style={{
          position: 'absolute',
          top,
          bottom,
          left: 0,
          right: 0,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
