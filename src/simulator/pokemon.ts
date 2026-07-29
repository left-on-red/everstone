import { ISpeciesData, Move, Species, SpeciesData, StatSpread } from '@/index';
import { AttackMoveData, BattleStatStage, BattleStatType, CritRatioStage } from '@/simulator';

export type MoveInstance = {
	move: Move;
	pp: number;
	ppUp: number;
}

type MoveSlots = [MoveInstance, null, null, null]
				| [MoveInstance, MoveInstance, null, null]
				| [MoveInstance, MoveInstance, MoveInstance, null]
				| [MoveInstance, MoveInstance, MoveInstance, MoveInstance]

function getStat(stat: keyof StatSpread, level: number, base: StatSpread, iv: StatSpread, ev: StatSpread, nature: number): number {
	if (stat === 'hp') {
		return (((2 * base[stat] + iv[stat] + (ev[stat] / 4)) * level) / 100) + level + 10;
	} else {
		return ((((2 * base[stat] + iv[stat] + (ev[stat] / 4)) * level) * 100) + 5) * nature;
	}
}

export type StatStageSpread = {
	atk: BattleStatStage;
	def: BattleStatStage;
	spatk: BattleStatStage;
	spdef: BattleStatStage;
	spd: BattleStatStage;
	acc: BattleStatStage;
	eva: BattleStatStage;
	crit: CritRatioStage;
}

export class BattlePokemon {
	species: Species;
	data: ISpeciesData;
	//variant: Nullable<string>;
	level: number;
	iv: StatSpread;
	ev: StatSpread;
	stats: StatSpread;
	maxHp: number;
	currentHp: number;
	moves: MoveSlots;

	statModifiers: StatStageSpread = {
		atk: 0,
		def: 0,
		spatk: 0,
		spdef: 0,
		spd: 0,
		acc: 0,
		eva: 0,
		crit: 0,
	};

	constructor(species: Species, iv: StatSpread, ev: StatSpread, level: number, moves: MoveSlots) {
		this.species = species;
		this.data = SpeciesData[this.species];
		this.level = level;
		this.iv = iv;
		this.ev = ev;
		this.stats = this.getStats();
		this.maxHp = this.stats.hp;
		this.currentHp = this.maxHp;
		this.moves = moves;
	}

	getStats(): StatSpread {
		return {
			hp: getStat('hp', this.level, this.data.baseStats, this.iv, this.ev, 1),
			atk: getStat('atk', this.level, this.data.baseStats, this.iv, this.ev, 1),
			def: getStat('def', this.level, this.data.baseStats, this.iv, this.ev, 1),
			spatk: getStat('spatk', this.level, this.data.baseStats, this.iv, this.ev, 1),
			spdef: getStat('spdef', this.level, this.data.baseStats, this.iv, this.ev, 1),
			spd: getStat('spd', this.level, this.data.baseStats, this.iv, this.ev, 1),
		}
	}

	getStatMultiplier(stat: keyof StatStageSpread) {
		if (this.statModifiers[stat] === 0) {
			return 1;
		} else if (stat === 'acc' || stat === 'eva') {
			if (this.statModifiers[stat] < 0) {
				return 3 / (Math.abs(this.statModifiers[stat]) + 3);
			} else {
				return (this.statModifiers[stat] + 3) / 3;
			}
		} else if (stat === 'crit') {
			
		} else {
			if (this.statModifiers[stat] < 0) {
				return 2 / (Math.abs(this.statModifiers[stat]) + 2);
			} else {
				return (this.statModifiers[stat] + 2) / 2;
			}
		}
	}
}