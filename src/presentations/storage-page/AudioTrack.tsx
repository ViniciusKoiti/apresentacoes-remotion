import { Html5Audio, Sequence, staticFile, interpolate } from 'remotion';

/**
 * Trilha do StoragePageVideo — REUSO da faixa calma da série "banco por dentro"
 * (`db-internals/main.mp3`), aqui na variante *slowed* (`storage-page/main.mp3`,
 * mais lenta/grave) para soar distinta do vídeo de ACID. Faixa única (vídeo
 * didático/calmo, sem virada problema→solução forte) com fade in/out + SFX
 * casando com os eventos visuais. Áudio é agnóstico de idioma → serve pt/en/es.
 *
 * Mapa de cenas (30fps): hook 0–119 · read 120–239 · anatomy 240–389 ·
 * heap 390–509 · ctid 510–659 · index 660–779 · cta 780–899.
 *
 * Gated por `music` para casar com a assinatura das outras composições — mas,
 * por padrão, o vídeo renderiza JÁ COM a trilha (inclusive a variante Reel).
 */
const SCENE_STARTS = [120, 240, 390, 510, 660, 780];

export const AudioTrack: React.FC<{ music?: boolean }> = ({ music = true }) => {
  if (!music) return null;
  return (
    <>
      <Html5Audio
        src={staticFile('music/storage-page/main.mp3')}
        startFrom={900}
        volume={(frame) =>
          interpolate(frame, [0, 30, 840, 900], [0, 0.5, 0.5, 0], {
            extrapolateRight: 'clamp',
          })
        }
      />

      {/* Whoosh em cada push de cena (SceneSlide) */}
      {SCENE_STARTS.map((start) => (
        <Sequence
          key={`whoosh-${start}`}
          from={start - 3}
          durationInFrames={30}
        >
          <Html5Audio src={staticFile('sfx/whoosh.mp3')} volume={0.3} />
        </Sequence>
      ))}

      {/* Pop — a página vazia entra no hook (Scene1: pageIn ~frame 46) */}
      <Sequence from={46} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.4} />
      </Sequence>

      {/* Pop — a tupla acende em verde (ctid, conteúdo ~frame 526) */}
      <Sequence from={526} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.45} />
      </Sequence>

      {/* Click — CTA (frame 780) */}
      <Sequence from={780} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/button-click.mp3')} volume={0.4} />
      </Sequence>
    </>
  );
};
