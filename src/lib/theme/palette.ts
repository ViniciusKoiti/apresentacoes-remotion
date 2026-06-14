/**
 * @reusable — paleta e tokens base compartilhados entre apresentações.
 *
 * Todos os `theme.ts` repetem os mesmos hex: o fundo dark, os cards, o
 * texto e a rampa de acento (ciano/roxo/âmbar/verde/vermelho/índigo).
 * Centralize aqui e dê nomes SEMÂNTICOS por apresentação via alias —
 * o vídeo continua com vocabulário próprio, sem duplicar hex:
 *
 *   import { palette, FONT, MONO } from '../../lib';
 *   export const theme = {
 *     colors: {
 *       ...palette,
 *       pg: palette.cyan,       // pgvector
 *       milvus: palette.purple, // Milvus
 *       warn: palette.amber,
 *     },
 *     font: FONT,
 *     mono: MONO,
 *   };
 */

/** Rampa de acento — os 6 hues que reaparecem em todos os vídeos. */
export const HUES = {
  cyan: '#38bdf8', // consistency / pg / query / btree
  purple: '#a78bfa', // partition / milvus / vector / lsm
  amber: '#fbbf24', // availability / warn / recall / memtable
  green: '#34d399', // success / fast / correct / wal
  red: '#f87171', // danger / slow / geneRed
  indigo: '#818cf8', // sstable e acentos extras
} as const;

/** Tokens base do tema dark (fundo, cards, texto, nós, linhas) + a rampa. */
export const palette = {
  ...HUES,
  bg: '#111318',
  card: '#1b1f2a',
  cardBorder: 'rgba(255,255,255,0.08)',
  textPrimary: '#f5f7fa',
  textSecondary: '#aab2c0',
  success: HUES.green,
  danger: HUES.red,
  nodeBg: '#1e2535',
  nodeBorder: 'rgba(255,255,255,0.12)',
  line: 'rgba(255,255,255,0.15)',
} as const;

/** Família de fonte padrão (sans-serif do sistema). */
export const FONT =
  'system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif';

/** Família monoespaçada padrão (código, badges, valores técnicos). */
export const MONO =
  '"SF Mono", "Fira Code", "Cascadia Code", "Courier New", monospace';
