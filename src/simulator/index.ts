export * from '@/simulator/battle';
export * from '@/simulator/events';
export * from '@/simulator/move';
export * from '@/simulator/pokemon';

export type BattleStatType = 'atk' | 'def' | 'spatk' | 'spdef' | 'spd' | 'acc' | 'eva';
export type BattleStatStage = -6 | -5 | -4 | -3 | -2 | -1 | 0 | 1 | 2 | 3 | 4 | 5 | 6;
export type CritRatioStage = -4 | -3 | -2 | -1 | 0 | 1 | 2 | 3 | 4;