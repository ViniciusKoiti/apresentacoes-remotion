import React from 'react';
import { SceneLayout, CaptionText } from '../../../lib';
import { theme } from '../theme';

/**
 * Layout comum de um beat do conceito "página": headline (+ sub) no topo, o
 * visual protagonista no centro e um badge opcional embaixo. É puramente
 * visual e animado por frame (via <CaptionText>), então serve aos DOIS
 * consumidores sem fork:
 *   - Reel  → embrulhado em <SceneSlide> (push entre cenas);
 *   - Carrossel → renderizado estático, o still é capturado num frame já
 *     assentado.
 *
 * "Uma ideia por beat" (diretriz 6): headline OU badge conta a história — o
 * sub é curto e some quando repetiria o título.
 */
interface BeatProps {
  headline: string;
  sub?: string;
  /** Conteúdo central (default: a <StoragePage> passada via children). */
  children: React.ReactNode;
  /** Faixa inferior — tipicamente um <CodeBadge> com o dado-chave. */
  badge?: React.ReactNode;
  headlineDelay?: number;
  subColor?: string;
  fitWidth?: number;
  size?: 'headline' | 'title';
}

export const Beat: React.FC<BeatProps> = ({
  headline,
  sub,
  children,
  badge,
  headlineDelay = 0,
  subColor = theme.colors.textSecondary,
  fitWidth = 940,
  size = 'title',
}) => {
  return (
    <SceneLayout justify="flex-start">
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <CaptionText
          text={headline}
          sub={sub}
          size={size}
          delayIn={headlineDelay}
          fitWidth={fitWidth}
          subColor={subColor}
        />
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            minHeight: 0,
          }}
        >
          {children}
        </div>
        {badge && (
          <div style={{ minHeight: 64, display: 'flex', alignItems: 'center' }}>
            {badge}
          </div>
        )}
      </div>
    </SceneLayout>
  );
};
