import {
  SceneLayout,
  CaptionText,
  DatabaseCapCard,
  databases,
} from '../../../lib';

export const Scene6MySQLCard: React.FC = () => {
  return (
    <SceneLayout justify="center" style={{ gap: 40 }}>
      <DatabaseCapCard db={databases[1]} delay={0} width={700} />
      <CaptionText
        text="No InnoDB, a chave primária não é um índice — é o dado."
        size="body"
        align="center"
        color="#aab2c0"
        delayIn={24}
      />
    </SceneLayout>
  );
};
