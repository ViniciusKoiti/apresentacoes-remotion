import { Html5Audio, Sequence, staticFile, interpolate } from 'remotion';

/**
 * Trilha do BTreeIndexVideo — PLACEHOLDER de duas faixas (handoff p/ o
 * sonoplasta). Estrutura travada no roteiro v2 (docs/roteiros/btree-index-d9.md
 * / ROTEIRO.md): faixa de TENSÃO na fase do problema (frames 0–149, dip no riser
 * 130–149) corta para a faixa de DROP no CORTE SECO do frame 150 (virada
 * problema→solução, hook/reframe → descida na árvore).
 *
 * v2 (cortado): a virada desceu de 210 → 150 (a cena 1 encolheu ao fundir
 * hook+reframe). Payoff ~460, CTA ~520. NÃO há mais whooshes internos — todas as
 * transições da v2 são corte seco (nenhuma cena usa `SceneSlide`).
 *
 * Faixas (tom "com calma" pedido pelo dono — mesma linha comedida do
 * `wal-durability`): REUSO da dupla calma da série "banco por dentro"
 * (`wal-durability/{tension,drop}.mp3`), possivelmente transformada. ESCOLHA DO
 * DONO (2026-07-02): tensão-B (wal tension slowed 0.90) + drop-B (wal drop slow
 * 0.92), assentadas em {tension,drop}.mp3.
 *
 * DOWNBEAT: o `startFrom` do drop precisa ser RE-MEDIDO pelo sonoplasta pro novo
 * corte @150 (`scripts/find-downbeat.mjs --fps 30`) — o valor `11` abaixo é o da
 * v1 (corte @210) e provavelmente muda. NÃO é decisão do engenheiro.
 *
 * Áudio é agnóstico de idioma → o mesmo AudioTrack serve pt/en/es. Gated por
 * `music`, mas ligado por padrão (regra 10 — render já com trilha, inclusive Reel).
 */

const DROP_AT = 150; // corte seco problema→solução (fim cena 1 → início cena 2)
const TENSION = 'music/btree-index/tension.mp3';
const DROP = 'music/btree-index/drop.mp3';

export const AudioTrack: React.FC<{ music?: boolean }> = ({ music = true }) => {
  if (!music) return null;
  return (
    <>
      {/* Faixa de tensão — fase do problema (0–149), mergulha no riser. */}
      <Sequence from={0} durationInFrames={DROP_AT}>
        <Html5Audio
          src={staticFile(TENSION)}
          volume={(frame) =>
            interpolate(
              frame,
              [0, 30, DROP_AT - 20, DROP_AT - 1],
              [0, 0.5, 0.5, 0.12],
              { extrapolateRight: 'clamp' },
            )
          }
        />
      </Sequence>

      {/* Faixa de drop — virada/solução (150→fim). startFrom = downbeat medido
          por RMS pelo sonoplasta (re-medir pro corte @150; 11 é da v1). */}
      <Sequence from={DROP_AT}>
        <Html5Audio
          src={staticFile(DROP)}
          startFrom={8}
          volume={(frame) =>
            interpolate(frame, [0, 12, 420, 450], [0.2, 0.55, 0.55, 0], {
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      {/* Riser — sobe nos ~20 frames antes do drop (130→150). */}
      <Sequence from={130} durationInFrames={24}>
        <Html5Audio src={staticFile('sfx/riser.mp3')} volume={0.5} />
      </Sequence>

      {/* Corte seco / impacto do drop no frame 150. */}
      <Sequence from={150} durationInFrames={30}>
        <Html5Audio src={staticFile('sfx/network-break.mp3')} volume={0.4} />
      </Sequence>

      {/* Pops a cada salto da descida (raiz→interno→folha) na cena 2 (150–389). */}
      {[210, 268, 300].map((start) => (
        <Sequence key={`hop-${start}`} from={start} durationInFrames={16}>
          <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.4} />
        </Sequence>
      ))}

      {/* Pop forte — a folha achada (id = 42 acende verde), ~frame 460. */}
      <Sequence from={460} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.55} />
      </Sequence>

      {/* Click — CTA (~frame 520). */}
      <Sequence from={520} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/button-click.mp3')} volume={0.4} />
      </Sequence>
    </>
  );
};
