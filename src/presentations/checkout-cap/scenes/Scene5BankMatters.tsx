import {
  SceneLayout,
  CaptionText,
  DatabaseCapCard,
  databases,
  useStagger,
} from '../../../lib';

const DBS = databases.filter((d) =>
  ['postgresql', 'mysql', 'cassandra', 'mongodb'].includes(d.id),
);

export const Scene5BankMatters: React.FC = () => {
  const delays = useStagger(4, 20, 8);

  return (
    <SceneLayout justify="space-between">
      <div style={{ marginTop: 40, width: '100%' }}>
        <CaptionText
          text="Cada banco faz uma escolha diferente."
          size="title"
          align="center"
          delayIn={0}
        />
      </div>

      {/* Grid 2×2 de cards */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 20,
            width: '100%',
            maxWidth: 952,
          }}
        >
          {DBS.map((db, i) => (
            <DatabaseCapCard
              key={db.id}
              db={db}
              delay={delays[i]}
              width={460}
            />
          ))}
        </div>
      </div>

      <div style={{ marginBottom: 40, width: '100%' }}>
        <CaptionText
          text="Essa escolha define o que o seu produto pode prometer."
          size="body"
          color="#aab2c0"
          align="center"
          delayIn={90}
        />
      </div>
    </SceneLayout>
  );
};
