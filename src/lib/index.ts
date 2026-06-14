// Hooks
export { useAnimateIn } from './hooks/useAnimateIn';
export { useSpringIn } from './hooks/useSpringIn';
export { useStagger } from './hooks/useStagger';
export { useCountUp } from './hooks/useCountUp';

// Components
export { VideoScene } from './components/VideoScene';
export { SceneLayout } from './components/SceneLayout';
export { CaptionText } from './components/CaptionText';
export { AnimatedCard } from './components/AnimatedCard';
export { CodeBadge } from './components/CodeBadge';
export { SequenceBuilder } from './components/SequenceBuilder';
export { ReelFrame } from './components/ReelFrame';
export { DatabaseCapCard } from './components/DatabaseCapCard';
export { SceneSlide } from './components/SceneSlide';
export { PayoffReveal } from './components/PayoffReveal';
export { CtaScene } from './components/CtaScene';
export { StampMark } from './components/StampMark';
export { CodeBlock } from './components/CodeBlock';

// Tema — paleta e tokens base compartilhados entre apresentações
export { palette, HUES, FONT, MONO } from './theme/palette';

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
