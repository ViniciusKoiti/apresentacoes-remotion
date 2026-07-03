// Kit de áudio — o padrão duas-faixas (tensão→drop) e o mapa declarativo de
// SFX, componentizados. O sonoplasta continua dono do downbeat (RMS) e da
// mixagem fina; isto elimina o boilerplate de todo AudioTrack.
export { MusicBed } from './MusicBed';
export type { MusicBedProps } from './MusicBed';
export { SfxTrack } from './SfxTrack';
export type { SfxTrackProps, SfxCue } from './SfxTrack';
