import { palette, FONT, MONO } from '../../lib';

/**
 * Tema do Reel D5 — "WAL / durabilidade" (série "banco por dentro").
 *
 * Aliases semânticos sobre a paleta base. O ator (a escrita confirmada) é
 * âmbar (`hero`) e acende verde (`recovered`) quando o replay o ressuscita;
 * o crash/perda é vermelho (`lost`). O log (WAL) é ciano e a página de 8 KB
 * — reusada do andar anterior (storage-page) — é roxa.
 */
export const theme = {
  colors: {
    ...palette,
    hero: palette.amber, // âmbar — a escrita confirmada (o token-ator)
    recovered: palette.green, // verde — ressuscitada pelo replay do WAL
    lost: palette.red, // vermelho — perdida no apagão (RAM volátil)
    wal: palette.cyan, // ciano — o log sequencial no disco
    page: palette.purple, // roxo — a página de 8 KB (heap)
    replica: palette.indigo, // índigo — réplica / linha do tempo (PITR)
  },
  font: FONT,
  mono: MONO,
};
