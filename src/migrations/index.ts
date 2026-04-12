import * as migration_20260412_030128 from './20260412_030128';

export const migrations = [
  {
    up: migration_20260412_030128.up,
    down: migration_20260412_030128.down,
    name: '20260412_030128'
  },
];
