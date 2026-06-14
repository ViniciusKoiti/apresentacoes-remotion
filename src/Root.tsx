import { Composition } from 'remotion';
import { ReelFrame } from './lib';
import { ExemploPresentation, exemploMeta } from './presentations/exemplo';
import {
  CapDatabaseChoiceVideo,
  capDatabaseChoiceMeta,
} from './presentations/cap-database-choice';
import {
  CheckoutCapVideo,
  checkoutCapMeta,
} from './presentations/checkout-cap';
import {
  DbInternalsVideo,
  dbInternalsMeta,
} from './presentations/db-internals';
import {
  CompareDistributed,
  ComparePartition,
  CompareDivergent,
} from './presentations/graph-compare/Composition';
import {
  VectorDbPerformanceVideo,
  vectorDbPerformanceMeta,
} from './presentations/vector-db-performance';
import {
  PgvectorVsMilvusVideo,
  pgvectorVsMilvusMeta,
} from './presentations/pgvector-vs-milvus';
import {
  AlgoritmoGeneticoVideo,
  algoritmoGeneticoMeta,
} from './presentations/algoritmo-genetico';
import { NeighborSearchDemo } from './lib/nearest/NeighborSearchDemo';
import { FxShowcase } from './lib/fx/FxShowcase';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id={exemploMeta.id}
        component={ExemploPresentation}
        durationInFrames={exemploMeta.durationInFrames}
        fps={exemploMeta.fps}
        width={exemploMeta.width}
        height={exemploMeta.height}
      />

      <Composition
        id={capDatabaseChoiceMeta.id}
        component={CapDatabaseChoiceVideo}
        durationInFrames={capDatabaseChoiceMeta.durationInFrames}
        fps={capDatabaseChoiceMeta.fps}
        width={capDatabaseChoiceMeta.width}
        height={capDatabaseChoiceMeta.height}
      />

      <Composition
        id={checkoutCapMeta.id}
        component={CheckoutCapVideo}
        durationInFrames={checkoutCapMeta.durationInFrames}
        fps={checkoutCapMeta.fps}
        width={checkoutCapMeta.width}
        height={checkoutCapMeta.height}
      />
      <Composition
        id={dbInternalsMeta.id}
        component={DbInternalsVideo}
        durationInFrames={dbInternalsMeta.durationInFrames}
        fps={dbInternalsMeta.fps}
        width={dbInternalsMeta.width}
        height={dbInternalsMeta.height}
      />
      <Composition
        id={vectorDbPerformanceMeta.id}
        component={VectorDbPerformanceVideo}
        durationInFrames={vectorDbPerformanceMeta.durationInFrames}
        fps={vectorDbPerformanceMeta.fps}
        width={vectorDbPerformanceMeta.width}
        height={vectorDbPerformanceMeta.height}
      />
      <Composition
        id={pgvectorVsMilvusMeta.id}
        component={PgvectorVsMilvusVideo}
        durationInFrames={pgvectorVsMilvusMeta.durationInFrames}
        fps={pgvectorVsMilvusMeta.fps}
        width={pgvectorVsMilvusMeta.width}
        height={pgvectorVsMilvusMeta.height}
      />
      <Composition
        id={algoritmoGeneticoMeta.id}
        component={AlgoritmoGeneticoVideo}
        durationInFrames={algoritmoGeneticoMeta.durationInFrames}
        fps={algoritmoGeneticoMeta.fps}
        width={algoritmoGeneticoMeta.width}
        height={algoritmoGeneticoMeta.height}
      />

      {/* ── Variantes Reels/Stories (9:16) — mesmas cenas, área segura central ── */}
      {(
        [
          { meta: capDatabaseChoiceMeta, component: CapDatabaseChoiceVideo },
          { meta: checkoutCapMeta, component: CheckoutCapVideo },
          { meta: dbInternalsMeta, component: DbInternalsVideo },
          {
            meta: vectorDbPerformanceMeta,
            // Reel sem trilha embutida — música entra pela biblioteca do
            // Instagram na hora de postar (ver CLAUDE.md, "Formatos")
            component: () => <VectorDbPerformanceVideo music={false} />,
          },
          {
            meta: pgvectorVsMilvusMeta,
            component: () => <PgvectorVsMilvusVideo music={false} />,
          },
          { meta: algoritmoGeneticoMeta, component: AlgoritmoGeneticoVideo },
        ] as const
      ).map(({ meta, component: Video }) => (
        <Composition
          key={`${meta.id}Reel`}
          id={`${meta.id}Reel`}
          component={() => (
            <ReelFrame>
              <Video />
            </ReelFrame>
          )}
          durationInFrames={meta.durationInFrames}
          fps={meta.fps}
          width={1080}
          height={1920}
        />
      ))}

      {/* Demo/preview do kit nearest (NeighborSearch) — não publicável */}
      <Composition
        id="NeighborSearchDemo"
        component={NeighborSearchDemo}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1350}
      />

      {/* Demo/preview do kit fx (SceneBackground, GlitchText, FilmGrain) */}
      <Composition
        id="FxShowcase"
        component={FxShowcase}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1350}
      />

      {/* Comparações temporárias Antes | Depois do kit de grafos */}
      <Composition
        id="CompareDistributed"
        component={CompareDistributed}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={720}
      />
      <Composition
        id="ComparePartition"
        component={ComparePartition}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={720}
      />
      <Composition
        id="CompareDivergent"
        component={CompareDivergent}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={720}
      />
    </>
  );
};
