import { NODE_TYPES } from './nodeTypes';

export const INITIAL_NODES = [
  {
    id: 'node-1',
    type: NODE_TYPES.START,
    position: { x: 100, y: 150 },
    data: {
      label: 'Inicio del flujo',
      description: 'Punto de entrada',
    },
  },
  {
    id: 'node-2',
    type: NODE_TYPES.PROCESS,
    position: { x: 400, y: 150 },
    data: {
      label: 'Procesar información',
      description: 'Transformación de datos',
    },
  },
];

export const INITIAL_EDGES = [
  {
    id: 'edge-1',
    source: 'node-1',
    target: 'node-2',
  },
];