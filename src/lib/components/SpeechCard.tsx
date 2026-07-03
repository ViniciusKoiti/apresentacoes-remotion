/**
 * @reusable — balão de fala ancorado ao lado de um ator (tipicamente `<Unit>`),
 * com uma "cauda" apontando pra ele. Pensado pro `root` "falar" a linha do
 * beat em vez de um caption solto flutuando na tela — usa a mesma cor do
 * `state` do ator ao lado pra reforçar a ligação visual.
 *
 *   <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
 *     <Unit state="pensando" size={210} />
 *     <SpeechCard text="Where do you even start?" color={HUES.cyan} delay={64} />
 *   </div>
 *
 * Nasceu como protótipo isolado no Cap 2 ("Entendendo Algoritmos" —
 * `entendendo-selection-sort`) antes de ser promovido pro kit compartilhado.
 */
import { AnimatedCard } from './AnimatedCard';

interface Props {
  /** Texto que o ator está "falando". */
  text: string;
  /** Cor de destaque — normalmente a mesma do `state` do ator ao lado. */
  color: string;
  /** Frame de entrada (spring), repassado ao AnimatedCard. Default: 0. */
  delay?: number;
  /** De que lado do card fica a cauda (o lado onde está o ator). Default: 'left'. */
  tailSide?: 'left' | 'right';
  /** Largura máxima do card em px. Default: 380. */
  maxWidth?: number;
}

export const SpeechCard: React.FC<Props> = ({
  text,
  color,
  delay = 0,
  tailSide = 'left',
  maxWidth = 380,
}) => {
  const bg = '#141822';

  return (
    <div style={{ position: 'relative' }}>
      <AnimatedCard
        delay={delay}
        accentColor={color}
        neon
        bg={bg}
        radius={22}
        width={maxWidth}
      >
        <p
          style={{
            margin: 0,
            fontFamily:
              'system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif',
            fontSize: 34,
            fontWeight: 600,
            lineHeight: 1.3,
            color: '#f5f7fa',
            textAlign: 'center',
          }}
        >
          {text}
        </p>
      </AnimatedCard>
      <div
        style={{
          position: 'absolute',
          top: '50%',
          transform: 'translateY(-50%)',
          width: 0,
          height: 0,
          borderTop: '13px solid transparent',
          borderBottom: '13px solid transparent',
          filter: `drop-shadow(0 0 6px ${color})`,
          ...(tailSide === 'left'
            ? { left: -15, borderRight: `17px solid ${bg}` }
            : { right: -15, borderLeft: `17px solid ${bg}` }),
        }}
      />
    </div>
  );
};
