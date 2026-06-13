import { Audio, Sequence, staticFile } from 'remotion';

/**
 * Mapa de frames:
 *   Cena 1 (hook)         0–119   pgvector ou Milvus?
 *   Cena 2 (arquitetura)  120–299 extensão vs cluster
 *   Cena 3 (consulta)     300–449 SQL vs API → POPs nos cards
 *   Cena 4 (escala)       450–629 vertical vs horizontal
 *   Cena 5 (trade-off)    630–779 cards → POPs
 *   Cena 6 (conclusão)    780–899 regra de decisão
 *
 * Sem trilha musical por enquanto — quando houver uma confirmada em
 * public/music/pgvector-vs-milvus/main.mp3, adicionar o <Audio>
 * com fade in/out como nas outras apresentações.
 */
export const AudioTrack: React.FC = () => {
  return (
    <>
      {/* ── Whoosh — transição Cena 1 → 2 (arquiteturas entram) ───────── */}
      <Sequence from={116} durationInFrames={30}>
        <Audio src={staticFile('sfx/whoosh.mp3')} volume={0.5} />
      </Sequence>

      {/* ── Pops — cards de consulta SQL e API (frame 300 + 8 / + 28) ─── */}
      <Sequence from={308} durationInFrames={20}>
        <Audio src={staticFile('sfx/card-pop.mp3')} volume={0.55} />
      </Sequence>
      <Sequence from={328} durationInFrames={20}>
        <Audio src={staticFile('sfx/card-pop.mp3')} volume={0.55} />
      </Sequence>

      {/* ── Whoosh — transição Cena 3 → 4 (escala) ────────────────────── */}
      <Sequence from={446} durationInFrames={30}>
        <Audio src={staticFile('sfx/whoosh.mp3')} volume={0.4} />
      </Sequence>

      {/* ── Pops — cards do trade-off (frame 630 + 8 / + 28) ──────────── */}
      <Sequence from={638} durationInFrames={20}>
        <Audio src={staticFile('sfx/card-pop.mp3')} volume={0.55} />
      </Sequence>
      <Sequence from={658} durationInFrames={20}>
        <Audio src={staticFile('sfx/card-pop.mp3')} volume={0.55} />
      </Sequence>
    </>
  );
};
