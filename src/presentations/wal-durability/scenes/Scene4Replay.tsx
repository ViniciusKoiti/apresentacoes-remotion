import { AbsoluteFill } from 'remotion';
import { FiArrowRight, FiSave } from 'react-icons/fi';
import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  CodeBadge,
  NeonText,
  HeroToken,
  CameraRig,
} from '../../../lib';
import { StoragePage } from '../../storage-page/components/StoragePage';
import { WalLog } from '../components/WalLog';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;

/**
 * VIRADA / DROP (frame 450 global). CORTE SECO — sem `SceneSlide`/whoosh: o
 * corte seco + drop musical é mais forte que qualquer wipe (diretriz 7). O
 * mesmo apagão, agora com WAL: no restart o replay relê o log e refaz a página
 * de 8 KB; o token-ator reacende VERDE (perdido → recuperado). Payoff
 * concentrado num beat só, na mesma tela (diretriz 3).
 */
export const Scene4Replay: React.FC = () => {
  const t = useStrings();
  const recoverAt = 40;

  return (
    // Payoff/drop (corte seco) — push-in um pouco mais firme; sem shake (é
    // ressurreição do dado, beat positivo, não impacto de crash).
    <CameraRig zoom={0.12} rampFrames={180} driftX={14} driftY={10}>
      <AbsoluteFill>
        <SceneBackground variant="grid" accents={[C.recovered, C.wal]} />
        <SceneLayout justify="center" bg="transparent">
          <div
            style={{
              position: 'relative',
              zIndex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 34,
            }}
          >
            <CaptionText text={t.scene4.headline} size="title" fitWidth={960} />

            {/* WAL → replay → página reconstruída, com o token ressuscitando verde */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 28,
              }}
            >
              <WalLog
                records={4}
                delay={6}
                stagger={6}
                recoverAt={recoverAt}
                showLabel
                width={360}
              />
              <span
                style={{
                  display: 'inline-flex',
                  color: C.recovered,
                  fontSize: 36,
                }}
              >
                <FiArrowRight />
              </span>
              <HeroToken
                size={84}
                glyph={<FiSave />}
                delay={20}
                state="lock"
                lockAt={recoverAt}
              />
              <span
                style={{
                  display: 'inline-flex',
                  color: C.recovered,
                  fontSize: 36,
                }}
              >
                <FiArrowRight />
              </span>
              <StoragePage
                width={230}
                height={300}
                delay={26}
                contentDelay={recoverAt}
                pointers={3}
                tuples={3}
                highlight={1}
              />
            </div>

            <NeonText
              text={t.scene4.payoff}
              fontSize={62}
              color={C.lost}
              emphasisColor={C.recovered}
              emphasisAt={recoverAt + 6}
              delay={28}
            />

            <CodeBadge
              value={t.scene4.badge}
              color={C.recovered}
              delay={64}
              fontSize={20}
            />

            <CaptionText
              text={t.scene4.sub}
              size="body"
              delayIn={78}
              color={C.textSecondary}
            />
          </div>
        </SceneLayout>
      </AbsoluteFill>
    </CameraRig>
  );
};
