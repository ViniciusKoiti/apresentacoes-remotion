import { Html5Audio, Sequence, staticFile, interpolate } from 'remotion';

interface Props {
  /** Inclui as trilhas de fundo. Default: true — renderiza já com a trilha
   *  embutida, inclusive no Reel (regra 10). */
  music?: boolean;
}

/**
 * >>> NOTA PRO SONOPLASTA (mudança estrutural — revisar): as 3 cenas do meio
 * (RLE + Huffman + payoff) foram FUNDIDAS numa só "comparação lado a lado"
 * (cena 2, frames 120–779). Consequências no áudio:
 *   - REMOVIDOS os DOIS whooshes de troca de cena interna (antes ~316 e ~556) —
 *     não há mais push interno; é cena única.
 *   - PRESERVADOS: tensão 0–120, drop @120 (startFrom=0), riser 100–120,
 *     network-break @120, e os pops do count-up do BarChart @606/622/638.
 *   - REALINHADOS aos novos frames de animação (colunas rodam em paralelo):
 *       pops dos merges RLE  : 156/174/192 → 190/230/270
 *       ticks das fusões da árvore: 362/402 → 300/370
 *     (a tarefa autoriza mover esses; sem evento visual = remover.)
 *   - click do CTA mantido (cena CTA 780–899 inalterada).
 *
 * Mapa de frames atualizado (30s = 900 frames, 30fps):
 *   Cena 1 (hook)      0–119   dado cru "gordo" → 80 bits (10 letras × 8)
 *   Cena 2 (compare)   120–779 RLE | Huffman em paralelo + BarChart (payoff)
 *   Cena 3 (CTA)       780–899 pergunta + fade pro loop
 *
 * Estratégia de música — DUAS faixas (problema → solução), diretrizes 8–10.
 * REUSO (ordem de preferência): par "Cipher" + "Voxel Revolution" (Kevin
 * MacLeod, CC-BY 4.0 — creditar na descrição do post), o mesmo de
 * vector-db-performance. Combina com tema de algoritmos: pulso tenso sob o
 * problema, drop eletrônico triunfante na virada para a compressão.
 *
 *   tension.mp3 ("Cipher") — frames 0–120, startFrom=240.
 *     Pulso quieto/tenso da faixa como cama sob o hook. Mergulha (dip) nos
 *     ~20 frames finais (100–120) sob o riser, abrindo espaço pro drop.
 *
 *   drop.mp3 ("Voxel Revolution") — frame 120, startFrom=0.
 *     A faixa ABRE num hit forte (downbeat medido por RMS: 0.03s ≈ frame 1,
 *     ≥80% do pico). Com startFrom=0 esse hit cai EXATAMENTE no corte seco
 *     do frame 120 (virada hook→RLE = tempo forte). Cobre 120–900 (26s) como
 *     cama energética sustentada.
 *
 * Mixagem (RMS por seção, alvo ≈ −17 dBFS nas regiões só-música):
 *   tension: vol 1.0 (cama), mergulho 0.12 no pré-drop.
 *   drop: vol 0.7 ≈ −17 dBFS; dip ~3 dB (→0.55) sob as janelas de SFX
 *   (pops do RLE, ticks da árvore, pops do count-up); fade a 0 no loop.
 *
 * Downbeat documentado:
 *   - frame da virada (corte seco): 120
 *   - drop startFrom: 0  (downbeat da faixa em 0.03s / frame 1, RMS 25ms)
 */
export const AudioTrack: React.FC<Props> = ({ music = true }) => {
  return (
    <>
      {/* ── Faixa 1: tensão (problema) — corta no drop @120 ─────────────── */}
      {music && (
        <Sequence from={0} durationInFrames={120}>
          <Html5Audio
            src={staticFile('music/vector-db-performance/tension.mp3')}
            startFrom={240}
            volume={(f) =>
              interpolate(f, [0, 10, 100, 119], [0, 1.0, 1.0, 0.12], {
                extrapolateRight: 'clamp',
              })
            }
          />
        </Sequence>
      )}

      {/* ── Faixa 2: drop (solução) — hit no tempo forte, frame 120 ─────── */}
      {music && (
        <Sequence from={120}>
          <Html5Audio
            src={staticFile('music/vector-db-performance/drop.mp3')}
            startFrom={0}
            volume={(f) =>
              // f é relativo ao frame 120 (composição = 120 + f).
              interpolate(
                f,
                [0, 30, 80, 190, 295, 430, 525, 695, 715, 768, 780],
                [0.7, 0.55, 0.7, 0.55, 0.7, 0.55, 0.7, 0.6, 0.7, 0.7, 0],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
              )
            }
          />
        </Sequence>
      )}

      {/* ── Riser — 20 frames subindo até o drop no 120 ────────────────── */}
      <Sequence from={100} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/riser.mp3')} volume={0.65} />
      </Sequence>

      {/* ── Impacto seco no corte da virada (hook → RLE) ───────────────── */}
      <Sequence from={120} durationInFrames={18}>
        <Html5Audio src={staticFile('sfx/network-break.mp3')} volume={0.32} />
      </Sequence>

      {/* ── Pops — corridas colapsando no RLE (realinhado: 190/230/270) ── */}
      {[190, 230, 270].map((from) => (
        <Sequence key={from} from={from} durationInFrames={16}>
          <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.5} />
        </Sequence>
      ))}

      {/* ── Ticks — fusões da árvore Huffman (realinhado: 300 C+B→n1,
           370 A+n1→raiz). Whooshes de troca de cena interna REMOVIDOS. ──── */}
      {[300, 370].map((from) => (
        <Sequence key={from} from={from} durationInFrames={12}>
          <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.4} />
        </Sequence>
      ))}

      {/* ── Pops — count-up das barras do payoff (~606/622/638) ────────── */}
      {[606, 622, 638].map((from) => (
        <Sequence key={from} from={from} durationInFrames={16}>
          <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.55} />
        </Sequence>
      ))}

      {/* ── Click — CTA (~820) ─────────────────────────────────────────── */}
      <Sequence from={820} durationInFrames={16}>
        <Html5Audio src={staticFile('sfx/button-click.mp3')} volume={0.5} />
      </Sequence>
    </>
  );
};
