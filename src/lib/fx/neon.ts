/**
 * @reusable — helpers de glow "neon" (sem dependências de tema ou projeto).
 *
 * O que dá o look de terminal high-tech não é a cor chapada, é a luz: cada
 * destaque ganha sombra em camadas (próxima + média + halo difuso). Estas
 * funções são puras — devolvem objetos de estilo / strings de filtro pra
 * injetar em texto, bordas e SVG. Default desligado em todo componente; ligar
 * via prop `neon`.
 *
 *   import { neonText, neonBox, neonStroke, floatIdle } from '../fx/neon';
 *   <span style={neonText('#ff2e88', 1.2)}>2.5 BILHÕES</span>
 *   <div style={{ ...neonBox('#38bdf8') }} />
 *   <circle style={{ filter: neonStroke('#a78bfa') }} />
 */

/** Resolve `boolean | number` numa intensidade numérica (false → 0, true → 1). */
export const neonIntensity = (n: boolean | number | undefined): number =>
  n === true ? 1 : n === false || n === undefined ? 0 : n;

/**
 * Glow de texto em 3 camadas (núcleo nítido → brilho médio → halo difuso).
 * `i` escala a intensidade (1 = padrão; 0 = sem glow).
 */
export const neonText = (color: string, i = 1): React.CSSProperties =>
  i <= 0
    ? { color }
    : {
        color,
        textShadow: `0 0 ${4 * i}px ${color}, 0 0 ${12 * i}px ${color}, 0 0 ${28 * i}px ${color}88`,
      };

/**
 * Borda + glow de caixa (externo nítido, halo difuso e brilho interno sutil).
 * Ideal para cards/painéis flutuantes.
 */
export const neonBox = (color: string, i = 1): React.CSSProperties =>
  i <= 0
    ? {}
    : {
        border: `1.5px solid ${color}`,
        boxShadow: `0 0 ${6 * i}px ${color}, 0 0 ${22 * i}px ${color}55, inset 0 0 ${12 * i}px ${color}22`,
      };

/** Filtro `drop-shadow` para elementos SVG (arestas, nós, ícones). */
export const neonStroke = (color: string, i = 1): string =>
  i <= 0
    ? 'none'
    : `drop-shadow(0 0 ${3 * i}px ${color}) drop-shadow(0 0 ${8 * i}px ${color})`;

/**
 * Flutuação idle determinística (senoidal) para cards "vivos". Devolve o
 * deslocamento vertical em px — some ao `translateY` existente. `seed` dá fase
 * distinta a cada card pra não pulsarem em sincronia.
 */
export const floatIdle = (
  frame: number,
  seed = 0,
  amp = 6,
  speed = 0.04,
): number => Math.sin(frame * speed + seed * 1.7) * amp;
