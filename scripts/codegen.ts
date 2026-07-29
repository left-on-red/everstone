import { join } from 'node:path';
import { writeFile } from 'node:fs/promises';
import fetch from 'node-fetch';
import { parse } from 'csv';

const root = join(__dirname, 'src');
const baseUrl = 'https://raw.githubusercontent.com/PokeAPI/pokeapi/refs/heads/master/data/v2/csv/';

async function csv(filename: string): Promise<Record<string, string>[]> {
	const response = await fetch(baseUrl + filename);
	const parser = parse(await response.text(), {  });
	const header: string[] = (await parser[Symbol.asyncIterator]().next()).value;
	const list: Record<string, string>[] = [];
	for await (const record of parser) {
		const result: Record<string, string> = {};
		for (let i = 0; i < header.length; i++) {
			result[header[i]] = record[i];
		}
		list.push(result);
	}
	return list;
}

function dictionary<T, K extends number | string, V extends T>(arr: T[], keySelector: (item: T) => K): Record<K, V>;
function dictionary<T, K extends number | string, V>(arr: T[], keySelector: (item: T) => K, valueSelector: (item: T) => V): Record<K, V>;
function dictionary<T, K extends number | string, V>(arr: T[], keySelector: (item: T) => K, valueSelector?: (item: T) => any) {
	const map = {} as Record<K, V>;
	for (const item of arr) {
		const key = keySelector(item);
		const value = valueSelector === undefined ? item : valueSelector(item);
		map[key] = value;
	}
	return map;
}

function lookup<T, K extends number | string, V extends T>(arr: T[], keySelector: (item: T) => K): Record<K, V[]>;
function lookup<T, K extends number | string, V>(arr: T[], keySelector: (item: T) => K, valueSelector: (item: T) => V): Record<K, V[]>;
function lookup<T, K extends number | string, V>(arr: T[], keySelector: (item: T) => K, valueSelector?: (item: T) => any) {
	const map = {} as Record<K, V[]>;
	for (const item of arr) {
		const key = keySelector(item);
		const value = valueSelector === undefined ? item : valueSelector(item);
		if (map[key] === undefined) {
			map[key] = [];
		}
		map[key].push(value);
	}
	return map;
}

function toKey(key: string): string {
	return key.replaceAll(/\-/g, '_').toUpperCase();
}

function indent(text: string, tabs: number = 1) {
	return text.split('\n').map(x => '\t'.repeat(tabs) + x).join('\n');
}

function brackets(arr: string[], depth: number = 1) {
	if (arr.length === 0) {
		return '[]';
	} else {
		return `[
${indent(arr.join(',\n'), depth)}
${indent(']', depth - 1)}`.trim();
	}
}

(async () => {
	const types = (await csv('types.csv')).map(x => ({ id: x.id, key: toKey(x.identifier), }));
	const typeToKey = dictionary(types, x => x.id, x => x.key);

	const abilities = (await csv('abilities.csv')).filter(x => x.is_main_series === '1').map(x => ({ id: x.id, key: toKey(x.identifier), }));
	const abilityToKey = dictionary(abilities, x => x.id, x => x.key);

	const eggGroups = (await csv('egg_groups.csv')).map(x => ({ id: x.id, key: toKey(x.identifier), }));
	const eggGroupToKey = dictionary(eggGroups, x => x.id, x => x.key);

	const moves = (await csv('moves.csv')).map(x => ({ id: x.id, key: toKey(x.identifier), }));
	const moveToKey = dictionary(moves, x => x.id, x => x.key);

	const growthRates = (await csv('growth_rates.csv')).map(x => ({ id: x.id, key: toKey(x.identifier), }));
	const growthRateToKey = dictionary(growthRates, x => x.id, x => x.key);
	const versionGroups = dictionary(await csv('version_groups.csv'), x => x.id, x => x.generation_id);
	//const pokemon = dictionary(await csv('pokemon.csv'), x => x.id) as Record<string, { identifier: string, species_id: string, height: string, weight: string, base_experience: string, is_default: string, }>;
	const pokemonData = lookup(await csv('pokemon.csv'), x => x.species_id) as Record<string, { id: string, identifier: string, species_id: string, height: string, weight: string, base_experience: string, is_default: string, }[]>;
	const pokemonStats = lookup(await csv('pokemon_stats.csv'), x => x.pokemon_id) as Record<string, { pokemon_id: string, stat_id: string, base_stat: string, effort: string, }[]>;
	const pokemonTypes = lookup(await csv('pokemon_types.csv'), x => x.pokemon_id, x => x.type_id);
	const pokemonForms = lookup(await csv('pokemon_forms.csv'), x => x.pokemon_id) as Record<string, { id: string, pokemon_id: string, identifier: string, form_identifier: string, is_default: string, is_battle_only: string, is_mega: string, form_order: string, }[]>;
	const pokemonNames = dictionary((await csv('pokemon_species_names.csv')).filter(x => x.local_language_id === '9'), x => x.pokemon_species_id) as Record<string, { name: string, genus: string, }>;
	const pokemonMoves = lookup(await csv('pokemon_moves.csv'), x => x.pokemon_id) as Record<string, { version_group_id: string, move_id: string, pokemon_move_method_id: string, level: string, }[]>;
	const pokemonAbilities = lookup(await csv('pokemon_abilities.csv'), x => x.pokemon_id) as Record<string, { ability_id: string, is_hidden: string, slot: string, }[]>;

	const speciesFile: string[] = [];
	const learnsetsFile: string[] = [];
	const pokedexFile: string[] = [];

	function createStatObject(obj: Record<string, string>) {
		const stats = [];
		for (const key in obj) {
			if (obj[key] === '0') continue;
			stats.push(`${key}: ${obj[key]}`);
		}
		return `{ ${stats.join(', ')} }`;
	}

	function createAbilityObject(obj: { ability_id: string, is_hidden: string, slot: string, }[]) {
		const abilities: string[] = [];
		const firstId = obj.find(x => x.slot === '1')?.ability_id;
		const secondId = obj.find(x => x.slot === '2')?.ability_id;
		const hiddenId = obj.find(x => x.is_hidden === '1')?.ability_id;
		if (firstId) { abilities.push(`1: Ability.${abilityToKey[firstId]}`); }
		if (secondId) { abilities.push(`2: Ability.${abilityToKey[secondId]}`); }
		if (hiddenId) { abilities.push(`H: Ability.${abilityToKey[hiddenId]}`); }
		return `{ ${abilities.join(', ')} }`;
	}

	const species = await csv('pokemon_species.csv') as {
		id: string,
		identifier: string,
		evolves_from_species_id: string,
		growth_rate_id: string,
		gender_rate: string,
		capture_rate: string,
		has_gender_differences: string,
		color_id: string,
		shape_id: string,
		habitat_id: string,
	}[];
	const speciesToKey = dictionary(species, x => x.id, x => toKey(x.identifier));
	const speciesKeys: string[] = [];

	for (const pokemon of species) {
		const pokemonKey = speciesToKey[pokemon.id];
		let forms = pokemonData[pokemon.id].flatMap(x => pokemonForms[x.id]).filter(x => x.is_mega === '0' && x.form_identifier !== 'gmax').sort((a, b) => parseInt(a.form_order) - parseInt(b.form_order));

		// remove the weird pikachu alts
		if (pokemon.id === '25') {
			forms = forms.slice(0, 1);
		}

		const hasVariants = forms.length > 1 && forms.every(x => x.pokemon_id === pokemon.id); // forms.some(x => !pokemonStats[x.pokemon_id] || !pokemonAbilities[x.pokemon_id] || !pokemonTypes[x.pokemon_id]);
		const effectiveForms = hasVariants ? [forms[0]] : forms.filter(x => pokemonStats[x.pokemon_id] && pokemonAbilities[x.pokemon_id] && pokemonTypes[x.pokemon_id]);
		const battleForms = forms.filter(x => x.is_battle_only === '1');

		// TODO: battle forms... so complicated...

		for (const form of effectiveForms) {
			const key = hasVariants ? pokemonKey : toKey(form.identifier);
			speciesKeys.push(key);
			const stats = dictionary(pokemonStats[form.pokemon_id], x => x.stat_id);
			const baseStats = {
				hp: stats[1].base_stat,
				atk: stats[2].base_stat,
				def: stats[3].base_stat,
				spatk: stats[4].base_stat,
				spdef: stats[5].base_stat,
				spd: stats[6].base_stat,
			};
			const effortStats = {
				hp: stats[1].effort,
				atk: stats[2].effort,
				def: stats[3].effort,
				spatk: stats[4].effort,
				spdef: stats[5].effort,
				spd: stats[6].effort,
			};

			speciesFile.push(`
[Species.${key}]: {
	id: Pokedex.${pokemonKey},
	types: [${pokemonTypes[form.pokemon_id].map(x => `Type.${typeToKey[x]}`).join(', ')}],
	evolvesFrom: ${pokemon.evolves_from_species_id === '' ? null : `Pokedex.${speciesToKey[pokemon.evolves_from_species_id]}`},
	variants: [${(hasVariants ? forms : []).map(x => `'${toKey(x.form_identifier)}'`).join(', ')}],
	abilities: ${createAbilityObject(pokemonAbilities[form.pokemon_id])},
	baseStats: ${createStatObject(baseStats)},
	effortStats: ${createStatObject(effortStats)},
	growthRate: GrowthRate.${growthRateToKey[pokemon.growth_rate_id]},
	genderRate: ${parseInt(pokemon.gender_rate) / 8},
	captureRate: ${pokemon.capture_rate},
	isGenderDifferent: ${pokemon.has_gender_differences === '1'},
}`.trim());

		// learnset info
		let moves = pokemonMoves[form.pokemon_id];
		const generationIds = [...new Set([...moves.map(x => x.version_group_id)])].map(x => versionGroups[parseInt(x)]);
		const useGenerationId = generationIds.includes('7') ? '7' : generationIds.includes('8') ? '8' : '9';
		moves = moves.filter(x => x.version_group_id === useGenerationId);
		const levelUpMoves = moves.filter(x => x.pokemon_move_method_id === '1').map(x => [moveToKey[x.move_id], x.level]);
		const eggMoves = moves.filter(x => x.pokemon_move_method_id === '2').map(x => moveToKey[x.move_id]);
		const tutorMoves = moves.filter(x => x.pokemon_move_method_id === '3').map(x => moveToKey[x.move_id]);
		const machineMoves = moves.filter(x => x.pokemon_move_method_id === '4').map(x => moveToKey[x.move_id]);

		learnsetsFile.push(`
[Species.${key}]: {
	levelUp: ${brackets(levelUpMoves.map(x => `[Move.${x[0]}, ${parseInt(x[1])}]`), 2)},
	egg: ${brackets(eggMoves.map(x => `Move.${x}`), 2)},
	tutor: ${brackets(tutorMoves.map(x => `Move.${x}`), 2)},
	machine: ${brackets(machineMoves.map(x => `Move.${x}`), 2)}
}
`.trim());
		}
	}

	const enums: { data: [string, string | number][], file: string, }[] = [
		{ data: types.map(x => [x.key, x.key]), file: 'constant/type.ts', },
		{ data: moves.map(x => [x.key, x.key]), file: 'constant/move.ts', },
		{ data: abilities.map(x => [x.key, x.key]), file: 'constant/ability.ts', },
		{ data: growthRates.map(x => [x.key, x.key]), file: 'constant/growthRate.ts', },
		{ data: speciesKeys.map(x => [x, x]), file: 'constant/species.ts', },
		{ data: species.map(x => [speciesToKey[x.id], parseInt(x.id)]), file: 'constant/pokedex.ts', },
	];

	for (const item of enums) {
		const content = `
export default {
${indent(item.data.map(x => `${/^[0-9]/.test(x[0]) ? `'${x[0]}'` : x[0]}: ${typeof x[1] === 'string' ? `'${x[1]}'` : x[1]},`).join('\n'))}
} as const;`.trim();
		await writeFile(join(root, item.file), content);
	}

	writeFile(join(root, 'data/species.ts'), `
import { Ability, GrowthRate, ISpeciesData, Pokedex, Species, Type } from '@/index';
export default {
${indent(speciesFile.join(',\n'))}
} as Record<Species, ISpeciesData>;`.trim());

	writeFile(join(root, 'data/learnsets.ts'), `
import { ILearnsetData, Move, Species } from '@/index';
export default {
${indent(learnsetsFile.join(',\n'))}
} as Record<Species, ILearnsetData>;`.trim());
})();