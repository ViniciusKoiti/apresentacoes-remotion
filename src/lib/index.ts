// Hooks
export { useAnimateIn } from './hooks/useAnimateIn';
export { useSpringIn } from './hooks/useSpringIn';
export { useStagger } from './hooks/useStagger';
export { useCountUp } from './hooks/useCountUp';
export { useFadeToLoop } from './hooks/useFadeToLoop';

// Components
export { VideoScene } from './components/VideoScene';
export { SceneLayout } from './components/SceneLayout';
export { CaptionText } from './components/CaptionText';
export { AnimatedCard } from './components/AnimatedCard';
export { CodeBadge } from './components/CodeBadge';
export { SequenceBuilder } from './components/SequenceBuilder';
export type { SceneTransition } from './components/SequenceBuilder';
export { ReelFrame } from './components/ReelFrame';
export { DatabaseCapCard } from './components/DatabaseCapCard';
export {
  SceneSlide,
  SLIDE_ENTER_FRAMES,
  SLIDE_EXIT_FRAMES,
} from './components/SceneSlide';
export type { SlideAxis, SlideMode } from './components/SceneSlide';
export { Hud } from './components/Hud';
export type { HudProps } from './components/Hud';
export { TerminalWindow } from './components/TerminalWindow';
export type {
  TerminalWindowProps,
  TerminalLine,
} from './components/TerminalWindow';
export { CallStack } from './components/CallStack';
export type { CallStackProps, StackFrameDef } from './components/CallStack';
export { CodeWalkthrough } from './components/CodeWalkthrough';
export type {
  CodeWalkthroughProps,
  WalkStep,
} from './components/CodeWalkthrough';
export { Odometer } from './components/Odometer';
export type { OdometerProps } from './components/Odometer';
export { VersusSplit } from './components/VersusSplit';
export type { VersusSplitProps, VersusSide } from './components/VersusSplit';
export { Pipeline } from './components/Pipeline';
export type { PipelineProps, PipelineStage } from './components/Pipeline';
export { TokenStream } from './components/TokenStream';
export type { TokenStreamProps } from './components/TokenStream';
export { ContextWindow } from './components/ContextWindow';
export type {
  ContextWindowProps,
  ContextSegment,
  ContextSegmentKind,
} from './components/ContextWindow';
export { TxTimeline } from './components/TxTimeline';
export type {
  TxTimelineProps,
  TxLane,
  TxOp,
  TxOpKind,
} from './components/TxTimeline';
export { DpGrid } from './components/DpGrid';
export type { DpGridProps, DpHighlight } from './components/DpGrid';
export { Gauge } from './components/Gauge';
export type { GaugeProps, GaugeZone } from './components/Gauge';

// Audio kit — padrão duas-faixas (tensão→drop) e mapa declarativo de SFX
export { MusicBed, SfxTrack } from './audio';
export type { MusicBedProps, SfxTrackProps, SfxCue } from './audio';
export { PayoffReveal } from './components/PayoffReveal';
export { CtaScene } from './components/CtaScene';
export { StampMark } from './components/StampMark';
export { CodeBlock } from './components/CodeBlock';
export { HeroToken } from './components/HeroToken';
export { Unit } from './components/Unit';
export type { UnitState } from './components/Unit';
export { SpeechCard } from './components/SpeechCard';
export { MemoryStrip } from './components/MemoryStrip';
export type {
  MemoryStripProps,
  MemoryCell,
  MemoryCellState,
  MemorySwap,
  MemoryPointer,
} from './components/MemoryStrip';

// Tema — paleta e tokens base compartilhados entre apresentações
export { palette, HUES, NEON, FONT, MONO } from './theme/palette';

// Nearest kit — busca por vizinho mais próximo (espaço 2D + sonar)
export { NeighborSearch } from './nearest';
export type { NeighborSearchProps, NeighborPoint } from './nearest';

// FX kit — atmosfera, glitch e acabamento (genéricos a qualquer cena)
export {
  SceneBackground,
  GlitchText,
  FilmGrain,
  SparkBurst,
  Marker,
  ImageBackground,
  FootageBackground,
} from './fx';
export type {
  SceneBackgroundProps,
  GlitchTextProps,
  FilmGrainProps,
  SparkBurstProps,
  MarkerProps,
  MarkerKind,
  ImageBackgroundProps,
  FootageBackgroundProps,
} from './fx';

// Neon kit — look "terminal high-tech": glow, foco dirigido, destaque, marcas
export {
  neonText,
  neonBox,
  neonStroke,
  floatIdle,
  neonIntensity,
  NeonText,
  FocusGroup,
  Focusable,
  BrandCard,
} from './fx';
export type {
  NeonTextProps,
  FocusGroupProps,
  FocusableProps,
  BrandCardProps,
} from './fx';

// i18n kit — infra para apresentações multi-idioma (locale, provider, FitText)
export {
  LOCALES,
  DEFAULT_LOCALE,
  localeSchema,
  LOCALE_LABEL,
  INTL_LOCALE,
  LocaleProvider,
  useLocale,
  defineStrings,
  FitText,
} from './i18n';
export type { Locale, LocaleProps } from './i18n';

// Three kit — herói 3D cinematográfico (Three.js via @remotion/three), opt-in
export {
  CinematicStage,
  CinematicCard,
  StudioEnvironment,
  ENV_BG,
} from './three';
export type {
  CinematicStageProps,
  CinematicCardProps,
  CardMaterial,
  EnvPreset,
} from './three';

// Motion kit — camada de movimento 2.5D (câmera virtual, tilt, sweep, parallax)
export {
  CameraRig,
  CameraShake,
  cameraDrift,
  Tilt2p5D,
  LightSweep,
  ParallaxScene,
  ParallaxLayer,
  PARALLAX_DEPTHS,
} from './motion';
export type {
  CameraRigProps,
  CameraShakeProps,
  DriftOptions,
  Tilt2p5DProps,
  LightSweepProps,
  ParallaxSceneProps,
  ParallaxConfig,
  ParallaxLayerProps,
} from './motion';

// Graph kit — grafos animados (nós, arestas, pacotes, partição)
export * from './graph';

// Complexity kit — gráficos animados de comparação Big-O
export { ComplexityChart } from './complexity';
export type {
  ComplexityChartProps,
  CurveDef,
  ComplexityKey,
} from './complexity';

// Charts kit — gráficos de barras animados
export { BarChart } from './charts';
export type { BarChartProps, BarDef } from './charts';

// Genetic kit — visualização de algoritmos genéticos (cromossomos, população)
export { Chromosome, Population } from './genetic';
export type {
  ChromosomeProps,
  GeneInput,
  PopulationProps,
  Individual,
} from './genetic';

// Data
export { databases } from './data/databases';
export type { DatabaseDef } from './data/databases';

// Utils
export { buildTimeline, totalFrames } from './utils/sequences';
export type { SceneDef, ResolvedScene } from './utils/sequences';
