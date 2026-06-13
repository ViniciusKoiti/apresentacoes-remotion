/**
 * @reusable — paleta e fontes default do kit de grafos.
 *
 * Os valores espelham o tema dark compartilhado pelas apresentações
 * (`nodeBg`, `line`, etc.), então na maioria dos casos não é preciso
 * passar `colors` para os primitivos.
 */
import type { GraphColors } from './types';

export const graphColors: GraphColors = {
  nodeBg: '#1e2535',
  nodeBorder: 'rgba(255,255,255,0.12)',
  textPrimary: '#f5f7fa',
  textSecondary: '#aab2c0',
  line: 'rgba(255,255,255,0.15)',
  success: '#34d399',
  danger: '#f87171',
};

export const GRAPH_FONT =
  'system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif';

export const GRAPH_MONO =
  '"SF Mono", "Fira Code", "Cascadia Code", "Courier New", monospace';
