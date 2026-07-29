import { Type } from '@/index';

type MoveType = 'ATTACK' | 'STATUS';
type MoveAttackType = 'PHYSICAL' | 'SPECIAL';
type MoveTargetType = 'NONE'| 'SELF' | 'SINGLE_FOE' | 'SINGLE_ALLY' | 'ALL_ADJACENT_FOES' | 'ALL_ADJACENT' | 'ALL_FOES' | 'ALL_ALLIES' | 'ALL';

interface IMoveData {
	moveType: MoveType;
	pokemonType: Type;
	target: MoveTargetType;
	pp: number;
	priority: number;
	accuracy: number;
	flags?: string[];
}

interface IAttackMoveData extends IMoveData {
	moveType: 'ATTACK';
	attackType: MoveAttackType;
	power: number;
	flinch?: number;
}

interface IStatusMoveData extends IMoveData {
	moveType: 'STATUS';
}

export type AttackMoveData = IAttackMoveData;
export type StatusMoveData = IStatusMoveData;
export type MoveData = IAttackMoveData | IStatusMoveData;