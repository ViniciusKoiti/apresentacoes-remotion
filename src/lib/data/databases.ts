import { DiPostgresql, DiMongodb, DiRedis, DiMysql } from 'react-icons/di';
import { FiEye } from 'react-icons/fi';
import type { IconType } from 'react-icons';

export interface DatabaseDef {
  id: string;
  label: string;
  color: string;
  Icon: IconType | null;
  abbr: string;
  capClass: 'CP' | 'AP';
  guarantee: string;
  sacrifice: string;
}

export const databases: DatabaseDef[] = [
  {
    id: 'postgresql',
    label: 'PostgreSQL',
    color: '#336791',
    Icon: DiPostgresql,
    abbr: 'PG',
    capClass: 'CP',
    guarantee: 'Confirma só quando todas as réplicas concordam',
    sacrifice: 'Pode rejeitar operações durante partição',
  },
  {
    id: 'mysql',
    label: 'MySQL',
    color: '#4479A1',
    Icon: DiMysql,
    abbr: 'MY',
    capClass: 'CP',
    guarantee: 'Rollback automático se réplica não confirmar',
    sacrifice: 'Indisponível durante failover de réplica',
  },
  {
    id: 'cassandra',
    label: 'Cassandra',
    color: '#1287B1',
    Icon: FiEye,
    abbr: 'C*',
    capClass: 'AP',
    guarantee: 'Nunca fica indisponível, aceita escrita em qualquer nó',
    sacrifice: 'Dados podem divergir entre réplicas temporariamente',
  },
  {
    id: 'mongodb',
    label: 'MongoDB',
    color: '#47A248',
    Icon: DiMongodb,
    abbr: 'MDB',
    capClass: 'AP',
    guarantee: 'Responde sempre, replica de forma assíncrona',
    sacrifice: 'Leitura pode retornar dado desatualizado',
  },
  {
    id: 'redis',
    label: 'Redis',
    color: '#DC382D',
    Icon: DiRedis,
    abbr: 'RD',
    capClass: 'AP',
    guarantee: 'Latência mínima, disponibilidade máxima',
    sacrifice: 'Consistência eventual entre nós em cluster',
  },
];
