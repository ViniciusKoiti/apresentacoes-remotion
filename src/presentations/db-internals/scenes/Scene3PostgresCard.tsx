import {
  SceneLayout,
  CaptionText,
  DatabaseCapCard,
  databases,
} from '../../../lib';

export const Scene3PostgresCard: React.FC = () => {
  return (
    <SceneLayout justify="center" style={{ gap: 40 }}>
      <DatabaseCapCard db={databases[0]} delay={0} width={700} />
      <CaptionText
        text="B-Tree + WAL = leitura previsível e durabilidade garantida"
        size="body"
        align="center"
        color="#aab2c0"
        delayIn={24}
      />
    </SceneLayout>
  );
};
