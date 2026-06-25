/**
 * Demo/preview do kit neon — não publicável, só pra iterar e renderizar stills.
 *
 * Exercita os blocos do look "terminal high-tech": fundo em grade, destaque
 * NeonText com troca de cor na ênfase, cards de marca flutuando, foco dirigido
 * caminhando entre eles e um grafo com arestas em glow + pacotes correndo.
 */
import { AbsoluteFill, Sequence } from 'remotion';
import { SiNetflix, SiPostgresql, SiRedis, SiMongodb } from 'react-icons/si';
import { SceneBackground } from './SceneBackground';
import { FilmGrain } from './FilmGrain';
import { NeonText } from './NeonText';
import { BrandCard } from './BrandCard';
import { FocusGroup, Focusable } from './Focus';
import { CaptionText } from '../components/CaptionText';
import { AnimatedGraph } from '../graph';
import { HUES } from '../theme/palette';

const brands = [
  { id: 'netflix', logo: <SiNetflix />, name: 'Netflix', color: HUES.red },
  { id: 'pg', logo: <SiPostgresql />, name: 'Postgres', color: HUES.cyan },
  { id: 'redis', logo: <SiRedis />, name: 'Redis', color: HUES.amber },
  { id: 'mongo', logo: <SiMongodb />, name: 'MongoDB', color: HUES.green },
];

export const NeonShowcase: React.FC = () => {
  return (
    <AbsoluteFill>
      <SceneBackground variant="grid" accents={[HUES.cyan]} />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 60,
          padding: 60,
        }}
      >
        {/* Destaque protagonista: número gigante que acende e troca de cor. */}
        <NeonText
          text="230.000.000"
          fontSize={104}
          color={HUES.cyan}
          emphasisColor={HUES.pink}
          emphasisAt={36}
        />
        <CaptionText
          text="usuários simultâneos"
          size="body"
          color={HUES.purple}
          neon
          delayIn={10}
        />

        {/* Cards de marca flutuando, com foco dirigido caminhando entre eles. */}
        <FocusGroup
          accent={HUES.cyan}
          schedule={[
            { id: 'netflix', from: 24, to: 60 },
            { id: 'pg', from: 60, to: 96 },
            { id: 'redis', from: 96, to: 132 },
            { id: 'mongo', from: 132, to: 168 },
          ]}
          style={{ display: 'flex', gap: 28 }}
        >
          {brands.map((b, i) => (
            <Focusable id={b.id} key={b.id} radius={22}>
              <BrandCard
                logo={b.logo}
                name={b.name}
                color={b.color}
                delay={i * 5}
                floatSeed={i}
                width={210}
              />
            </Focusable>
          ))}
        </FocusGroup>

        {/* Grafo com arestas em glow + pacotes de luz correndo. */}
        <Sequence from={20}>
          <AnimatedGraph
            width={760}
            height={300}
            nodes={[
              { id: 'a', x: 100, y: 150, label: 'App', accent: HUES.cyan },
              { id: 'b', x: 380, y: 70, label: 'Cache', accent: HUES.amber },
              { id: 'c', x: 380, y: 230, label: 'DB', accent: HUES.green },
              { id: 'd', x: 660, y: 150, label: 'CDN', accent: HUES.purple },
            ]}
            edges={[
              {
                from: 'a',
                to: 'b',
                glow: true,
                packets: { color: HUES.amber },
              },
              {
                from: 'a',
                to: 'c',
                glow: true,
                packets: { color: HUES.green },
              },
              { from: 'b', to: 'd', glow: true, curve: 20 },
              { from: 'c', to: 'd', glow: true, curve: -20 },
            ]}
          />
        </Sequence>
      </AbsoluteFill>

      <FilmGrain />
    </AbsoluteFill>
  );
};
