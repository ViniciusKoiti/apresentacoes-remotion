/**
 * Composições temporárias de comparação "Antes | Depois" do kit de grafos.
 * Remover (junto com legacy/) após avaliação.
 */
import { AbsoluteFill } from 'remotion';
import { GRAPH_FONT } from '../../lib';
import { DistributedNodes } from '../cap-database-choice/components/DistributedNodes';
import { NetworkPartition } from '../cap-database-choice/components/NetworkPartition';
import { DivergentNodes } from '../checkout-cap/components/DivergentNodes';
import { DistributedNodesLegacy } from './legacy/DistributedNodesLegacy';
import { NetworkPartitionLegacy } from './legacy/NetworkPartitionLegacy';
import { DivergentNodesLegacy } from './legacy/DivergentNodesLegacy';

const Panel: React.FC<{
  label: string;
  accent: string;
  children: React.ReactNode;
}> = ({ label, accent, children }) => (
  <div
    style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 28,
      paddingTop: 36,
    }}
  >
    <div
      style={{
        fontFamily: GRAPH_FONT,
        fontSize: 30,
        fontWeight: 800,
        color: accent,
        letterSpacing: 1,
        textTransform: 'uppercase',
      }}
    >
      {label}
    </div>
    <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
      {children}
    </div>
  </div>
);

const CompareFill: React.FC<{
  before: React.ReactNode;
  after: React.ReactNode;
}> = ({ before, after }) => (
  <AbsoluteFill style={{ backgroundColor: '#111318', flexDirection: 'row' }}>
    <Panel label="Antes" accent="#aab2c0">
      {before}
    </Panel>
    <div style={{ width: 2, background: 'rgba(255,255,255,0.08)' }} />
    <Panel label="Depois (kit)" accent="#34d399">
      {after}
    </Panel>
  </AbsoluteFill>
);

export const CompareDistributed: React.FC = () => (
  <CompareFill
    before={
      <DistributedNodesLegacy
        showData
        dataLabel='pedido.status = "PAGO"'
        dataDelay={35}
      />
    }
    after={
      <DistributedNodes
        showData
        dataLabel='pedido.status = "PAGO"'
        dataDelay={35}
      />
    }
  />
);

export const ComparePartition: React.FC = () => (
  <CompareFill
    before={<NetworkPartitionLegacy breakDelay={30} />}
    after={<NetworkPartition breakDelay={30} />}
  />
);

export const CompareDivergent: React.FC = () => (
  <CompareFill before={<DivergentNodesLegacy />} after={<DivergentNodes />} />
);
