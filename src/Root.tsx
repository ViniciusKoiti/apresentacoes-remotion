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
import { BTreeIndexVideo, bTreeIndexMeta } from './presentations/btree-index';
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
import {
  CompressionRleHuffmanVideo,
  compressionRleHuffmanMeta,
} from './presentations/compression-rle-huffman';
import {
  EntendendoBuscaBinariaVideo,
  EntendendoBuscaBinariaCarousel,
  carouselSchema as entendendoBuscaBinariaCarouselSchema,
  entendendoBuscaBinariaMeta,
  entendendoBuscaBinariaCarouselMeta,
} from './presentations/entendendo-busca-binaria';
import {
  EntendendoSelectionSortVideo,
  EntendendoSelectionSortCarousel,
  carouselSchema as entendendoSelectionSortCarouselSchema,
  entendendoSelectionSortMeta,
  entendendoSelectionSortCarouselMeta,
} from './presentations/entendendo-selection-sort';
import {
  UnitWaterAiVideo,
  unitWaterAiMeta,
} from './presentations/unit-water-ai';
import {
  AkitaPerfilVideo,
  akitaPerfilMeta,
} from './presentations/akita-perfil';
import { DEFAULT_LOCALE, localeSchema, type Locale } from './lib';
import { NeighborSearchDemo } from './lib/nearest/NeighborSearchDemo';
import { FxShowcase } from './lib/fx/FxShowcase';
import { NeonShowcase } from './lib/fx/NeonShowcase';
import { UnitShowcase } from './lib/components/UnitShowcase';
import { MemoryStripShowcase } from './lib/components/MemoryStripShowcase';
import { CinematicShowcase } from './lib/three/CinematicShowcase';
import {
  Cinematic3DDemo,
  CINEMATIC_3D_DEMO_FRAMES,
} from './lib/three/Cinematic3DDemo';
import {
  NovosComponentesDemo,
  NOVOS_COMPONENTES_DEMO_FRAMES,
} from './lib/components/NovosComponentesDemo';
import {
  ComponentesLote2Demo,
  COMPONENTES_LOTE2_DEMO_FRAMES,
} from './lib/components/ComponentesLote2Demo';
import {
  ComponentesLote3Demo,
  COMPONENTES_LOTE3_DEMO_FRAMES,
} from './lib/components/ComponentesLote3Demo';
import {
  ComponentesLote4Demo,
  COMPONENTES_LOTE4_DEMO_FRAMES,
} from './lib/components/ComponentesLote4Demo';
import { MotionDemo } from './lib/motion/MotionDemo';
import { HeroCharacterDemo } from './lib/motion/HeroCharacterDemo';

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

/**
 * Variante Reel (9:16) do BTreeIndexVideo — locale-aware (repassa `locale` via
 * schema/inputProps p/ os 3 idiomas, como o WalDurabilityVideoReel) e com a
 * trilha embutida (regra 10 — `music` herda o default `true`).
 */
const BTreeIndexVideoReel: React.FC<{ locale: Locale }> = ({ locale }) => (
  <ReelFrame
    contentWidth={bTreeIndexMeta.width}
    contentHeight={bTreeIndexMeta.height}
  >
    <BTreeIndexVideo locale={locale} />
  </ReelFrame>
);

/**
 * Variante Reel (9:16) do CompressionRleHuffmanVideo — locale-aware (repassa
 * `locale` via schema/inputProps p/ os 3 idiomas, como o StoragePageVideoReel)
 * e com a trilha embutida (regra 10 — `music` herda o default `true`).
 */
const CompressionRleHuffmanVideoReel: React.FC<{ locale: Locale }> = ({
  locale,
}) => (
  <ReelFrame
    contentWidth={compressionRleHuffmanMeta.width}
    contentHeight={compressionRleHuffmanMeta.height}
  >
    <CompressionRleHuffmanVideo locale={locale} />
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

      {/* B-Tree / O(log n) — Reel D9 da série "banco por dentro" (Semana 2,
          "como o dado é achado"). Feed 4:5, locale-aware, trilha embutida
          (regra 10). v2 cortado: 4 cenas / 20s. Profundidade variada: 3D
          (hook+reframe/payoff) · 2.5D (descida) · 2D (CTA). */}
      <Composition
        id={bTreeIndexMeta.id}
        component={BTreeIndexVideo}
        schema={localeSchema}
        defaultProps={{ locale: DEFAULT_LOCALE }}
        durationInFrames={bTreeIndexMeta.durationInFrames}
        fps={bTreeIndexMeta.fps}
        width={bTreeIndexMeta.width}
        height={bTreeIndexMeta.height}
      />

      {/* Reel 9:16 do btree-index — locale-aware (render i18n) + trilha embutida. */}
      <Composition
        id={`${bTreeIndexMeta.id}Reel`}
        component={BTreeIndexVideoReel}
        schema={localeSchema}
        defaultProps={{ locale: DEFAULT_LOCALE }}
        durationInFrames={bTreeIndexMeta.durationInFrames}
        fps={bTreeIndexMeta.fps}
        width={1080}
        height={1920}
      />

      {/* Compressão: RLE × Huffman — Reel standalone. Feed 4:5, locale-aware,
          trilha embutida por padrão (regra 10 — AudioTrack placeholder por ora). */}
      <Composition
        id={compressionRleHuffmanMeta.id}
        component={CompressionRleHuffmanVideo}
        schema={localeSchema}
        defaultProps={{ locale: DEFAULT_LOCALE }}
        durationInFrames={compressionRleHuffmanMeta.durationInFrames}
        fps={compressionRleHuffmanMeta.fps}
        width={compressionRleHuffmanMeta.width}
        height={compressionRleHuffmanMeta.height}
      />

      {/* Série "Entendendo Algoritmos" (canal YouTube novo) — Cap 1: Busca
          Binária + Big O. Short nativo 9:16, ator `root` (<Unit>), locale-aware
          (render i18n) + trilha embutida (regra 10). */}
      <Composition
        id={entendendoBuscaBinariaMeta.id}
        component={EntendendoBuscaBinariaVideo}
        schema={localeSchema}
        defaultProps={{ locale: DEFAULT_LOCALE }}
        durationInFrames={entendendoBuscaBinariaMeta.durationInFrames}
        fps={entendendoBuscaBinariaMeta.fps}
        width={entendendoBuscaBinariaMeta.width}
        height={entendendoBuscaBinariaMeta.height}
      />

      {/* Série "Entendendo Algoritmos" — Cap 2: Selection Sort. Short nativo
          9:16, ator `root` (<Unit>) + herói array (<MemoryStrip>) + kit de
          movimento 2.5D. INGLÊS-only (strings.ts); trilha embutida (regra 10). */}
      <Composition
        id={entendendoSelectionSortMeta.id}
        component={EntendendoSelectionSortVideo}
        durationInFrames={entendendoSelectionSortMeta.durationInFrames}
        fps={entendendoSelectionSortMeta.fps}
        width={entendendoSelectionSortMeta.width}
        height={entendendoSelectionSortMeta.height}
      />

      {/* UnitWaterAiVideo — primeiro vídeo do formato narrado (ver CLAUDE.md
          "Formato longo (narrado)"). Unit fala com a própria voz (KittenTTS,
          narration.mp3) sobre o consumo de água de IA. Short nativo 9:16,
          cena única contínua, EN-only (sem i18n — exceção documentada). */}
      <Composition
        id={unitWaterAiMeta.id}
        component={UnitWaterAiVideo}
        durationInFrames={unitWaterAiMeta.durationInFrames}
        fps={unitWaterAiMeta.fps}
        width={unitWaterAiMeta.width}
        height={unitWaterAiMeta.height}
      />

      {/* Carrossel-PDF irmão do Cap 1 (Busca Binária) — LinkedIn 4:5, dirigido
          por prop `slide` (0–6) + `locale`. Ângulo de engenharia (gotchas). */}
      <Composition
        id={entendendoBuscaBinariaCarouselMeta.id}
        component={EntendendoBuscaBinariaCarousel}
        durationInFrames={entendendoBuscaBinariaCarouselMeta.durationInFrames}
        fps={entendendoBuscaBinariaCarouselMeta.fps}
        width={entendendoBuscaBinariaCarouselMeta.width}
        height={entendendoBuscaBinariaCarouselMeta.height}
        schema={entendendoBuscaBinariaCarouselSchema}
        defaultProps={{ slide: 0, locale: DEFAULT_LOCALE }}
      />

      {/* Carrossel-PDF irmão do Cap 2 (Selection Sort) — LinkedIn 4:5, dirigido
          por prop `slide` (0–6). Ângulo de engenharia (gotchas). PT-only:
          `locale` só existe no schema por compat. com render-carousel.sh. */}
      <Composition
        id={entendendoSelectionSortCarouselMeta.id}
        component={EntendendoSelectionSortCarousel}
        durationInFrames={entendendoSelectionSortCarouselMeta.durationInFrames}
        fps={entendendoSelectionSortCarouselMeta.fps}
        width={entendendoSelectionSortCarouselMeta.width}
        height={entendendoSelectionSortCarouselMeta.height}
        schema={entendendoSelectionSortCarouselSchema}
        defaultProps={{ slide: 0, locale: DEFAULT_LOCALE }}
      />

      {/* DEMO do pipeline de vídeo COM IMAGENS (ImageBackground + stock Pixabay)
          — perfil/homenagem ao Fabio Akita. PT-only (PoC). */}
      <Composition
        id={akitaPerfilMeta.id}
        component={AkitaPerfilVideo}
        durationInFrames={akitaPerfilMeta.durationInFrames}
        fps={akitaPerfilMeta.fps}
        width={akitaPerfilMeta.width}
        height={akitaPerfilMeta.height}
      />

      {/* Reel 9:16 do compression — locale-aware (render i18n) + trilha embutida. */}
      <Composition
        id={`${compressionRleHuffmanMeta.id}Reel`}
        component={CompressionRleHuffmanVideoReel}
        schema={localeSchema}
        defaultProps={{ locale: DEFAULT_LOCALE }}
        durationInFrames={compressionRleHuffmanMeta.durationInFrames}
        fps={compressionRleHuffmanMeta.fps}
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

      {/* Demo/preview do `root` (<Unit>) — robô-guia da série de algoritmos */}
      <Composition
        id="UnitShowcase"
        component={UnitShowcase}
        durationInFrames={120}
        fps={30}
        width={1080}
        height={1350}
      />

      {/* Demo/preview do <MemoryStrip> — átomo do Cap 2 (array × lista) */}
      <Composition
        id="MemoryStripShowcase"
        component={MemoryStripShowcase}
        durationInFrames={120}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* Demo/preview do kit cinematográfico 3D (CinematicStage + CinematicCard) */}
      <Composition
        id="CinematicShowcase"
        component={CinematicShowcase}
        durationInFrames={120}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* Demo de COMPARAÇÃO da câmera 3D (Fase 3): dolly × órbita × DoF ×
          entrada/saída — 4 cenas rotuladas pra escolher o look no Studio */}
      <Composition
        id="Cinematic3DDemo"
        component={Cinematic3DDemo}
        durationInFrames={CINEMATIC_3D_DEMO_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* Demo dos componentes NOVOS (Tier 1): TerminalWindow × CodeWalkthrough ×
          CallStack × peso de aresta — 4 cenas rotuladas pra avaliar no Studio */}
      <Composition
        id="NovosComponentesDemo"
        component={NovosComponentesDemo}
        durationInFrames={NOVOS_COMPONENTES_DEMO_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* Demo do lote 2 (produção+acabamento): VersusSplit × Pipeline ×
          Odometer+SparkBurst × MusicBed/SfxTrack — COM ÁUDIO (drop @360) */}
      <Composition
        id="ComponentesLote2Demo"
        component={ComponentesLote2Demo}
        durationInFrames={COMPONENTES_LOTE2_DEMO_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* Demo do lote 3 (dirigidos por pauta): MemoryStrip swap/ponteiros ×
          TokenStream × ContextWindow × TxTimeline × DpGrid — trilha única */}
      <Composition
        id="ComponentesLote3Demo"
        component={ComponentesLote3Demo}
        durationInFrames={COMPONENTES_LOTE3_DEMO_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* Demo do lote 4 (@remotion/paths): Marker (traço de caneta) × Gauge */}
      <Composition
        id="ComponentesLote4Demo"
        component={ComponentesLote4Demo}
        durationInFrames={COMPONENTES_LOTE4_DEMO_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* Demo/preview do kit de movimento 2.5D (CameraRig + Tilt2p5D + LightSweep) */}
      <Composition
        id="MotionDemo"
        component={MotionDemo}
        durationInFrames={120}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* Demo — personagem (root) + herói (array) + movimento (embrião Cap 2) */}
      <Composition
        id="HeroCharacterDemo"
        component={HeroCharacterDemo}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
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
