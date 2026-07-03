/**
 * @reusable — tipos do kit de grafos. Sem dependências de tema ou projeto.
 *
 * Um grafo é declarado como dados (`GraphNodeDef[]` + `GraphEdgeDef[]`) e
 * renderizado pelo `<AnimatedGraph>`. Todos os delays são em frames,
 * relativos à cena atual (dentro de `<Sequence>`).
 */

export interface Point {
  x: number;
  y: number;
}

/** Paleta usada pelos primitivos. Sobrescreva parcialmente via prop `colors`. */
export interface GraphColors {
  nodeBg: string;
  nodeBorder: string;
  textPrimary: string;
  textSecondary: string;
  line: string;
  success: string;
  danger: string;
}

/** Badge de dados exibido abaixo de um nó (ex.: `status = "PAGO"`). */
export interface GraphChipDef {
  text: string;
  /** Cor da borda (e do texto, se `textColor` for omitido). Default: success. */
  color?: string;
  textColor?: string;
  /** Frame em que o chip começa o fade in. Default: 0. */
  delay?: number;
  /** Largura fixa. Se omitida, é estimada pelo tamanho do texto. */
  width?: number;
  fontSize?: number;
  /** Usa fonte monospace (para valores de dados/código). Default: false. */
  mono?: boolean;
}

export interface GraphNodeDef {
  id: string;
  x: number;
  y: number;
  /** Raio do círculo. Default: 44. */
  r?: number;
  label?: string;
  /** Segunda linha de texto (ex.: nome do banco abaixo da sigla). */
  sublabel?: string;
  labelColor?: string;
  sublabelColor?: string;
  labelFont?: 'sans' | 'mono';
  /** Cor da borda. Quando definida, o nó ganha glow automaticamente. */
  accent?: string;
  fill?: string;
  /** Força (true) ou suprime (false) o glow. Default: derivado de `accent`. */
  glow?: boolean;
  /** Pulso idle sutil após a entrada. Default: true. */
  pulse?: boolean;
  /** Frame de entrada. Se omitido, segue o stagger do `<AnimatedGraph>`. */
  delay?: number;
  /** Frame a partir do qual o nó treme (sincronizar com `breakAt` da aresta). */
  shakeAt?: number;
  chip?: GraphChipDef;
  /** Distância vertical do centro do chip até a borda do nó. Default: 24. */
  chipOffset?: number;
}

export interface GraphPacketsDef {
  color?: string;
  /** Quantidade de pacotes simultâneos na aresta. Default: 3. */
  count?: number;
  /** Frames para um pacote percorrer a aresta inteira. Default: 60. */
  durationInFrames?: number;
  /** Raio do pacote. Default: 5. */
  r?: number;
  /** Frame em que o fluxo começa. Default: fim do draw-on da aresta. */
  delay?: number;
}

export interface GraphEdgeDef {
  from: string;
  to: string;
  color?: string;
  strokeWidth?: number;
  /** Linha tracejada (fade in em vez de draw-on). Default: false. */
  dashed?: boolean;
  /**
   * Curvatura em px (offset perpendicular do ponto de controle).
   * 0 = linha reta. Sinal controla o lado da curva.
   */
  curve?: number;
  /** Frame em que o draw-on começa. Default: `edgeDelay` do grafo. */
  delay?: number;
  /** Duração do draw-on em frames. Default: 28. */
  drawDuration?: number;
  /** Pacotes animados percorrendo a aresta ("dados fluindo"). */
  packets?: boolean | GraphPacketsDef;
  /** Glow neon na linha (look terminal). `true` = intensidade 1; número = custom. */
  glow?: boolean | number;
  /**
   * Rótulo no meio da aresta — o PESO/custo (Dijkstra, fluxo, latência).
   * Aparece num chip pequeno junto com o draw-on da linha.
   */
  label?: string;
  /** Cor do rótulo/chip. Default: a cor da aresta (ou textSecondary). */
  labelColor?: string;
  /** Deslocamento perpendicular do rótulo em px (sinal = lado). Default: -20. */
  labelOffset?: number;
  /** Tamanho da fonte do rótulo. Default: 20 (mono). */
  labelFontSize?: number;
  /** Frame em que a aresta quebra: fade out + marca de ruptura. */
  breakAt?: number;
  /** Desenha as barras de ruptura ("//") no meio. Default: true. */
  breakMark?: boolean;
  /** Texto abaixo do ponto de ruptura (ex.: "Partição"). */
  breakLabel?: string;
  breakColor?: string;
}
