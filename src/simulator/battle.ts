import { BattleEvent, BattlePokemon } from '@/simulator';
import { Weather } from '@/index';

export class Battle {
	stack: BattleEvent[] = [];

	partyAlly: BattlePokemon[] = [];
	partyFoe: BattlePokemon[] = [];

	activeAlly: BattlePokemon;
	activeFoe: BattlePokemon;

	defaultWeather: Nullable<Weather> = null;
	effectiveWeather: Nullable<Weather> = null;
	effectiveWeatherFadesIn: Nullable<number> = null;
	// TODO: terrain

	constructor(partyAlly: BattlePokemon[], partyFoe: BattlePokemon[]) {
		if (partyAlly.length <= 0 || partyAlly.length > 6) throw new Error('ally party must be 1-6 pokemon');
		if (partyFoe.length <= 0 || partyFoe.length > 6) throw new Error('foe party must be 1-6 pokemon');

		this.partyAlly = partyAlly;
		this.partyFoe = partyFoe;

		this.activeAlly = this.partyAlly[0];
		this.activeFoe = this.partyFoe[0];
	}


}