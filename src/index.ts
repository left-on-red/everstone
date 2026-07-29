import Ability from '@/constant/ability';
import GrowthRate from '@/constant/growthRate';
import Move from '@/constant/move';
import Pokedex from '@/constant/pokedex';
import Species from '@/constant/species';
import StatusEffect from '@/constant/statusEffect';
import Type from '@/constant/type';
import Weather from '@/constant/weather';


// enums
type Ability = Enum<typeof Ability>;
type GrowthRate = Enum<typeof GrowthRate>;
type Move = Enum<typeof Move>;
type Pokedex = Enum<typeof Pokedex>;
type Species = Enum<typeof Species>;
type StatusEffect = Enum<typeof StatusEffect>;
type Type = Enum<typeof Type>;
type Weather = Enum<typeof Weather>;

export {
	Ability,
	GrowthRate,
	Move,
	Pokedex,
	Species,
	StatusEffect,
	Type,
	Weather
};

// data
import LearnsetData from '@/data/learnsets';
import SpeciesData from '@/data/species';

export { LearnsetData, SpeciesData };

export type StatSpread = {
	hp: number;
	atk: number;
	def: number;
	spatk: number;
	spdef: number;
	spd: number;
}

export interface ISpeciesData {
	id: Pokedex;
	types: Type[];
	evolvesFrom: Nullable<Pokedex>;
	variants: string[];
	abilities:  AtLeastOne<{ 1: Ability, 2: Ability, H: Ability }>;
	baseStats: StatSpread;
	effortStats: Partial<StatSpread>;
	growthRate: GrowthRate;
	genderRate: number;
	captureRate: number;
	isGenderDifferent: boolean;
}

export interface ILearnsetData {
	levelUp: [Move, number][];
	egg: Move[];
	tutor: Move[];
	machine: Move[];
}