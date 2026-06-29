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
import {
  StoragePageVideo,
  StoragePageCarousel,
  carouselSchema,
  storagePageMeta,
  storagePageCarouselMeta,
} from './presentations/storage-page';
import {
  WalDurabilityVideo,
  walDurabilityMeta,
} from './presentations/wal-durability';
import {
  OutputVsInputVideo,
  OutputVsInputCarousel,
  carouselSchema as outputVsInputCarouselSchema,
  outputVsInputMeta,
  outputVsInputCarouselMeta,
} from './presentations/output-vs-input';
import {
  BigOExplainerVideo,
  bigOExplainerMeta,
} from './presentations/big-o-explainer';
import {
  TicketSalesVideo,
  TicketSalesCarousel,
  carouselSchema as ticketSalesCarouselSchema,
  ticketSalesMeta,
  ticketSalesCarouselMeta,
} from './presentations/ticket-sales';
import {
  DynamicPricingVideo,
  DynamicPricingCarousel,
  carouselSchema as dynamicPricingCarouselSchema,
  dynamicPricingMeta,
  dynamicPricingCarouselMeta,
} from './presentations/dynamic-pricing';
import { DEFAULT_LOCALE, localeSchema, type Locale } from './lib';
import { NeighborSearchDemo } from './lib/nearest/NeighborSearchDemo';
import { FxShowcase } from './lib/fx/FxShowcase';
import { NeonShowcase } from './lib/fx/NeonShowcase';

/**
 * Variante Reel (9:16) do StoragePageVideo — diferente das outras, repassa
 * `locale` (via schema/inputProps) para renderizar nos 3 idiomas, e mantém a
 * trilha embutida (regra 10). Por isso fica fora do `.map` genérico de Reels.
 */
const StoragePageVideoReel: React.FC<{ locale: Locale }> = ({ locale }) => (
  <ReelFrame
    contentWidth={storagePageMeta.width}
    contentHeight={storagePageMeta.height}
  >
    <StoragePageVideo locale={locale} />
  </ReelFrame>
);

/**
 * Variante Reel (9:16) do TicketSalesVideo — locale-aware (repassa `locale` via
 * schema/inputProps p/ os 3 idiomas). Renderiza já com a trilha embutida
 * (regra 10) — herda `music` do default `true`. Fora do `.map` genérico de
 * Reels por causa do locale.
 */
const TicketSalesVideoReel: React.FC<{ locale: Locale }> = ({ locale }) => (
  <ReelFrame
    contentWidth={ticketSalesMeta.width}
    contentHeight={ticketSalesMeta.height}
  >
    <TicketSalesVideo locale={locale} />
  </ReelFrame>
);

/**
 * Variante Reel (9:16) do DynamicPricingVideo — locale-aware (repassa `locale`
 * via schema/inputProps p/ os 3 idiomas), como o TicketSalesVideoReel. Renderiza
 * já com a trilha embutida (regra 10) — herda `music` do default `true`.
 */
const DynamicPricingVideoReel: React.FC<{ locale: Locale }> = ({ locale }) => (
  <ReelFrame
    contentWidth={dynamicPricingMeta.width}
    contentHeight={dynamicPricingMeta.height}
  >
    <DynamicPricingVideo locale={locale} />
  </ReelFrame>
);

/**
 * Variante Reel (9:16) do WalDurabilityVideo — locale-aware (repassa `locale`
 * via schema/inputProps p/ os 3 idiomas, como o StoragePageVideoReel) e com a
 * trilha embutida (regra 10 — `music` herda o default `true`).
 */
const WalDurabilityVideoReel: React.FC<{ locale: Locale }> = ({ locale }) => (
  <ReelFrame
    contentWidth={walDurabilityMeta.width}
    contentHeight={walDurabilityMeta.height}
  >
    <WalDurabilityVideo locale={locale} />
  </ReelFrame>
);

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
      <Composition
        id={storagePageMeta.id}
        component={StoragePageVideo}
        durationInFrames={storagePageMeta.durationInFrames}
        fps={storagePageMeta.fps}
        width={storagePageMeta.width}
        height={storagePageMeta.height}
      />
      <Composition
        id={outputVsInputMeta.id}
        component={OutputVsInputVideo}
        durationInFrames={outputVsInputMeta.durationInFrames}
        fps={outputVsInputMeta.fps}
        width={outputVsInputMeta.width}
        height={outputVsInputMeta.height}
      />

      {/* B-roll Big O — composição do exemplo "talking-head + motion graphics".
          Sem áudio (narração entra na montagem); PT-only. */}
      <Composition
        id={bigOExplainerMeta.id}
        component={BigOExplainerVideo}
        durationInFrames={bigOExplainerMeta.durationInFrames}
        fps={bigOExplainerMeta.fps}
        width={bigOExplainerMeta.width}
        height={bigOExplainerMeta.height}
      />

      {/* Carrossel-PDF do Dia 1 (output vs input) — dirigido por prop `slide`
          (0–6) + `locale`. PT-only; exporta 1 still por slide (ver Carousel.tsx). */}
      <Composition
        id={outputVsInputCarouselMeta.id}
        component={OutputVsInputCarousel}
        durationInFrames={outputVsInputCarouselMeta.durationInFrames}
        fps={outputVsInputCarouselMeta.fps}
        width={outputVsInputCarouselMeta.width}
        height={outputVsInputCarouselMeta.height}
        schema={outputVsInputCarouselSchema}
        defaultProps={{ slide: 0, locale: DEFAULT_LOCALE }}
      />

      {/* Carrossel-PDF do Dia 1 — dirigido por prop `slide` (0–6) + `locale`.
          Exporta 1 still por slide×idioma (ver Carousel.tsx). */}
      <Composition
        id={storagePageCarouselMeta.id}
        component={StoragePageCarousel}
        durationInFrames={storagePageCarouselMeta.durationInFrames}
        fps={storagePageCarouselMeta.fps}
        width={storagePageCarouselMeta.width}
        height={storagePageCarouselMeta.height}
        schema={carouselSchema}
        defaultProps={{ slide: 0, locale: DEFAULT_LOCALE }}
      />

      {/* Reel 9:16 do storage-page — locale-aware (render i18n) + trilha embutida. */}
      <Composition
        id={`${storagePageMeta.id}Reel`}
        component={StoragePageVideoReel}
        schema={localeSchema}
        defaultProps={{ locale: DEFAULT_LOCALE }}
        durationInFrames={storagePageMeta.durationInFrames}
        fps={storagePageMeta.fps}
        width={1080}
        height={1920}
      />

      {/* WAL / durabilidade — Reel D5 da série "banco por dentro". Feed 4:5,
          locale-aware, trilha embutida (regra 10). */}
      <Composition
        id={walDurabilityMeta.id}
        component={WalDurabilityVideo}
        schema={localeSchema}
        defaultProps={{ locale: DEFAULT_LOCALE }}
        durationInFrames={walDurabilityMeta.durationInFrames}
        fps={walDurabilityMeta.fps}
        width={walDurabilityMeta.width}
        height={walDurabilityMeta.height}
      />

      {/* Reel 9:16 do wal-durability — locale-aware (render i18n) + trilha embutida. */}
      <Composition
        id={`${walDurabilityMeta.id}Reel`}
        component={WalDurabilityVideoReel}
        schema={localeSchema}
        defaultProps={{ locale: DEFAULT_LOCALE }}
        durationInFrames={walDurabilityMeta.durationInFrames}
        fps={walDurabilityMeta.fps}
        width={1080}
        height={1920}
      />

      {/* Venda de ingressos da Copa — engenharia de alta demanda (fila virtual,
          sorteio anti-bot, lock distribuído, TTL). Feed 4:5, locale-aware. */}
      <Composition
        id={ticketSalesMeta.id}
        component={TicketSalesVideo}
        schema={localeSchema}
        defaultProps={{ locale: DEFAULT_LOCALE }}
        durationInFrames={ticketSalesMeta.durationInFrames}
        fps={ticketSalesMeta.fps}
        width={ticketSalesMeta.width}
        height={ticketSalesMeta.height}
      />

      {/* Reel 9:16 do ticket-sales — locale-aware (render i18n). */}
      <Composition
        id={`${ticketSalesMeta.id}Reel`}
        component={TicketSalesVideoReel}
        schema={localeSchema}
        defaultProps={{ locale: DEFAULT_LOCALE }}
        durationInFrames={ticketSalesMeta.durationInFrames}
        fps={ticketSalesMeta.fps}
        width={1080}
        height={1920}
      />

      {/* Preço dinâmico na Copa — peça irmã do ticket-sales. Feed 4:5, locale-aware. */}
      <Composition
        id={dynamicPricingMeta.id}
        component={DynamicPricingVideo}
        schema={localeSchema}
        defaultProps={{ locale: DEFAULT_LOCALE }}
        durationInFrames={dynamicPricingMeta.durationInFrames}
        fps={dynamicPricingMeta.fps}
        width={dynamicPricingMeta.width}
        height={dynamicPricingMeta.height}
      />

      {/* Reel 9:16 do dynamic-pricing — locale-aware (render i18n). */}
      <Composition
        id={`${dynamicPricingMeta.id}Reel`}
        component={DynamicPricingVideoReel}
        schema={localeSchema}
        defaultProps={{ locale: DEFAULT_LOCALE }}
        durationInFrames={dynamicPricingMeta.durationInFrames}
        fps={dynamicPricingMeta.fps}
        width={1080}
        height={1920}
      />

      {/* Carrossel-PDF irmão do dynamic-pricing — dirigido por prop `slide`
          (0–6) + `locale`. i18n real PT/EN/ES (ver Carousel.tsx). Exporta 1
          still por slide×idioma. */}
      <Composition
        id={dynamicPricingCarouselMeta.id}
        component={DynamicPricingCarousel}
        durationInFrames={dynamicPricingCarouselMeta.durationInFrames}
        fps={dynamicPricingCarouselMeta.fps}
        width={dynamicPricingCarouselMeta.width}
        height={dynamicPricingCarouselMeta.height}
        schema={dynamicPricingCarouselSchema}
        defaultProps={{ slide: 0, locale: DEFAULT_LOCALE }}
      />

      {/* Carrossel-PDF irmão do ticket-sales — dirigido por prop `slide` (0–6)
          + `locale`. i18n real PT/EN/ES (ver Carousel.tsx). Exporta 1 still por
          slide×idioma. */}
      <Composition
        id={ticketSalesCarouselMeta.id}
        component={TicketSalesCarousel}
        durationInFrames={ticketSalesCarouselMeta.durationInFrames}
        fps={ticketSalesCarouselMeta.fps}
        width={ticketSalesCarouselMeta.width}
        height={ticketSalesCarouselMeta.height}
        schema={ticketSalesCarouselSchema}
        defaultProps={{ slide: 0, locale: DEFAULT_LOCALE }}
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
          // Reel com trilha embutida (regra 10) — música ligada por padrão.
          { meta: outputVsInputMeta, component: OutputVsInputVideo },
          // B-roll Big O — Reel 9:16, mesmas cenas na área segura central.
          { meta: bigOExplainerMeta, component: BigOExplainerVideo },
        ] as const
      ).map(({ meta, component: Video }) => (
        <Composition
          key={`${meta.id}Reel`}
          id={`${meta.id}Reel`}
          component={() => (
            <ReelFrame contentWidth={meta.width} contentHeight={meta.height}>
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

      {/* Demo/preview do kit neon (grid, NeonText, BrandCard, Focus, glow) */}
      <Composition
        id="NeonShowcase"
        component={NeonShowcase}
        durationInFrames={180}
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
