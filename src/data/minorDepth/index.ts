// Aprofundamento dos 56 Arcanos Menores, com a mesma estrutura dos Maiores (majorDepth.ts).
import { MinorDepth } from './build';
import { COPAS } from './copas';
import { ESPADAS } from './espadas';
import { OUROS } from './ouros';
import { PAUS } from './paus';

export type { MinorDepth } from './build';
export const MINOR_DEPTH: Record<string, MinorDepth> = { ...PAUS, ...COPAS, ...ESPADAS, ...OUROS };
