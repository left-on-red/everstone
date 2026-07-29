import { ILearnsetData, Move, Species } from '@/index';
export default {
	[Species.BULBASAUR]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.GROWL, 4],
			[Move.LEECH_SEED, 7],
			[Move.VINE_WHIP, 10],
			[Move.POISON_POWDER, 15],
			[Move.SLEEP_POWDER, 15],
			[Move.RAZOR_LEAF, 20],
			[Move.SWEET_SCENT, 25],
			[Move.GROWTH, 32],
			[Move.SYNTHESIS, 39],
			[Move.SOLAR_BEAM, 46]
		],
		egg: [
			Move.PETAL_DANCE,
			Move.LIGHT_SCREEN,
			Move.SKULL_BASH,
			Move.CURSE,
			Move.CHARM,
			Move.SAFEGUARD,
			Move.GRASS_WHISTLE,
			Move.MAGICAL_LEAF
		],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.BULLET_SEED
		]
	},
	[Species.IVYSAUR]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.GROWL, 1],
			[Move.LEECH_SEED, 1],
			[Move.GROWL, 4],
			[Move.LEECH_SEED, 7],
			[Move.VINE_WHIP, 10],
			[Move.POISON_POWDER, 15],
			[Move.SLEEP_POWDER, 15],
			[Move.RAZOR_LEAF, 22],
			[Move.SWEET_SCENT, 29],
			[Move.GROWTH, 38],
			[Move.SYNTHESIS, 47],
			[Move.SOLAR_BEAM, 56]
		],
		egg: [],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.BULLET_SEED
		]
	},
	[Species.VENUSAUR]: {
		levelUp: [
			[Move.VINE_WHIP, 1],
			[Move.TACKLE, 1],
			[Move.GROWL, 1],
			[Move.LEECH_SEED, 1],
			[Move.GROWL, 4],
			[Move.LEECH_SEED, 7],
			[Move.VINE_WHIP, 10],
			[Move.POISON_POWDER, 15],
			[Move.SLEEP_POWDER, 15],
			[Move.RAZOR_LEAF, 22],
			[Move.SWEET_SCENT, 29],
			[Move.GROWTH, 41],
			[Move.SYNTHESIS, 53],
			[Move.SOLAR_BEAM, 65]
		],
		egg: [],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE,
			Move.FRENZY_PLANT
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.BULLET_SEED
		]
	},
	[Species.CHARMANDER]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.GROWL, 1],
			[Move.EMBER, 7],
			[Move.METAL_CLAW, 13],
			[Move.SMOKESCREEN, 19],
			[Move.SCARY_FACE, 25],
			[Move.FLAMETHROWER, 31],
			[Move.SLASH, 37],
			[Move.DRAGON_RAGE, 43],
			[Move.FIRE_SPIN, 49]
		],
		egg: [
			Move.SWORDS_DANCE,
			Move.BITE,
			Move.ROCK_SLIDE,
			Move.BELLY_DRUM,
			Move.OUTRAGE,
			Move.ANCIENT_POWER,
			Move.BEAT_UP,
			Move.DRAGON_DANCE
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.SWORDS_DANCE,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.FLAMETHROWER,
			Move.STRENGTH,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.OVERHEAT,
			Move.AERIAL_ACE,
			Move.DRAGON_CLAW
		]
	},
	[Species.CHARMELEON]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.GROWL, 1],
			[Move.EMBER, 1],
			[Move.EMBER, 7],
			[Move.METAL_CLAW, 13],
			[Move.SMOKESCREEN, 20],
			[Move.SCARY_FACE, 27],
			[Move.FLAMETHROWER, 34],
			[Move.SLASH, 41],
			[Move.DRAGON_RAGE, 48],
			[Move.FIRE_SPIN, 55]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.SWORDS_DANCE,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.FLAMETHROWER,
			Move.STRENGTH,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.OVERHEAT,
			Move.AERIAL_ACE,
			Move.DRAGON_CLAW
		]
	},
	[Species.CHARIZARD]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.GROWL, 1],
			[Move.EMBER, 1],
			[Move.METAL_CLAW, 1],
			[Move.HEAT_WAVE, 1],
			[Move.EMBER, 7],
			[Move.METAL_CLAW, 13],
			[Move.SMOKESCREEN, 20],
			[Move.SCARY_FACE, 27],
			[Move.FLAMETHROWER, 34],
			[Move.WING_ATTACK, 36],
			[Move.SLASH, 44],
			[Move.DRAGON_RAGE, 54],
			[Move.FIRE_SPIN, 64]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.SWORDS_DANCE,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE,
			Move.BLAST_BURN
		],
		machine: [
			Move.CUT,
			Move.FLY,
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.OVERHEAT,
			Move.AERIAL_ACE,
			Move.DRAGON_CLAW
		]
	},
	[Species.SQUIRTLE]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.TAIL_WHIP, 4],
			[Move.BUBBLE, 7],
			[Move.WITHDRAW, 10],
			[Move.WATER_GUN, 13],
			[Move.BITE, 18],
			[Move.RAPID_SPIN, 23],
			[Move.PROTECT, 28],
			[Move.RAIN_DANCE, 33],
			[Move.SKULL_BASH, 40],
			[Move.HYDRO_PUMP, 47]
		],
		egg: [
			Move.MIST,
			Move.HAZE,
			Move.FLAIL,
			Move.FORESIGHT,
			Move.MIRROR_COAT,
			Move.YAWN,
			Move.REFRESH,
			Move.MUD_SPORT
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.WARTORTLE]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.TAIL_WHIP, 1],
			[Move.BUBBLE, 1],
			[Move.TAIL_WHIP, 4],
			[Move.BUBBLE, 7],
			[Move.WITHDRAW, 10],
			[Move.WATER_GUN, 13],
			[Move.BITE, 19],
			[Move.RAPID_SPIN, 25],
			[Move.PROTECT, 31],
			[Move.RAIN_DANCE, 37],
			[Move.SKULL_BASH, 45],
			[Move.HYDRO_PUMP, 53]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.BLASTOISE]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.TAIL_WHIP, 1],
			[Move.WITHDRAW, 1],
			[Move.BUBBLE, 1],
			[Move.TAIL_WHIP, 4],
			[Move.BUBBLE, 7],
			[Move.WITHDRAW, 10],
			[Move.WATER_GUN, 13],
			[Move.BITE, 19],
			[Move.RAPID_SPIN, 25],
			[Move.PROTECT, 31],
			[Move.RAIN_DANCE, 42],
			[Move.SKULL_BASH, 55],
			[Move.HYDRO_PUMP, 68]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.SUBSTITUTE,
			Move.HYDRO_CANNON
		],
		machine: [
			Move.ROAR,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.CATERPIE]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.STRING_SHOT, 1]
		],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.METAPOD]: {
		levelUp: [
			[Move.HARDEN, 1],
			[Move.HARDEN, 7]
		],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BUTTERFREE]: {
		levelUp: [
			[Move.CONFUSION, 1],
			[Move.CONFUSION, 10],
			[Move.POISON_POWDER, 13],
			[Move.STUN_SPORE, 14],
			[Move.SLEEP_POWDER, 15],
			[Move.SUPERSONIC, 18],
			[Move.WHIRLWIND, 23],
			[Move.GUST, 28],
			[Move.PSYBEAM, 34],
			[Move.SAFEGUARD, 40],
			[Move.SILVER_WIND, 47]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SKILL_SWAP,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.WEEDLE]: {
		levelUp: [
			[Move.POISON_STING, 1],
			[Move.STRING_SHOT, 1]
		],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KAKUNA]: {
		levelUp: [
			[Move.HARDEN, 1],
			[Move.HARDEN, 7]
		],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BEEDRILL]: {
		levelUp: [
			[Move.FURY_ATTACK, 1],
			[Move.FURY_ATTACK, 10],
			[Move.FOCUS_ENERGY, 15],
			[Move.TWINEEDLE, 20],
			[Move.RAGE, 25],
			[Move.PURSUIT, 30],
			[Move.PIN_MISSILE, 35],
			[Move.AGILITY, 40],
			[Move.ENDEAVOR, 45]
		],
		egg: [],
		tutor: [
			Move.SWORDS_DANCE,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.HYPER_BEAM,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.PIDGEY]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.SAND_ATTACK, 5],
			[Move.GUST, 9],
			[Move.QUICK_ATTACK, 13],
			[Move.WHIRLWIND, 19],
			[Move.WING_ATTACK, 25],
			[Move.FEATHER_DANCE, 31],
			[Move.AGILITY, 39],
			[Move.MIRROR_MOVE, 47]
		],
		egg: [
			Move.FEINT_ATTACK,
			Move.FORESIGHT,
			Move.STEEL_WING,
			Move.PURSUIT,
			Move.AIR_CUTTER
		],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.PIDGEOTTO]: {
		levelUp: [
			[Move.GUST, 1],
			[Move.SAND_ATTACK, 1],
			[Move.TACKLE, 1],
			[Move.SAND_ATTACK, 5],
			[Move.GUST, 9],
			[Move.QUICK_ATTACK, 13],
			[Move.WHIRLWIND, 20],
			[Move.WING_ATTACK, 27],
			[Move.FEATHER_DANCE, 34],
			[Move.AGILITY, 43],
			[Move.MIRROR_MOVE, 52]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.PIDGEOT]: {
		levelUp: [
			[Move.GUST, 1],
			[Move.SAND_ATTACK, 1],
			[Move.TACKLE, 1],
			[Move.QUICK_ATTACK, 1],
			[Move.SAND_ATTACK, 5],
			[Move.GUST, 9],
			[Move.QUICK_ATTACK, 13],
			[Move.WHIRLWIND, 20],
			[Move.WING_ATTACK, 27],
			[Move.FEATHER_DANCE, 34],
			[Move.AGILITY, 48],
			[Move.MIRROR_MOVE, 62]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.HYPER_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.RATTATA]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.TAIL_WHIP, 1],
			[Move.QUICK_ATTACK, 7],
			[Move.HYPER_FANG, 13],
			[Move.FOCUS_ENERGY, 20],
			[Move.PURSUIT, 27],
			[Move.SUPER_FANG, 34],
			[Move.ENDEAVOR, 41]
		],
		egg: [
			Move.BITE,
			Move.COUNTER,
			Move.SCREECH,
			Move.FURY_SWIPES,
			Move.FLAME_WHEEL,
			Move.REVERSAL,
			Move.SWAGGER,
			Move.UPROAR
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.TAUNT,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE
		]
	},
	[Species.RATTATA_ALOLA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.RATICATE]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.TAIL_WHIP, 1],
			[Move.QUICK_ATTACK, 1],
			[Move.QUICK_ATTACK, 7],
			[Move.HYPER_FANG, 13],
			[Move.SCARY_FACE, 20],
			[Move.PURSUIT, 30],
			[Move.SUPER_FANG, 40],
			[Move.ENDEAVOR, 50]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.TAUNT,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE
		]
	},
	[Species.RATICATE_ALOLA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.RATICATE_TOTEM_ALOLA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SPEAROW]: {
		levelUp: [
			[Move.GROWL, 1],
			[Move.PECK, 1],
			[Move.LEER, 7],
			[Move.FURY_ATTACK, 13],
			[Move.PURSUIT, 19],
			[Move.AERIAL_ACE, 25],
			[Move.MIRROR_MOVE, 31],
			[Move.DRILL_PECK, 37],
			[Move.AGILITY, 43]
		],
		egg: [
			Move.QUICK_ATTACK,
			Move.SKY_ATTACK,
			Move.TRI_ATTACK,
			Move.SCARY_FACE,
			Move.FEINT_ATTACK,
			Move.FALSE_SWIPE,
			Move.ASTONISH
		],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.FEAROW]: {
		levelUp: [
			[Move.FURY_ATTACK, 1],
			[Move.LEER, 1],
			[Move.GROWL, 1],
			[Move.PECK, 1],
			[Move.LEER, 7],
			[Move.FURY_ATTACK, 13],
			[Move.PURSUIT, 26],
			[Move.MIRROR_MOVE, 32],
			[Move.DRILL_PECK, 40],
			[Move.AGILITY, 47]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.HYPER_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.EKANS]: {
		levelUp: [
			[Move.WRAP, 1],
			[Move.LEER, 1],
			[Move.POISON_STING, 8],
			[Move.BITE, 13],
			[Move.GLARE, 20],
			[Move.SCREECH, 25],
			[Move.ACID, 32],
			[Move.STOCKPILE, 37],
			[Move.SPIT_UP, 37],
			[Move.SWALLOW, 37],
			[Move.HAZE, 44]
		],
		egg: [
			Move.SLAM,
			Move.SPITE,
			Move.PURSUIT,
			Move.BEAT_UP,
			Move.POISON_FANG
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.TORMENT,
			Move.FACADE,
			Move.SNATCH,
			Move.SECRET_POWER
		]
	},
	[Species.ARBOK]: {
		levelUp: [
			[Move.WRAP, 1],
			[Move.POISON_STING, 1],
			[Move.LEER, 1],
			[Move.BITE, 1],
			[Move.POISON_STING, 8],
			[Move.BITE, 13],
			[Move.GLARE, 20],
			[Move.SCREECH, 28],
			[Move.ACID, 38],
			[Move.STOCKPILE, 46],
			[Move.SPIT_UP, 46],
			[Move.SWALLOW, 46],
			[Move.HAZE, 56]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.TORMENT,
			Move.FACADE,
			Move.SNATCH,
			Move.SECRET_POWER
		]
	},
	[Species.PIKACHU]: {
		levelUp: [
			[Move.GROWL, 1],
			[Move.THUNDER_SHOCK, 1],
			[Move.TAIL_WHIP, 6],
			[Move.THUNDER_WAVE, 8],
			[Move.QUICK_ATTACK, 11],
			[Move.DOUBLE_TEAM, 15],
			[Move.SLAM, 20],
			[Move.THUNDERBOLT, 26],
			[Move.AGILITY, 33],
			[Move.THUNDER, 41],
			[Move.LIGHT_SCREEN, 50]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE
		]
	},
	[Species.RAICHU]: {
		levelUp: [
			[Move.TAIL_WHIP, 1],
			[Move.THUNDER_SHOCK, 1],
			[Move.THUNDERBOLT, 1],
			[Move.QUICK_ATTACK, 1]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE
		]
	},
	[Species.RAICHU_ALOLA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SANDSHREW]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.DEFENSE_CURL, 6],
			[Move.SAND_ATTACK, 11],
			[Move.POISON_STING, 17],
			[Move.SLASH, 23],
			[Move.SWIFT, 30],
			[Move.FURY_SWIPES, 37],
			[Move.SAND_TOMB, 45],
			[Move.SANDSTORM, 53]
		],
		egg: [
			Move.SWORDS_DANCE,
			Move.COUNTER,
			Move.ROCK_SLIDE,
			Move.FLAIL,
			Move.SAFEGUARD,
			Move.RAPID_SPIN,
			Move.METAL_CLAW,
			Move.CRUSH_CLAW
		],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE
		]
	},
	[Species.SANDSHREW_ALOLA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SANDSLASH]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.SAND_ATTACK, 1],
			[Move.DEFENSE_CURL, 1],
			[Move.DEFENSE_CURL, 6],
			[Move.SAND_ATTACK, 11],
			[Move.POISON_STING, 17],
			[Move.SLASH, 24],
			[Move.SWIFT, 33],
			[Move.FURY_SWIPES, 42],
			[Move.SAND_TOMB, 52],
			[Move.SANDSTORM, 62]
		],
		egg: [],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE
		]
	},
	[Species.SANDSLASH_ALOLA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.NIDORAN_F]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.GROWL, 1],
			[Move.TAIL_WHIP, 8],
			[Move.DOUBLE_KICK, 12],
			[Move.POISON_STING, 17],
			[Move.BITE, 20],
			[Move.HELPING_HAND, 23],
			[Move.FURY_SWIPES, 30],
			[Move.FLATTER, 38],
			[Move.CRUNCH, 47]
		],
		egg: [
			Move.TAKE_DOWN,
			Move.SUPERSONIC,
			Move.DISABLE,
			Move.COUNTER,
			Move.FOCUS_ENERGY,
			Move.CHARM,
			Move.BEAT_UP
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.NIDORINA]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.GROWL, 1],
			[Move.TAIL_WHIP, 8],
			[Move.DOUBLE_KICK, 12],
			[Move.POISON_STING, 18],
			[Move.BITE, 22],
			[Move.HELPING_HAND, 26],
			[Move.FURY_SWIPES, 34],
			[Move.FLATTER, 43],
			[Move.CRUNCH, 53]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.NIDOQUEEN]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.DOUBLE_KICK, 1],
			[Move.TAIL_WHIP, 1],
			[Move.POISON_STING, 1],
			[Move.BODY_SLAM, 22],
			[Move.SUPERPOWER, 43]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.NIDORAN_M]: {
		levelUp: [
			[Move.LEER, 1],
			[Move.PECK, 1],
			[Move.FOCUS_ENERGY, 8],
			[Move.DOUBLE_KICK, 12],
			[Move.POISON_STING, 17],
			[Move.HORN_ATTACK, 20],
			[Move.HELPING_HAND, 23],
			[Move.FURY_ATTACK, 30],
			[Move.FLATTER, 38],
			[Move.HORN_DRILL, 47]
		],
		egg: [
			Move.TAKE_DOWN,
			Move.SUPERSONIC,
			Move.DISABLE,
			Move.COUNTER,
			Move.CONFUSION,
			Move.AMNESIA,
			Move.BEAT_UP
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.NIDORINO]: {
		levelUp: [
			[Move.LEER, 1],
			[Move.PECK, 1],
			[Move.FOCUS_ENERGY, 8],
			[Move.DOUBLE_KICK, 12],
			[Move.POISON_STING, 18],
			[Move.HORN_ATTACK, 22],
			[Move.HELPING_HAND, 26],
			[Move.FURY_ATTACK, 34],
			[Move.FLATTER, 43],
			[Move.HORN_DRILL, 53]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.NIDOKING]: {
		levelUp: [
			[Move.DOUBLE_KICK, 1],
			[Move.POISON_STING, 1],
			[Move.PECK, 1],
			[Move.FOCUS_ENERGY, 1],
			[Move.THRASH, 22],
			[Move.MEGAHORN, 43]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.CLEFAIRY]: {
		levelUp: [
			[Move.POUND, 1],
			[Move.GROWL, 1],
			[Move.ENCORE, 5],
			[Move.SING, 9],
			[Move.DOUBLE_SLAP, 13],
			[Move.FOLLOW_ME, 17],
			[Move.MINIMIZE, 21],
			[Move.DEFENSE_CURL, 25],
			[Move.METRONOME, 29],
			[Move.COSMIC_POWER, 33],
			[Move.MOONLIGHT, 37],
			[Move.LIGHT_SCREEN, 41],
			[Move.METEOR_MASH, 45]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.METRONOME,
			Move.SOFT_BOILED,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.DIG,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FIRE_BLAST,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.CALM_MIND,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.CLEFABLE]: {
		levelUp: [
			[Move.DOUBLE_SLAP, 1],
			[Move.SING, 1],
			[Move.MINIMIZE, 1],
			[Move.METRONOME, 1]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.METRONOME,
			Move.SOFT_BOILED,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.DIG,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FIRE_BLAST,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.CALM_MIND,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.VULPIX]: {
		levelUp: [
			[Move.EMBER, 1],
			[Move.TAIL_WHIP, 5],
			[Move.ROAR, 9],
			[Move.QUICK_ATTACK, 13],
			[Move.WILL_O_WISP, 17],
			[Move.CONFUSE_RAY, 21],
			[Move.IMPRISON, 25],
			[Move.FLAMETHROWER, 29],
			[Move.SAFEGUARD, 33],
			[Move.GRUDGE, 37],
			[Move.FIRE_SPIN, 41]
		],
		egg: [
			Move.DISABLE,
			Move.HYPNOSIS,
			Move.FLAIL,
			Move.SPITE,
			Move.FEINT_ATTACK,
			Move.PSYCH_UP,
			Move.HEAT_WAVE,
			Move.HOWL
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.OVERHEAT
		]
	},
	[Species.VULPIX_ALOLA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.NINETALES]: {
		levelUp: [
			[Move.EMBER, 1],
			[Move.QUICK_ATTACK, 1],
			[Move.CONFUSE_RAY, 1],
			[Move.SAFEGUARD, 1],
			[Move.FIRE_SPIN, 45]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.HYPER_BEAM,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.OVERHEAT
		]
	},
	[Species.NINETALES_ALOLA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.JIGGLYPUFF]: {
		levelUp: [
			[Move.SING, 1],
			[Move.DEFENSE_CURL, 4],
			[Move.POUND, 9],
			[Move.DISABLE, 14],
			[Move.ROLLOUT, 19],
			[Move.DOUBLE_SLAP, 24],
			[Move.REST, 29],
			[Move.BODY_SLAM, 34],
			[Move.MIMIC, 39],
			[Move.HYPER_VOICE, 44],
			[Move.DOUBLE_EDGE, 49]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.DIG,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FIRE_BLAST,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.WIGGLYTUFF]: {
		levelUp: [
			[Move.DOUBLE_SLAP, 1],
			[Move.SING, 1],
			[Move.DISABLE, 1],
			[Move.DEFENSE_CURL, 1]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.DIG,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FIRE_BLAST,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.ZUBAT]: {
		levelUp: [
			[Move.LEECH_LIFE, 1],
			[Move.ASTONISH, 6],
			[Move.SUPERSONIC, 11],
			[Move.BITE, 16],
			[Move.WING_ATTACK, 21],
			[Move.CONFUSE_RAY, 26],
			[Move.AIR_CUTTER, 31],
			[Move.MEAN_LOOK, 36],
			[Move.POISON_FANG, 41],
			[Move.HAZE, 46]
		],
		egg: [
			Move.GUST,
			Move.WHIRLWIND,
			Move.QUICK_ATTACK,
			Move.CURSE,
			Move.FEINT_ATTACK,
			Move.PURSUIT
		],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.GOLBAT]: {
		levelUp: [
			[Move.SUPERSONIC, 1],
			[Move.SCREECH, 1],
			[Move.LEECH_LIFE, 1],
			[Move.ASTONISH, 1],
			[Move.ASTONISH, 6],
			[Move.SUPERSONIC, 11],
			[Move.BITE, 16],
			[Move.WING_ATTACK, 21],
			[Move.CONFUSE_RAY, 28],
			[Move.AIR_CUTTER, 35],
			[Move.MEAN_LOOK, 42],
			[Move.POISON_FANG, 49],
			[Move.HAZE, 56]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.ODDISH]: {
		levelUp: [
			[Move.ABSORB, 1],
			[Move.SWEET_SCENT, 7],
			[Move.POISON_POWDER, 14],
			[Move.STUN_SPORE, 16],
			[Move.SLEEP_POWDER, 18],
			[Move.ACID, 23],
			[Move.MOONLIGHT, 32],
			[Move.PETAL_DANCE, 39]
		],
		egg: [
			Move.SWORDS_DANCE,
			Move.RAZOR_LEAF,
			Move.FLAIL,
			Move.CHARM,
			Move.SYNTHESIS,
			Move.INGRAIN
		],
		tutor: [
			Move.SWORDS_DANCE,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.BULLET_SEED
		]
	},
	[Species.GLOOM]: {
		levelUp: [
			[Move.ABSORB, 1],
			[Move.POISON_POWDER, 1],
			[Move.SWEET_SCENT, 1],
			[Move.SWEET_SCENT, 7],
			[Move.POISON_POWDER, 14],
			[Move.STUN_SPORE, 16],
			[Move.SLEEP_POWDER, 18],
			[Move.ACID, 24],
			[Move.MOONLIGHT, 35],
			[Move.PETAL_DANCE, 44]
		],
		egg: [],
		tutor: [
			Move.SWORDS_DANCE,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.BULLET_SEED
		]
	},
	[Species.VILEPLUME]: {
		levelUp: [
			[Move.ABSORB, 1],
			[Move.MEGA_DRAIN, 1],
			[Move.STUN_SPORE, 1],
			[Move.AROMATHERAPY, 1],
			[Move.PETAL_DANCE, 44]
		],
		egg: [],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.HYPER_BEAM,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.BULLET_SEED
		]
	},
	[Species.PARAS]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.STUN_SPORE, 7],
			[Move.POISON_POWDER, 13],
			[Move.LEECH_LIFE, 19],
			[Move.SPORE, 25],
			[Move.SLASH, 31],
			[Move.GROWTH, 37],
			[Move.GIGA_DRAIN, 43],
			[Move.AROMATHERAPY, 49]
		],
		egg: [
			Move.PSYBEAM,
			Move.COUNTER,
			Move.SCREECH,
			Move.LIGHT_SCREEN,
			Move.FLAIL,
			Move.FALSE_SWIPE,
			Move.PURSUIT,
			Move.SWEET_SCENT
		],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.SOLAR_BEAM,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.BULLET_SEED,
			Move.AERIAL_ACE
		]
	},
	[Species.PARASECT]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.POISON_POWDER, 1],
			[Move.STUN_SPORE, 1],
			[Move.STUN_SPORE, 7],
			[Move.POISON_POWDER, 13],
			[Move.LEECH_LIFE, 19],
			[Move.SPORE, 27],
			[Move.SLASH, 35],
			[Move.GROWTH, 43],
			[Move.GIGA_DRAIN, 51],
			[Move.AROMATHERAPY, 59]
		],
		egg: [],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.HYPER_BEAM,
			Move.SOLAR_BEAM,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.BULLET_SEED,
			Move.AERIAL_ACE
		]
	},
	[Species.VENONAT]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.DISABLE, 1],
			[Move.FORESIGHT, 1],
			[Move.SUPERSONIC, 9],
			[Move.CONFUSION, 17],
			[Move.POISON_POWDER, 20],
			[Move.LEECH_LIFE, 25],
			[Move.STUN_SPORE, 28],
			[Move.PSYBEAM, 33],
			[Move.SLEEP_POWDER, 36],
			[Move.PSYCHIC, 41]
		],
		egg: [
			Move.SCREECH,
			Move.GIGA_DRAIN,
			Move.BATON_PASS,
			Move.SIGNAL_BEAM
		],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SKILL_SWAP,
			Move.SECRET_POWER
		]
	},
	[Species.VENOMOTH]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.SUPERSONIC, 1],
			[Move.DISABLE, 1],
			[Move.FORESIGHT, 1],
			[Move.SILVER_WIND, 1],
			[Move.SUPERSONIC, 9],
			[Move.CONFUSION, 17],
			[Move.POISON_POWDER, 20],
			[Move.LEECH_LIFE, 25],
			[Move.STUN_SPORE, 28],
			[Move.GUST, 31],
			[Move.PSYBEAM, 36],
			[Move.SLEEP_POWDER, 42],
			[Move.PSYCHIC, 52]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SKILL_SWAP,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.DIGLETT]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.SAND_ATTACK, 1],
			[Move.GROWL, 5],
			[Move.MAGNITUDE, 9],
			[Move.DIG, 17],
			[Move.FURY_SWIPES, 21],
			[Move.MUD_SLAP, 25],
			[Move.SLASH, 33],
			[Move.EARTHQUAKE, 41],
			[Move.FISSURE, 49]
		],
		egg: [
			Move.SCREECH,
			Move.ROCK_SLIDE,
			Move.FEINT_ATTACK,
			Move.PURSUIT,
			Move.ANCIENT_POWER,
			Move.BEAT_UP,
			Move.UPROAR
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE
		]
	},
	[Species.DIGLETT_ALOLA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DUGTRIO]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.SAND_ATTACK, 1],
			[Move.GROWL, 1],
			[Move.TRI_ATTACK, 1],
			[Move.GROWL, 5],
			[Move.MAGNITUDE, 9],
			[Move.DIG, 17],
			[Move.FURY_SWIPES, 21],
			[Move.MUD_SLAP, 25],
			[Move.SAND_TOMB, 26],
			[Move.SLASH, 38],
			[Move.EARTHQUAKE, 51],
			[Move.FISSURE, 64]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.HYPER_BEAM,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE
		]
	},
	[Species.DUGTRIO_ALOLA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MEOWTH]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.GROWL, 1],
			[Move.BITE, 10],
			[Move.PAY_DAY, 18],
			[Move.FEINT_ATTACK, 25],
			[Move.SCREECH, 31],
			[Move.FURY_SWIPES, 36],
			[Move.SLASH, 40],
			[Move.FAKE_OUT, 43],
			[Move.SWAGGER, 45]
		],
		egg: [
			Move.HYPNOSIS,
			Move.AMNESIA,
			Move.SPITE,
			Move.CHARM,
			Move.PSYCH_UP,
			Move.ASSIST
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.MEOWTH_ALOLA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MEOWTH_GALAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PERSIAN]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.BITE, 1],
			[Move.GROWL, 1],
			[Move.BITE, 10],
			[Move.PAY_DAY, 18],
			[Move.FEINT_ATTACK, 25],
			[Move.SCREECH, 34],
			[Move.FURY_SWIPES, 42],
			[Move.SLASH, 49],
			[Move.FAKE_OUT, 55],
			[Move.SWAGGER, 61]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.HYPER_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.PERSIAN_ALOLA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PSYDUCK]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.WATER_SPORT, 1],
			[Move.TAIL_WHIP, 5],
			[Move.DISABLE, 10],
			[Move.CONFUSION, 16],
			[Move.SCREECH, 23],
			[Move.PSYCH_UP, 31],
			[Move.FURY_SWIPES, 40],
			[Move.HYDRO_PUMP, 50]
		],
		egg: [
			Move.PSYBEAM,
			Move.PSYCHIC,
			Move.HYPNOSIS,
			Move.LIGHT_SCREEN,
			Move.FORESIGHT,
			Move.CROSS_CHOP,
			Move.FUTURE_SIGHT,
			Move.REFRESH
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.AERIAL_ACE,
			Move.CALM_MIND,
			Move.WATER_PULSE
		]
	},
	[Species.GOLDUCK]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.TAIL_WHIP, 1],
			[Move.DISABLE, 1],
			[Move.WATER_SPORT, 1],
			[Move.TAIL_WHIP, 5],
			[Move.DISABLE, 10],
			[Move.CONFUSION, 16],
			[Move.SCREECH, 23],
			[Move.PSYCH_UP, 31],
			[Move.FURY_SWIPES, 44],
			[Move.HYDRO_PUMP, 58]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.AERIAL_ACE,
			Move.CALM_MIND,
			Move.WATER_PULSE
		]
	},
	[Species.MANKEY]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.LEER, 1],
			[Move.LOW_KICK, 6],
			[Move.KARATE_CHOP, 11],
			[Move.FURY_SWIPES, 16],
			[Move.FOCUS_ENERGY, 21],
			[Move.SEISMIC_TOSS, 26],
			[Move.CROSS_CHOP, 31],
			[Move.SWAGGER, 36],
			[Move.SCREECH, 41],
			[Move.THRASH, 46]
		],
		egg: [
			Move.COUNTER,
			Move.MEDITATE,
			Move.ROCK_SLIDE,
			Move.REVERSAL,
			Move.FORESIGHT,
			Move.BEAT_UP,
			Move.SMELLING_SALTS,
			Move.REVENGE
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.METRONOME,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.OVERHEAT,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.BULK_UP
		]
	},
	[Species.PRIMEAPE]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.LEER, 1],
			[Move.LOW_KICK, 1],
			[Move.RAGE, 1],
			[Move.LOW_KICK, 6],
			[Move.KARATE_CHOP, 11],
			[Move.FURY_SWIPES, 16],
			[Move.FOCUS_ENERGY, 21],
			[Move.SEISMIC_TOSS, 26],
			[Move.RAGE, 28],
			[Move.CROSS_CHOP, 35],
			[Move.SWAGGER, 44],
			[Move.SCREECH, 53],
			[Move.THRASH, 62]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.METRONOME,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.OVERHEAT,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.BULK_UP
		]
	},
	[Species.GROWLITHE]: {
		levelUp: [
			[Move.BITE, 1],
			[Move.ROAR, 1],
			[Move.EMBER, 7],
			[Move.LEER, 13],
			[Move.ODOR_SLEUTH, 19],
			[Move.TAKE_DOWN, 25],
			[Move.FLAME_WHEEL, 31],
			[Move.HELPING_HAND, 37],
			[Move.AGILITY, 43],
			[Move.FLAMETHROWER, 49]
		],
		egg: [
			Move.BODY_SLAM,
			Move.THRASH,
			Move.FIRE_SPIN,
			Move.SAFEGUARD,
			Move.CRUNCH,
			Move.HEAT_WAVE,
			Move.HOWL
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.STRENGTH,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.OVERHEAT,
			Move.AERIAL_ACE
		]
	},
	[Species.GROWLITHE_HISUI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ARCANINE]: {
		levelUp: [
			[Move.BITE, 1],
			[Move.ROAR, 1],
			[Move.EMBER, 1],
			[Move.ODOR_SLEUTH, 1],
			[Move.EXTREME_SPEED, 49]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.OVERHEAT,
			Move.AERIAL_ACE
		]
	},
	[Species.ARCANINE_HISUI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.POLIWAG]: {
		levelUp: [
			[Move.BUBBLE, 1],
			[Move.HYPNOSIS, 7],
			[Move.WATER_GUN, 13],
			[Move.DOUBLE_SLAP, 19],
			[Move.RAIN_DANCE, 25],
			[Move.BODY_SLAM, 31],
			[Move.BELLY_DRUM, 37],
			[Move.HYDRO_PUMP, 43]
		],
		egg: [
			Move.MIST,
			Move.BUBBLE_BEAM,
			Move.HAZE,
			Move.SPLASH,
			Move.MIND_READER,
			Move.ICE_BALL,
			Move.WATER_SPORT
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.DIG,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.POLIWHIRL]: {
		levelUp: [
			[Move.WATER_GUN, 1],
			[Move.HYPNOSIS, 1],
			[Move.BUBBLE, 1],
			[Move.HYPNOSIS, 7],
			[Move.WATER_GUN, 13],
			[Move.DOUBLE_SLAP, 19],
			[Move.RAIN_DANCE, 27],
			[Move.BODY_SLAM, 35],
			[Move.BELLY_DRUM, 43],
			[Move.HYDRO_PUMP, 51]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.METRONOME,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.POLIWRATH]: {
		levelUp: [
			[Move.DOUBLE_SLAP, 1],
			[Move.WATER_GUN, 1],
			[Move.SUBMISSION, 1],
			[Move.HYPNOSIS, 1],
			[Move.SUBMISSION, 35],
			[Move.MIND_READER, 51]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.METRONOME,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.ROCK_TOMB,
			Move.BULK_UP,
			Move.WATER_PULSE
		]
	},
	[Species.ABRA]: {
		levelUp: [
			[Move.TELEPORT, 1]
		],
		egg: [
			Move.FIRE_PUNCH,
			Move.ICE_PUNCH,
			Move.THUNDER_PUNCH,
			Move.BARRIER,
			Move.ENCORE,
			Move.KNOCK_OFF
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.METRONOME,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.TORMENT,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.SKILL_SWAP,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.CALM_MIND,
			Move.SHOCK_WAVE
		]
	},
	[Species.KADABRA]: {
		levelUp: [
			[Move.CONFUSION, 1],
			[Move.TELEPORT, 1],
			[Move.KINESIS, 1],
			[Move.CONFUSION, 16],
			[Move.DISABLE, 18],
			[Move.PSYBEAM, 21],
			[Move.REFLECT, 23],
			[Move.RECOVER, 25],
			[Move.FUTURE_SIGHT, 30],
			[Move.ROLE_PLAY, 33],
			[Move.PSYCHIC, 36],
			[Move.TRICK, 43]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.METRONOME,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.TORMENT,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.SKILL_SWAP,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.CALM_MIND,
			Move.SHOCK_WAVE
		]
	},
	[Species.ALAKAZAM]: {
		levelUp: [
			[Move.CONFUSION, 1],
			[Move.TELEPORT, 1],
			[Move.KINESIS, 1],
			[Move.CONFUSION, 16],
			[Move.DISABLE, 18],
			[Move.PSYBEAM, 21],
			[Move.REFLECT, 23],
			[Move.RECOVER, 25],
			[Move.FUTURE_SIGHT, 30],
			[Move.CALM_MIND, 33],
			[Move.PSYCHIC, 36],
			[Move.TRICK, 43]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.METRONOME,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.TORMENT,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.SKILL_SWAP,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.CALM_MIND,
			Move.SHOCK_WAVE
		]
	},
	[Species.MACHOP]: {
		levelUp: [
			[Move.LEER, 1],
			[Move.LOW_KICK, 1],
			[Move.FOCUS_ENERGY, 7],
			[Move.KARATE_CHOP, 13],
			[Move.SEISMIC_TOSS, 19],
			[Move.FORESIGHT, 22],
			[Move.REVENGE, 25],
			[Move.VITAL_THROW, 31],
			[Move.SUBMISSION, 37],
			[Move.CROSS_CHOP, 40],
			[Move.SCARY_FACE, 43],
			[Move.DYNAMIC_PUNCH, 49]
		],
		egg: [
			Move.ROLLING_KICK,
			Move.COUNTER,
			Move.MEDITATE,
			Move.LIGHT_SCREEN,
			Move.ROCK_SLIDE,
			Move.ENCORE,
			Move.SMELLING_SALTS
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.METRONOME,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.BULK_UP
		]
	},
	[Species.MACHOKE]: {
		levelUp: [
			[Move.LEER, 1],
			[Move.LOW_KICK, 1],
			[Move.FOCUS_ENERGY, 1],
			[Move.FOCUS_ENERGY, 7],
			[Move.KARATE_CHOP, 13],
			[Move.SEISMIC_TOSS, 19],
			[Move.FORESIGHT, 22],
			[Move.REVENGE, 25],
			[Move.VITAL_THROW, 33],
			[Move.SUBMISSION, 41],
			[Move.CROSS_CHOP, 46],
			[Move.SCARY_FACE, 51],
			[Move.DYNAMIC_PUNCH, 59]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.METRONOME,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.BULK_UP
		]
	},
	[Species.MACHAMP]: {
		levelUp: [
			[Move.LEER, 1],
			[Move.LOW_KICK, 1],
			[Move.FOCUS_ENERGY, 1],
			[Move.FOCUS_ENERGY, 7],
			[Move.KARATE_CHOP, 13],
			[Move.SEISMIC_TOSS, 19],
			[Move.FORESIGHT, 22],
			[Move.REVENGE, 25],
			[Move.VITAL_THROW, 33],
			[Move.SUBMISSION, 41],
			[Move.CROSS_CHOP, 46],
			[Move.SCARY_FACE, 51],
			[Move.DYNAMIC_PUNCH, 59]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.METRONOME,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.BULK_UP
		]
	},
	[Species.BELLSPROUT]: {
		levelUp: [
			[Move.VINE_WHIP, 1],
			[Move.GROWTH, 6],
			[Move.WRAP, 11],
			[Move.SLEEP_POWDER, 15],
			[Move.POISON_POWDER, 17],
			[Move.STUN_SPORE, 19],
			[Move.ACID, 23],
			[Move.SWEET_SCENT, 30],
			[Move.RAZOR_LEAF, 37],
			[Move.SLAM, 45]
		],
		egg: [
			Move.SWORDS_DANCE,
			Move.REFLECT,
			Move.LEECH_LIFE,
			Move.ENCORE,
			Move.SYNTHESIS,
			Move.INGRAIN,
			Move.MAGICAL_LEAF
		],
		tutor: [
			Move.SWORDS_DANCE,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.BULLET_SEED
		]
	},
	[Species.WEEPINBELL]: {
		levelUp: [
			[Move.VINE_WHIP, 1],
			[Move.WRAP, 1],
			[Move.GROWTH, 1],
			[Move.GROWTH, 6],
			[Move.WRAP, 11],
			[Move.SLEEP_POWDER, 15],
			[Move.POISON_POWDER, 17],
			[Move.STUN_SPORE, 19],
			[Move.ACID, 24],
			[Move.SWEET_SCENT, 33],
			[Move.RAZOR_LEAF, 42],
			[Move.SLAM, 54]
		],
		egg: [],
		tutor: [
			Move.SWORDS_DANCE,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.BULLET_SEED
		]
	},
	[Species.VICTREEBEL]: {
		levelUp: [
			[Move.VINE_WHIP, 1],
			[Move.RAZOR_LEAF, 1],
			[Move.SLEEP_POWDER, 1],
			[Move.SWEET_SCENT, 1],
			[Move.STOCKPILE, 1],
			[Move.SPIT_UP, 1],
			[Move.SWALLOW, 1]
		],
		egg: [],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.HYPER_BEAM,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.BULLET_SEED
		]
	},
	[Species.TENTACOOL]: {
		levelUp: [
			[Move.POISON_STING, 1],
			[Move.SUPERSONIC, 6],
			[Move.CONSTRICT, 12],
			[Move.ACID, 19],
			[Move.BUBBLE_BEAM, 25],
			[Move.WRAP, 30],
			[Move.BARRIER, 36],
			[Move.SCREECH, 43],
			[Move.HYDRO_PUMP, 49]
		],
		egg: [
			Move.AURORA_BEAM,
			Move.CONFUSE_RAY,
			Move.HAZE,
			Move.SAFEGUARD,
			Move.RAPID_SPIN,
			Move.MIRROR_COAT
		],
		tutor: [
			Move.SWORDS_DANCE,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.TENTACRUEL]: {
		levelUp: [
			[Move.POISON_STING, 1],
			[Move.SUPERSONIC, 1],
			[Move.CONSTRICT, 1],
			[Move.SUPERSONIC, 6],
			[Move.CONSTRICT, 12],
			[Move.ACID, 19],
			[Move.BUBBLE_BEAM, 25],
			[Move.WRAP, 30],
			[Move.BARRIER, 38],
			[Move.SCREECH, 47],
			[Move.HYDRO_PUMP, 55]
		],
		egg: [],
		tutor: [
			Move.SWORDS_DANCE,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.GEODUDE]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.DEFENSE_CURL, 1],
			[Move.MUD_SPORT, 6],
			[Move.ROCK_THROW, 11],
			[Move.MAGNITUDE, 16],
			[Move.SELF_DESTRUCT, 21],
			[Move.ROLLOUT, 26],
			[Move.ROCK_BLAST, 31],
			[Move.EARTHQUAKE, 36],
			[Move.EXPLOSION, 41],
			[Move.DOUBLE_EDGE, 46]
		],
		egg: [
			Move.MEGA_PUNCH,
			Move.ROCK_SLIDE,
			Move.BLOCK
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.METRONOME,
			Move.EXPLOSION,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB
		]
	},
	[Species.GEODUDE_ALOLA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GRAVELER]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.ROCK_THROW, 1],
			[Move.DEFENSE_CURL, 1],
			[Move.MUD_SPORT, 1],
			[Move.MUD_SPORT, 6],
			[Move.ROCK_THROW, 11],
			[Move.MAGNITUDE, 16],
			[Move.SELF_DESTRUCT, 21],
			[Move.ROLLOUT, 29],
			[Move.ROCK_BLAST, 37],
			[Move.EARTHQUAKE, 45],
			[Move.EXPLOSION, 53],
			[Move.DOUBLE_EDGE, 62]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.METRONOME,
			Move.EXPLOSION,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB
		]
	},
	[Species.GRAVELER_ALOLA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GOLEM]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.ROCK_THROW, 1],
			[Move.DEFENSE_CURL, 1],
			[Move.MUD_SPORT, 1],
			[Move.MUD_SPORT, 6],
			[Move.ROCK_THROW, 11],
			[Move.MAGNITUDE, 16],
			[Move.SELF_DESTRUCT, 21],
			[Move.ROLLOUT, 29],
			[Move.ROCK_BLAST, 37],
			[Move.EARTHQUAKE, 45],
			[Move.EXPLOSION, 53],
			[Move.DOUBLE_EDGE, 62]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.METRONOME,
			Move.EXPLOSION,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB
		]
	},
	[Species.GOLEM_ALOLA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PONYTA]: {
		levelUp: [
			[Move.QUICK_ATTACK, 1],
			[Move.GROWL, 5],
			[Move.TAIL_WHIP, 9],
			[Move.EMBER, 14],
			[Move.STOMP, 19],
			[Move.FIRE_SPIN, 25],
			[Move.TAKE_DOWN, 31],
			[Move.AGILITY, 38],
			[Move.BOUNCE, 45],
			[Move.FIRE_BLAST, 53]
		],
		egg: [
			Move.DOUBLE_KICK,
			Move.THRASH,
			Move.DOUBLE_EDGE,
			Move.HYPNOSIS,
			Move.FLAME_WHEEL,
			Move.CHARM
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.OVERHEAT
		]
	},
	[Species.PONYTA_GALAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.RAPIDASH]: {
		levelUp: [
			[Move.TAIL_WHIP, 1],
			[Move.GROWL, 1],
			[Move.EMBER, 1],
			[Move.QUICK_ATTACK, 1],
			[Move.GROWL, 5],
			[Move.TAIL_WHIP, 9],
			[Move.EMBER, 14],
			[Move.STOMP, 19],
			[Move.FIRE_SPIN, 25],
			[Move.TAKE_DOWN, 31],
			[Move.AGILITY, 38],
			[Move.FURY_ATTACK, 40],
			[Move.BOUNCE, 50],
			[Move.FIRE_BLAST, 63]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.OVERHEAT
		]
	},
	[Species.RAPIDASH_GALAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SLOWPOKE]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.CURSE, 1],
			[Move.YAWN, 1],
			[Move.GROWL, 6],
			[Move.WATER_GUN, 13],
			[Move.CONFUSION, 17],
			[Move.DISABLE, 24],
			[Move.HEADBUTT, 29],
			[Move.AMNESIA, 36],
			[Move.PSYCHIC, 40],
			[Move.PSYCH_UP, 47]
		],
		egg: [
			Move.STOMP,
			Move.SNORE,
			Move.BELLY_DRUM,
			Move.SLEEP_TALK,
			Move.SAFEGUARD,
			Move.FUTURE_SIGHT,
			Move.MUD_SPORT
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.HAIL,
			Move.FACADE,
			Move.SKILL_SWAP,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.CALM_MIND,
			Move.WATER_PULSE
		]
	},
	[Species.SLOWPOKE_GALAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SLOWBRO]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.GROWL, 1],
			[Move.CURSE, 1],
			[Move.YAWN, 1],
			[Move.GROWL, 6],
			[Move.WATER_GUN, 13],
			[Move.CONFUSION, 17],
			[Move.DISABLE, 24],
			[Move.HEADBUTT, 29],
			[Move.AMNESIA, 36],
			[Move.WITHDRAW, 37],
			[Move.PSYCHIC, 44],
			[Move.PSYCH_UP, 55]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SKILL_SWAP,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.CALM_MIND,
			Move.WATER_PULSE
		]
	},
	[Species.SLOWBRO_GALAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MAGNEMITE]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.METAL_SOUND, 1],
			[Move.THUNDER_SHOCK, 6],
			[Move.SUPERSONIC, 11],
			[Move.SONIC_BOOM, 16],
			[Move.THUNDER_WAVE, 21],
			[Move.SPARK, 26],
			[Move.LOCK_ON, 32],
			[Move.SWIFT, 38],
			[Move.SCREECH, 44],
			[Move.ZAP_CANNON, 50]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE
		]
	},
	[Species.MAGNETON]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.SUPERSONIC, 1],
			[Move.THUNDER_SHOCK, 1],
			[Move.METAL_SOUND, 1],
			[Move.THUNDER_SHOCK, 6],
			[Move.SUPERSONIC, 11],
			[Move.SONIC_BOOM, 16],
			[Move.THUNDER_WAVE, 21],
			[Move.SPARK, 26],
			[Move.LOCK_ON, 35],
			[Move.TRI_ATTACK, 44],
			[Move.SCREECH, 53],
			[Move.ZAP_CANNON, 62]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE
		]
	},
	[Species.FARFETCHD]: {
		levelUp: [
			[Move.PECK, 1],
			[Move.SAND_ATTACK, 6],
			[Move.LEER, 11],
			[Move.FURY_ATTACK, 16],
			[Move.KNOCK_OFF, 21],
			[Move.FURY_CUTTER, 26],
			[Move.SWORDS_DANCE, 31],
			[Move.AGILITY, 36],
			[Move.SLASH, 41],
			[Move.FALSE_SWIPE, 46]
		],
		egg: [
			Move.GUST,
			Move.QUICK_ATTACK,
			Move.MIRROR_MOVE,
			Move.CURSE,
			Move.FLAIL,
			Move.FORESIGHT,
			Move.STEEL_WING,
			Move.FEATHER_DANCE
		],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.FLY,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.FARFETCHD_GALAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DODUO]: {
		levelUp: [
			[Move.GROWL, 1],
			[Move.PECK, 1],
			[Move.PURSUIT, 9],
			[Move.FURY_ATTACK, 13],
			[Move.TRI_ATTACK, 21],
			[Move.RAGE, 25],
			[Move.UPROAR, 33],
			[Move.DRILL_PECK, 37],
			[Move.AGILITY, 45]
		],
		egg: [
			Move.SUPERSONIC,
			Move.QUICK_ATTACK,
			Move.HAZE,
			Move.FLAIL,
			Move.FEINT_ATTACK,
			Move.ENDEAVOR
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.DODRIO]: {
		levelUp: [
			[Move.FURY_ATTACK, 1],
			[Move.GROWL, 1],
			[Move.PECK, 1],
			[Move.PURSUIT, 1],
			[Move.PURSUIT, 9],
			[Move.FURY_ATTACK, 13],
			[Move.TRI_ATTACK, 21],
			[Move.RAGE, 25],
			[Move.UPROAR, 38],
			[Move.DRILL_PECK, 47],
			[Move.AGILITY, 60]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.HYPER_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.SEEL]: {
		levelUp: [
			[Move.HEADBUTT, 1],
			[Move.GROWL, 9],
			[Move.ICY_WIND, 17],
			[Move.AURORA_BEAM, 21],
			[Move.REST, 29],
			[Move.TAKE_DOWN, 37],
			[Move.ICE_BEAM, 41],
			[Move.SAFEGUARD, 49]
		],
		egg: [
			Move.SLAM,
			Move.HORN_DRILL,
			Move.DISABLE,
			Move.LICK,
			Move.PERISH_SONG,
			Move.ENCORE,
			Move.FAKE_OUT,
			Move.ICICLE_SPEAR
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.DEWGONG]: {
		levelUp: [
			[Move.HEADBUTT, 1],
			[Move.GROWL, 1],
			[Move.AURORA_BEAM, 1],
			[Move.ICY_WIND, 1],
			[Move.SIGNAL_BEAM, 1],
			[Move.GROWL, 9],
			[Move.ICY_WIND, 17],
			[Move.AURORA_BEAM, 21],
			[Move.REST, 29],
			[Move.SHEER_COLD, 34],
			[Move.TAKE_DOWN, 42],
			[Move.ICE_BEAM, 51],
			[Move.SAFEGUARD, 64]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.GRIMER]: {
		levelUp: [
			[Move.POUND, 1],
			[Move.POISON_GAS, 1],
			[Move.HARDEN, 4],
			[Move.DISABLE, 8],
			[Move.SLUDGE, 13],
			[Move.MINIMIZE, 19],
			[Move.SCREECH, 26],
			[Move.ACID_ARMOR, 34],
			[Move.SLUDGE_BOMB, 43],
			[Move.MEMENTO, 53]
		],
		egg: [
			Move.HAZE,
			Move.LICK,
			Move.EXPLOSION,
			Move.CURSE,
			Move.MEAN_LOOK,
			Move.IMPRISON,
			Move.SHADOW_PUNCH
		],
		tutor: [
			Move.BODY_SLAM,
			Move.MIMIC,
			Move.EXPLOSION,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.SHOCK_WAVE
		]
	},
	[Species.GRIMER_ALOLA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MUK]: {
		levelUp: [
			[Move.POUND, 1],
			[Move.HARDEN, 1],
			[Move.POISON_GAS, 1],
			[Move.HARDEN, 4],
			[Move.DISABLE, 8],
			[Move.SLUDGE, 13],
			[Move.MINIMIZE, 19],
			[Move.SCREECH, 26],
			[Move.ACID_ARMOR, 34],
			[Move.SLUDGE_BOMB, 47],
			[Move.MEMENTO, 61]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.MIMIC,
			Move.EXPLOSION,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.SHOCK_WAVE
		]
	},
	[Species.MUK_ALOLA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SHELLDER]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.WITHDRAW, 1],
			[Move.ICICLE_SPEAR, 8],
			[Move.SUPERSONIC, 15],
			[Move.AURORA_BEAM, 22],
			[Move.PROTECT, 29],
			[Move.LEER, 36],
			[Move.CLAMP, 43],
			[Move.ICE_BEAM, 50]
		],
		egg: [
			Move.TAKE_DOWN,
			Move.BUBBLE_BEAM,
			Move.SCREECH,
			Move.BARRIER,
			Move.RAPID_SPIN,
			Move.ICICLE_SPEAR
		],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.EXPLOSION,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.CLOYSTER]: {
		levelUp: [
			[Move.SUPERSONIC, 1],
			[Move.AURORA_BEAM, 1],
			[Move.WITHDRAW, 1],
			[Move.PROTECT, 1],
			[Move.SPIKES, 36],
			[Move.SPIKE_CANNON, 43]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.EXPLOSION,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.TORMENT,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.GASTLY]: {
		levelUp: [
			[Move.HYPNOSIS, 1],
			[Move.LICK, 1],
			[Move.SPITE, 8],
			[Move.CURSE, 13],
			[Move.NIGHT_SHADE, 16],
			[Move.CONFUSE_RAY, 21],
			[Move.DREAM_EATER, 28],
			[Move.DESTINY_BOND, 33],
			[Move.SHADOW_BALL, 36],
			[Move.NIGHTMARE, 41],
			[Move.MEAN_LOOK, 48]
		],
		egg: [
			Move.HAZE,
			Move.PSYWAVE,
			Move.EXPLOSION,
			Move.PERISH_SONG,
			Move.WILL_O_WISP,
			Move.GRUDGE,
			Move.ASTONISH
		],
		tutor: [
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.EXPLOSION,
			Move.SUBSTITUTE
		],
		machine: [
			Move.THUNDERBOLT,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SKILL_SWAP,
			Move.SNATCH,
			Move.SECRET_POWER
		]
	},
	[Species.HAUNTER]: {
		levelUp: [
			[Move.HYPNOSIS, 1],
			[Move.LICK, 1],
			[Move.SPITE, 1],
			[Move.SPITE, 8],
			[Move.CURSE, 13],
			[Move.NIGHT_SHADE, 16],
			[Move.CONFUSE_RAY, 21],
			[Move.SHADOW_PUNCH, 25],
			[Move.DREAM_EATER, 31],
			[Move.DESTINY_BOND, 39],
			[Move.SHADOW_BALL, 45],
			[Move.NIGHTMARE, 53],
			[Move.MEAN_LOOK, 64]
		],
		egg: [],
		tutor: [
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.EXPLOSION,
			Move.SUBSTITUTE
		],
		machine: [
			Move.THUNDERBOLT,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SKILL_SWAP,
			Move.SNATCH,
			Move.SECRET_POWER
		]
	},
	[Species.GENGAR]: {
		levelUp: [
			[Move.HYPNOSIS, 1],
			[Move.LICK, 1],
			[Move.SPITE, 1],
			[Move.SPITE, 8],
			[Move.CURSE, 13],
			[Move.NIGHT_SHADE, 16],
			[Move.CONFUSE_RAY, 21],
			[Move.SHADOW_PUNCH, 25],
			[Move.DREAM_EATER, 31],
			[Move.DESTINY_BOND, 39],
			[Move.SHADOW_BALL, 45],
			[Move.NIGHTMARE, 53],
			[Move.MEAN_LOOK, 64]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.METRONOME,
			Move.DREAM_EATER,
			Move.EXPLOSION,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SKILL_SWAP,
			Move.SNATCH,
			Move.SECRET_POWER
		]
	},
	[Species.ONIX]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.SCREECH, 1],
			[Move.BIND, 8],
			[Move.ROCK_THROW, 12],
			[Move.HARDEN, 19],
			[Move.RAGE, 23],
			[Move.DRAGON_BREATH, 30],
			[Move.SANDSTORM, 34],
			[Move.SLAM, 41],
			[Move.IRON_TAIL, 45],
			[Move.SAND_TOMB, 52],
			[Move.DOUBLE_EDGE, 56]
		],
		egg: [
			Move.EXPLOSION,
			Move.ROCK_SLIDE,
			Move.FLAIL,
			Move.BLOCK
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.EXPLOSION,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SECRET_POWER,
			Move.ROCK_TOMB
		]
	},
	[Species.DROWZEE]: {
		levelUp: [
			[Move.POUND, 1],
			[Move.HYPNOSIS, 1],
			[Move.DISABLE, 7],
			[Move.CONFUSION, 11],
			[Move.HEADBUTT, 17],
			[Move.POISON_GAS, 21],
			[Move.MEDITATE, 27],
			[Move.PSYCHIC, 31],
			[Move.PSYCH_UP, 37],
			[Move.SWAGGER, 41],
			[Move.FUTURE_SIGHT, 47]
		],
		egg: [
			Move.FIRE_PUNCH,
			Move.ICE_PUNCH,
			Move.THUNDER_PUNCH,
			Move.BARRIER,
			Move.ROLE_PLAY,
			Move.ASSIST
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.METRONOME,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.TORMENT,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SKILL_SWAP,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.CALM_MIND
		]
	},
	[Species.HYPNO]: {
		levelUp: [
			[Move.POUND, 1],
			[Move.DISABLE, 1],
			[Move.CONFUSION, 1],
			[Move.HYPNOSIS, 1],
			[Move.NIGHTMARE, 1],
			[Move.DISABLE, 7],
			[Move.CONFUSION, 11],
			[Move.HEADBUTT, 17],
			[Move.POISON_GAS, 21],
			[Move.MEDITATE, 29],
			[Move.PSYCHIC, 35],
			[Move.PSYCH_UP, 43],
			[Move.SWAGGER, 49],
			[Move.FUTURE_SIGHT, 57]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.METRONOME,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.TORMENT,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SKILL_SWAP,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.CALM_MIND
		]
	},
	[Species.KRABBY]: {
		levelUp: [
			[Move.BUBBLE, 1],
			[Move.LEER, 5],
			[Move.VICE_GRIP, 12],
			[Move.HARDEN, 16],
			[Move.MUD_SHOT, 23],
			[Move.STOMP, 27],
			[Move.GUILLOTINE, 34],
			[Move.PROTECT, 38],
			[Move.CRABHAMMER, 45],
			[Move.FLAIL, 49]
		],
		egg: [
			Move.SWORDS_DANCE,
			Move.SLAM,
			Move.DIG,
			Move.HAZE,
			Move.AMNESIA,
			Move.FLAIL,
			Move.KNOCK_OFF
		],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.ROCK_TOMB,
			Move.WATER_PULSE
		]
	},
	[Species.KINGLER]: {
		levelUp: [
			[Move.VICE_GRIP, 1],
			[Move.LEER, 1],
			[Move.HARDEN, 1],
			[Move.BUBBLE, 1],
			[Move.METAL_CLAW, 1],
			[Move.LEER, 5],
			[Move.VICE_GRIP, 12],
			[Move.HARDEN, 16],
			[Move.MUD_SHOT, 23],
			[Move.STOMP, 27],
			[Move.GUILLOTINE, 38],
			[Move.PROTECT, 42],
			[Move.CRABHAMMER, 57],
			[Move.FLAIL, 65]
		],
		egg: [],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.ROCK_TOMB,
			Move.WATER_PULSE
		]
	},
	[Species.VOLTORB]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.CHARGE, 1],
			[Move.SCREECH, 8],
			[Move.SONIC_BOOM, 15],
			[Move.SPARK, 21],
			[Move.SELF_DESTRUCT, 27],
			[Move.ROLLOUT, 32],
			[Move.LIGHT_SCREEN, 37],
			[Move.SWIFT, 42],
			[Move.EXPLOSION, 46],
			[Move.MIRROR_COAT, 49]
		],
		egg: [],
		tutor: [
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.EXPLOSION,
			Move.SUBSTITUTE
		],
		machine: [
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE
		]
	},
	[Species.VOLTORB_HISUI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ELECTRODE]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.SONIC_BOOM, 1],
			[Move.SCREECH, 1],
			[Move.CHARGE, 1],
			[Move.SCREECH, 8],
			[Move.SONIC_BOOM, 15],
			[Move.SPARK, 21],
			[Move.SELF_DESTRUCT, 27],
			[Move.ROLLOUT, 34],
			[Move.LIGHT_SCREEN, 41],
			[Move.SWIFT, 48],
			[Move.EXPLOSION, 54],
			[Move.MIRROR_COAT, 59]
		],
		egg: [],
		tutor: [
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.EXPLOSION,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE
		]
	},
	[Species.ELECTRODE_HISUI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.EXEGGCUTE]: {
		levelUp: [
			[Move.HYPNOSIS, 1],
			[Move.BARRAGE, 1],
			[Move.UPROAR, 1],
			[Move.REFLECT, 7],
			[Move.LEECH_SEED, 13],
			[Move.CONFUSION, 19],
			[Move.STUN_SPORE, 25],
			[Move.POISON_POWDER, 31],
			[Move.SLEEP_POWDER, 37],
			[Move.SOLAR_BEAM, 43]
		],
		egg: [
			Move.REFLECT,
			Move.CURSE,
			Move.SYNTHESIS,
			Move.MOONLIGHT,
			Move.PSYCH_UP,
			Move.ANCIENT_POWER,
			Move.INGRAIN
		],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.EXPLOSION,
			Move.SUBSTITUTE
		],
		machine: [
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SKILL_SWAP,
			Move.SECRET_POWER,
			Move.BULLET_SEED
		]
	},
	[Species.EXEGGUTOR]: {
		levelUp: [
			[Move.CONFUSION, 1],
			[Move.HYPNOSIS, 1],
			[Move.BARRAGE, 1],
			[Move.STOMP, 19],
			[Move.EGG_BOMB, 31]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.EXPLOSION,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SKILL_SWAP,
			Move.SECRET_POWER,
			Move.BULLET_SEED
		]
	},
	[Species.EXEGGUTOR_ALOLA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CUBONE]: {
		levelUp: [
			[Move.GROWL, 1],
			[Move.TAIL_WHIP, 5],
			[Move.BONE_CLUB, 9],
			[Move.HEADBUTT, 13],
			[Move.LEER, 17],
			[Move.FOCUS_ENERGY, 21],
			[Move.BONEMERANG, 25],
			[Move.RAGE, 29],
			[Move.FALSE_SWIPE, 33],
			[Move.THRASH, 37],
			[Move.BONE_RUSH, 41],
			[Move.DOUBLE_EDGE, 45]
		],
		egg: [
			Move.SWORDS_DANCE,
			Move.SCREECH,
			Move.SKULL_BASH,
			Move.ROCK_SLIDE,
			Move.BELLY_DRUM,
			Move.PERISH_SONG,
			Move.ANCIENT_POWER
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.SWORDS_DANCE,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE
		]
	},
	[Species.MAROWAK]: {
		levelUp: [
			[Move.HEADBUTT, 1],
			[Move.TAIL_WHIP, 1],
			[Move.GROWL, 1],
			[Move.BONE_CLUB, 1],
			[Move.TAIL_WHIP, 5],
			[Move.BONE_CLUB, 9],
			[Move.HEADBUTT, 13],
			[Move.LEER, 17],
			[Move.FOCUS_ENERGY, 21],
			[Move.BONEMERANG, 25],
			[Move.RAGE, 32],
			[Move.FALSE_SWIPE, 39],
			[Move.THRASH, 46],
			[Move.BONE_RUSH, 53],
			[Move.DOUBLE_EDGE, 61]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.SWORDS_DANCE,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE
		]
	},
	[Species.MAROWAK_ALOLA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MAROWAK_TOTEM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.HITMONLEE]: {
		levelUp: [
			[Move.DOUBLE_KICK, 1],
			[Move.REVENGE, 1],
			[Move.MEDITATE, 6],
			[Move.ROLLING_KICK, 11],
			[Move.JUMP_KICK, 16],
			[Move.BRICK_BREAK, 20],
			[Move.FOCUS_ENERGY, 21],
			[Move.HIGH_JUMP_KICK, 26],
			[Move.MIND_READER, 31],
			[Move.FORESIGHT, 36],
			[Move.ENDURE, 41],
			[Move.MEGA_KICK, 46],
			[Move.REVERSAL, 51]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.METRONOME,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.BULK_UP
		]
	},
	[Species.HITMONCHAN]: {
		levelUp: [
			[Move.COMET_PUNCH, 1],
			[Move.REVENGE, 1],
			[Move.AGILITY, 7],
			[Move.PURSUIT, 13],
			[Move.MACH_PUNCH, 20],
			[Move.FIRE_PUNCH, 26],
			[Move.ICE_PUNCH, 26],
			[Move.THUNDER_PUNCH, 26],
			[Move.SKY_UPPERCUT, 32],
			[Move.MEGA_PUNCH, 38],
			[Move.DETECT, 44],
			[Move.COUNTER, 50]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.METRONOME,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.BULK_UP
		]
	},
	[Species.LICKITUNG]: {
		levelUp: [
			[Move.LICK, 1],
			[Move.SUPERSONIC, 7],
			[Move.DEFENSE_CURL, 12],
			[Move.KNOCK_OFF, 18],
			[Move.STOMP, 23],
			[Move.WRAP, 29],
			[Move.DISABLE, 34],
			[Move.SLAM, 40],
			[Move.SCREECH, 45],
			[Move.REFRESH, 51]
		],
		egg: [
			Move.BODY_SLAM,
			Move.SUBSTITUTE,
			Move.SNORE,
			Move.CURSE,
			Move.BELLY_DRUM,
			Move.SLEEP_TALK,
			Move.MAGNITUDE,
			Move.SMELLING_SALTS
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.SWORDS_DANCE,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.FLAMETHROWER,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.KOFFING]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.POISON_GAS, 1],
			[Move.SMOG, 9],
			[Move.SELF_DESTRUCT, 17],
			[Move.SLUDGE, 21],
			[Move.SMOKESCREEN, 25],
			[Move.HAZE, 33],
			[Move.EXPLOSION, 41],
			[Move.DESTINY_BOND, 45],
			[Move.MEMENTO, 49]
		],
		egg: [
			Move.PSYBEAM,
			Move.SCREECH,
			Move.PSYWAVE,
			Move.DESTINY_BOND,
			Move.PAIN_SPLIT,
			Move.WILL_O_WISP
		],
		tutor: [
			Move.MIMIC,
			Move.EXPLOSION,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE
		]
	},
	[Species.WEEZING]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.SELF_DESTRUCT, 1],
			[Move.SMOG, 1],
			[Move.POISON_GAS, 1],
			[Move.SMOG, 9],
			[Move.SELF_DESTRUCT, 17],
			[Move.SLUDGE, 21],
			[Move.SMOKESCREEN, 25],
			[Move.HAZE, 33],
			[Move.EXPLOSION, 44],
			[Move.DESTINY_BOND, 51],
			[Move.MEMENTO, 58]
		],
		egg: [],
		tutor: [
			Move.MIMIC,
			Move.EXPLOSION,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.HYPER_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE
		]
	},
	[Species.WEEZING_GALAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.RHYHORN]: {
		levelUp: [
			[Move.HORN_ATTACK, 1],
			[Move.TAIL_WHIP, 1],
			[Move.STOMP, 10],
			[Move.FURY_ATTACK, 15],
			[Move.SCARY_FACE, 24],
			[Move.ROCK_BLAST, 29],
			[Move.HORN_DRILL, 38],
			[Move.TAKE_DOWN, 43],
			[Move.EARTHQUAKE, 52],
			[Move.MEGAHORN, 57]
		],
		egg: [
			Move.SWORDS_DANCE,
			Move.COUNTER,
			Move.ROCK_SLIDE,
			Move.CURSE,
			Move.REVERSAL,
			Move.MAGNITUDE,
			Move.CRUNCH,
			Move.CRUSH_CLAW
		],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.SHOCK_WAVE
		]
	},
	[Species.RHYDON]: {
		levelUp: [
			[Move.STOMP, 1],
			[Move.HORN_ATTACK, 1],
			[Move.FURY_ATTACK, 1],
			[Move.TAIL_WHIP, 1],
			[Move.STOMP, 10],
			[Move.FURY_ATTACK, 15],
			[Move.SCARY_FACE, 24],
			[Move.ROCK_BLAST, 29],
			[Move.HORN_DRILL, 38],
			[Move.TAKE_DOWN, 46],
			[Move.EARTHQUAKE, 58],
			[Move.MEGAHORN, 66]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.SWORDS_DANCE,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.SHOCK_WAVE
		]
	},
	[Species.CHANSEY]: {
		levelUp: [
			[Move.POUND, 1],
			[Move.GROWL, 1],
			[Move.TAIL_WHIP, 5],
			[Move.REFRESH, 9],
			[Move.SOFT_BOILED, 13],
			[Move.DOUBLE_SLAP, 17],
			[Move.MINIMIZE, 23],
			[Move.SING, 29],
			[Move.EGG_BOMB, 35],
			[Move.DEFENSE_CURL, 41],
			[Move.LIGHT_SCREEN, 49],
			[Move.DOUBLE_EDGE, 57]
		],
		egg: [
			Move.METRONOME,
			Move.SUBSTITUTE,
			Move.HEAL_BELL,
			Move.PRESENT,
			Move.AROMATHERAPY
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.METRONOME,
			Move.SOFT_BOILED,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.FIRE_BLAST,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SKILL_SWAP,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.CALM_MIND,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.TANGELA]: {
		levelUp: [
			[Move.CONSTRICT, 1],
			[Move.INGRAIN, 1],
			[Move.SLEEP_POWDER, 4],
			[Move.ABSORB, 10],
			[Move.GROWTH, 13],
			[Move.POISON_POWDER, 19],
			[Move.VINE_WHIP, 22],
			[Move.BIND, 28],
			[Move.MEGA_DRAIN, 31],
			[Move.STUN_SPORE, 37],
			[Move.SLAM, 40],
			[Move.TICKLE, 46]
		],
		egg: [
			Move.MEGA_DRAIN,
			Move.LEECH_SEED,
			Move.CONFUSION,
			Move.REFLECT,
			Move.AMNESIA,
			Move.FLAIL,
			Move.NATURE_POWER
		],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.HYPER_BEAM,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.BULLET_SEED
		]
	},
	[Species.KANGASKHAN]: {
		levelUp: [
			[Move.COMET_PUNCH, 1],
			[Move.LEER, 1],
			[Move.BITE, 7],
			[Move.TAIL_WHIP, 13],
			[Move.FAKE_OUT, 19],
			[Move.MEGA_PUNCH, 25],
			[Move.RAGE, 31],
			[Move.ENDURE, 37],
			[Move.DIZZY_PUNCH, 43],
			[Move.REVERSAL, 49]
		],
		egg: [
			Move.STOMP,
			Move.DISABLE,
			Move.COUNTER,
			Move.FOCUS_ENERGY,
			Move.SUBSTITUTE,
			Move.FORESIGHT,
			Move.SAFEGUARD,
			Move.CRUSH_CLAW
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.HORSEA]: {
		levelUp: [
			[Move.BUBBLE, 1],
			[Move.SMOKESCREEN, 8],
			[Move.LEER, 15],
			[Move.WATER_GUN, 22],
			[Move.TWISTER, 29],
			[Move.AGILITY, 36],
			[Move.HYDRO_PUMP, 43],
			[Move.DRAGON_DANCE, 50]
		],
		egg: [
			Move.DISABLE,
			Move.AURORA_BEAM,
			Move.DRAGON_RAGE,
			Move.SPLASH,
			Move.FLAIL,
			Move.OCTAZOOKA,
			Move.DRAGON_BREATH
		],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.SEADRA]: {
		levelUp: [
			[Move.LEER, 1],
			[Move.WATER_GUN, 1],
			[Move.SMOKESCREEN, 1],
			[Move.BUBBLE, 1],
			[Move.SMOKESCREEN, 8],
			[Move.LEER, 15],
			[Move.WATER_GUN, 22],
			[Move.TWISTER, 29],
			[Move.AGILITY, 40],
			[Move.HYDRO_PUMP, 51],
			[Move.DRAGON_DANCE, 62]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.GOLDEEN]: {
		levelUp: [
			[Move.TAIL_WHIP, 1],
			[Move.PECK, 1],
			[Move.WATER_SPORT, 1],
			[Move.SUPERSONIC, 10],
			[Move.HORN_ATTACK, 15],
			[Move.FLAIL, 24],
			[Move.FURY_ATTACK, 29],
			[Move.WATERFALL, 38],
			[Move.HORN_DRILL, 43],
			[Move.AGILITY, 52],
			[Move.MEGAHORN, 57]
		],
		egg: [
			Move.HYDRO_PUMP,
			Move.PSYBEAM,
			Move.HAZE,
			Move.SLEEP_TALK,
			Move.MUD_SPORT
		],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.SEAKING]: {
		levelUp: [
			[Move.TAIL_WHIP, 1],
			[Move.SUPERSONIC, 1],
			[Move.PECK, 1],
			[Move.WATER_SPORT, 1],
			[Move.SUPERSONIC, 10],
			[Move.HORN_ATTACK, 15],
			[Move.FLAIL, 24],
			[Move.FURY_ATTACK, 29],
			[Move.WATERFALL, 41],
			[Move.HORN_DRILL, 49],
			[Move.AGILITY, 61],
			[Move.MEGAHORN, 69]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.STARYU]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.HARDEN, 1],
			[Move.WATER_GUN, 6],
			[Move.RAPID_SPIN, 10],
			[Move.RECOVER, 15],
			[Move.CAMOUFLAGE, 19],
			[Move.SWIFT, 24],
			[Move.BUBBLE_BEAM, 28],
			[Move.MINIMIZE, 33],
			[Move.LIGHT_SCREEN, 37],
			[Move.COSMIC_POWER, 42],
			[Move.HYDRO_PUMP, 46]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.WATERFALL,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.STARMIE]: {
		levelUp: [
			[Move.WATER_GUN, 1],
			[Move.RECOVER, 1],
			[Move.SWIFT, 1],
			[Move.RAPID_SPIN, 1],
			[Move.CONFUSE_RAY, 33]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.WATERFALL,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.FACADE,
			Move.SKILL_SWAP,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.MR_MIME]: {
		levelUp: [
			[Move.BARRIER, 1],
			[Move.CONFUSION, 5],
			[Move.SUBSTITUTE, 8],
			[Move.MEDITATE, 12],
			[Move.DOUBLE_SLAP, 15],
			[Move.LIGHT_SCREEN, 19],
			[Move.REFLECT, 19],
			[Move.MAGICAL_LEAF, 22],
			[Move.ENCORE, 26],
			[Move.PSYBEAM, 29],
			[Move.RECYCLE, 33],
			[Move.TRICK, 36],
			[Move.ROLE_PLAY, 40],
			[Move.PSYCHIC, 43],
			[Move.BATON_PASS, 47],
			[Move.SAFEGUARD, 50]
		],
		egg: [
			Move.HYPNOSIS,
			Move.MIMIC,
			Move.PSYCH_UP,
			Move.FUTURE_SIGHT,
			Move.FAKE_OUT,
			Move.TRICK
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.METRONOME,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.TORMENT,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SKILL_SWAP,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.CALM_MIND,
			Move.SHOCK_WAVE
		]
	},
	[Species.MR_MIME_GALAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SCYTHER]: {
		levelUp: [
			[Move.LEER, 1],
			[Move.QUICK_ATTACK, 1],
			[Move.FOCUS_ENERGY, 6],
			[Move.PURSUIT, 11],
			[Move.FALSE_SWIPE, 16],
			[Move.AGILITY, 21],
			[Move.WING_ATTACK, 26],
			[Move.SLASH, 31],
			[Move.SWORDS_DANCE, 36],
			[Move.DOUBLE_TEAM, 41],
			[Move.FURY_CUTTER, 46]
		],
		egg: [
			Move.RAZOR_WIND,
			Move.COUNTER,
			Move.LIGHT_SCREEN,
			Move.REVERSAL,
			Move.ENDURE,
			Move.SAFEGUARD,
			Move.BATON_PASS,
			Move.SILVER_WIND
		],
		tutor: [
			Move.SWORDS_DANCE,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.HYPER_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.JYNX]: {
		levelUp: [
			[Move.POUND, 1],
			[Move.LICK, 1],
			[Move.LOVELY_KISS, 1],
			[Move.POWDER_SNOW, 1],
			[Move.LOVELY_KISS, 9],
			[Move.POWDER_SNOW, 13],
			[Move.DOUBLE_SLAP, 21],
			[Move.ICE_PUNCH, 25],
			[Move.MEAN_LOOK, 35],
			[Move.FAKE_TEARS, 41],
			[Move.BODY_SLAM, 51],
			[Move.PERISH_SONG, 57],
			[Move.BLIZZARD, 67]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.METRONOME,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SHADOW_BALL,
			Move.HAIL,
			Move.TORMENT,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SKILL_SWAP,
			Move.SECRET_POWER,
			Move.CALM_MIND,
			Move.WATER_PULSE
		]
	},
	[Species.ELECTABUZZ]: {
		levelUp: [
			[Move.THUNDER_PUNCH, 1],
			[Move.LEER, 1],
			[Move.QUICK_ATTACK, 1],
			[Move.THUNDER_PUNCH, 9],
			[Move.LIGHT_SCREEN, 17],
			[Move.SWIFT, 25],
			[Move.SCREECH, 36],
			[Move.THUNDERBOLT, 47],
			[Move.THUNDER, 58]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE
		]
	},
	[Species.MAGMAR]: {
		levelUp: [
			[Move.FIRE_PUNCH, 1],
			[Move.LEER, 1],
			[Move.EMBER, 1],
			[Move.SMOG, 1],
			[Move.LEER, 7],
			[Move.SMOG, 13],
			[Move.FIRE_PUNCH, 19],
			[Move.SMOKESCREEN, 25],
			[Move.SUNNY_DAY, 33],
			[Move.FLAMETHROWER, 41],
			[Move.CONFUSE_RAY, 49],
			[Move.FIRE_BLAST, 57]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER
		]
	},
	[Species.PINSIR]: {
		levelUp: [
			[Move.VICE_GRIP, 1],
			[Move.FOCUS_ENERGY, 1],
			[Move.BIND, 7],
			[Move.SEISMIC_TOSS, 13],
			[Move.HARDEN, 19],
			[Move.REVENGE, 25],
			[Move.BRICK_BREAK, 31],
			[Move.GUILLOTINE, 37],
			[Move.SUBMISSION, 43],
			[Move.SWORDS_DANCE, 49]
		],
		egg: [
			Move.FURY_ATTACK,
			Move.FLAIL,
			Move.FEINT_ATTACK,
			Move.FALSE_SWIPE
		],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.BULK_UP
		]
	},
	[Species.TAUROS]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.TAIL_WHIP, 1],
			[Move.RAGE, 4],
			[Move.HORN_ATTACK, 8],
			[Move.SCARY_FACE, 13],
			[Move.PURSUIT, 19],
			[Move.SWAGGER, 26],
			[Move.REST, 34],
			[Move.THRASH, 43],
			[Move.TAKE_DOWN, 53]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.TAUROS_PALDEA_COMBAT_BREED]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TAUROS_PALDEA_BLAZE_BREED]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TAUROS_PALDEA_AQUA_BREED]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MAGIKARP]: {
		levelUp: [
			[Move.SPLASH, 1],
			[Move.TACKLE, 15],
			[Move.FLAIL, 30]
		],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GYARADOS]: {
		levelUp: [
			[Move.THRASH, 1],
			[Move.BITE, 20],
			[Move.DRAGON_RAGE, 25],
			[Move.LEER, 30],
			[Move.TWISTER, 35],
			[Move.HYDRO_PUMP, 40],
			[Move.RAIN_DANCE, 45],
			[Move.DRAGON_DANCE, 50],
			[Move.HYPER_BEAM, 55]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.LAPRAS]: {
		levelUp: [
			[Move.GROWL, 1],
			[Move.SING, 1],
			[Move.WATER_GUN, 1],
			[Move.MIST, 7],
			[Move.BODY_SLAM, 13],
			[Move.CONFUSE_RAY, 19],
			[Move.PERISH_SONG, 25],
			[Move.ICE_BEAM, 31],
			[Move.RAIN_DANCE, 37],
			[Move.SAFEGUARD, 43],
			[Move.HYDRO_PUMP, 49],
			[Move.SHEER_COLD, 55]
		],
		egg: [
			Move.HORN_DRILL,
			Move.SUBSTITUTE,
			Move.CURSE,
			Move.FORESIGHT,
			Move.SLEEP_TALK,
			Move.REFRESH,
			Move.TICKLE,
			Move.DRAGON_DANCE
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.DITTO]: {
		levelUp: [
			[Move.TRANSFORM, 1]
		],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.EEVEE]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.TAIL_WHIP, 1],
			[Move.HELPING_HAND, 1],
			[Move.SAND_ATTACK, 8],
			[Move.GROWL, 16],
			[Move.QUICK_ATTACK, 23],
			[Move.BITE, 30],
			[Move.BATON_PASS, 36],
			[Move.TAKE_DOWN, 42]
		],
		egg: [
			Move.CURSE,
			Move.FLAIL,
			Move.ENDURE,
			Move.CHARM,
			Move.WISH,
			Move.TICKLE
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SECRET_POWER
		]
	},
	[Species.EEVEE_STARTER]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.VAPOREON]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.TAIL_WHIP, 1],
			[Move.HELPING_HAND, 1],
			[Move.SAND_ATTACK, 8],
			[Move.WATER_GUN, 16],
			[Move.QUICK_ATTACK, 23],
			[Move.BITE, 30],
			[Move.AURORA_BEAM, 36],
			[Move.HAZE, 42],
			[Move.ACID_ARMOR, 47],
			[Move.HYDRO_PUMP, 52]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.JOLTEON]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.TAIL_WHIP, 1],
			[Move.HELPING_HAND, 1],
			[Move.SAND_ATTACK, 8],
			[Move.THUNDER_SHOCK, 16],
			[Move.QUICK_ATTACK, 23],
			[Move.DOUBLE_KICK, 30],
			[Move.PIN_MISSILE, 36],
			[Move.THUNDER_WAVE, 42],
			[Move.AGILITY, 47],
			[Move.THUNDER, 52]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.HYPER_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE
		]
	},
	[Species.FLAREON]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.TAIL_WHIP, 1],
			[Move.HELPING_HAND, 1],
			[Move.SAND_ATTACK, 8],
			[Move.EMBER, 16],
			[Move.QUICK_ATTACK, 23],
			[Move.BITE, 30],
			[Move.FIRE_SPIN, 36],
			[Move.SMOG, 42],
			[Move.LEER, 47],
			[Move.FLAMETHROWER, 52]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.HYPER_BEAM,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.OVERHEAT
		]
	},
	[Species.PORYGON]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.CONVERSION, 1],
			[Move.CONVERSION_2, 1],
			[Move.AGILITY, 9],
			[Move.PSYBEAM, 12],
			[Move.RECOVER, 20],
			[Move.SHARPEN, 24],
			[Move.LOCK_ON, 32],
			[Move.TRI_ATTACK, 36],
			[Move.RECYCLE, 44],
			[Move.ZAP_CANNON, 48]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.SHOCK_WAVE
		]
	},
	[Species.OMANYTE]: {
		levelUp: [
			[Move.WITHDRAW, 1],
			[Move.CONSTRICT, 1],
			[Move.BITE, 13],
			[Move.WATER_GUN, 19],
			[Move.MUD_SHOT, 25],
			[Move.LEER, 31],
			[Move.PROTECT, 37],
			[Move.TICKLE, 43],
			[Move.ANCIENT_POWER, 49],
			[Move.HYDRO_PUMP, 55]
		],
		egg: [
			Move.SLAM,
			Move.SUPERSONIC,
			Move.BUBBLE_BEAM,
			Move.AURORA_BEAM,
			Move.HAZE,
			Move.ROCK_SLIDE,
			Move.SPIKES
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.ROCK_TOMB,
			Move.WATER_PULSE
		]
	},
	[Species.OMASTAR]: {
		levelUp: [
			[Move.BITE, 1],
			[Move.WATER_GUN, 1],
			[Move.WITHDRAW, 1],
			[Move.CONSTRICT, 1],
			[Move.BITE, 13],
			[Move.WATER_GUN, 19],
			[Move.MUD_SHOT, 25],
			[Move.LEER, 31],
			[Move.PROTECT, 37],
			[Move.SPIKE_CANNON, 40],
			[Move.TICKLE, 46],
			[Move.ANCIENT_POWER, 55],
			[Move.HYDRO_PUMP, 65]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.ROCK_TOMB,
			Move.WATER_PULSE
		]
	},
	[Species.KABUTO]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.HARDEN, 1],
			[Move.ABSORB, 13],
			[Move.LEER, 19],
			[Move.MUD_SHOT, 25],
			[Move.SAND_ATTACK, 31],
			[Move.ENDURE, 37],
			[Move.METAL_SOUND, 43],
			[Move.MEGA_DRAIN, 49],
			[Move.ANCIENT_POWER, 55]
		],
		egg: [
			Move.BUBBLE_BEAM,
			Move.AURORA_BEAM,
			Move.DIG,
			Move.CONFUSE_RAY,
			Move.FLAIL,
			Move.RAPID_SPIN,
			Move.KNOCK_OFF
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.WATER_PULSE
		]
	},
	[Species.KABUTOPS]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.LEER, 1],
			[Move.ABSORB, 1],
			[Move.HARDEN, 1],
			[Move.FURY_CUTTER, 1],
			[Move.ABSORB, 13],
			[Move.LEER, 19],
			[Move.MUD_SHOT, 25],
			[Move.SAND_ATTACK, 31],
			[Move.ENDURE, 37],
			[Move.SLASH, 40],
			[Move.METAL_SOUND, 46],
			[Move.MEGA_DRAIN, 55],
			[Move.ANCIENT_POWER, 65]
		],
		egg: [],
		tutor: [
			Move.SWORDS_DANCE,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.WATER_PULSE
		]
	},
	[Species.AERODACTYL]: {
		levelUp: [
			[Move.WING_ATTACK, 1],
			[Move.AGILITY, 8],
			[Move.BITE, 15],
			[Move.SUPERSONIC, 22],
			[Move.ANCIENT_POWER, 29],
			[Move.SCARY_FACE, 36],
			[Move.TAKE_DOWN, 43],
			[Move.HYPER_BEAM, 50]
		],
		egg: [
			Move.WHIRLWIND,
			Move.CURSE,
			Move.FORESIGHT,
			Move.STEEL_WING,
			Move.DRAGON_BREATH,
			Move.PURSUIT
		],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.DRAGON_CLAW
		]
	},
	[Species.SNORLAX]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.AMNESIA, 5],
			[Move.DEFENSE_CURL, 9],
			[Move.BELLY_DRUM, 13],
			[Move.HEADBUTT, 17],
			[Move.YAWN, 21],
			[Move.REST, 25],
			[Move.SNORE, 29],
			[Move.BODY_SLAM, 33],
			[Move.SLEEP_TALK, 37],
			[Move.BLOCK, 41],
			[Move.COVET, 45],
			[Move.ROLLOUT, 49],
			[Move.HYPER_BEAM, 53]
		],
		egg: [
			Move.DOUBLE_EDGE,
			Move.FISSURE,
			Move.LICK,
			Move.SUBSTITUTE,
			Move.CURSE,
			Move.CHARM
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.METRONOME,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.ARTICUNO]: {
		levelUp: [
			[Move.GUST, 1],
			[Move.POWDER_SNOW, 1],
			[Move.MIST, 13],
			[Move.AGILITY, 25],
			[Move.MIND_READER, 37],
			[Move.ICE_BEAM, 49],
			[Move.REFLECT, 61],
			[Move.BLIZZARD, 73],
			[Move.SHEER_COLD, 85]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.ROAR,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REFLECT,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.STEEL_WING,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.WATER_PULSE
		]
	},
	[Species.ARTICUNO_GALAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ZAPDOS]: {
		levelUp: [
			[Move.PECK, 1],
			[Move.THUNDER_SHOCK, 1],
			[Move.THUNDER_WAVE, 13],
			[Move.AGILITY, 25],
			[Move.DETECT, 37],
			[Move.DRILL_PECK, 49],
			[Move.CHARGE, 61],
			[Move.LIGHT_SCREEN, 73],
			[Move.THUNDER, 85]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.ROAR,
			Move.HYPER_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.STEEL_WING,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.SHOCK_WAVE
		]
	},
	[Species.ZAPDOS_GALAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MOLTRES]: {
		levelUp: [
			[Move.WING_ATTACK, 1],
			[Move.EMBER, 1],
			[Move.FIRE_SPIN, 13],
			[Move.AGILITY, 25],
			[Move.ENDURE, 37],
			[Move.FLAMETHROWER, 49],
			[Move.SAFEGUARD, 61],
			[Move.HEAT_WAVE, 73],
			[Move.SKY_ATTACK, 85]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.HYPER_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.STEEL_WING,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.OVERHEAT,
			Move.AERIAL_ACE
		]
	},
	[Species.MOLTRES_GALAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DRATINI]: {
		levelUp: [
			[Move.WRAP, 1],
			[Move.LEER, 1],
			[Move.THUNDER_WAVE, 8],
			[Move.TWISTER, 15],
			[Move.DRAGON_RAGE, 22],
			[Move.SLAM, 29],
			[Move.AGILITY, 36],
			[Move.SAFEGUARD, 43],
			[Move.OUTRAGE, 50],
			[Move.HYPER_BEAM, 57]
		],
		egg: [
			Move.SUPERSONIC,
			Move.MIST,
			Move.LIGHT_SCREEN,
			Move.HAZE,
			Move.DRAGON_BREATH,
			Move.DRAGON_DANCE
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.DRAGONAIR]: {
		levelUp: [
			[Move.WRAP, 1],
			[Move.LEER, 1],
			[Move.THUNDER_WAVE, 1],
			[Move.TWISTER, 1],
			[Move.THUNDER_WAVE, 8],
			[Move.TWISTER, 15],
			[Move.DRAGON_RAGE, 22],
			[Move.SLAM, 29],
			[Move.AGILITY, 38],
			[Move.SAFEGUARD, 47],
			[Move.OUTRAGE, 56],
			[Move.HYPER_BEAM, 65]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.DRAGONITE]: {
		levelUp: [
			[Move.WRAP, 1],
			[Move.LEER, 1],
			[Move.THUNDER_WAVE, 1],
			[Move.TWISTER, 1],
			[Move.THUNDER_WAVE, 8],
			[Move.TWISTER, 15],
			[Move.DRAGON_RAGE, 22],
			[Move.SLAM, 29],
			[Move.AGILITY, 38],
			[Move.SAFEGUARD, 47],
			[Move.WING_ATTACK, 55],
			[Move.OUTRAGE, 61],
			[Move.HYPER_BEAM, 75]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.FLY,
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.DRAGON_CLAW,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.MEWTWO]: {
		levelUp: [
			[Move.DISABLE, 1],
			[Move.CONFUSION, 1],
			[Move.BARRIER, 11],
			[Move.MIST, 22],
			[Move.SWIFT, 33],
			[Move.RECOVER, 44],
			[Move.SAFEGUARD, 55],
			[Move.PSYCHIC, 66],
			[Move.PSYCH_UP, 77],
			[Move.FUTURE_SIGHT, 88],
			[Move.AMNESIA, 99]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.METRONOME,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FIRE_BLAST,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.TORMENT,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SKILL_SWAP,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.BULK_UP,
			Move.CALM_MIND,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.MEW]: {
		levelUp: [
			[Move.POUND, 1],
			[Move.TRANSFORM, 10],
			[Move.MEGA_PUNCH, 20],
			[Move.METRONOME, 30],
			[Move.PSYCHIC, 40],
			[Move.ANCIENT_POWER, 50]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.SWORDS_DANCE,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.METRONOME,
			Move.SOFT_BOILED,
			Move.DREAM_EATER,
			Move.EXPLOSION,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.FLY,
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FIRE_BLAST,
			Move.WATERFALL,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.SANDSTORM,
			Move.GIGA_DRAIN,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.TORMENT,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SKILL_SWAP,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.OVERHEAT,
			Move.ROCK_TOMB,
			Move.BULLET_SEED,
			Move.AERIAL_ACE,
			Move.DRAGON_CLAW,
			Move.BULK_UP,
			Move.CALM_MIND,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.CHIKORITA]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.GROWL, 1],
			[Move.RAZOR_LEAF, 8],
			[Move.REFLECT, 12],
			[Move.POISON_POWDER, 15],
			[Move.SYNTHESIS, 22],
			[Move.BODY_SLAM, 29],
			[Move.LIGHT_SCREEN, 36],
			[Move.SAFEGUARD, 43],
			[Move.SOLAR_BEAM, 50]
		],
		egg: [
			Move.VINE_WHIP,
			Move.COUNTER,
			Move.LEECH_SEED,
			Move.FLAIL,
			Move.ANCIENT_POWER,
			Move.NATURE_POWER,
			Move.INGRAIN,
			Move.GRASS_WHISTLE
		],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.BULLET_SEED
		]
	},
	[Species.BAYLEEF]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.GROWL, 1],
			[Move.RAZOR_LEAF, 1],
			[Move.REFLECT, 1],
			[Move.RAZOR_LEAF, 8],
			[Move.REFLECT, 12],
			[Move.POISON_POWDER, 15],
			[Move.SYNTHESIS, 23],
			[Move.BODY_SLAM, 31],
			[Move.LIGHT_SCREEN, 39],
			[Move.SAFEGUARD, 47],
			[Move.SOLAR_BEAM, 55]
		],
		egg: [],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.BULLET_SEED
		]
	},
	[Species.MEGANIUM]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.GROWL, 1],
			[Move.RAZOR_LEAF, 1],
			[Move.REFLECT, 1],
			[Move.RAZOR_LEAF, 8],
			[Move.REFLECT, 12],
			[Move.POISON_POWDER, 15],
			[Move.SYNTHESIS, 23],
			[Move.BODY_SLAM, 31],
			[Move.LIGHT_SCREEN, 41],
			[Move.SAFEGUARD, 51],
			[Move.SOLAR_BEAM, 61]
		],
		egg: [],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.BULLET_SEED
		]
	},
	[Species.CYNDAQUIL]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.LEER, 1],
			[Move.SMOKESCREEN, 6],
			[Move.EMBER, 12],
			[Move.QUICK_ATTACK, 19],
			[Move.FLAME_WHEEL, 27],
			[Move.SWIFT, 36],
			[Move.FLAMETHROWER, 46]
		],
		egg: [
			Move.THRASH,
			Move.QUICK_ATTACK,
			Move.FURY_SWIPES,
			Move.REVERSAL,
			Move.FORESIGHT,
			Move.CRUSH_CLAW,
			Move.HOWL,
			Move.COVET
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.FLAMETHROWER,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.OVERHEAT,
			Move.AERIAL_ACE
		]
	},
	[Species.QUILAVA]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.LEER, 1],
			[Move.SMOKESCREEN, 1],
			[Move.SMOKESCREEN, 6],
			[Move.EMBER, 12],
			[Move.QUICK_ATTACK, 21],
			[Move.FLAME_WHEEL, 31],
			[Move.SWIFT, 42],
			[Move.FLAMETHROWER, 54]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.STRENGTH,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.OVERHEAT,
			Move.AERIAL_ACE
		]
	},
	[Species.TYPHLOSION]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.LEER, 1],
			[Move.EMBER, 1],
			[Move.SMOKESCREEN, 1],
			[Move.SMOKESCREEN, 6],
			[Move.EMBER, 12],
			[Move.QUICK_ATTACK, 21],
			[Move.FLAME_WHEEL, 31],
			[Move.SWIFT, 45],
			[Move.FLAMETHROWER, 60]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.OVERHEAT,
			Move.AERIAL_ACE
		]
	},
	[Species.TYPHLOSION_HISUI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TOTODILE]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.LEER, 1],
			[Move.RAGE, 7],
			[Move.WATER_GUN, 13],
			[Move.BITE, 20],
			[Move.SCARY_FACE, 27],
			[Move.SLASH, 35],
			[Move.SCREECH, 43],
			[Move.HYDRO_PUMP, 52]
		],
		egg: [
			Move.THRASH,
			Move.HYDRO_PUMP,
			Move.ROCK_SLIDE,
			Move.CRUNCH,
			Move.ANCIENT_POWER,
			Move.MUD_SPORT,
			Move.DRAGON_CLAW,
			Move.WATER_SPORT
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.SWORDS_DANCE,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.AERIAL_ACE,
			Move.WATER_PULSE
		]
	},
	[Species.CROCONAW]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.LEER, 1],
			[Move.RAGE, 1],
			[Move.RAGE, 7],
			[Move.WATER_GUN, 13],
			[Move.BITE, 21],
			[Move.SCARY_FACE, 28],
			[Move.SLASH, 37],
			[Move.SCREECH, 45],
			[Move.HYDRO_PUMP, 55]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.SWORDS_DANCE,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.AERIAL_ACE,
			Move.WATER_PULSE
		]
	},
	[Species.FERALIGATR]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.LEER, 1],
			[Move.WATER_GUN, 1],
			[Move.RAGE, 1],
			[Move.RAGE, 7],
			[Move.WATER_GUN, 13],
			[Move.BITE, 21],
			[Move.SCARY_FACE, 28],
			[Move.SLASH, 38],
			[Move.SCREECH, 47],
			[Move.HYDRO_PUMP, 58]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.SWORDS_DANCE,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.AERIAL_ACE,
			Move.DRAGON_CLAW,
			Move.WATER_PULSE
		]
	},
	[Species.SENTRET]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.DEFENSE_CURL, 4],
			[Move.QUICK_ATTACK, 7],
			[Move.FURY_SWIPES, 12],
			[Move.HELPING_HAND, 17],
			[Move.SLAM, 24],
			[Move.FOLLOW_ME, 31],
			[Move.REST, 40],
			[Move.AMNESIA, 49]
		],
		egg: [
			Move.DOUBLE_EDGE,
			Move.FOCUS_ENERGY,
			Move.SLASH,
			Move.SUBSTITUTE,
			Move.REVERSAL,
			Move.PURSUIT,
			Move.TRICK,
			Move.ASSIST
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.FLAMETHROWER,
			Move.SURF,
			Move.ICE_BEAM,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.FURRET]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.QUICK_ATTACK, 1],
			[Move.DEFENSE_CURL, 1],
			[Move.DEFENSE_CURL, 4],
			[Move.QUICK_ATTACK, 7],
			[Move.FURY_SWIPES, 12],
			[Move.HELPING_HAND, 19],
			[Move.SLAM, 28],
			[Move.FOLLOW_ME, 37],
			[Move.REST, 48],
			[Move.AMNESIA, 59]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.FLAMETHROWER,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.HOOTHOOT]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.GROWL, 1],
			[Move.FORESIGHT, 6],
			[Move.PECK, 11],
			[Move.HYPNOSIS, 16],
			[Move.REFLECT, 22],
			[Move.TAKE_DOWN, 28],
			[Move.CONFUSION, 34],
			[Move.DREAM_EATER, 48]
		],
		egg: [
			Move.WING_ATTACK,
			Move.WHIRLWIND,
			Move.SUPERSONIC,
			Move.MIRROR_MOVE,
			Move.SKY_ATTACK,
			Move.FEINT_ATTACK,
			Move.FEATHER_DANCE
		],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.NOCTOWL]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.GROWL, 1],
			[Move.PECK, 1],
			[Move.FORESIGHT, 1],
			[Move.FORESIGHT, 6],
			[Move.PECK, 11],
			[Move.HYPNOSIS, 16],
			[Move.REFLECT, 25],
			[Move.TAKE_DOWN, 33],
			[Move.CONFUSION, 41],
			[Move.DREAM_EATER, 57]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.HYPER_BEAM,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.LEDYBA]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.SUPERSONIC, 8],
			[Move.COMET_PUNCH, 15],
			[Move.LIGHT_SCREEN, 22],
			[Move.REFLECT, 22],
			[Move.SAFEGUARD, 22],
			[Move.BATON_PASS, 29],
			[Move.SWIFT, 36],
			[Move.AGILITY, 43],
			[Move.DOUBLE_EDGE, 50]
		],
		egg: [
			Move.PSYBEAM,
			Move.BIDE,
			Move.SILVER_WIND
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.SWORDS_DANCE,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SOLAR_BEAM,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.LEDIAN]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.SUPERSONIC, 1],
			[Move.SUPERSONIC, 8],
			[Move.COMET_PUNCH, 15],
			[Move.LIGHT_SCREEN, 24],
			[Move.REFLECT, 24],
			[Move.SAFEGUARD, 24],
			[Move.BATON_PASS, 33],
			[Move.SWIFT, 42],
			[Move.AGILITY, 51],
			[Move.DOUBLE_EDGE, 60]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.SWORDS_DANCE,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.SOLAR_BEAM,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.SPINARAK]: {
		levelUp: [
			[Move.POISON_STING, 1],
			[Move.STRING_SHOT, 1],
			[Move.SCARY_FACE, 6],
			[Move.CONSTRICT, 11],
			[Move.NIGHT_SHADE, 17],
			[Move.LEECH_LIFE, 23],
			[Move.FURY_SWIPES, 30],
			[Move.SPIDER_WEB, 37],
			[Move.AGILITY, 45],
			[Move.PSYCHIC, 53]
		],
		egg: [
			Move.SONIC_BOOM,
			Move.DISABLE,
			Move.PSYBEAM,
			Move.BATON_PASS,
			Move.PURSUIT,
			Move.SIGNAL_BEAM
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SOLAR_BEAM,
			Move.DIG,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER
		]
	},
	[Species.ARIADOS]: {
		levelUp: [
			[Move.POISON_STING, 1],
			[Move.STRING_SHOT, 1],
			[Move.CONSTRICT, 1],
			[Move.SCARY_FACE, 1],
			[Move.SCARY_FACE, 6],
			[Move.CONSTRICT, 11],
			[Move.NIGHT_SHADE, 17],
			[Move.LEECH_LIFE, 25],
			[Move.FURY_SWIPES, 34],
			[Move.SPIDER_WEB, 43],
			[Move.AGILITY, 53],
			[Move.PSYCHIC, 63]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.SOLAR_BEAM,
			Move.DIG,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER
		]
	},
	[Species.CROBAT]: {
		levelUp: [
			[Move.SUPERSONIC, 1],
			[Move.SCREECH, 1],
			[Move.LEECH_LIFE, 1],
			[Move.ASTONISH, 1],
			[Move.ASTONISH, 6],
			[Move.SUPERSONIC, 11],
			[Move.BITE, 16],
			[Move.WING_ATTACK, 21],
			[Move.CONFUSE_RAY, 28],
			[Move.AIR_CUTTER, 35],
			[Move.MEAN_LOOK, 42],
			[Move.POISON_FANG, 49],
			[Move.HAZE, 56]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.HYPER_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.CHINCHOU]: {
		levelUp: [
			[Move.THUNDER_WAVE, 1],
			[Move.BUBBLE, 1],
			[Move.SUPERSONIC, 5],
			[Move.FLAIL, 13],
			[Move.WATER_GUN, 17],
			[Move.SPARK, 25],
			[Move.CONFUSE_RAY, 29],
			[Move.TAKE_DOWN, 37],
			[Move.HYDRO_PUMP, 41],
			[Move.CHARGE, 49]
		],
		egg: [
			Move.SCREECH,
			Move.AMNESIA,
			Move.FLAIL
		],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.LANTURN]: {
		levelUp: [
			[Move.SUPERSONIC, 1],
			[Move.THUNDER_WAVE, 1],
			[Move.BUBBLE, 1],
			[Move.SUPERSONIC, 5],
			[Move.FLAIL, 13],
			[Move.WATER_GUN, 17],
			[Move.SPARK, 25],
			[Move.CONFUSE_RAY, 32],
			[Move.TAKE_DOWN, 43],
			[Move.HYDRO_PUMP, 50],
			[Move.CHARGE, 61]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.PICHU]: {
		levelUp: [
			[Move.THUNDER_SHOCK, 1],
			[Move.CHARM, 1],
			[Move.TAIL_WHIP, 6],
			[Move.THUNDER_WAVE, 8],
			[Move.SWEET_KISS, 11]
		],
		egg: [
			Move.DOUBLE_SLAP,
			Move.BIDE,
			Move.REVERSAL,
			Move.PRESENT,
			Move.ENCORE,
			Move.CHARGE,
			Move.WISH
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE
		]
	},
	[Species.CLEFFA]: {
		levelUp: [
			[Move.POUND, 1],
			[Move.CHARM, 1],
			[Move.ENCORE, 4],
			[Move.SING, 8],
			[Move.SWEET_KISS, 13],
			[Move.MAGICAL_LEAF, 17]
		],
		egg: [
			Move.MIMIC,
			Move.METRONOME,
			Move.AMNESIA,
			Move.SPLASH,
			Move.SUBSTITUTE,
			Move.BELLY_DRUM,
			Move.PRESENT,
			Move.WISH
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.METRONOME,
			Move.SOFT_BOILED,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.SOLAR_BEAM,
			Move.DIG,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FIRE_BLAST,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.IGGLYBUFF]: {
		levelUp: [
			[Move.SING, 1],
			[Move.CHARM, 1],
			[Move.DEFENSE_CURL, 4],
			[Move.POUND, 9],
			[Move.SWEET_KISS, 14]
		],
		egg: [
			Move.FEINT_ATTACK,
			Move.PERISH_SONG,
			Move.PRESENT,
			Move.WISH,
			Move.FAKE_TEARS
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.SOLAR_BEAM,
			Move.DIG,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FIRE_BLAST,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.TOGEPI]: {
		levelUp: [
			[Move.GROWL, 1],
			[Move.CHARM, 1],
			[Move.METRONOME, 4],
			[Move.SWEET_KISS, 9],
			[Move.YAWN, 13],
			[Move.ENCORE, 17],
			[Move.ANCIENT_POWER, 21],
			[Move.FOLLOW_ME, 25],
			[Move.WISH, 29],
			[Move.SAFEGUARD, 33],
			[Move.DOUBLE_EDGE, 37],
			[Move.BATON_PASS, 41]
		],
		egg: [
			Move.PECK,
			Move.MIRROR_MOVE,
			Move.SUBSTITUTE,
			Move.FORESIGHT,
			Move.PRESENT,
			Move.PSYCH_UP,
			Move.FUTURE_SIGHT
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.METRONOME,
			Move.SOFT_BOILED,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FIRE_BLAST,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.TOGETIC]: {
		levelUp: [
			[Move.GROWL, 1],
			[Move.METRONOME, 1],
			[Move.SWEET_KISS, 1],
			[Move.CHARM, 1],
			[Move.MAGICAL_LEAF, 1],
			[Move.METRONOME, 4],
			[Move.SWEET_KISS, 9],
			[Move.YAWN, 13],
			[Move.ENCORE, 17],
			[Move.ANCIENT_POWER, 21],
			[Move.FOLLOW_ME, 25],
			[Move.WISH, 29],
			[Move.SAFEGUARD, 33],
			[Move.DOUBLE_EDGE, 37],
			[Move.BATON_PASS, 41]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.METRONOME,
			Move.SOFT_BOILED,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.FLAMETHROWER,
			Move.HYPER_BEAM,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FIRE_BLAST,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.NATU]: {
		levelUp: [
			[Move.LEER, 1],
			[Move.PECK, 1],
			[Move.NIGHT_SHADE, 10],
			[Move.TELEPORT, 20],
			[Move.FUTURE_SIGHT, 30],
			[Move.WISH, 30],
			[Move.CONFUSE_RAY, 40],
			[Move.PSYCHIC, 50]
		],
		egg: [
			Move.DRILL_PECK,
			Move.QUICK_ATTACK,
			Move.HAZE,
			Move.FEINT_ATTACK,
			Move.STEEL_WING,
			Move.PSYCH_UP,
			Move.REFRESH,
			Move.FEATHER_DANCE
		],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.GIGA_DRAIN,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SKILL_SWAP,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.CALM_MIND
		]
	},
	[Species.XATU]: {
		levelUp: [
			[Move.LEER, 1],
			[Move.PECK, 1],
			[Move.NIGHT_SHADE, 10],
			[Move.TELEPORT, 20],
			[Move.FUTURE_SIGHT, 35],
			[Move.WISH, 35],
			[Move.CONFUSE_RAY, 50],
			[Move.PSYCHIC, 65]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.HYPER_BEAM,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.GIGA_DRAIN,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SKILL_SWAP,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.CALM_MIND
		]
	},
	[Species.MAREEP]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.GROWL, 1],
			[Move.THUNDER_SHOCK, 9],
			[Move.THUNDER_WAVE, 16],
			[Move.COTTON_SPORE, 23],
			[Move.LIGHT_SCREEN, 30],
			[Move.THUNDER, 37]
		],
		egg: [
			Move.BODY_SLAM,
			Move.TAKE_DOWN,
			Move.SCREECH,
			Move.REFLECT,
			Move.SAFEGUARD,
			Move.CHARGE,
			Move.ODOR_SLEUTH
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE
		]
	},
	[Species.FLAAFFY]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.GROWL, 1],
			[Move.THUNDER_SHOCK, 1],
			[Move.THUNDER_SHOCK, 9],
			[Move.THUNDER_WAVE, 18],
			[Move.COTTON_SPORE, 27],
			[Move.LIGHT_SCREEN, 36],
			[Move.THUNDER, 45]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE
		]
	},
	[Species.AMPHAROS]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.GROWL, 1],
			[Move.THUNDER_SHOCK, 1],
			[Move.THUNDER_WAVE, 1],
			[Move.THUNDER_SHOCK, 9],
			[Move.THUNDER_WAVE, 18],
			[Move.COTTON_SPORE, 27],
			[Move.THUNDER_PUNCH, 30],
			[Move.LIGHT_SCREEN, 42],
			[Move.THUNDER, 57]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE
		]
	},
	[Species.BELLOSSOM]: {
		levelUp: [
			[Move.ABSORB, 1],
			[Move.STUN_SPORE, 1],
			[Move.SWEET_SCENT, 1],
			[Move.MAGICAL_LEAF, 1],
			[Move.PETAL_DANCE, 44],
			[Move.SOLAR_BEAM, 55]
		],
		egg: [],
		tutor: [
			Move.SWORDS_DANCE,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.HYPER_BEAM,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.BULLET_SEED
		]
	},
	[Species.MARILL]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.DEFENSE_CURL, 3],
			[Move.TAIL_WHIP, 6],
			[Move.WATER_GUN, 10],
			[Move.ROLLOUT, 15],
			[Move.BUBBLE_BEAM, 21],
			[Move.DOUBLE_EDGE, 28],
			[Move.RAIN_DANCE, 36],
			[Move.HYDRO_PUMP, 45]
		],
		egg: [
			Move.SUPERSONIC,
			Move.LIGHT_SCREEN,
			Move.AMNESIA,
			Move.SUBSTITUTE,
			Move.BELLY_DRUM,
			Move.PERISH_SONG,
			Move.PRESENT,
			Move.FUTURE_SIGHT
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.AZUMARILL]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.TAIL_WHIP, 1],
			[Move.WATER_GUN, 1],
			[Move.DEFENSE_CURL, 1],
			[Move.DEFENSE_CURL, 3],
			[Move.TAIL_WHIP, 6],
			[Move.WATER_GUN, 10],
			[Move.ROLLOUT, 15],
			[Move.BUBBLE_BEAM, 24],
			[Move.DOUBLE_EDGE, 34],
			[Move.RAIN_DANCE, 45],
			[Move.HYDRO_PUMP, 57]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.SUDOWOODO]: {
		levelUp: [
			[Move.ROCK_THROW, 1],
			[Move.MIMIC, 1],
			[Move.FLAIL, 9],
			[Move.LOW_KICK, 17],
			[Move.ROCK_SLIDE, 25],
			[Move.BLOCK, 33],
			[Move.FEINT_ATTACK, 41],
			[Move.SLAM, 49],
			[Move.DOUBLE_EDGE, 57]
		],
		egg: [
			Move.SELF_DESTRUCT
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.EXPLOSION,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.CALM_MIND
		]
	},
	[Species.POLITOED]: {
		levelUp: [
			[Move.DOUBLE_SLAP, 1],
			[Move.WATER_GUN, 1],
			[Move.HYPNOSIS, 1],
			[Move.PERISH_SONG, 1],
			[Move.PERISH_SONG, 35],
			[Move.SWAGGER, 51]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.METRONOME,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.HOPPIP]: {
		levelUp: [
			[Move.SPLASH, 1],
			[Move.TAIL_WHIP, 5],
			[Move.SYNTHESIS, 5],
			[Move.TACKLE, 10],
			[Move.POISON_POWDER, 13],
			[Move.STUN_SPORE, 15],
			[Move.SLEEP_POWDER, 17],
			[Move.LEECH_SEED, 20],
			[Move.COTTON_SPORE, 25],
			[Move.MEGA_DRAIN, 30]
		],
		egg: [
			Move.DOUBLE_EDGE,
			Move.CONFUSION,
			Move.REFLECT,
			Move.AMNESIA,
			Move.ENCORE,
			Move.PSYCH_UP,
			Move.HELPING_HAND
		],
		tutor: [
			Move.SWORDS_DANCE,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.BULLET_SEED,
			Move.AERIAL_ACE
		]
	},
	[Species.SKIPLOOM]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.TAIL_WHIP, 1],
			[Move.SPLASH, 1],
			[Move.SYNTHESIS, 1],
			[Move.TAIL_WHIP, 5],
			[Move.SYNTHESIS, 5],
			[Move.TACKLE, 10],
			[Move.POISON_POWDER, 13],
			[Move.STUN_SPORE, 15],
			[Move.SLEEP_POWDER, 17],
			[Move.LEECH_SEED, 22],
			[Move.COTTON_SPORE, 29],
			[Move.MEGA_DRAIN, 36]
		],
		egg: [],
		tutor: [
			Move.SWORDS_DANCE,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.BULLET_SEED,
			Move.AERIAL_ACE
		]
	},
	[Species.JUMPLUFF]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.TAIL_WHIP, 1],
			[Move.SPLASH, 1],
			[Move.SYNTHESIS, 1],
			[Move.TAIL_WHIP, 5],
			[Move.SYNTHESIS, 5],
			[Move.TACKLE, 10],
			[Move.POISON_POWDER, 13],
			[Move.STUN_SPORE, 15],
			[Move.SLEEP_POWDER, 17],
			[Move.LEECH_SEED, 22],
			[Move.COTTON_SPORE, 33],
			[Move.MEGA_DRAIN, 44]
		],
		egg: [],
		tutor: [
			Move.SWORDS_DANCE,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.BULLET_SEED,
			Move.AERIAL_ACE
		]
	},
	[Species.AIPOM]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.TAIL_WHIP, 1],
			[Move.SAND_ATTACK, 6],
			[Move.ASTONISH, 13],
			[Move.BATON_PASS, 18],
			[Move.TICKLE, 25],
			[Move.FURY_SWIPES, 31],
			[Move.SWIFT, 38],
			[Move.SCREECH, 43],
			[Move.AGILITY, 50]
		],
		egg: [
			Move.DOUBLE_SLAP,
			Move.SLAM,
			Move.COUNTER,
			Move.AGILITY,
			Move.SCREECH,
			Move.SPITE,
			Move.PURSUIT,
			Move.BEAT_UP
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.METRONOME,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.SUNKERN]: {
		levelUp: [
			[Move.ABSORB, 1],
			[Move.GROWTH, 6],
			[Move.MEGA_DRAIN, 13],
			[Move.INGRAIN, 18],
			[Move.ENDEAVOR, 25],
			[Move.SUNNY_DAY, 30],
			[Move.SYNTHESIS, 37],
			[Move.GIGA_DRAIN, 42]
		],
		egg: [
			Move.LEECH_SEED,
			Move.CURSE,
			Move.ENCORE,
			Move.NATURE_POWER,
			Move.HELPING_HAND,
			Move.GRASS_WHISTLE
		],
		tutor: [
			Move.SWORDS_DANCE,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.BULLET_SEED
		]
	},
	[Species.SUNFLORA]: {
		levelUp: [
			[Move.POUND, 1],
			[Move.ABSORB, 1],
			[Move.GROWTH, 6],
			[Move.RAZOR_LEAF, 13],
			[Move.INGRAIN, 18],
			[Move.BULLET_SEED, 25],
			[Move.SUNNY_DAY, 30],
			[Move.PETAL_DANCE, 37],
			[Move.SOLAR_BEAM, 42]
		],
		egg: [],
		tutor: [
			Move.SWORDS_DANCE,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.HYPER_BEAM,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.BULLET_SEED
		]
	},
	[Species.YANMA]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.FORESIGHT, 1],
			[Move.QUICK_ATTACK, 6],
			[Move.DOUBLE_TEAM, 12],
			[Move.SONIC_BOOM, 17],
			[Move.HYPNOSIS, 23],
			[Move.DETECT, 28],
			[Move.UPROAR, 34],
			[Move.WING_ATTACK, 39],
			[Move.SUPERSONIC, 45],
			[Move.SCREECH, 50]
		],
		egg: [
			Move.WHIRLWIND,
			Move.LEECH_LIFE,
			Move.REVERSAL,
			Move.SILVER_WIND,
			Move.SIGNAL_BEAM
		],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.GIGA_DRAIN,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.WOOPER]: {
		levelUp: [
			[Move.TAIL_WHIP, 1],
			[Move.WATER_GUN, 1],
			[Move.SLAM, 11],
			[Move.MUD_SHOT, 16],
			[Move.AMNESIA, 21],
			[Move.YAWN, 31],
			[Move.EARTHQUAKE, 36],
			[Move.RAIN_DANCE, 41],
			[Move.MIST, 51],
			[Move.HAZE, 51]
		],
		egg: [
			Move.BODY_SLAM,
			Move.CURSE,
			Move.SAFEGUARD,
			Move.ANCIENT_POWER,
			Move.STOCKPILE,
			Move.SPIT_UP,
			Move.SWALLOW,
			Move.MUD_SPORT
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.WOOPER_PALDEA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.QUAGSIRE]: {
		levelUp: [
			[Move.TAIL_WHIP, 1],
			[Move.WATER_GUN, 1],
			[Move.SLAM, 11],
			[Move.MUD_SHOT, 16],
			[Move.AMNESIA, 23],
			[Move.YAWN, 35],
			[Move.EARTHQUAKE, 42],
			[Move.RAIN_DANCE, 49],
			[Move.MIST, 61],
			[Move.HAZE, 61]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.ROCK_TOMB,
			Move.WATER_PULSE
		]
	},
	[Species.ESPEON]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.TAIL_WHIP, 1],
			[Move.HELPING_HAND, 1],
			[Move.SAND_ATTACK, 8],
			[Move.CONFUSION, 16],
			[Move.QUICK_ATTACK, 23],
			[Move.SWIFT, 30],
			[Move.PSYBEAM, 36],
			[Move.PSYCH_UP, 42],
			[Move.PSYCHIC, 47],
			[Move.MORNING_SUN, 52]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.HYPER_BEAM,
			Move.DIG,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SKILL_SWAP,
			Move.SECRET_POWER,
			Move.CALM_MIND
		]
	},
	[Species.UMBREON]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.TAIL_WHIP, 1],
			[Move.HELPING_HAND, 1],
			[Move.SAND_ATTACK, 8],
			[Move.PURSUIT, 16],
			[Move.QUICK_ATTACK, 23],
			[Move.CONFUSE_RAY, 30],
			[Move.FEINT_ATTACK, 36],
			[Move.MEAN_LOOK, 42],
			[Move.SCREECH, 47],
			[Move.MOONLIGHT, 52]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.HYPER_BEAM,
			Move.DIG,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SNATCH,
			Move.SECRET_POWER
		]
	},
	[Species.MURKROW]: {
		levelUp: [
			[Move.PECK, 1],
			[Move.ASTONISH, 9],
			[Move.PURSUIT, 14],
			[Move.HAZE, 22],
			[Move.NIGHT_SHADE, 27],
			[Move.FEINT_ATTACK, 35],
			[Move.TAUNT, 40],
			[Move.MEAN_LOOK, 48]
		],
		egg: [
			Move.WING_ATTACK,
			Move.WHIRLWIND,
			Move.DRILL_PECK,
			Move.CONFUSE_RAY,
			Move.MIRROR_MOVE,
			Move.SKY_ATTACK,
			Move.PERISH_SONG,
			Move.FEATHER_DANCE
		],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.CALM_MIND
		]
	},
	[Species.SLOWKING]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.CURSE, 1],
			[Move.YAWN, 1],
			[Move.GROWL, 6],
			[Move.WATER_GUN, 13],
			[Move.CONFUSION, 17],
			[Move.DISABLE, 24],
			[Move.HEADBUTT, 29],
			[Move.SWAGGER, 36],
			[Move.PSYCHIC, 40],
			[Move.PSYCH_UP, 47]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SKILL_SWAP,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.CALM_MIND,
			Move.WATER_PULSE
		]
	},
	[Species.SLOWKING_GALAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MISDREAVUS]: {
		levelUp: [
			[Move.GROWL, 1],
			[Move.PSYWAVE, 1],
			[Move.SPITE, 6],
			[Move.ASTONISH, 11],
			[Move.CONFUSE_RAY, 17],
			[Move.MEAN_LOOK, 23],
			[Move.PSYBEAM, 30],
			[Move.PAIN_SPLIT, 37],
			[Move.PERISH_SONG, 45],
			[Move.GRUDGE, 53]
		],
		egg: [
			Move.SCREECH,
			Move.DESTINY_BOND,
			Move.PSYCH_UP,
			Move.IMPRISON
		],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SKILL_SWAP,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.CALM_MIND,
			Move.SHOCK_WAVE
		]
	},
	[Species.UNOWN]: {
		levelUp: [
			[Move.HIDDEN_POWER, 1]
		],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.WOBBUFFET]: {
		levelUp: [
			[Move.COUNTER, 1],
			[Move.DESTINY_BOND, 1],
			[Move.SAFEGUARD, 1],
			[Move.MIRROR_COAT, 1]
		],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GIRAFARIG]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.GROWL, 1],
			[Move.ASTONISH, 7],
			[Move.CONFUSION, 13],
			[Move.STOMP, 19],
			[Move.ODOR_SLEUTH, 25],
			[Move.AGILITY, 31],
			[Move.BATON_PASS, 37],
			[Move.PSYBEAM, 43],
			[Move.CRUNCH, 49]
		],
		egg: [
			Move.TAKE_DOWN,
			Move.AMNESIA,
			Move.FORESIGHT,
			Move.PSYCH_UP,
			Move.FUTURE_SIGHT,
			Move.BEAT_UP,
			Move.WISH,
			Move.MAGIC_COAT
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SKILL_SWAP,
			Move.SECRET_POWER,
			Move.CALM_MIND,
			Move.SHOCK_WAVE
		]
	},
	[Species.PINECO]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.PROTECT, 1],
			[Move.SELF_DESTRUCT, 8],
			[Move.TAKE_DOWN, 15],
			[Move.RAPID_SPIN, 22],
			[Move.BIDE, 29],
			[Move.EXPLOSION, 36],
			[Move.SPIKES, 43],
			[Move.DOUBLE_EDGE, 50]
		],
		egg: [
			Move.PIN_MISSILE,
			Move.COUNTER,
			Move.REFLECT,
			Move.SWIFT,
			Move.FLAIL,
			Move.SAND_TOMB
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.EXPLOSION,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER
		]
	},
	[Species.FORRETRESS]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.SELF_DESTRUCT, 1],
			[Move.PROTECT, 1],
			[Move.SELF_DESTRUCT, 8],
			[Move.TAKE_DOWN, 15],
			[Move.RAPID_SPIN, 22],
			[Move.BIDE, 29],
			[Move.ZAP_CANNON, 31],
			[Move.EXPLOSION, 39],
			[Move.SPIKES, 49],
			[Move.DOUBLE_EDGE, 59]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.EXPLOSION,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER
		]
	},
	[Species.DUNSPARCE]: {
		levelUp: [
			[Move.RAGE, 1],
			[Move.DEFENSE_CURL, 4],
			[Move.YAWN, 11],
			[Move.GLARE, 14],
			[Move.ROLLOUT, 21],
			[Move.SPITE, 24],
			[Move.PURSUIT, 31],
			[Move.SCREECH, 34],
			[Move.TAKE_DOWN, 41],
			[Move.FLAIL, 44],
			[Move.ENDEAVOR, 51]
		],
		egg: [
			Move.HEADBUTT,
			Move.BITE,
			Move.BIDE,
			Move.ROCK_SLIDE,
			Move.CURSE,
			Move.ANCIENT_POWER,
			Move.ASTONISH
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.CALM_MIND,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.GLIGAR]: {
		levelUp: [
			[Move.POISON_STING, 1],
			[Move.SAND_ATTACK, 6],
			[Move.HARDEN, 13],
			[Move.QUICK_ATTACK, 20],
			[Move.FEINT_ATTACK, 28],
			[Move.SLASH, 36],
			[Move.SCREECH, 44],
			[Move.GUILLOTINE, 52]
		],
		egg: [
			Move.RAZOR_WIND,
			Move.WING_ATTACK,
			Move.COUNTER,
			Move.METAL_CLAW,
			Move.SAND_TOMB
		],
		tutor: [
			Move.SWORDS_DANCE,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.SANDSTORM,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE
		]
	},
	[Species.STEELIX]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.SCREECH, 1],
			[Move.BIND, 8],
			[Move.ROCK_THROW, 12],
			[Move.HARDEN, 19],
			[Move.RAGE, 23],
			[Move.DRAGON_BREATH, 30],
			[Move.SANDSTORM, 34],
			[Move.SLAM, 41],
			[Move.IRON_TAIL, 45],
			[Move.CRUNCH, 52],
			[Move.DOUBLE_EDGE, 56]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.EXPLOSION,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SECRET_POWER,
			Move.ROCK_TOMB
		]
	},
	[Species.SNUBBULL]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.SCARY_FACE, 1],
			[Move.TAIL_WHIP, 4],
			[Move.CHARM, 8],
			[Move.BITE, 13],
			[Move.LICK, 19],
			[Move.ROAR, 26],
			[Move.RAGE, 34],
			[Move.TAKE_DOWN, 43],
			[Move.CRUNCH, 53]
		],
		egg: [
			Move.REFLECT,
			Move.METRONOME,
			Move.SNORE,
			Move.FEINT_ATTACK,
			Move.HEAL_BELL,
			Move.PRESENT,
			Move.CRUNCH,
			Move.SMELLING_SALTS
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.METRONOME,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.OVERHEAT,
			Move.BULK_UP,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.GRANBULL]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.SCARY_FACE, 1],
			[Move.TAIL_WHIP, 4],
			[Move.CHARM, 8],
			[Move.BITE, 13],
			[Move.LICK, 19],
			[Move.ROAR, 28],
			[Move.RAGE, 38],
			[Move.TAKE_DOWN, 49],
			[Move.CRUNCH, 61]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.METRONOME,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.OVERHEAT,
			Move.ROCK_TOMB,
			Move.BULK_UP,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.QWILFISH]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.POISON_STING, 1],
			[Move.SPIKES, 1],
			[Move.HARDEN, 9],
			[Move.MINIMIZE, 9],
			[Move.WATER_GUN, 13],
			[Move.PIN_MISSILE, 21],
			[Move.REVENGE, 25],
			[Move.TAKE_DOWN, 33],
			[Move.HYDRO_PUMP, 37],
			[Move.DESTINY_BOND, 45]
		],
		egg: [
			Move.SUPERSONIC,
			Move.BUBBLE_BEAM,
			Move.HAZE,
			Move.FLAIL,
			Move.ASTONISH
		],
		tutor: [
			Move.SWORDS_DANCE,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SHADOW_BALL,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.QWILFISH_HISUI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SCIZOR]: {
		levelUp: [
			[Move.LEER, 1],
			[Move.QUICK_ATTACK, 1],
			[Move.FOCUS_ENERGY, 6],
			[Move.PURSUIT, 11],
			[Move.FALSE_SWIPE, 16],
			[Move.AGILITY, 21],
			[Move.METAL_CLAW, 26],
			[Move.SLASH, 31],
			[Move.SWORDS_DANCE, 36],
			[Move.IRON_DEFENSE, 41],
			[Move.FURY_CUTTER, 46]
		],
		egg: [],
		tutor: [
			Move.SWORDS_DANCE,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.SHUCKLE]: {
		levelUp: [
			[Move.WITHDRAW, 1],
			[Move.CONSTRICT, 1],
			[Move.WRAP, 9],
			[Move.ENCORE, 14],
			[Move.SAFEGUARD, 23],
			[Move.BIDE, 28],
			[Move.REST, 37]
		],
		egg: [
			Move.SWEET_SCENT
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.ROCK_TOMB
		]
	},
	[Species.HERACROSS]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.LEER, 1],
			[Move.HORN_ATTACK, 6],
			[Move.ENDURE, 11],
			[Move.FURY_ATTACK, 17],
			[Move.BRICK_BREAK, 23],
			[Move.COUNTER, 30],
			[Move.TAKE_DOWN, 37],
			[Move.REVERSAL, 45],
			[Move.MEGAHORN, 53]
		],
		egg: [
			Move.HARDEN,
			Move.BIDE,
			Move.FLAIL,
			Move.FALSE_SWIPE
		],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.BULK_UP
		]
	},
	[Species.SNEASEL]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.LEER, 1],
			[Move.TAUNT, 1],
			[Move.QUICK_ATTACK, 8],
			[Move.SCREECH, 15],
			[Move.FEINT_ATTACK, 22],
			[Move.FURY_SWIPES, 29],
			[Move.AGILITY, 36],
			[Move.ICY_WIND, 43],
			[Move.SLASH, 50],
			[Move.BEAT_UP, 57],
			[Move.METAL_CLAW, 64]
		],
		egg: [
			Move.BITE,
			Move.COUNTER,
			Move.REFLECT,
			Move.SPITE,
			Move.FORESIGHT,
			Move.FAKE_OUT,
			Move.CRUSH_CLAW
		],
		tutor: [
			Move.SWORDS_DANCE,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.TORMENT,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.CALM_MIND
		]
	},
	[Species.SNEASEL_HISUI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TEDDIURSA]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.LEER, 1],
			[Move.LICK, 7],
			[Move.FURY_SWIPES, 13],
			[Move.FAKE_TEARS, 19],
			[Move.FEINT_ATTACK, 25],
			[Move.REST, 31],
			[Move.SLASH, 37],
			[Move.SNORE, 43],
			[Move.THRASH, 49]
		],
		egg: [
			Move.TAKE_DOWN,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.SLEEP_TALK,
			Move.METAL_CLAW,
			Move.CRUNCH,
			Move.YAWN,
			Move.FAKE_TEARS
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.SWORDS_DANCE,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.METRONOME,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.BULK_UP
		]
	},
	[Species.URSARING]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.LEER, 1],
			[Move.LICK, 1],
			[Move.FURY_SWIPES, 1],
			[Move.LICK, 7],
			[Move.FURY_SWIPES, 13],
			[Move.FAKE_TEARS, 19],
			[Move.FEINT_ATTACK, 25],
			[Move.REST, 31],
			[Move.SLASH, 37],
			[Move.SNORE, 43],
			[Move.THRASH, 49]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.SWORDS_DANCE,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.METRONOME,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.BULK_UP
		]
	},
	[Species.SLUGMA]: {
		levelUp: [
			[Move.SMOG, 1],
			[Move.YAWN, 1],
			[Move.EMBER, 8],
			[Move.ROCK_THROW, 15],
			[Move.HARDEN, 22],
			[Move.AMNESIA, 29],
			[Move.FLAMETHROWER, 36],
			[Move.ROCK_SLIDE, 43],
			[Move.BODY_SLAM, 50]
		],
		egg: [
			Move.ACID_ARMOR,
			Move.HEAT_WAVE
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.OVERHEAT
		]
	},
	[Species.MAGCARGO]: {
		levelUp: [
			[Move.EMBER, 1],
			[Move.ROCK_THROW, 1],
			[Move.SMOG, 1],
			[Move.YAWN, 1],
			[Move.EMBER, 8],
			[Move.ROCK_THROW, 15],
			[Move.HARDEN, 22],
			[Move.AMNESIA, 29],
			[Move.FLAMETHROWER, 36],
			[Move.ROCK_SLIDE, 48],
			[Move.BODY_SLAM, 60]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.OVERHEAT,
			Move.ROCK_TOMB
		]
	},
	[Species.SWINUB]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.ODOR_SLEUTH, 1],
			[Move.POWDER_SNOW, 10],
			[Move.ENDURE, 19],
			[Move.TAKE_DOWN, 28],
			[Move.MIST, 37],
			[Move.BLIZZARD, 46],
			[Move.AMNESIA, 55]
		],
		egg: [
			Move.BODY_SLAM,
			Move.TAKE_DOWN,
			Move.DOUBLE_EDGE,
			Move.BITE,
			Move.ROCK_SLIDE,
			Move.ANCIENT_POWER,
			Move.ICICLE_SPEAR,
			Move.MUD_SHOT
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.ROCK_TOMB
		]
	},
	[Species.PILOSWINE]: {
		levelUp: [
			[Move.HORN_ATTACK, 1],
			[Move.POWDER_SNOW, 1],
			[Move.ENDURE, 1],
			[Move.ODOR_SLEUTH, 1],
			[Move.POWDER_SNOW, 10],
			[Move.ENDURE, 19],
			[Move.TAKE_DOWN, 28],
			[Move.FURY_ATTACK, 33],
			[Move.MIST, 42],
			[Move.BLIZZARD, 56],
			[Move.AMNESIA, 70]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.ROCK_TOMB
		]
	},
	[Species.CORSOLA]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.HARDEN, 6],
			[Move.BUBBLE, 12],
			[Move.RECOVER, 17],
			[Move.REFRESH, 17],
			[Move.BUBBLE_BEAM, 23],
			[Move.SPIKE_CANNON, 28],
			[Move.ROCK_BLAST, 34],
			[Move.MIRROR_COAT, 39],
			[Move.ANCIENT_POWER, 45]
		],
		egg: [
			Move.MIST,
			Move.SCREECH,
			Move.CONFUSE_RAY,
			Move.BARRIER,
			Move.AMNESIA,
			Move.ROCK_SLIDE,
			Move.INGRAIN,
			Move.ICICLE_SPEAR
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.EXPLOSION,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.CALM_MIND,
			Move.WATER_PULSE
		]
	},
	[Species.CORSOLA_GALAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.REMORAID]: {
		levelUp: [
			[Move.WATER_GUN, 1],
			[Move.LOCK_ON, 11],
			[Move.PSYBEAM, 22],
			[Move.BUBBLE_BEAM, 22],
			[Move.AURORA_BEAM, 22],
			[Move.FOCUS_ENERGY, 33],
			[Move.ICE_BEAM, 44],
			[Move.HYPER_BEAM, 55]
		],
		egg: [
			Move.SUPERSONIC,
			Move.AURORA_BEAM,
			Move.THUNDER_WAVE,
			Move.SCREECH,
			Move.HAZE,
			Move.OCTAZOOKA,
			Move.ROCK_BLAST
		],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.WATERFALL,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.OCTILLERY]: {
		levelUp: [
			[Move.WATER_GUN, 1],
			[Move.CONSTRICT, 11],
			[Move.PSYBEAM, 22],
			[Move.BUBBLE_BEAM, 22],
			[Move.AURORA_BEAM, 22],
			[Move.OCTAZOOKA, 25],
			[Move.FOCUS_ENERGY, 38],
			[Move.ICE_BEAM, 54],
			[Move.HYPER_BEAM, 70]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.WATERFALL,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.BULLET_SEED,
			Move.WATER_PULSE
		]
	},
	[Species.DELIBIRD]: {
		levelUp: [
			[Move.PRESENT, 1]
		],
		egg: [
			Move.AURORA_BEAM,
			Move.QUICK_ATTACK,
			Move.SPLASH,
			Move.RAPID_SPIN,
			Move.FUTURE_SIGHT,
			Move.ICE_BALL
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.WATER_PULSE
		]
	},
	[Species.MANTINE]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.BUBBLE, 1],
			[Move.SUPERSONIC, 8],
			[Move.BUBBLE_BEAM, 15],
			[Move.TAKE_DOWN, 22],
			[Move.AGILITY, 29],
			[Move.WING_ATTACK, 36],
			[Move.WATER_PULSE, 43],
			[Move.CONFUSE_RAY, 50]
		],
		egg: [
			Move.SLAM,
			Move.HYDRO_PUMP,
			Move.HAZE,
			Move.ROCK_SLIDE,
			Move.TWISTER,
			Move.MUD_SPORT
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.AERIAL_ACE,
			Move.WATER_PULSE
		]
	},
	[Species.SKARMORY]: {
		levelUp: [
			[Move.LEER, 1],
			[Move.PECK, 1],
			[Move.SAND_ATTACK, 10],
			[Move.SWIFT, 13],
			[Move.AGILITY, 16],
			[Move.FURY_ATTACK, 26],
			[Move.AIR_CUTTER, 29],
			[Move.STEEL_WING, 32],
			[Move.SPIKES, 42],
			[Move.METAL_SOUND, 45]
		],
		egg: [
			Move.WHIRLWIND,
			Move.DRILL_PECK,
			Move.SKY_ATTACK,
			Move.CURSE,
			Move.PURSUIT
		],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.FLY,
			Move.ROAR,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.HOUNDOUR]: {
		levelUp: [
			[Move.LEER, 1],
			[Move.EMBER, 1],
			[Move.HOWL, 7],
			[Move.SMOG, 13],
			[Move.ROAR, 19],
			[Move.BITE, 25],
			[Move.ODOR_SLEUTH, 31],
			[Move.FEINT_ATTACK, 37],
			[Move.FLAMETHROWER, 43],
			[Move.CRUNCH, 49]
		],
		egg: [
			Move.COUNTER,
			Move.FIRE_SPIN,
			Move.RAGE,
			Move.REVERSAL,
			Move.SPITE,
			Move.PURSUIT,
			Move.BEAT_UP,
			Move.WILL_O_WISP
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.OVERHEAT
		]
	},
	[Species.HOUNDOOM]: {
		levelUp: [
			[Move.LEER, 1],
			[Move.EMBER, 1],
			[Move.HOWL, 1],
			[Move.HOWL, 7],
			[Move.SMOG, 13],
			[Move.ROAR, 19],
			[Move.BITE, 27],
			[Move.ODOR_SLEUTH, 35],
			[Move.FEINT_ATTACK, 43],
			[Move.FLAMETHROWER, 51],
			[Move.CRUNCH, 59]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.OVERHEAT
		]
	},
	[Species.KINGDRA]: {
		levelUp: [
			[Move.LEER, 1],
			[Move.WATER_GUN, 1],
			[Move.SMOKESCREEN, 1],
			[Move.BUBBLE, 1],
			[Move.SMOKESCREEN, 8],
			[Move.LEER, 15],
			[Move.WATER_GUN, 22],
			[Move.TWISTER, 29],
			[Move.AGILITY, 40],
			[Move.HYDRO_PUMP, 51],
			[Move.DRAGON_DANCE, 62]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.PHANPY]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.GROWL, 1],
			[Move.ODOR_SLEUTH, 1],
			[Move.DEFENSE_CURL, 9],
			[Move.FLAIL, 17],
			[Move.TAKE_DOWN, 25],
			[Move.ROLLOUT, 33],
			[Move.ENDURE, 41],
			[Move.DOUBLE_EDGE, 49]
		],
		egg: [
			Move.BODY_SLAM,
			Move.COUNTER,
			Move.FISSURE,
			Move.FOCUS_ENERGY,
			Move.SNORE,
			Move.ANCIENT_POWER
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.ROCK_TOMB
		]
	},
	[Species.DONPHAN]: {
		levelUp: [
			[Move.HORN_ATTACK, 1],
			[Move.GROWL, 1],
			[Move.ODOR_SLEUTH, 1],
			[Move.DEFENSE_CURL, 9],
			[Move.FLAIL, 17],
			[Move.FURY_ATTACK, 25],
			[Move.ROLLOUT, 33],
			[Move.RAPID_SPIN, 41],
			[Move.EARTHQUAKE, 49]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.ROCK_TOMB
		]
	},
	[Species.PORYGON2]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.CONVERSION, 1],
			[Move.CONVERSION_2, 1],
			[Move.AGILITY, 9],
			[Move.PSYBEAM, 12],
			[Move.RECOVER, 20],
			[Move.DEFENSE_CURL, 24],
			[Move.LOCK_ON, 32],
			[Move.TRI_ATTACK, 36],
			[Move.RECYCLE, 44],
			[Move.ZAP_CANNON, 48]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.SHOCK_WAVE
		]
	},
	[Species.STANTLER]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.LEER, 7],
			[Move.ASTONISH, 11],
			[Move.HYPNOSIS, 17],
			[Move.STOMP, 21],
			[Move.SAND_ATTACK, 27],
			[Move.ROLE_PLAY, 31],
			[Move.TAKE_DOWN, 37],
			[Move.CONFUSE_RAY, 41],
			[Move.CALM_MIND, 47]
		],
		egg: [
			Move.BITE,
			Move.DISABLE,
			Move.SPITE,
			Move.SWAGGER,
			Move.PSYCH_UP,
			Move.EXTRASENSORY
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SKILL_SWAP,
			Move.SECRET_POWER,
			Move.CALM_MIND,
			Move.SHOCK_WAVE
		]
	},
	[Species.SMEARGLE]: {
		levelUp: [
			[Move.SKETCH, 1],
			[Move.SKETCH, 11],
			[Move.SKETCH, 21],
			[Move.SKETCH, 31],
			[Move.SKETCH, 41],
			[Move.SKETCH, 51],
			[Move.SKETCH, 61],
			[Move.SKETCH, 71],
			[Move.SKETCH, 81],
			[Move.SKETCH, 91]
		],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TYROGUE]: {
		levelUp: [
			[Move.TACKLE, 1]
		],
		egg: [
			Move.HIGH_JUMP_KICK,
			Move.MIND_READER,
			Move.MACH_PUNCH,
			Move.RAPID_SPIN,
			Move.HELPING_HAND
		],
		tutor: [
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.BULK_UP
		]
	},
	[Species.HITMONTOP]: {
		levelUp: [
			[Move.ROLLING_KICK, 1],
			[Move.REVENGE, 1],
			[Move.FOCUS_ENERGY, 7],
			[Move.PURSUIT, 13],
			[Move.QUICK_ATTACK, 19],
			[Move.TRIPLE_KICK, 20],
			[Move.RAPID_SPIN, 25],
			[Move.COUNTER, 31],
			[Move.AGILITY, 37],
			[Move.DETECT, 43],
			[Move.ENDEAVOR, 49]
		],
		egg: [],
		tutor: [
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.BULK_UP
		]
	},
	[Species.SMOOCHUM]: {
		levelUp: [
			[Move.POUND, 1],
			[Move.LICK, 1],
			[Move.SWEET_KISS, 9],
			[Move.POWDER_SNOW, 13],
			[Move.CONFUSION, 21],
			[Move.SING, 25],
			[Move.MEAN_LOOK, 33],
			[Move.FAKE_TEARS, 37],
			[Move.PSYCHIC, 45],
			[Move.PERISH_SONG, 49],
			[Move.BLIZZARD, 57]
		],
		egg: [
			Move.ICE_PUNCH,
			Move.MEDITATE,
			Move.PSYCH_UP,
			Move.FAKE_OUT,
			Move.WISH
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.METRONOME,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SHADOW_BALL,
			Move.HAIL,
			Move.FACADE,
			Move.SKILL_SWAP,
			Move.SECRET_POWER,
			Move.CALM_MIND,
			Move.WATER_PULSE
		]
	},
	[Species.ELEKID]: {
		levelUp: [
			[Move.LEER, 1],
			[Move.QUICK_ATTACK, 1],
			[Move.THUNDER_PUNCH, 9],
			[Move.LIGHT_SCREEN, 17],
			[Move.SWIFT, 25],
			[Move.SCREECH, 33],
			[Move.THUNDERBOLT, 41],
			[Move.THUNDER, 49]
		],
		egg: [
			Move.KARATE_CHOP,
			Move.FIRE_PUNCH,
			Move.ICE_PUNCH,
			Move.ROLLING_KICK,
			Move.MEDITATE,
			Move.BARRIER,
			Move.CROSS_CHOP
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE
		]
	},
	[Species.MAGBY]: {
		levelUp: [
			[Move.EMBER, 1],
			[Move.LEER, 7],
			[Move.SMOG, 13],
			[Move.FIRE_PUNCH, 19],
			[Move.SMOKESCREEN, 25],
			[Move.SUNNY_DAY, 31],
			[Move.FLAMETHROWER, 37],
			[Move.CONFUSE_RAY, 43],
			[Move.FIRE_BLAST, 49]
		],
		egg: [
			Move.KARATE_CHOP,
			Move.MEGA_PUNCH,
			Move.THUNDER_PUNCH,
			Move.SCREECH,
			Move.BARRIER,
			Move.CROSS_CHOP
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER
		]
	},
	[Species.MILTANK]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.GROWL, 4],
			[Move.DEFENSE_CURL, 8],
			[Move.STOMP, 13],
			[Move.MILK_DRINK, 19],
			[Move.BIDE, 26],
			[Move.ROLLOUT, 34],
			[Move.BODY_SLAM, 43],
			[Move.HEAL_BELL, 53]
		],
		egg: [
			Move.SEISMIC_TOSS,
			Move.CURSE,
			Move.REVERSAL,
			Move.ENDURE,
			Move.SLEEP_TALK,
			Move.PRESENT,
			Move.PSYCH_UP,
			Move.HELPING_HAND
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.METRONOME,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.BLISSEY]: {
		levelUp: [
			[Move.POUND, 1],
			[Move.GROWL, 1],
			[Move.TAIL_WHIP, 4],
			[Move.REFRESH, 7],
			[Move.SOFT_BOILED, 10],
			[Move.DOUBLE_SLAP, 13],
			[Move.MINIMIZE, 18],
			[Move.SING, 23],
			[Move.EGG_BOMB, 28],
			[Move.DEFENSE_CURL, 33],
			[Move.LIGHT_SCREEN, 40],
			[Move.DOUBLE_EDGE, 47]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.METRONOME,
			Move.SOFT_BOILED,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.FIRE_BLAST,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SKILL_SWAP,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.CALM_MIND,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.RAIKOU]: {
		levelUp: [
			[Move.LEER, 1],
			[Move.BITE, 1],
			[Move.THUNDER_SHOCK, 11],
			[Move.ROAR, 21],
			[Move.QUICK_ATTACK, 31],
			[Move.SPARK, 41],
			[Move.REFLECT, 51],
			[Move.CRUNCH, 61],
			[Move.THUNDER, 71],
			[Move.CALM_MIND, 81]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.CALM_MIND,
			Move.SHOCK_WAVE
		]
	},
	[Species.ENTEI]: {
		levelUp: [
			[Move.LEER, 1],
			[Move.BITE, 1],
			[Move.EMBER, 11],
			[Move.ROAR, 21],
			[Move.FIRE_SPIN, 31],
			[Move.STOMP, 41],
			[Move.FLAMETHROWER, 51],
			[Move.SWAGGER, 61],
			[Move.FIRE_BLAST, 71],
			[Move.CALM_MIND, 81]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REFLECT,
			Move.FIRE_BLAST,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.CALM_MIND
		]
	},
	[Species.SUICUNE]: {
		levelUp: [
			[Move.LEER, 1],
			[Move.BITE, 1],
			[Move.BUBBLE_BEAM, 11],
			[Move.RAIN_DANCE, 21],
			[Move.GUST, 31],
			[Move.AURORA_BEAM, 41],
			[Move.MIST, 51],
			[Move.MIRROR_COAT, 61],
			[Move.HYDRO_PUMP, 71],
			[Move.CALM_MIND, 81]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REFLECT,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.CALM_MIND,
			Move.WATER_PULSE
		]
	},
	[Species.LARVITAR]: {
		levelUp: [
			[Move.LEER, 1],
			[Move.BITE, 1],
			[Move.SANDSTORM, 8],
			[Move.SCREECH, 15],
			[Move.ROCK_SLIDE, 22],
			[Move.THRASH, 29],
			[Move.SCARY_FACE, 36],
			[Move.CRUNCH, 43],
			[Move.EARTHQUAKE, 50],
			[Move.HYPER_BEAM, 57]
		],
		egg: [
			Move.STOMP,
			Move.FOCUS_ENERGY,
			Move.CURSE,
			Move.OUTRAGE,
			Move.PURSUIT,
			Move.ANCIENT_POWER,
			Move.DRAGON_DANCE
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SECRET_POWER
		]
	},
	[Species.PUPITAR]: {
		levelUp: [
			[Move.LEER, 1],
			[Move.BITE, 1],
			[Move.SCREECH, 1],
			[Move.SANDSTORM, 1],
			[Move.SANDSTORM, 8],
			[Move.SCREECH, 15],
			[Move.ROCK_SLIDE, 22],
			[Move.THRASH, 29],
			[Move.SCARY_FACE, 38],
			[Move.CRUNCH, 47],
			[Move.EARTHQUAKE, 56],
			[Move.HYPER_BEAM, 65]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SECRET_POWER
		]
	},
	[Species.TYRANITAR]: {
		levelUp: [
			[Move.LEER, 1],
			[Move.BITE, 1],
			[Move.SCREECH, 1],
			[Move.SANDSTORM, 1],
			[Move.SANDSTORM, 8],
			[Move.SCREECH, 15],
			[Move.ROCK_SLIDE, 22],
			[Move.THRASH, 29],
			[Move.SCARY_FACE, 38],
			[Move.CRUNCH, 47],
			[Move.EARTHQUAKE, 61],
			[Move.HYPER_BEAM, 75]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.DRAGON_CLAW,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.LUGIA]: {
		levelUp: [
			[Move.WHIRLWIND, 1],
			[Move.SAFEGUARD, 11],
			[Move.GUST, 22],
			[Move.RECOVER, 33],
			[Move.HYDRO_PUMP, 44],
			[Move.RAIN_DANCE, 55],
			[Move.SWIFT, 66],
			[Move.AEROBLAST, 77],
			[Move.ANCIENT_POWER, 88],
			[Move.FUTURE_SIGHT, 99]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.ROAR,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.GIGA_DRAIN,
			Move.STEEL_WING,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.SKILL_SWAP,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.AERIAL_ACE,
			Move.CALM_MIND,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.HO_OH]: {
		levelUp: [
			[Move.WHIRLWIND, 1],
			[Move.SAFEGUARD, 11],
			[Move.GUST, 22],
			[Move.RECOVER, 33],
			[Move.FIRE_BLAST, 44],
			[Move.SUNNY_DAY, 55],
			[Move.SWIFT, 66],
			[Move.SACRED_FIRE, 77],
			[Move.ANCIENT_POWER, 88],
			[Move.FUTURE_SIGHT, 99]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FIRE_BLAST,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.GIGA_DRAIN,
			Move.STEEL_WING,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.OVERHEAT,
			Move.AERIAL_ACE,
			Move.CALM_MIND,
			Move.SHOCK_WAVE
		]
	},
	[Species.CELEBI]: {
		levelUp: [
			[Move.LEECH_SEED, 1],
			[Move.CONFUSION, 1],
			[Move.RECOVER, 1],
			[Move.HEAL_BELL, 1],
			[Move.SAFEGUARD, 10],
			[Move.ANCIENT_POWER, 20],
			[Move.FUTURE_SIGHT, 30],
			[Move.BATON_PASS, 40],
			[Move.PERISH_SONG, 50]
		],
		egg: [],
		tutor: [
			Move.SWORDS_DANCE,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.METRONOME,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.HYPER_BEAM,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.GIGA_DRAIN,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SKILL_SWAP,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.CALM_MIND,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.TREECKO]: {
		levelUp: [
			[Move.POUND, 1],
			[Move.LEER, 1],
			[Move.ABSORB, 6],
			[Move.QUICK_ATTACK, 11],
			[Move.PURSUIT, 16],
			[Move.SCREECH, 21],
			[Move.MEGA_DRAIN, 26],
			[Move.AGILITY, 31],
			[Move.SLAM, 36],
			[Move.DETECT, 41],
			[Move.GIGA_DRAIN, 46]
		],
		egg: [
			Move.LEECH_SEED,
			Move.DRAGON_BREATH,
			Move.CRUNCH,
			Move.ENDEAVOR,
			Move.MUD_SPORT,
			Move.CRUSH_CLAW
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.SWORDS_DANCE,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.BULLET_SEED,
			Move.AERIAL_ACE
		]
	},
	[Species.GROVYLE]: {
		levelUp: [
			[Move.POUND, 1],
			[Move.LEER, 1],
			[Move.ABSORB, 1],
			[Move.QUICK_ATTACK, 1],
			[Move.ABSORB, 6],
			[Move.QUICK_ATTACK, 11],
			[Move.FURY_CUTTER, 16],
			[Move.PURSUIT, 17],
			[Move.SCREECH, 23],
			[Move.LEAF_BLADE, 29],
			[Move.AGILITY, 35],
			[Move.SLAM, 41],
			[Move.DETECT, 47],
			[Move.FALSE_SWIPE, 53]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.SWORDS_DANCE,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.BULLET_SEED,
			Move.AERIAL_ACE
		]
	},
	[Species.SCEPTILE]: {
		levelUp: [
			[Move.POUND, 1],
			[Move.LEER, 1],
			[Move.ABSORB, 1],
			[Move.QUICK_ATTACK, 1],
			[Move.ABSORB, 6],
			[Move.QUICK_ATTACK, 11],
			[Move.FURY_CUTTER, 16],
			[Move.PURSUIT, 17],
			[Move.SCREECH, 23],
			[Move.LEAF_BLADE, 29],
			[Move.AGILITY, 35],
			[Move.SLAM, 43],
			[Move.DETECT, 51],
			[Move.FALSE_SWIPE, 59]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.SWORDS_DANCE,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.BULLET_SEED,
			Move.AERIAL_ACE,
			Move.DRAGON_CLAW
		]
	},
	[Species.TORCHIC]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.GROWL, 1],
			[Move.FOCUS_ENERGY, 7],
			[Move.EMBER, 10],
			[Move.PECK, 16],
			[Move.SAND_ATTACK, 19],
			[Move.FIRE_SPIN, 25],
			[Move.QUICK_ATTACK, 28],
			[Move.SLASH, 34],
			[Move.MIRROR_MOVE, 37],
			[Move.FLAMETHROWER, 43]
		],
		egg: [
			Move.COUNTER,
			Move.ROCK_SLIDE,
			Move.REVERSAL,
			Move.ENDURE,
			Move.SWAGGER,
			Move.SMELLING_SALTS
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.SWORDS_DANCE,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.FLAMETHROWER,
			Move.STRENGTH,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.OVERHEAT,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE
		]
	},
	[Species.COMBUSKEN]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.GROWL, 1],
			[Move.EMBER, 1],
			[Move.FOCUS_ENERGY, 1],
			[Move.FOCUS_ENERGY, 7],
			[Move.EMBER, 13],
			[Move.DOUBLE_KICK, 16],
			[Move.PECK, 17],
			[Move.SAND_ATTACK, 21],
			[Move.BULK_UP, 28],
			[Move.QUICK_ATTACK, 32],
			[Move.SLASH, 39],
			[Move.MIRROR_MOVE, 43],
			[Move.SKY_UPPERCUT, 50]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.SWORDS_DANCE,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.FLAMETHROWER,
			Move.STRENGTH,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.OVERHEAT,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.BULK_UP
		]
	},
	[Species.BLAZIKEN]: {
		levelUp: [
			[Move.FIRE_PUNCH, 1],
			[Move.SCRATCH, 1],
			[Move.GROWL, 1],
			[Move.EMBER, 1],
			[Move.FOCUS_ENERGY, 1],
			[Move.FOCUS_ENERGY, 7],
			[Move.EMBER, 13],
			[Move.DOUBLE_KICK, 16],
			[Move.PECK, 17],
			[Move.SAND_ATTACK, 21],
			[Move.BULK_UP, 28],
			[Move.QUICK_ATTACK, 32],
			[Move.BLAZE_KICK, 36],
			[Move.SLASH, 42],
			[Move.MIRROR_MOVE, 49],
			[Move.SKY_UPPERCUT, 59]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.SWORDS_DANCE,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.OVERHEAT,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.BULK_UP
		]
	},
	[Species.MUDKIP]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.GROWL, 1],
			[Move.MUD_SLAP, 6],
			[Move.WATER_GUN, 10],
			[Move.BIDE, 15],
			[Move.FORESIGHT, 19],
			[Move.MUD_SPORT, 24],
			[Move.TAKE_DOWN, 28],
			[Move.WHIRLPOOL, 33],
			[Move.PROTECT, 37],
			[Move.HYDRO_PUMP, 42],
			[Move.ENDEAVOR, 46]
		],
		egg: [
			Move.STOMP,
			Move.CURSE,
			Move.MIRROR_COAT,
			Move.UPROAR,
			Move.REFRESH,
			Move.ICE_BALL
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.ROCK_TOMB,
			Move.WATER_PULSE
		]
	},
	[Species.MARSHTOMP]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.GROWL, 1],
			[Move.WATER_GUN, 1],
			[Move.MUD_SLAP, 1],
			[Move.MUD_SLAP, 6],
			[Move.WATER_GUN, 10],
			[Move.BIDE, 15],
			[Move.MUD_SHOT, 16],
			[Move.FORESIGHT, 20],
			[Move.MUD_SPORT, 25],
			[Move.TAKE_DOWN, 31],
			[Move.MUDDY_WATER, 37],
			[Move.PROTECT, 42],
			[Move.EARTHQUAKE, 46],
			[Move.ENDEAVOR, 53]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.ROCK_TOMB,
			Move.WATER_PULSE
		]
	},
	[Species.SWAMPERT]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.GROWL, 1],
			[Move.WATER_GUN, 1],
			[Move.MUD_SLAP, 1],
			[Move.MUD_SLAP, 6],
			[Move.WATER_GUN, 10],
			[Move.BIDE, 15],
			[Move.MUD_SHOT, 16],
			[Move.FORESIGHT, 20],
			[Move.MUD_SPORT, 25],
			[Move.TAKE_DOWN, 31],
			[Move.MUDDY_WATER, 39],
			[Move.PROTECT, 46],
			[Move.EARTHQUAKE, 52],
			[Move.ENDEAVOR, 61]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.ROCK_TOMB,
			Move.WATER_PULSE
		]
	},
	[Species.POOCHYENA]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.HOWL, 5],
			[Move.SAND_ATTACK, 9],
			[Move.BITE, 13],
			[Move.ODOR_SLEUTH, 17],
			[Move.ROAR, 21],
			[Move.SWAGGER, 25],
			[Move.SCARY_FACE, 29],
			[Move.TAKE_DOWN, 33],
			[Move.TAUNT, 37],
			[Move.CRUNCH, 41],
			[Move.THIEF, 45]
		],
		egg: [
			Move.LEER,
			Move.YAWN,
			Move.POISON_FANG,
			Move.ASTONISH,
			Move.COVET
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SNATCH,
			Move.SECRET_POWER
		]
	},
	[Species.MIGHTYENA]: {
		levelUp: [
			[Move.SAND_ATTACK, 1],
			[Move.TACKLE, 1],
			[Move.BITE, 1],
			[Move.HOWL, 1],
			[Move.HOWL, 5],
			[Move.SAND_ATTACK, 9],
			[Move.BITE, 13],
			[Move.ODOR_SLEUTH, 17],
			[Move.ROAR, 22],
			[Move.SWAGGER, 27],
			[Move.SCARY_FACE, 32],
			[Move.TAKE_DOWN, 37],
			[Move.TAUNT, 42],
			[Move.CRUNCH, 47],
			[Move.THIEF, 52]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SNATCH,
			Move.SECRET_POWER
		]
	},
	[Species.ZIGZAGOON]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.GROWL, 1],
			[Move.TAIL_WHIP, 5],
			[Move.HEADBUTT, 9],
			[Move.SAND_ATTACK, 13],
			[Move.ODOR_SLEUTH, 17],
			[Move.MUD_SPORT, 21],
			[Move.PIN_MISSILE, 25],
			[Move.COVET, 29],
			[Move.FLAIL, 33],
			[Move.REST, 37],
			[Move.BELLY_DRUM, 41]
		],
		egg: [
			Move.SUBSTITUTE,
			Move.CHARM,
			Move.PURSUIT,
			Move.TRICK,
			Move.TICKLE
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.ZIGZAGOON_GALAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.LINOONE]: {
		levelUp: [
			[Move.HEADBUTT, 1],
			[Move.TACKLE, 1],
			[Move.TAIL_WHIP, 1],
			[Move.GROWL, 1],
			[Move.TAIL_WHIP, 5],
			[Move.HEADBUTT, 9],
			[Move.SAND_ATTACK, 13],
			[Move.ODOR_SLEUTH, 17],
			[Move.MUD_SPORT, 23],
			[Move.FURY_SWIPES, 29],
			[Move.COVET, 35],
			[Move.SLASH, 41],
			[Move.REST, 47],
			[Move.BELLY_DRUM, 53]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.LINOONE_GALAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.WURMPLE]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.STRING_SHOT, 1],
			[Move.POISON_STING, 5]
		],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SILCOON]: {
		levelUp: [
			[Move.HARDEN, 1],
			[Move.HARDEN, 7]
		],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BEAUTIFLY]: {
		levelUp: [
			[Move.ABSORB, 1],
			[Move.ABSORB, 10],
			[Move.GUST, 13],
			[Move.STUN_SPORE, 17],
			[Move.MORNING_SUN, 20],
			[Move.MEGA_DRAIN, 24],
			[Move.WHIRLWIND, 27],
			[Move.ATTRACT, 31],
			[Move.SILVER_WIND, 34],
			[Move.GIGA_DRAIN, 38]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.CASCOON]: {
		levelUp: [
			[Move.HARDEN, 1],
			[Move.HARDEN, 7]
		],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DUSTOX]: {
		levelUp: [
			[Move.CONFUSION, 1],
			[Move.CONFUSION, 10],
			[Move.GUST, 13],
			[Move.PROTECT, 17],
			[Move.MOONLIGHT, 20],
			[Move.PSYBEAM, 24],
			[Move.WHIRLWIND, 27],
			[Move.LIGHT_SCREEN, 31],
			[Move.SILVER_WIND, 34],
			[Move.TOXIC, 38]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.LOTAD]: {
		levelUp: [
			[Move.ASTONISH, 1],
			[Move.GROWL, 3],
			[Move.ABSORB, 7],
			[Move.NATURE_POWER, 13],
			[Move.MIST, 21],
			[Move.RAIN_DANCE, 31],
			[Move.MEGA_DRAIN, 43]
		],
		egg: [
			Move.WATER_GUN,
			Move.LEECH_SEED,
			Move.RAZOR_LEAF,
			Move.FLAIL,
			Move.SWEET_SCENT,
			Move.SYNTHESIS
		],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.BULLET_SEED,
			Move.WATER_PULSE
		]
	},
	[Species.LOMBRE]: {
		levelUp: [
			[Move.ASTONISH, 1],
			[Move.GROWL, 3],
			[Move.ABSORB, 7],
			[Move.NATURE_POWER, 13],
			[Move.FAKE_OUT, 19],
			[Move.FURY_SWIPES, 25],
			[Move.WATER_SPORT, 31],
			[Move.THIEF, 37],
			[Move.UPROAR, 43],
			[Move.HYDRO_PUMP, 49]
		],
		egg: [],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.BULLET_SEED,
			Move.WATER_PULSE
		]
	},
	[Species.LUDICOLO]: {
		levelUp: [
			[Move.GROWL, 1],
			[Move.ABSORB, 1],
			[Move.NATURE_POWER, 1],
			[Move.ASTONISH, 1]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.SWORDS_DANCE,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.METRONOME,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.BULLET_SEED,
			Move.WATER_PULSE
		]
	},
	[Species.SEEDOT]: {
		levelUp: [
			[Move.BIDE, 1],
			[Move.HARDEN, 3],
			[Move.GROWTH, 7],
			[Move.NATURE_POWER, 13],
			[Move.SYNTHESIS, 21],
			[Move.SUNNY_DAY, 31],
			[Move.EXPLOSION, 43]
		],
		egg: [
			Move.RAZOR_WIND,
			Move.TAKE_DOWN,
			Move.LEECH_SEED,
			Move.QUICK_ATTACK,
			Move.AMNESIA,
			Move.FALSE_SWIPE
		],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.EXPLOSION,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SOLAR_BEAM,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.BULLET_SEED
		]
	},
	[Species.NUZLEAF]: {
		levelUp: [
			[Move.POUND, 1],
			[Move.HARDEN, 3],
			[Move.GROWTH, 7],
			[Move.NATURE_POWER, 13],
			[Move.FAKE_OUT, 19],
			[Move.TORMENT, 25],
			[Move.FEINT_ATTACK, 31],
			[Move.RAZOR_WIND, 37],
			[Move.SWAGGER, 43],
			[Move.EXTRASENSORY, 49]
		],
		egg: [],
		tutor: [
			Move.SWORDS_DANCE,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.EXPLOSION,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.BULLET_SEED
		]
	},
	[Species.SHIFTRY]: {
		levelUp: [
			[Move.POUND, 1],
			[Move.GROWTH, 1],
			[Move.HARDEN, 1],
			[Move.NATURE_POWER, 1]
		],
		egg: [],
		tutor: [
			Move.SWORDS_DANCE,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.EXPLOSION,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.BULLET_SEED,
			Move.AERIAL_ACE
		]
	},
	[Species.TAILLOW]: {
		levelUp: [
			[Move.GROWL, 1],
			[Move.PECK, 1],
			[Move.FOCUS_ENERGY, 4],
			[Move.QUICK_ATTACK, 8],
			[Move.WING_ATTACK, 13],
			[Move.DOUBLE_TEAM, 19],
			[Move.ENDEAVOR, 26],
			[Move.AERIAL_ACE, 34],
			[Move.AGILITY, 43]
		],
		egg: [
			Move.SUPERSONIC,
			Move.RAGE,
			Move.MIRROR_MOVE,
			Move.SKY_ATTACK,
			Move.PURSUIT,
			Move.REFRESH
		],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.SWELLOW]: {
		levelUp: [
			[Move.GROWL, 1],
			[Move.PECK, 1],
			[Move.QUICK_ATTACK, 1],
			[Move.FOCUS_ENERGY, 1],
			[Move.FOCUS_ENERGY, 4],
			[Move.QUICK_ATTACK, 8],
			[Move.WING_ATTACK, 13],
			[Move.DOUBLE_TEAM, 19],
			[Move.ENDEAVOR, 28],
			[Move.AERIAL_ACE, 38],
			[Move.AGILITY, 49]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.HYPER_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.WINGULL]: {
		levelUp: [
			[Move.GROWL, 1],
			[Move.WATER_GUN, 1],
			[Move.SUPERSONIC, 7],
			[Move.WING_ATTACK, 13],
			[Move.MIST, 21],
			[Move.QUICK_ATTACK, 31],
			[Move.PURSUIT, 43],
			[Move.AGILITY, 55]
		],
		egg: [
			Move.GUST,
			Move.MIST,
			Move.AGILITY,
			Move.TWISTER,
			Move.WATER_SPORT
		],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.PELIPPER]: {
		levelUp: [
			[Move.WING_ATTACK, 1],
			[Move.GROWL, 1],
			[Move.WATER_GUN, 1],
			[Move.WATER_SPORT, 1],
			[Move.WATER_GUN, 3],
			[Move.SUPERSONIC, 7],
			[Move.WING_ATTACK, 13],
			[Move.MIST, 21],
			[Move.PROTECT, 25],
			[Move.STOCKPILE, 33],
			[Move.SWALLOW, 33],
			[Move.SPIT_UP, 47],
			[Move.HYDRO_PUMP, 61]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.RALTS]: {
		levelUp: [
			[Move.GROWL, 1],
			[Move.CONFUSION, 6],
			[Move.DOUBLE_TEAM, 11],
			[Move.TELEPORT, 16],
			[Move.CALM_MIND, 21],
			[Move.PSYCHIC, 26],
			[Move.IMPRISON, 31],
			[Move.FUTURE_SIGHT, 36],
			[Move.HYPNOSIS, 41],
			[Move.DREAM_EATER, 46]
		],
		egg: [
			Move.DISABLE,
			Move.DESTINY_BOND,
			Move.MEAN_LOOK,
			Move.WILL_O_WISP,
			Move.MEMENTO
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.THUNDERBOLT,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SKILL_SWAP,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.CALM_MIND,
			Move.SHOCK_WAVE
		]
	},
	[Species.KIRLIA]: {
		levelUp: [
			[Move.GROWL, 1],
			[Move.CONFUSION, 1],
			[Move.TELEPORT, 1],
			[Move.DOUBLE_TEAM, 1],
			[Move.MAGICAL_LEAF, 1],
			[Move.CONFUSION, 6],
			[Move.DOUBLE_TEAM, 11],
			[Move.TELEPORT, 16],
			[Move.CALM_MIND, 21],
			[Move.PSYCHIC, 26],
			[Move.IMPRISON, 33],
			[Move.FUTURE_SIGHT, 40],
			[Move.HYPNOSIS, 47],
			[Move.DREAM_EATER, 54]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.THUNDERBOLT,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SKILL_SWAP,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.CALM_MIND,
			Move.SHOCK_WAVE
		]
	},
	[Species.GARDEVOIR]: {
		levelUp: [
			[Move.GROWL, 1],
			[Move.CONFUSION, 1],
			[Move.TELEPORT, 1],
			[Move.DOUBLE_TEAM, 1],
			[Move.CONFUSION, 6],
			[Move.DOUBLE_TEAM, 11],
			[Move.TELEPORT, 16],
			[Move.CALM_MIND, 21],
			[Move.PSYCHIC, 26],
			[Move.IMPRISON, 33],
			[Move.FUTURE_SIGHT, 42],
			[Move.HYPNOSIS, 51],
			[Move.DREAM_EATER, 60]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.THUNDERBOLT,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SKILL_SWAP,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.CALM_MIND,
			Move.SHOCK_WAVE
		]
	},
	[Species.SURSKIT]: {
		levelUp: [
			[Move.BUBBLE, 1],
			[Move.QUICK_ATTACK, 7],
			[Move.SWEET_SCENT, 13],
			[Move.WATER_SPORT, 19],
			[Move.BUBBLE_BEAM, 25],
			[Move.AGILITY, 31],
			[Move.MIST, 37],
			[Move.HAZE, 37]
		],
		egg: [
			Move.HYDRO_PUMP,
			Move.PSYBEAM,
			Move.MIND_READER,
			Move.FORESIGHT,
			Move.MUD_SHOT
		],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.WATER_PULSE
		]
	},
	[Species.MASQUERAIN]: {
		levelUp: [
			[Move.QUICK_ATTACK, 1],
			[Move.BUBBLE, 1],
			[Move.SWEET_SCENT, 1],
			[Move.WATER_SPORT, 1],
			[Move.QUICK_ATTACK, 7],
			[Move.SWEET_SCENT, 13],
			[Move.WATER_SPORT, 19],
			[Move.GUST, 26],
			[Move.SCARY_FACE, 33],
			[Move.STUN_SPORE, 40],
			[Move.SILVER_WIND, 47],
			[Move.WHIRLWIND, 53]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.WATER_PULSE
		]
	},
	[Species.SHROOMISH]: {
		levelUp: [
			[Move.ABSORB, 1],
			[Move.TACKLE, 4],
			[Move.STUN_SPORE, 7],
			[Move.LEECH_SEED, 10],
			[Move.MEGA_DRAIN, 16],
			[Move.HEADBUTT, 22],
			[Move.POISON_POWDER, 28],
			[Move.GROWTH, 36],
			[Move.GIGA_DRAIN, 45],
			[Move.SPORE, 54]
		],
		egg: [
			Move.CHARM,
			Move.FALSE_SWIPE,
			Move.SWAGGER,
			Move.HELPING_HAND,
			Move.FAKE_TEARS
		],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.BULLET_SEED
		]
	},
	[Species.BRELOOM]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.ABSORB, 1],
			[Move.LEECH_SEED, 1],
			[Move.STUN_SPORE, 1],
			[Move.TACKLE, 4],
			[Move.STUN_SPORE, 7],
			[Move.LEECH_SEED, 10],
			[Move.MEGA_DRAIN, 16],
			[Move.HEADBUTT, 22],
			[Move.MACH_PUNCH, 23],
			[Move.COUNTER, 28],
			[Move.SKY_UPPERCUT, 36],
			[Move.MIND_READER, 45],
			[Move.DYNAMIC_PUNCH, 54]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.SWORDS_DANCE,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.BULLET_SEED,
			Move.BULK_UP
		]
	},
	[Species.SLAKOTH]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.YAWN, 1],
			[Move.ENCORE, 7],
			[Move.SLACK_OFF, 13],
			[Move.FEINT_ATTACK, 19],
			[Move.AMNESIA, 25],
			[Move.COVET, 31],
			[Move.COUNTER, 37],
			[Move.FLAIL, 43]
		],
		egg: [
			Move.BODY_SLAM,
			Move.SLASH,
			Move.SNORE,
			Move.CURSE,
			Move.SLEEP_TALK,
			Move.PURSUIT,
			Move.CRUSH_CLAW
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.FLAMETHROWER,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.BULK_UP,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.VIGOROTH]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.FOCUS_ENERGY, 1],
			[Move.ENCORE, 1],
			[Move.UPROAR, 1],
			[Move.ENCORE, 7],
			[Move.UPROAR, 13],
			[Move.FURY_SWIPES, 19],
			[Move.ENDURE, 25],
			[Move.SLASH, 31],
			[Move.COUNTER, 37],
			[Move.FOCUS_PUNCH, 43],
			[Move.REVERSAL, 49]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.BULK_UP,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.SLAKING]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.ENCORE, 1],
			[Move.YAWN, 1],
			[Move.SLACK_OFF, 1],
			[Move.ENCORE, 7],
			[Move.SLACK_OFF, 13],
			[Move.FEINT_ATTACK, 19],
			[Move.AMNESIA, 25],
			[Move.COVET, 31],
			[Move.SWAGGER, 36],
			[Move.COUNTER, 37],
			[Move.FLAIL, 43]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.BULK_UP,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.NINCADA]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.HARDEN, 1],
			[Move.LEECH_LIFE, 5],
			[Move.SAND_ATTACK, 9],
			[Move.FURY_SWIPES, 14],
			[Move.MIND_READER, 19],
			[Move.FALSE_SWIPE, 25],
			[Move.MUD_SLAP, 31],
			[Move.METAL_CLAW, 38],
			[Move.DIG, 45]
		],
		egg: [
			Move.GUST,
			Move.FEINT_ATTACK,
			Move.ENDURE,
			Move.SILVER_WIND
		],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.SOLAR_BEAM,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.GIGA_DRAIN,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.NINJASK]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.SAND_ATTACK, 1],
			[Move.HARDEN, 1],
			[Move.LEECH_LIFE, 1],
			[Move.LEECH_LIFE, 5],
			[Move.SAND_ATTACK, 9],
			[Move.FURY_SWIPES, 14],
			[Move.MIND_READER, 19],
			[Move.SCREECH, 20],
			[Move.DOUBLE_TEAM, 20],
			[Move.FURY_CUTTER, 20],
			[Move.SWORDS_DANCE, 25],
			[Move.SLASH, 31],
			[Move.AGILITY, 38],
			[Move.BATON_PASS, 45]
		],
		egg: [],
		tutor: [
			Move.SWORDS_DANCE,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.HYPER_BEAM,
			Move.SOLAR_BEAM,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.SHEDINJA]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.HARDEN, 1],
			[Move.LEECH_LIFE, 5],
			[Move.SAND_ATTACK, 9],
			[Move.FURY_SWIPES, 14],
			[Move.MIND_READER, 19],
			[Move.SPITE, 25],
			[Move.CONFUSE_RAY, 31],
			[Move.SHADOW_BALL, 38],
			[Move.GRUDGE, 45]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.HYPER_BEAM,
			Move.SOLAR_BEAM,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.GIGA_DRAIN,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.WHISMUR]: {
		levelUp: [
			[Move.POUND, 1],
			[Move.UPROAR, 5],
			[Move.ASTONISH, 11],
			[Move.HOWL, 15],
			[Move.SUPERSONIC, 21],
			[Move.STOMP, 25],
			[Move.SCREECH, 31],
			[Move.ROAR, 35],
			[Move.REST, 41],
			[Move.SLEEP_TALK, 41],
			[Move.HYPER_VOICE, 45]
		],
		egg: [
			Move.TAKE_DOWN,
			Move.SNORE,
			Move.SWAGGER,
			Move.SMELLING_SALTS,
			Move.EXTRASENSORY
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.LOUDRED]: {
		levelUp: [
			[Move.POUND, 1],
			[Move.UPROAR, 1],
			[Move.ASTONISH, 1],
			[Move.HOWL, 1],
			[Move.UPROAR, 5],
			[Move.ASTONISH, 11],
			[Move.HOWL, 15],
			[Move.SUPERSONIC, 23],
			[Move.STOMP, 29],
			[Move.SCREECH, 37],
			[Move.ROAR, 43],
			[Move.REST, 51],
			[Move.SLEEP_TALK, 51],
			[Move.HYPER_VOICE, 57]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.OVERHEAT,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.EXPLOUD]: {
		levelUp: [
			[Move.POUND, 1],
			[Move.UPROAR, 1],
			[Move.ASTONISH, 1],
			[Move.HOWL, 1],
			[Move.UPROAR, 5],
			[Move.ASTONISH, 11],
			[Move.HOWL, 15],
			[Move.SUPERSONIC, 23],
			[Move.STOMP, 29],
			[Move.SCREECH, 37],
			[Move.HYPER_BEAM, 40],
			[Move.ROAR, 45],
			[Move.REST, 55],
			[Move.SLEEP_TALK, 55],
			[Move.HYPER_VOICE, 63]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.OVERHEAT,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.MAKUHITA]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.FOCUS_ENERGY, 1],
			[Move.SAND_ATTACK, 4],
			[Move.ARM_THRUST, 10],
			[Move.VITAL_THROW, 13],
			[Move.FAKE_OUT, 19],
			[Move.WHIRLWIND, 22],
			[Move.KNOCK_OFF, 28],
			[Move.SMELLING_SALTS, 31],
			[Move.BELLY_DRUM, 37],
			[Move.ENDURE, 40],
			[Move.SEISMIC_TOSS, 46],
			[Move.REVERSAL, 49]
		],
		egg: [
			Move.COUNTER,
			Move.FEINT_ATTACK,
			Move.FORESIGHT,
			Move.DETECT,
			Move.DYNAMIC_PUNCH,
			Move.CROSS_CHOP,
			Move.HELPING_HAND,
			Move.REVENGE
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.METRONOME,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.BULK_UP
		]
	},
	[Species.HARIYAMA]: {
		levelUp: [
			[Move.SAND_ATTACK, 1],
			[Move.TACKLE, 1],
			[Move.FOCUS_ENERGY, 1],
			[Move.ARM_THRUST, 1],
			[Move.SAND_ATTACK, 4],
			[Move.ARM_THRUST, 10],
			[Move.VITAL_THROW, 13],
			[Move.FAKE_OUT, 19],
			[Move.WHIRLWIND, 22],
			[Move.KNOCK_OFF, 29],
			[Move.SMELLING_SALTS, 33],
			[Move.BELLY_DRUM, 40],
			[Move.ENDURE, 44],
			[Move.SEISMIC_TOSS, 51],
			[Move.REVERSAL, 55]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.METRONOME,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.BULK_UP
		]
	},
	[Species.AZURILL]: {
		levelUp: [
			[Move.SPLASH, 1],
			[Move.CHARM, 3],
			[Move.TAIL_WHIP, 6],
			[Move.BUBBLE, 10],
			[Move.SLAM, 15],
			[Move.WATER_GUN, 21]
		],
		egg: [
			Move.SLAM,
			Move.SING,
			Move.ENCORE,
			Move.REFRESH,
			Move.TICKLE
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.WATER_PULSE
		]
	},
	[Species.NOSEPASS]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.HARDEN, 7],
			[Move.ROCK_THROW, 13],
			[Move.BLOCK, 16],
			[Move.THUNDER_WAVE, 22],
			[Move.ROCK_SLIDE, 28],
			[Move.SANDSTORM, 31],
			[Move.REST, 37],
			[Move.ZAP_CANNON, 43],
			[Move.LOCK_ON, 46]
		],
		egg: [
			Move.EXPLOSION,
			Move.ROLLOUT,
			Move.MAGNITUDE
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.EXPLOSION,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.SHOCK_WAVE
		]
	},
	[Species.SKITTY]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.GROWL, 1],
			[Move.TAIL_WHIP, 3],
			[Move.ATTRACT, 7],
			[Move.SING, 13],
			[Move.DOUBLE_SLAP, 15],
			[Move.ASSIST, 19],
			[Move.CHARM, 25],
			[Move.FEINT_ATTACK, 27],
			[Move.COVET, 31],
			[Move.HEAL_BELL, 37],
			[Move.DOUBLE_EDGE, 39]
		],
		egg: [
			Move.SUBSTITUTE,
			Move.BATON_PASS,
			Move.PSYCH_UP,
			Move.UPROAR,
			Move.HELPING_HAND,
			Move.WISH,
			Move.FAKE_TEARS,
			Move.TICKLE
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.CALM_MIND,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.DELCATTY]: {
		levelUp: [
			[Move.DOUBLE_SLAP, 1],
			[Move.GROWL, 1],
			[Move.SING, 1],
			[Move.ATTRACT, 1]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.CALM_MIND,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.SABLEYE]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.LEER, 1],
			[Move.FORESIGHT, 5],
			[Move.NIGHT_SHADE, 9],
			[Move.ASTONISH, 13],
			[Move.FURY_SWIPES, 17],
			[Move.FAKE_OUT, 21],
			[Move.DETECT, 25],
			[Move.FEINT_ATTACK, 29],
			[Move.KNOCK_OFF, 33],
			[Move.CONFUSE_RAY, 37],
			[Move.SHADOW_BALL, 41],
			[Move.MEAN_LOOK, 45]
		],
		egg: [
			Move.RECOVER,
			Move.MOONLIGHT,
			Move.PSYCH_UP
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.METRONOME,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.DIG,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.CALM_MIND,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.MAWILE]: {
		levelUp: [
			[Move.ASTONISH, 1],
			[Move.FAKE_TEARS, 6],
			[Move.BITE, 11],
			[Move.SWEET_SCENT, 16],
			[Move.VICE_GRIP, 21],
			[Move.FEINT_ATTACK, 26],
			[Move.BATON_PASS, 31],
			[Move.CRUNCH, 36],
			[Move.IRON_DEFENSE, 41],
			[Move.STOCKPILE, 46],
			[Move.SPIT_UP, 46],
			[Move.SWALLOW, 46]
		],
		egg: [
			Move.SWORDS_DANCE,
			Move.FALSE_SWIPE,
			Move.PSYCH_UP,
			Move.ANCIENT_POWER,
			Move.POISON_FANG,
			Move.TICKLE
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.SWORDS_DANCE,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.ICE_BEAM,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB
		]
	},
	[Species.ARON]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.HARDEN, 4],
			[Move.MUD_SLAP, 7],
			[Move.HEADBUTT, 10],
			[Move.METAL_CLAW, 13],
			[Move.IRON_DEFENSE, 17],
			[Move.ROAR, 21],
			[Move.TAKE_DOWN, 25],
			[Move.IRON_TAIL, 29],
			[Move.PROTECT, 34],
			[Move.METAL_SOUND, 39],
			[Move.DOUBLE_EDGE, 44]
		],
		egg: [
			Move.STOMP,
			Move.BODY_SLAM,
			Move.SMELLING_SALTS,
			Move.ENDEAVOR
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.LAIRON]: {
		levelUp: [
			[Move.HEADBUTT, 1],
			[Move.TACKLE, 1],
			[Move.HARDEN, 1],
			[Move.MUD_SLAP, 1],
			[Move.HARDEN, 4],
			[Move.MUD_SLAP, 7],
			[Move.HEADBUTT, 10],
			[Move.METAL_CLAW, 13],
			[Move.IRON_DEFENSE, 17],
			[Move.ROAR, 21],
			[Move.TAKE_DOWN, 25],
			[Move.IRON_TAIL, 29],
			[Move.PROTECT, 37],
			[Move.METAL_SOUND, 45],
			[Move.DOUBLE_EDGE, 53]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.AGGRON]: {
		levelUp: [
			[Move.HEADBUTT, 1],
			[Move.TACKLE, 1],
			[Move.HARDEN, 1],
			[Move.MUD_SLAP, 1],
			[Move.HARDEN, 4],
			[Move.MUD_SLAP, 7],
			[Move.HEADBUTT, 10],
			[Move.METAL_CLAW, 13],
			[Move.IRON_DEFENSE, 17],
			[Move.ROAR, 21],
			[Move.TAKE_DOWN, 25],
			[Move.IRON_TAIL, 29],
			[Move.PROTECT, 37],
			[Move.METAL_SOUND, 50],
			[Move.DOUBLE_EDGE, 63]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.DRAGON_CLAW,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.MEDITITE]: {
		levelUp: [
			[Move.BIDE, 1],
			[Move.MEDITATE, 4],
			[Move.CONFUSION, 9],
			[Move.DETECT, 12],
			[Move.HIDDEN_POWER, 17],
			[Move.SWAGGER, 20],
			[Move.MIND_READER, 25],
			[Move.CALM_MIND, 28],
			[Move.HIGH_JUMP_KICK, 33],
			[Move.PSYCH_UP, 36],
			[Move.REVERSAL, 41],
			[Move.RECOVER, 44]
		],
		egg: [
			Move.FIRE_PUNCH,
			Move.ICE_PUNCH,
			Move.THUNDER_PUNCH,
			Move.FORESIGHT,
			Move.DYNAMIC_PUNCH,
			Move.BATON_PASS,
			Move.FAKE_OUT
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.METRONOME,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.STRENGTH,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.BULK_UP,
			Move.CALM_MIND
		]
	},
	[Species.MEDICHAM]: {
		levelUp: [
			[Move.FIRE_PUNCH, 1],
			[Move.ICE_PUNCH, 1],
			[Move.THUNDER_PUNCH, 1],
			[Move.CONFUSION, 1],
			[Move.MEDITATE, 1],
			[Move.BIDE, 1],
			[Move.DETECT, 1],
			[Move.MEDITATE, 4],
			[Move.CONFUSION, 9],
			[Move.DETECT, 12],
			[Move.HIDDEN_POWER, 17],
			[Move.SWAGGER, 20],
			[Move.MIND_READER, 25],
			[Move.CALM_MIND, 28],
			[Move.HIGH_JUMP_KICK, 33],
			[Move.PSYCH_UP, 36],
			[Move.REVERSAL, 47],
			[Move.RECOVER, 56]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.METRONOME,
			Move.DREAM_EATER,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.BULK_UP,
			Move.CALM_MIND
		]
	},
	[Species.ELECTRIKE]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.THUNDER_WAVE, 4],
			[Move.LEER, 9],
			[Move.HOWL, 12],
			[Move.QUICK_ATTACK, 17],
			[Move.SPARK, 20],
			[Move.ODOR_SLEUTH, 25],
			[Move.ROAR, 28],
			[Move.BITE, 33],
			[Move.THUNDER, 36],
			[Move.CHARGE, 41]
		],
		egg: [
			Move.HEADBUTT,
			Move.SWIFT,
			Move.CURSE,
			Move.CRUNCH,
			Move.UPROAR
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE
		]
	},
	[Species.MANECTRIC]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.LEER, 1],
			[Move.THUNDER_WAVE, 1],
			[Move.HOWL, 1],
			[Move.THUNDER_WAVE, 4],
			[Move.LEER, 9],
			[Move.HOWL, 12],
			[Move.QUICK_ATTACK, 17],
			[Move.SPARK, 20],
			[Move.ODOR_SLEUTH, 25],
			[Move.ROAR, 31],
			[Move.BITE, 39],
			[Move.THUNDER, 45],
			[Move.CHARGE, 53]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE
		]
	},
	[Species.PLUSLE]: {
		levelUp: [
			[Move.GROWL, 1],
			[Move.THUNDER_WAVE, 4],
			[Move.QUICK_ATTACK, 10],
			[Move.HELPING_HAND, 13],
			[Move.SPARK, 19],
			[Move.ENCORE, 22],
			[Move.FAKE_TEARS, 28],
			[Move.CHARGE, 31],
			[Move.THUNDER, 37],
			[Move.BATON_PASS, 40],
			[Move.AGILITY, 47]
		],
		egg: [
			Move.SUBSTITUTE,
			Move.WISH
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.METRONOME,
			Move.SUBSTITUTE
		],
		machine: [
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE
		]
	},
	[Species.MINUN]: {
		levelUp: [
			[Move.GROWL, 1],
			[Move.THUNDER_WAVE, 4],
			[Move.QUICK_ATTACK, 10],
			[Move.HELPING_HAND, 13],
			[Move.SPARK, 19],
			[Move.ENCORE, 22],
			[Move.CHARM, 28],
			[Move.CHARGE, 31],
			[Move.THUNDER, 37],
			[Move.BATON_PASS, 40],
			[Move.AGILITY, 47]
		],
		egg: [
			Move.SUBSTITUTE,
			Move.WISH
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.METRONOME,
			Move.SUBSTITUTE
		],
		machine: [
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE
		]
	},
	[Species.VOLBEAT]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.CONFUSE_RAY, 5],
			[Move.DOUBLE_TEAM, 9],
			[Move.MOONLIGHT, 13],
			[Move.QUICK_ATTACK, 17],
			[Move.TAIL_GLOW, 21],
			[Move.SIGNAL_BEAM, 25],
			[Move.PROTECT, 29],
			[Move.HELPING_HAND, 33],
			[Move.DOUBLE_EDGE, 37]
		],
		egg: [
			Move.BATON_PASS,
			Move.TRICK,
			Move.SILVER_WIND
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.METRONOME,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.ILLUMISE]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.SWEET_SCENT, 5],
			[Move.CHARM, 9],
			[Move.MOONLIGHT, 13],
			[Move.QUICK_ATTACK, 17],
			[Move.WISH, 21],
			[Move.ENCORE, 25],
			[Move.FLATTER, 29],
			[Move.HELPING_HAND, 33],
			[Move.COVET, 37]
		],
		egg: [
			Move.GROWTH,
			Move.BATON_PASS,
			Move.SILVER_WIND
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.METRONOME,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.ROSELIA]: {
		levelUp: [
			[Move.ABSORB, 1],
			[Move.GROWTH, 5],
			[Move.POISON_STING, 9],
			[Move.STUN_SPORE, 13],
			[Move.MEGA_DRAIN, 17],
			[Move.LEECH_SEED, 21],
			[Move.MAGICAL_LEAF, 25],
			[Move.GRASS_WHISTLE, 29],
			[Move.GIGA_DRAIN, 33],
			[Move.SWEET_SCENT, 37],
			[Move.INGRAIN, 41],
			[Move.TOXIC, 45],
			[Move.PETAL_DANCE, 49],
			[Move.AROMATHERAPY, 53],
			[Move.SYNTHESIS, 57]
		],
		egg: [
			Move.PIN_MISSILE,
			Move.COTTON_SPORE,
			Move.SPIKES,
			Move.SYNTHESIS
		],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.BULLET_SEED
		]
	},
	[Species.GULPIN]: {
		levelUp: [
			[Move.POUND, 1],
			[Move.YAWN, 6],
			[Move.POISON_GAS, 9],
			[Move.SLUDGE, 14],
			[Move.AMNESIA, 17],
			[Move.ENCORE, 23],
			[Move.TOXIC, 28],
			[Move.STOCKPILE, 34],
			[Move.SPIT_UP, 34],
			[Move.SWALLOW, 34],
			[Move.SLUDGE_BOMB, 39]
		],
		egg: [
			Move.SMOG,
			Move.DREAM_EATER,
			Move.ACID_ARMOR,
			Move.PAIN_SPLIT
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.EXPLOSION,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ICE_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.BULLET_SEED,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.SWALOT]: {
		levelUp: [
			[Move.POUND, 1],
			[Move.SLUDGE, 1],
			[Move.POISON_GAS, 1],
			[Move.YAWN, 1],
			[Move.YAWN, 6],
			[Move.POISON_GAS, 9],
			[Move.SLUDGE, 14],
			[Move.AMNESIA, 17],
			[Move.ENCORE, 23],
			[Move.BODY_SLAM, 26],
			[Move.TOXIC, 31],
			[Move.STOCKPILE, 40],
			[Move.SPIT_UP, 40],
			[Move.SWALLOW, 40],
			[Move.SLUDGE_BOMB, 48]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.EXPLOSION,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ICE_BEAM,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.BULLET_SEED,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.CARVANHA]: {
		levelUp: [
			[Move.LEER, 1],
			[Move.BITE, 1],
			[Move.RAGE, 7],
			[Move.FOCUS_ENERGY, 13],
			[Move.SCARY_FACE, 16],
			[Move.CRUNCH, 22],
			[Move.SCREECH, 28],
			[Move.TAKE_DOWN, 31],
			[Move.SWAGGER, 37],
			[Move.AGILITY, 43]
		],
		egg: [
			Move.THRASH,
			Move.DOUBLE_EDGE,
			Move.HYDRO_PUMP
		],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.SHARPEDO]: {
		levelUp: [
			[Move.LEER, 1],
			[Move.BITE, 1],
			[Move.RAGE, 1],
			[Move.FOCUS_ENERGY, 1],
			[Move.RAGE, 7],
			[Move.FOCUS_ENERGY, 13],
			[Move.SCARY_FACE, 16],
			[Move.CRUNCH, 22],
			[Move.SCREECH, 28],
			[Move.SLASH, 33],
			[Move.TAUNT, 38],
			[Move.SWAGGER, 43],
			[Move.SKULL_BASH, 48],
			[Move.AGILITY, 53]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.ROCK_TOMB,
			Move.WATER_PULSE
		]
	},
	[Species.WAILMER]: {
		levelUp: [
			[Move.SPLASH, 1],
			[Move.GROWL, 5],
			[Move.WATER_GUN, 10],
			[Move.ROLLOUT, 14],
			[Move.WHIRLPOOL, 19],
			[Move.ASTONISH, 23],
			[Move.WATER_PULSE, 28],
			[Move.MIST, 32],
			[Move.REST, 37],
			[Move.WATER_SPOUT, 41],
			[Move.AMNESIA, 46],
			[Move.HYDRO_PUMP, 50]
		],
		egg: [
			Move.THRASH,
			Move.DOUBLE_EDGE,
			Move.FISSURE,
			Move.SNORE,
			Move.CURSE,
			Move.SWAGGER,
			Move.SLEEP_TALK,
			Move.TICKLE
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.ROCK_TOMB,
			Move.WATER_PULSE
		]
	},
	[Species.WAILORD]: {
		levelUp: [
			[Move.GROWL, 1],
			[Move.WATER_GUN, 1],
			[Move.SPLASH, 1],
			[Move.ROLLOUT, 1],
			[Move.GROWL, 5],
			[Move.WATER_GUN, 10],
			[Move.ROLLOUT, 14],
			[Move.WHIRLPOOL, 19],
			[Move.ASTONISH, 23],
			[Move.WATER_PULSE, 28],
			[Move.MIST, 32],
			[Move.REST, 37],
			[Move.WATER_SPOUT, 44],
			[Move.AMNESIA, 52],
			[Move.HYDRO_PUMP, 59]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.ROCK_TOMB,
			Move.WATER_PULSE
		]
	},
	[Species.NUMEL]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.GROWL, 1],
			[Move.EMBER, 11],
			[Move.MAGNITUDE, 19],
			[Move.FOCUS_ENERGY, 25],
			[Move.TAKE_DOWN, 29],
			[Move.AMNESIA, 31],
			[Move.EARTHQUAKE, 35],
			[Move.FLAMETHROWER, 41],
			[Move.DOUBLE_EDGE, 49]
		],
		egg: [
			Move.STOMP,
			Move.BODY_SLAM,
			Move.DEFENSE_CURL,
			Move.SCARY_FACE,
			Move.ROLLOUT,
			Move.HOWL
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.OVERHEAT,
			Move.ROCK_TOMB
		]
	},
	[Species.CAMERUPT]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.GROWL, 1],
			[Move.EMBER, 1],
			[Move.MAGNITUDE, 1],
			[Move.EMBER, 11],
			[Move.MAGNITUDE, 19],
			[Move.FOCUS_ENERGY, 25],
			[Move.TAKE_DOWN, 29],
			[Move.AMNESIA, 31],
			[Move.ROCK_SLIDE, 33],
			[Move.EARTHQUAKE, 37],
			[Move.ERUPTION, 45],
			[Move.FISSURE, 55]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.EXPLOSION,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.OVERHEAT,
			Move.ROCK_TOMB
		]
	},
	[Species.TORKOAL]: {
		levelUp: [
			[Move.EMBER, 1],
			[Move.SMOG, 4],
			[Move.CURSE, 7],
			[Move.SMOKESCREEN, 14],
			[Move.FIRE_SPIN, 17],
			[Move.BODY_SLAM, 20],
			[Move.PROTECT, 27],
			[Move.FLAMETHROWER, 30],
			[Move.IRON_DEFENSE, 33],
			[Move.AMNESIA, 40],
			[Move.FLAIL, 43],
			[Move.HEAT_WAVE, 46]
		],
		egg: [
			Move.ENDURE,
			Move.SLEEP_TALK,
			Move.YAWN,
			Move.ERUPTION
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.EXPLOSION,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.STRENGTH,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.OVERHEAT
		]
	},
	[Species.SPOINK]: {
		levelUp: [
			[Move.SPLASH, 1],
			[Move.PSYWAVE, 7],
			[Move.ODOR_SLEUTH, 10],
			[Move.PSYBEAM, 16],
			[Move.PSYCH_UP, 19],
			[Move.CONFUSE_RAY, 25],
			[Move.MAGIC_COAT, 28],
			[Move.PSYCHIC, 34],
			[Move.REST, 37],
			[Move.SNORE, 37],
			[Move.BOUNCE, 43]
		],
		egg: [
			Move.SUBSTITUTE,
			Move.FUTURE_SIGHT,
			Move.TRICK,
			Move.EXTRASENSORY
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SKILL_SWAP,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.CALM_MIND,
			Move.SHOCK_WAVE
		]
	},
	[Species.GRUMPIG]: {
		levelUp: [
			[Move.PSYBEAM, 1],
			[Move.PSYWAVE, 1],
			[Move.SPLASH, 1],
			[Move.ODOR_SLEUTH, 1],
			[Move.PSYWAVE, 7],
			[Move.ODOR_SLEUTH, 10],
			[Move.PSYBEAM, 16],
			[Move.PSYCH_UP, 19],
			[Move.CONFUSE_RAY, 25],
			[Move.MAGIC_COAT, 28],
			[Move.PSYCHIC, 37],
			[Move.REST, 43],
			[Move.SNORE, 43],
			[Move.BOUNCE, 55]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.TORMENT,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.SKILL_SWAP,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.CALM_MIND,
			Move.SHOCK_WAVE
		]
	},
	[Species.SPINDA]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.UPROAR, 5],
			[Move.FEINT_ATTACK, 12],
			[Move.PSYBEAM, 16],
			[Move.HYPNOSIS, 23],
			[Move.DIZZY_PUNCH, 27],
			[Move.TEETER_DANCE, 34],
			[Move.PSYCH_UP, 38],
			[Move.DOUBLE_EDGE, 45],
			[Move.FLAIL, 49],
			[Move.THRASH, 56]
		],
		egg: [
			Move.DISABLE,
			Move.ROCK_SLIDE,
			Move.BATON_PASS,
			Move.ENCORE,
			Move.SMELLING_SALTS,
			Move.TRICK,
			Move.WISH,
			Move.ASSIST
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.METRONOME,
			Move.DREAM_EATER,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.STRENGTH,
			Move.DIG,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SKILL_SWAP,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.CALM_MIND,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.TRAPINCH]: {
		levelUp: [
			[Move.BITE, 1],
			[Move.SAND_ATTACK, 9],
			[Move.FEINT_ATTACK, 17],
			[Move.SAND_TOMB, 25],
			[Move.CRUNCH, 33],
			[Move.DIG, 41],
			[Move.SANDSTORM, 49],
			[Move.HYPER_BEAM, 57]
		],
		egg: [
			Move.GUST,
			Move.QUICK_ATTACK,
			Move.FOCUS_ENERGY
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.ROCK_TOMB
		]
	},
	[Species.VIBRAVA]: {
		levelUp: [
			[Move.SAND_ATTACK, 1],
			[Move.BITE, 1],
			[Move.FEINT_ATTACK, 1],
			[Move.SAND_TOMB, 1],
			[Move.SAND_ATTACK, 9],
			[Move.FEINT_ATTACK, 17],
			[Move.SAND_TOMB, 25],
			[Move.CRUNCH, 33],
			[Move.DRAGON_BREATH, 35],
			[Move.SCREECH, 41],
			[Move.SANDSTORM, 49],
			[Move.HYPER_BEAM, 57]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.GIGA_DRAIN,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.ROCK_TOMB
		]
	},
	[Species.FLYGON]: {
		levelUp: [
			[Move.SAND_ATTACK, 1],
			[Move.BITE, 1],
			[Move.FEINT_ATTACK, 1],
			[Move.SAND_TOMB, 1],
			[Move.SAND_ATTACK, 9],
			[Move.FEINT_ATTACK, 17],
			[Move.SAND_TOMB, 25],
			[Move.CRUNCH, 33],
			[Move.DRAGON_BREATH, 35],
			[Move.SCREECH, 41],
			[Move.SANDSTORM, 53],
			[Move.HYPER_BEAM, 65]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.FLAMETHROWER,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.GIGA_DRAIN,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.DRAGON_CLAW
		]
	},
	[Species.CACNEA]: {
		levelUp: [
			[Move.POISON_STING, 1],
			[Move.LEER, 1],
			[Move.ABSORB, 5],
			[Move.GROWTH, 9],
			[Move.LEECH_SEED, 13],
			[Move.SAND_ATTACK, 17],
			[Move.PIN_MISSILE, 21],
			[Move.INGRAIN, 25],
			[Move.FEINT_ATTACK, 29],
			[Move.SPIKES, 33],
			[Move.NEEDLE_ARM, 37],
			[Move.COTTON_SPORE, 41],
			[Move.SANDSTORM, 45],
			[Move.DESTINY_BOND, 49]
		],
		egg: [
			Move.ACID,
			Move.COUNTER,
			Move.DYNAMIC_PUNCH,
			Move.TEETER_DANCE,
			Move.GRASS_WHISTLE
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.SECRET_POWER,
			Move.BULLET_SEED
		]
	},
	[Species.CACTURNE]: {
		levelUp: [
			[Move.POISON_STING, 1],
			[Move.LEER, 1],
			[Move.ABSORB, 1],
			[Move.GROWTH, 1],
			[Move.REVENGE, 1],
			[Move.ABSORB, 5],
			[Move.GROWTH, 9],
			[Move.LEECH_SEED, 13],
			[Move.SAND_ATTACK, 17],
			[Move.PIN_MISSILE, 21],
			[Move.INGRAIN, 25],
			[Move.FEINT_ATTACK, 29],
			[Move.SPIKES, 35],
			[Move.NEEDLE_ARM, 41],
			[Move.COTTON_SPORE, 47],
			[Move.SANDSTORM, 53],
			[Move.DESTINY_BOND, 59]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.SWORDS_DANCE,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.SECRET_POWER,
			Move.BULLET_SEED
		]
	},
	[Species.SWABLU]: {
		levelUp: [
			[Move.GROWL, 1],
			[Move.PECK, 1],
			[Move.ASTONISH, 8],
			[Move.SING, 11],
			[Move.FURY_ATTACK, 18],
			[Move.SAFEGUARD, 21],
			[Move.MIST, 28],
			[Move.TAKE_DOWN, 31],
			[Move.MIRROR_MOVE, 38],
			[Move.REFRESH, 41],
			[Move.PERISH_SONG, 48]
		],
		egg: [
			Move.AGILITY,
			Move.RAGE,
			Move.HAZE,
			Move.PURSUIT
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.ICE_BEAM,
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE
		]
	},
	[Species.ALTARIA]: {
		levelUp: [
			[Move.GROWL, 1],
			[Move.SING, 1],
			[Move.PECK, 1],
			[Move.ASTONISH, 1],
			[Move.ASTONISH, 8],
			[Move.SING, 11],
			[Move.FURY_ATTACK, 18],
			[Move.SAFEGUARD, 21],
			[Move.MIST, 28],
			[Move.TAKE_DOWN, 31],
			[Move.DRAGON_BREATH, 35],
			[Move.DRAGON_DANCE, 40],
			[Move.REFRESH, 45],
			[Move.PERISH_SONG, 54],
			[Move.SKY_ATTACK, 59]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.ICE_BEAM,
			Move.HYPER_BEAM,
			Move.SOLAR_BEAM,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.DRAGON_CLAW
		]
	},
	[Species.ZANGOOSE]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.LEER, 4],
			[Move.QUICK_ATTACK, 7],
			[Move.SWORDS_DANCE, 10],
			[Move.FURY_CUTTER, 13],
			[Move.SLASH, 19],
			[Move.PURSUIT, 25],
			[Move.CRUSH_CLAW, 31],
			[Move.TAUNT, 37],
			[Move.DETECT, 46],
			[Move.FALSE_SWIPE, 55]
		],
		egg: [
			Move.RAZOR_WIND,
			Move.DOUBLE_KICK,
			Move.ROAR,
			Move.COUNTER,
			Move.CURSE,
			Move.FLAIL
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.SWORDS_DANCE,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.SEVIPER]: {
		levelUp: [
			[Move.WRAP, 1],
			[Move.LICK, 7],
			[Move.BITE, 10],
			[Move.POISON_TAIL, 16],
			[Move.SCREECH, 19],
			[Move.GLARE, 25],
			[Move.CRUNCH, 28],
			[Move.POISON_FANG, 34],
			[Move.SWAGGER, 37],
			[Move.HAZE, 43]
		],
		egg: [
			Move.BODY_SLAM,
			Move.STOCKPILE,
			Move.SPIT_UP,
			Move.SWALLOW
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.TAUNT,
			Move.SNATCH,
			Move.SECRET_POWER
		]
	},
	[Species.LUNATONE]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.HARDEN, 1],
			[Move.CONFUSION, 7],
			[Move.ROCK_THROW, 13],
			[Move.HYPNOSIS, 19],
			[Move.PSYWAVE, 25],
			[Move.COSMIC_POWER, 31],
			[Move.PSYCHIC, 37],
			[Move.FUTURE_SIGHT, 43],
			[Move.EXPLOSION, 49]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.EXPLOSION,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ICE_BEAM,
			Move.HYPER_BEAM,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SKILL_SWAP,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.CALM_MIND
		]
	},
	[Species.SOLROCK]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.HARDEN, 1],
			[Move.CONFUSION, 7],
			[Move.ROCK_THROW, 13],
			[Move.FIRE_SPIN, 19],
			[Move.PSYWAVE, 25],
			[Move.COSMIC_POWER, 31],
			[Move.ROCK_SLIDE, 37],
			[Move.SOLAR_BEAM, 43],
			[Move.EXPLOSION, 49]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.EXPLOSION,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.HYPER_BEAM,
			Move.SOLAR_BEAM,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FIRE_BLAST,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SKILL_SWAP,
			Move.SECRET_POWER,
			Move.OVERHEAT,
			Move.ROCK_TOMB,
			Move.CALM_MIND
		]
	},
	[Species.BARBOACH]: {
		levelUp: [
			[Move.MUD_SLAP, 1],
			[Move.MUD_SPORT, 6],
			[Move.WATER_SPORT, 6],
			[Move.WATER_GUN, 11],
			[Move.MAGNITUDE, 16],
			[Move.AMNESIA, 21],
			[Move.REST, 26],
			[Move.SNORE, 26],
			[Move.EARTHQUAKE, 31],
			[Move.FUTURE_SIGHT, 36],
			[Move.FISSURE, 41]
		],
		egg: [
			Move.THRASH,
			Move.SPARK,
			Move.WHIRLPOOL
		],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.ROCK_TOMB,
			Move.WATER_PULSE
		]
	},
	[Species.WHISCASH]: {
		levelUp: [
			[Move.MUD_SLAP, 1],
			[Move.MUD_SPORT, 1],
			[Move.TICKLE, 1],
			[Move.WATER_SPORT, 1],
			[Move.MUD_SPORT, 6],
			[Move.WATER_SPORT, 6],
			[Move.WATER_GUN, 11],
			[Move.MAGNITUDE, 16],
			[Move.AMNESIA, 21],
			[Move.REST, 26],
			[Move.SNORE, 26],
			[Move.EARTHQUAKE, 36],
			[Move.FUTURE_SIGHT, 46],
			[Move.FISSURE, 56]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.ROCK_TOMB,
			Move.WATER_PULSE
		]
	},
	[Species.CORPHISH]: {
		levelUp: [
			[Move.BUBBLE, 1],
			[Move.HARDEN, 7],
			[Move.VICE_GRIP, 10],
			[Move.LEER, 13],
			[Move.BUBBLE_BEAM, 19],
			[Move.PROTECT, 22],
			[Move.KNOCK_OFF, 25],
			[Move.TAUNT, 31],
			[Move.CRABHAMMER, 34],
			[Move.SWORDS_DANCE, 37],
			[Move.CRUNCH, 43],
			[Move.GUILLOTINE, 46]
		],
		egg: [
			Move.BODY_SLAM,
			Move.ANCIENT_POWER,
			Move.ENDEAVOR,
			Move.MUD_SPORT
		],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.WATER_PULSE
		]
	},
	[Species.CRAWDAUNT]: {
		levelUp: [
			[Move.VICE_GRIP, 1],
			[Move.LEER, 1],
			[Move.HARDEN, 1],
			[Move.BUBBLE, 1],
			[Move.HARDEN, 7],
			[Move.VICE_GRIP, 10],
			[Move.LEER, 13],
			[Move.BUBBLE_BEAM, 19],
			[Move.PROTECT, 22],
			[Move.KNOCK_OFF, 25],
			[Move.TAUNT, 33],
			[Move.CRABHAMMER, 38],
			[Move.SWORDS_DANCE, 43],
			[Move.CRUNCH, 51],
			[Move.GUILLOTINE, 56]
		],
		egg: [],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.WATER_PULSE
		]
	},
	[Species.BALTOY]: {
		levelUp: [
			[Move.CONFUSION, 1],
			[Move.HARDEN, 3],
			[Move.RAPID_SPIN, 5],
			[Move.MUD_SLAP, 7],
			[Move.PSYBEAM, 11],
			[Move.ROCK_TOMB, 15],
			[Move.SELF_DESTRUCT, 19],
			[Move.ANCIENT_POWER, 25],
			[Move.SANDSTORM, 31],
			[Move.COSMIC_POWER, 37],
			[Move.EXPLOSION, 45]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.EXPLOSION,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ICE_BEAM,
			Move.SOLAR_BEAM,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SKILL_SWAP,
			Move.SECRET_POWER,
			Move.ROCK_TOMB
		]
	},
	[Species.CLAYDOL]: {
		levelUp: [
			[Move.CONFUSION, 1],
			[Move.TELEPORT, 1],
			[Move.HARDEN, 1],
			[Move.RAPID_SPIN, 1],
			[Move.HARDEN, 3],
			[Move.RAPID_SPIN, 5],
			[Move.MUD_SLAP, 7],
			[Move.PSYBEAM, 11],
			[Move.ROCK_TOMB, 15],
			[Move.SELF_DESTRUCT, 19],
			[Move.ANCIENT_POWER, 25],
			[Move.SANDSTORM, 31],
			[Move.HYPER_BEAM, 36],
			[Move.COSMIC_POWER, 42],
			[Move.EXPLOSION, 55]
		],
		egg: [],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.EXPLOSION,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ICE_BEAM,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SKILL_SWAP,
			Move.SECRET_POWER,
			Move.ROCK_TOMB
		]
	},
	[Species.LILEEP]: {
		levelUp: [
			[Move.ASTONISH, 1],
			[Move.CONSTRICT, 8],
			[Move.ACID, 15],
			[Move.INGRAIN, 22],
			[Move.CONFUSE_RAY, 29],
			[Move.AMNESIA, 36],
			[Move.ANCIENT_POWER, 43],
			[Move.STOCKPILE, 50],
			[Move.SPIT_UP, 50],
			[Move.SWALLOW, 50]
		],
		egg: [
			Move.RECOVER,
			Move.BARRIER,
			Move.ROCK_SLIDE,
			Move.MIRROR_COAT
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SOLAR_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.SANDSTORM,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.BULLET_SEED
		]
	},
	[Species.CRADILY]: {
		levelUp: [
			[Move.ACID, 1],
			[Move.CONSTRICT, 1],
			[Move.INGRAIN, 1],
			[Move.ASTONISH, 1],
			[Move.CONSTRICT, 8],
			[Move.ACID, 15],
			[Move.INGRAIN, 22],
			[Move.CONFUSE_RAY, 29],
			[Move.AMNESIA, 36],
			[Move.ANCIENT_POWER, 48],
			[Move.STOCKPILE, 60],
			[Move.SPIT_UP, 60],
			[Move.SWALLOW, 60]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.SANDSTORM,
			Move.GIGA_DRAIN,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.BULLET_SEED
		]
	},
	[Species.ANORITH]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.HARDEN, 7],
			[Move.MUD_SPORT, 13],
			[Move.WATER_GUN, 19],
			[Move.METAL_CLAW, 25],
			[Move.PROTECT, 31],
			[Move.ANCIENT_POWER, 37],
			[Move.FURY_CUTTER, 43],
			[Move.SLASH, 49],
			[Move.ROCK_BLAST, 55]
		],
		egg: [
			Move.SWORDS_DANCE,
			Move.ROCK_SLIDE,
			Move.RAPID_SPIN,
			Move.KNOCK_OFF
		],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.WATER_PULSE
		]
	},
	[Species.ARMALDO]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.WATER_GUN, 1],
			[Move.HARDEN, 1],
			[Move.MUD_SPORT, 1],
			[Move.HARDEN, 7],
			[Move.MUD_SPORT, 13],
			[Move.WATER_GUN, 19],
			[Move.METAL_CLAW, 25],
			[Move.PROTECT, 31],
			[Move.ANCIENT_POWER, 37],
			[Move.FURY_CUTTER, 46],
			[Move.SLASH, 55],
			[Move.ROCK_BLAST, 64]
		],
		egg: [],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.WATER_PULSE
		]
	},
	[Species.FEEBAS]: {
		levelUp: [
			[Move.SPLASH, 1],
			[Move.TACKLE, 15],
			[Move.FLAIL, 30]
		],
		egg: [
			Move.HYPNOSIS,
			Move.CONFUSE_RAY,
			Move.LIGHT_SCREEN,
			Move.DRAGON_BREATH,
			Move.MIRROR_COAT,
			Move.MUD_SPORT
		],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.MILOTIC]: {
		levelUp: [
			[Move.WATER_GUN, 1],
			[Move.WRAP, 5],
			[Move.WATER_SPORT, 10],
			[Move.REFRESH, 15],
			[Move.WATER_PULSE, 20],
			[Move.TWISTER, 25],
			[Move.RECOVER, 30],
			[Move.RAIN_DANCE, 35],
			[Move.HYDRO_PUMP, 40],
			[Move.ATTRACT, 45],
			[Move.SAFEGUARD, 50]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.CASTFORM]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.EMBER, 10],
			[Move.WATER_GUN, 10],
			[Move.POWDER_SNOW, 10],
			[Move.RAIN_DANCE, 20],
			[Move.SUNNY_DAY, 20],
			[Move.HAIL, 20],
			[Move.WEATHER_BALL, 30]
		],
		egg: [
			Move.PSYCH_UP,
			Move.FUTURE_SIGHT
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.CASTFORM_SUNNY]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.EMBER, 10],
			[Move.WATER_GUN, 10],
			[Move.POWDER_SNOW, 10],
			[Move.RAIN_DANCE, 20],
			[Move.SUNNY_DAY, 20],
			[Move.HAIL, 20],
			[Move.WEATHER_BALL, 30]
		],
		egg: [
			Move.PSYCH_UP,
			Move.FUTURE_SIGHT
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.CASTFORM_RAINY]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.EMBER, 10],
			[Move.WATER_GUN, 10],
			[Move.POWDER_SNOW, 10],
			[Move.RAIN_DANCE, 20],
			[Move.SUNNY_DAY, 20],
			[Move.HAIL, 20],
			[Move.WEATHER_BALL, 30]
		],
		egg: [
			Move.PSYCH_UP,
			Move.FUTURE_SIGHT
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.CASTFORM_SNOWY]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.EMBER, 10],
			[Move.WATER_GUN, 10],
			[Move.POWDER_SNOW, 10],
			[Move.RAIN_DANCE, 20],
			[Move.SUNNY_DAY, 20],
			[Move.HAIL, 20],
			[Move.WEATHER_BALL, 30]
		],
		egg: [
			Move.PSYCH_UP,
			Move.FUTURE_SIGHT
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLAMETHROWER,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.KECLEON]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.TAIL_WHIP, 1],
			[Move.LICK, 1],
			[Move.THIEF, 1],
			[Move.ASTONISH, 1],
			[Move.BIND, 4],
			[Move.FEINT_ATTACK, 7],
			[Move.FURY_SWIPES, 12],
			[Move.PSYBEAM, 17],
			[Move.SCREECH, 24],
			[Move.SLASH, 31],
			[Move.SUBSTITUTE, 40],
			[Move.ANCIENT_POWER, 49]
		],
		egg: [
			Move.DISABLE,
			Move.TRICK,
			Move.MAGIC_COAT
		],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.METRONOME,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.FLAMETHROWER,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SKILL_SWAP,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.SHUPPET]: {
		levelUp: [
			[Move.KNOCK_OFF, 1],
			[Move.SCREECH, 8],
			[Move.NIGHT_SHADE, 13],
			[Move.CURSE, 20],
			[Move.SPITE, 25],
			[Move.WILL_O_WISP, 32],
			[Move.FEINT_ATTACK, 37],
			[Move.SHADOW_BALL, 44],
			[Move.SNATCH, 49],
			[Move.GRUDGE, 56]
		],
		egg: [
			Move.DISABLE,
			Move.FORESIGHT,
			Move.DESTINY_BOND,
			Move.IMPRISON,
			Move.ASTONISH
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SKILL_SWAP,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.CALM_MIND,
			Move.SHOCK_WAVE
		]
	},
	[Species.BANETTE]: {
		levelUp: [
			[Move.NIGHT_SHADE, 1],
			[Move.SCREECH, 1],
			[Move.CURSE, 1],
			[Move.KNOCK_OFF, 1],
			[Move.SCREECH, 8],
			[Move.NIGHT_SHADE, 13],
			[Move.CURSE, 20],
			[Move.SPITE, 25],
			[Move.WILL_O_WISP, 32],
			[Move.FEINT_ATTACK, 39],
			[Move.SHADOW_BALL, 48],
			[Move.SNATCH, 55],
			[Move.GRUDGE, 64]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.METRONOME,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SKILL_SWAP,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.CALM_MIND,
			Move.SHOCK_WAVE
		]
	},
	[Species.DUSKULL]: {
		levelUp: [
			[Move.LEER, 1],
			[Move.NIGHT_SHADE, 1],
			[Move.DISABLE, 5],
			[Move.FORESIGHT, 12],
			[Move.ASTONISH, 16],
			[Move.CONFUSE_RAY, 23],
			[Move.PURSUIT, 27],
			[Move.CURSE, 34],
			[Move.WILL_O_WISP, 38],
			[Move.MEAN_LOOK, 45],
			[Move.FUTURE_SIGHT, 49]
		],
		egg: [
			Move.FEINT_ATTACK,
			Move.DESTINY_BOND,
			Move.PAIN_SPLIT,
			Move.MEMENTO,
			Move.IMPRISON,
			Move.GRUDGE
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SKILL_SWAP,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.CALM_MIND
		]
	},
	[Species.DUSCLOPS]: {
		levelUp: [
			[Move.BIND, 1],
			[Move.LEER, 1],
			[Move.DISABLE, 1],
			[Move.NIGHT_SHADE, 1],
			[Move.DISABLE, 5],
			[Move.FORESIGHT, 12],
			[Move.ASTONISH, 16],
			[Move.CONFUSE_RAY, 23],
			[Move.PURSUIT, 27],
			[Move.CURSE, 34],
			[Move.SHADOW_PUNCH, 37],
			[Move.WILL_O_WISP, 41],
			[Move.MEAN_LOOK, 51],
			[Move.FUTURE_SIGHT, 58]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.MIMIC,
			Move.METRONOME,
			Move.DREAM_EATER,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.SKILL_SWAP,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.CALM_MIND
		]
	},
	[Species.TROPIUS]: {
		levelUp: [
			[Move.GUST, 1],
			[Move.LEER, 1],
			[Move.GROWTH, 7],
			[Move.RAZOR_LEAF, 11],
			[Move.STOMP, 17],
			[Move.SWEET_SCENT, 21],
			[Move.WHIRLWIND, 27],
			[Move.MAGICAL_LEAF, 31],
			[Move.BODY_SLAM, 37],
			[Move.SOLAR_BEAM, 41],
			[Move.SYNTHESIS, 47]
		],
		egg: [
			Move.RAZOR_WIND,
			Move.SLAM,
			Move.HEADBUTT,
			Move.LEECH_SEED,
			Move.NATURE_POWER
		],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.FLY,
			Move.ROAR,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.GIGA_DRAIN,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.BULLET_SEED,
			Move.AERIAL_ACE
		]
	},
	[Species.CHIMECHO]: {
		levelUp: [
			[Move.WRAP, 1],
			[Move.GROWL, 6],
			[Move.ASTONISH, 9],
			[Move.CONFUSION, 14],
			[Move.TAKE_DOWN, 17],
			[Move.UPROAR, 22],
			[Move.YAWN, 25],
			[Move.PSYWAVE, 30],
			[Move.DOUBLE_EDGE, 33],
			[Move.HEAL_BELL, 38],
			[Move.SAFEGUARD, 41],
			[Move.PSYCHIC, 46]
		],
		egg: [
			Move.DISABLE,
			Move.HYPNOSIS,
			Move.DREAM_EATER,
			Move.CURSE
		],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SKILL_SWAP,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.CALM_MIND,
			Move.SHOCK_WAVE
		]
	},
	[Species.ABSOL]: {
		levelUp: [
			[Move.SCRATCH, 1],
			[Move.LEER, 5],
			[Move.TAUNT, 9],
			[Move.QUICK_ATTACK, 13],
			[Move.RAZOR_WIND, 17],
			[Move.BITE, 21],
			[Move.SWORDS_DANCE, 26],
			[Move.DOUBLE_TEAM, 31],
			[Move.SLASH, 36],
			[Move.FUTURE_SIGHT, 41],
			[Move.PERISH_SONG, 46]
		],
		egg: [
			Move.DOUBLE_EDGE,
			Move.SUBSTITUTE,
			Move.CURSE,
			Move.FEINT_ATTACK,
			Move.BATON_PASS,
			Move.MAGIC_COAT
		],
		tutor: [
			Move.SWORDS_DANCE,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.FLAMETHROWER,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.FLASH,
			Move.REST,
			Move.THIEF,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.CALM_MIND,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.WYNAUT]: {
		levelUp: [
			[Move.SPLASH, 1],
			[Move.CHARM, 1],
			[Move.ENCORE, 1],
			[Move.COUNTER, 15],
			[Move.DESTINY_BOND, 15],
			[Move.SAFEGUARD, 15],
			[Move.MIRROR_COAT, 15]
		],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SNORUNT]: {
		levelUp: [
			[Move.LEER, 1],
			[Move.POWDER_SNOW, 1],
			[Move.DOUBLE_TEAM, 7],
			[Move.BITE, 10],
			[Move.ICY_WIND, 16],
			[Move.HEADBUTT, 19],
			[Move.PROTECT, 25],
			[Move.CRUNCH, 28],
			[Move.ICE_BEAM, 34],
			[Move.HAIL, 37],
			[Move.BLIZZARD, 43]
		],
		egg: [
			Move.SPIKES,
			Move.BLOCK
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SHADOW_BALL,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.WATER_PULSE
		]
	},
	[Species.GLALIE]: {
		levelUp: [
			[Move.LEER, 1],
			[Move.BITE, 1],
			[Move.DOUBLE_TEAM, 1],
			[Move.POWDER_SNOW, 1],
			[Move.DOUBLE_TEAM, 7],
			[Move.BITE, 10],
			[Move.ICY_WIND, 16],
			[Move.HEADBUTT, 19],
			[Move.PROTECT, 25],
			[Move.CRUNCH, 28],
			[Move.ICE_BEAM, 34],
			[Move.HAIL, 42],
			[Move.BLIZZARD, 53],
			[Move.SHEER_COLD, 61]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.EXPLOSION,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SHADOW_BALL,
			Move.HAIL,
			Move.TORMENT,
			Move.FACADE,
			Move.TAUNT,
			Move.SECRET_POWER,
			Move.WATER_PULSE
		]
	},
	[Species.SPHEAL]: {
		levelUp: [
			[Move.GROWL, 1],
			[Move.WATER_GUN, 1],
			[Move.DEFENSE_CURL, 1],
			[Move.POWDER_SNOW, 1],
			[Move.ENCORE, 7],
			[Move.ICE_BALL, 13],
			[Move.BODY_SLAM, 19],
			[Move.AURORA_BEAM, 25],
			[Move.HAIL, 31],
			[Move.REST, 37],
			[Move.SNORE, 37],
			[Move.BLIZZARD, 43],
			[Move.SHEER_COLD, 49]
		],
		egg: [
			Move.FISSURE,
			Move.ROCK_SLIDE,
			Move.CURSE,
			Move.STOCKPILE,
			Move.SPIT_UP,
			Move.SWALLOW,
			Move.YAWN,
			Move.WATER_SPORT
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.ROCK_TOMB,
			Move.WATER_PULSE
		]
	},
	[Species.SEALEO]: {
		levelUp: [
			[Move.GROWL, 1],
			[Move.WATER_GUN, 1],
			[Move.DEFENSE_CURL, 1],
			[Move.POWDER_SNOW, 1],
			[Move.ENCORE, 7],
			[Move.ICE_BALL, 13],
			[Move.BODY_SLAM, 19],
			[Move.AURORA_BEAM, 25],
			[Move.HAIL, 31],
			[Move.REST, 39],
			[Move.SNORE, 39],
			[Move.BLIZZARD, 47],
			[Move.SHEER_COLD, 55]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.ROCK_TOMB,
			Move.WATER_PULSE
		]
	},
	[Species.WALREIN]: {
		levelUp: [
			[Move.GROWL, 1],
			[Move.WATER_GUN, 1],
			[Move.DEFENSE_CURL, 1],
			[Move.POWDER_SNOW, 1],
			[Move.ENCORE, 7],
			[Move.ICE_BALL, 13],
			[Move.BODY_SLAM, 19],
			[Move.AURORA_BEAM, 25],
			[Move.HAIL, 31],
			[Move.REST, 39],
			[Move.SNORE, 39],
			[Move.BLIZZARD, 50],
			[Move.SHEER_COLD, 61]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.ROCK_TOMB,
			Move.WATER_PULSE
		]
	},
	[Species.CLAMPERL]: {
		levelUp: [
			[Move.WATER_GUN, 1],
			[Move.CLAMP, 1],
			[Move.WHIRLPOOL, 1],
			[Move.IRON_DEFENSE, 1]
		],
		egg: [
			Move.BODY_SLAM,
			Move.SUPERSONIC,
			Move.CONFUSE_RAY,
			Move.BARRIER,
			Move.REFRESH,
			Move.MUD_SPORT
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.HUNTAIL]: {
		levelUp: [
			[Move.WHIRLPOOL, 1],
			[Move.BITE, 8],
			[Move.SCREECH, 15],
			[Move.WATER_PULSE, 22],
			[Move.SCARY_FACE, 29],
			[Move.CRUNCH, 36],
			[Move.BATON_PASS, 43],
			[Move.HYDRO_PUMP, 50]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.FACADE,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.ROCK_TOMB,
			Move.WATER_PULSE
		]
	},
	[Species.GOREBYSS]: {
		levelUp: [
			[Move.WHIRLPOOL, 1],
			[Move.CONFUSION, 8],
			[Move.AGILITY, 15],
			[Move.WATER_PULSE, 22],
			[Move.AMNESIA, 29],
			[Move.PSYCHIC, 36],
			[Move.BATON_PASS, 43],
			[Move.HYDRO_PUMP, 50]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SHADOW_BALL,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.RELICANTH]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.HARDEN, 1],
			[Move.WATER_GUN, 8],
			[Move.ROCK_TOMB, 15],
			[Move.YAWN, 22],
			[Move.TAKE_DOWN, 29],
			[Move.MUD_SPORT, 36],
			[Move.ANCIENT_POWER, 43],
			[Move.REST, 50],
			[Move.DOUBLE_EDGE, 57],
			[Move.HYDRO_PUMP, 64]
		],
		egg: [
			Move.SKULL_BASH,
			Move.AMNESIA,
			Move.ROCK_SLIDE,
			Move.SLEEP_TALK,
			Move.MAGNITUDE,
			Move.WATER_SPORT
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.ROCK_TOMB,
			Move.CALM_MIND,
			Move.WATER_PULSE
		]
	},
	[Species.LUVDISC]: {
		levelUp: [
			[Move.TACKLE, 1],
			[Move.CHARM, 4],
			[Move.WATER_GUN, 12],
			[Move.AGILITY, 16],
			[Move.TAKE_DOWN, 24],
			[Move.ATTRACT, 28],
			[Move.SWEET_KISS, 36],
			[Move.FLAIL, 40],
			[Move.SAFEGUARD, 48]
		],
		egg: [
			Move.SUPERSONIC,
			Move.SPLASH,
			Move.MUD_SPORT,
			Move.WATER_SPORT
		],
		tutor: [
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.SUBSTITUTE
		],
		machine: [
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.HAIL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.WATER_PULSE
		]
	},
	[Species.BAGON]: {
		levelUp: [
			[Move.RAGE, 1],
			[Move.BITE, 5],
			[Move.LEER, 9],
			[Move.HEADBUTT, 17],
			[Move.FOCUS_ENERGY, 21],
			[Move.EMBER, 25],
			[Move.DRAGON_BREATH, 33],
			[Move.SCARY_FACE, 37],
			[Move.CRUNCH, 41],
			[Move.DRAGON_CLAW, 49],
			[Move.DOUBLE_EDGE, 53]
		],
		egg: [
			Move.THRASH,
			Move.HYDRO_PUMP,
			Move.DRAGON_RAGE,
			Move.TWISTER,
			Move.DRAGON_DANCE
		],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.STRENGTH,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.DRAGON_CLAW
		]
	},
	[Species.SHELGON]: {
		levelUp: [
			[Move.HEADBUTT, 1],
			[Move.LEER, 1],
			[Move.BITE, 1],
			[Move.RAGE, 1],
			[Move.BITE, 5],
			[Move.LEER, 9],
			[Move.HEADBUTT, 17],
			[Move.FOCUS_ENERGY, 21],
			[Move.EMBER, 25],
			[Move.PROTECT, 30],
			[Move.DRAGON_BREATH, 38],
			[Move.SCARY_FACE, 47],
			[Move.CRUNCH, 56],
			[Move.DRAGON_CLAW, 69],
			[Move.DOUBLE_EDGE, 78]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.STRENGTH,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.DRAGON_CLAW
		]
	},
	[Species.SALAMENCE]: {
		levelUp: [
			[Move.HEADBUTT, 1],
			[Move.LEER, 1],
			[Move.BITE, 1],
			[Move.RAGE, 1],
			[Move.BITE, 5],
			[Move.LEER, 9],
			[Move.HEADBUTT, 17],
			[Move.FOCUS_ENERGY, 21],
			[Move.EMBER, 25],
			[Move.PROTECT, 30],
			[Move.DRAGON_BREATH, 38],
			[Move.SCARY_FACE, 47],
			[Move.FLY, 50],
			[Move.CRUNCH, 61],
			[Move.DRAGON_CLAW, 79],
			[Move.DOUBLE_EDGE, 93]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.FLY,
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.DRAGON_CLAW
		]
	},
	[Species.BELDUM]: {
		levelUp: [
			[Move.TAKE_DOWN, 1]
		],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.METANG]: {
		levelUp: [
			[Move.TAKE_DOWN, 1],
			[Move.CONFUSION, 20],
			[Move.METAL_CLAW, 20],
			[Move.SCARY_FACE, 26],
			[Move.PURSUIT, 32],
			[Move.PSYCHIC, 38],
			[Move.IRON_DEFENSE, 44],
			[Move.METEOR_MASH, 50],
			[Move.AGILITY, 56],
			[Move.HYPER_BEAM, 62]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.EXPLOSION,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.SANDSTORM,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE
		]
	},
	[Species.METAGROSS]: {
		levelUp: [
			[Move.TAKE_DOWN, 1],
			[Move.CONFUSION, 1],
			[Move.SCARY_FACE, 1],
			[Move.METAL_CLAW, 1],
			[Move.CONFUSION, 20],
			[Move.METAL_CLAW, 20],
			[Move.SCARY_FACE, 26],
			[Move.PURSUIT, 32],
			[Move.PSYCHIC, 38],
			[Move.IRON_DEFENSE, 44],
			[Move.METEOR_MASH, 55],
			[Move.AGILITY, 66],
			[Move.HYPER_BEAM, 77]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.MIMIC,
			Move.EXPLOSION,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SLUDGE_BOMB,
			Move.SANDSTORM,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE
		]
	},
	[Species.REGIROCK]: {
		levelUp: [
			[Move.EXPLOSION, 1],
			[Move.ROCK_THROW, 9],
			[Move.CURSE, 17],
			[Move.SUPERPOWER, 25],
			[Move.ANCIENT_POWER, 33],
			[Move.IRON_DEFENSE, 41],
			[Move.ZAP_CANNON, 49],
			[Move.LOCK_ON, 57],
			[Move.HYPER_BEAM, 65]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.EXPLOSION,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.SHOCK_WAVE
		]
	},
	[Species.REGICE]: {
		levelUp: [
			[Move.EXPLOSION, 1],
			[Move.ICY_WIND, 9],
			[Move.CURSE, 17],
			[Move.SUPERPOWER, 25],
			[Move.ANCIENT_POWER, 33],
			[Move.AMNESIA, 41],
			[Move.ZAP_CANNON, 49],
			[Move.LOCK_ON, 57],
			[Move.HYPER_BEAM, 65]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.EXPLOSION,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.PROTECT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.SHOCK_WAVE
		]
	},
	[Species.REGISTEEL]: {
		levelUp: [
			[Move.EXPLOSION, 1],
			[Move.METAL_CLAW, 9],
			[Move.CURSE, 17],
			[Move.SUPERPOWER, 25],
			[Move.ANCIENT_POWER, 33],
			[Move.AMNESIA, 41],
			[Move.IRON_DEFENSE, 41],
			[Move.ZAP_CANNON, 49],
			[Move.LOCK_ON, 57],
			[Move.HYPER_BEAM, 65]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.EXPLOSION,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.SHOCK_WAVE
		]
	},
	[Species.LATIAS]: {
		levelUp: [
			[Move.PSYWAVE, 1],
			[Move.WISH, 5],
			[Move.HELPING_HAND, 10],
			[Move.SAFEGUARD, 15],
			[Move.DRAGON_BREATH, 20],
			[Move.WATER_SPORT, 25],
			[Move.REFRESH, 30],
			[Move.MIST_BALL, 35],
			[Move.PSYCHIC, 40],
			[Move.RECOVER, 45],
			[Move.CHARM, 50]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.FLY,
			Move.ROAR,
			Move.SURF,
			Move.ICE_BEAM,
			Move.HYPER_BEAM,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.WATERFALL,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.AERIAL_ACE,
			Move.DRAGON_CLAW,
			Move.CALM_MIND,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.LATIOS]: {
		levelUp: [
			[Move.PSYWAVE, 1],
			[Move.MEMENTO, 5],
			[Move.HELPING_HAND, 10],
			[Move.SAFEGUARD, 15],
			[Move.DRAGON_BREATH, 20],
			[Move.PROTECT, 25],
			[Move.REFRESH, 30],
			[Move.LUSTER_PURGE, 35],
			[Move.PSYCHIC, 40],
			[Move.RECOVER, 45],
			[Move.DRAGON_DANCE, 50]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.FLY,
			Move.ROAR,
			Move.SURF,
			Move.ICE_BEAM,
			Move.HYPER_BEAM,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.WATERFALL,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.STEEL_WING,
			Move.ATTRACT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.AERIAL_ACE,
			Move.DRAGON_CLAW,
			Move.CALM_MIND,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.KYOGRE]: {
		levelUp: [
			[Move.WATER_PULSE, 1],
			[Move.SCARY_FACE, 5],
			[Move.ANCIENT_POWER, 15],
			[Move.BODY_SLAM, 20],
			[Move.CALM_MIND, 30],
			[Move.ICE_BEAM, 35],
			[Move.HYDRO_PUMP, 45],
			[Move.REST, 50],
			[Move.SHEER_COLD, 60],
			[Move.DOUBLE_EDGE, 65],
			[Move.WATER_SPOUT, 75]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.ROAR,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.ROCK_SMASH,
			Move.HAIL,
			Move.FACADE,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.ROCK_TOMB,
			Move.CALM_MIND,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.KYOGRE_PRIMAL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GROUDON]: {
		levelUp: [
			[Move.MUD_SHOT, 1],
			[Move.SCARY_FACE, 5],
			[Move.ANCIENT_POWER, 15],
			[Move.SLASH, 20],
			[Move.BULK_UP, 30],
			[Move.EARTHQUAKE, 35],
			[Move.FIRE_BLAST, 45],
			[Move.REST, 50],
			[Move.FISSURE, 60],
			[Move.SOLAR_BEAM, 65],
			[Move.ERUPTION, 75]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.SWORDS_DANCE,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.DIG,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.OVERHEAT,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.DRAGON_CLAW,
			Move.BULK_UP,
			Move.SHOCK_WAVE
		]
	},
	[Species.GROUDON_PRIMAL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.RAYQUAZA]: {
		levelUp: [
			[Move.TWISTER, 1],
			[Move.SCARY_FACE, 5],
			[Move.ANCIENT_POWER, 15],
			[Move.DRAGON_CLAW, 20],
			[Move.DRAGON_DANCE, 30],
			[Move.CRUNCH, 35],
			[Move.FLY, 45],
			[Move.REST, 50],
			[Move.EXTREME_SPEED, 60],
			[Move.OUTRAGE, 65],
			[Move.HYPER_BEAM, 75]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.FLY,
			Move.ROAR,
			Move.FLAMETHROWER,
			Move.SURF,
			Move.ICE_BEAM,
			Move.BLIZZARD,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.EARTHQUAKE,
			Move.TOXIC,
			Move.DOUBLE_TEAM,
			Move.FIRE_BLAST,
			Move.WATERFALL,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.IRON_TAIL,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.ROCK_SMASH,
			Move.FACADE,
			Move.BRICK_BREAK,
			Move.SECRET_POWER,
			Move.DIVE,
			Move.OVERHEAT,
			Move.AERIAL_ACE,
			Move.DRAGON_CLAW,
			Move.BULK_UP,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.JIRACHI]: {
		levelUp: [
			[Move.CONFUSION, 1],
			[Move.WISH, 1],
			[Move.REST, 5],
			[Move.SWIFT, 10],
			[Move.HELPING_HAND, 15],
			[Move.PSYCHIC, 20],
			[Move.REFRESH, 25],
			[Move.REST, 30],
			[Move.DOUBLE_EDGE, 35],
			[Move.FUTURE_SIGHT, 40],
			[Move.COSMIC_POWER, 45],
			[Move.DOOM_DESIRE, 50]
		],
		egg: [],
		tutor: [
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.METRONOME,
			Move.DREAM_EATER,
			Move.SUBSTITUTE
		],
		machine: [
			Move.HYPER_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.SANDSTORM,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.FACADE,
			Move.SKILL_SWAP,
			Move.SECRET_POWER,
			Move.AERIAL_ACE,
			Move.CALM_MIND,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.DEOXYS_NORMAL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DEOXYS_ATTACK]: {
		levelUp: [
			[Move.WRAP, 1],
			[Move.LEER, 1],
			[Move.NIGHT_SHADE, 5],
			[Move.TELEPORT, 10],
			[Move.TAUNT, 15],
			[Move.PURSUIT, 20],
			[Move.PSYCHIC, 25],
			[Move.SUPERPOWER, 30],
			[Move.COSMIC_POWER, 35],
			[Move.ZAP_CANNON, 40],
			[Move.PSYCHO_BOOST, 45],
			[Move.HYPER_BEAM, 50]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ICE_BEAM,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SKILL_SWAP,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.CALM_MIND,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.DEOXYS_DEFENSE]: {
		levelUp: [
			[Move.WRAP, 1],
			[Move.LEER, 1],
			[Move.NIGHT_SHADE, 5],
			[Move.TELEPORT, 10],
			[Move.KNOCK_OFF, 15],
			[Move.SPIKES, 20],
			[Move.PSYCHIC, 25],
			[Move.SNATCH, 30],
			[Move.AMNESIA, 35],
			[Move.IRON_DEFENSE, 35],
			[Move.RECOVER, 40],
			[Move.PSYCHO_BOOST, 45],
			[Move.COUNTER, 50],
			[Move.MIRROR_COAT, 50]
		],
		egg: [],
		tutor: [
			Move.MEGA_PUNCH,
			Move.MEGA_KICK,
			Move.BODY_SLAM,
			Move.DOUBLE_EDGE,
			Move.COUNTER,
			Move.SEISMIC_TOSS,
			Move.THUNDER_WAVE,
			Move.MIMIC,
			Move.DREAM_EATER,
			Move.ROCK_SLIDE,
			Move.SUBSTITUTE
		],
		machine: [
			Move.CUT,
			Move.ICE_BEAM,
			Move.HYPER_BEAM,
			Move.STRENGTH,
			Move.SOLAR_BEAM,
			Move.THUNDERBOLT,
			Move.THUNDER,
			Move.TOXIC,
			Move.PSYCHIC,
			Move.DOUBLE_TEAM,
			Move.LIGHT_SCREEN,
			Move.REFLECT,
			Move.FLASH,
			Move.REST,
			Move.PROTECT,
			Move.RETURN,
			Move.FRUSTRATION,
			Move.SAFEGUARD,
			Move.HIDDEN_POWER,
			Move.RAIN_DANCE,
			Move.SUNNY_DAY,
			Move.SHADOW_BALL,
			Move.ROCK_SMASH,
			Move.TORMENT,
			Move.FACADE,
			Move.FOCUS_PUNCH,
			Move.TAUNT,
			Move.BRICK_BREAK,
			Move.SKILL_SWAP,
			Move.SNATCH,
			Move.SECRET_POWER,
			Move.ROCK_TOMB,
			Move.AERIAL_ACE,
			Move.CALM_MIND,
			Move.SHOCK_WAVE,
			Move.WATER_PULSE
		]
	},
	[Species.DEOXYS_SPEED]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TURTWIG]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GROTLE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TORTERRA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CHIMCHAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MONFERNO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.INFERNAPE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PIPLUP]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PRINPLUP]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.EMPOLEON]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.STARLY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.STARAVIA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.STARAPTOR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BIDOOF]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BIBAREL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KRICKETOT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KRICKETUNE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SHINX]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.LUXIO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.LUXRAY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BUDEW]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ROSERADE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CRANIDOS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.RAMPARDOS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SHIELDON]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BASTIODON]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BURMY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.WORMADAM_PLANT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.WORMADAM_SANDY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.WORMADAM_TRASH]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MOTHIM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.COMBEE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.VESPIQUEN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PACHIRISU]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BUIZEL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FLOATZEL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CHERUBI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CHERRIM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SHELLOS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GASTRODON]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.AMBIPOM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DRIFLOON]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DRIFBLIM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BUNEARY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.LOPUNNY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MISMAGIUS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.HONCHKROW]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GLAMEOW]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PURUGLY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CHINGLING]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.STUNKY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SKUNTANK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BRONZOR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BRONZONG]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BONSLY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MIME_JR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.HAPPINY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CHATOT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SPIRITOMB]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GIBLE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GABITE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GARCHOMP]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MUNCHLAX]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.RIOLU]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.LUCARIO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.HIPPOPOTAS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.HIPPOWDON]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SKORUPI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DRAPION]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CROAGUNK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TOXICROAK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CARNIVINE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FINNEON]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.LUMINEON]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MANTYKE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SNOVER]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ABOMASNOW]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.WEAVILE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MAGNEZONE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.LICKILICKY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.RHYPERIOR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TANGROWTH]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ELECTIVIRE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MAGMORTAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TOGEKISS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.YANMEGA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.LEAFEON]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GLACEON]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GLISCOR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MAMOSWINE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PORYGON_Z]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GALLADE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PROBOPASS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DUSKNOIR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FROSLASS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ROTOM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ROTOM_HEAT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ROTOM_WASH]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ROTOM_FROST]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ROTOM_FAN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ROTOM_MOW]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.UXIE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MESPRIT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.AZELF]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DIALGA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DIALGA_ORIGIN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PALKIA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PALKIA_ORIGIN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.HEATRAN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.REGIGIGAS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GIRATINA_ALTERED]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GIRATINA_ORIGIN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CRESSELIA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PHIONE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MANAPHY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DARKRAI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SHAYMIN_LAND]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SHAYMIN_SKY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ARCEUS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.VICTINI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SNIVY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SERVINE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SERPERIOR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TEPIG]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PIGNITE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.EMBOAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.OSHAWOTT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DEWOTT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SAMUROTT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SAMUROTT_HISUI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PATRAT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.WATCHOG]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.LILLIPUP]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.HERDIER]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.STOUTLAND]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PURRLOIN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.LIEPARD]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PANSAGE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SIMISAGE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PANSEAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SIMISEAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PANPOUR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SIMIPOUR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MUNNA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MUSHARNA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PIDOVE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TRANQUILL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.UNFEZANT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BLITZLE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ZEBSTRIKA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ROGGENROLA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BOLDORE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GIGALITH]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.WOOBAT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SWOOBAT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DRILBUR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.EXCADRILL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.AUDINO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TIMBURR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GURDURR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CONKELDURR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TYMPOLE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PALPITOAD]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SEISMITOAD]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.THROH]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SAWK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SEWADDLE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SWADLOON]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.LEAVANNY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.VENIPEDE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.WHIRLIPEDE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SCOLIPEDE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.COTTONEE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.WHIMSICOTT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PETILIL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.LILLIGANT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.LILLIGANT_HISUI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BASCULIN_RED_STRIPED]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BASCULIN_BLUE_STRIPED]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BASCULIN_WHITE_STRIPED]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SANDILE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KROKOROK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KROOKODILE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DARUMAKA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DARUMAKA_GALAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DARMANITAN_STANDARD]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DARMANITAN_ZEN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DARMANITAN_GALAR_STANDARD]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DARMANITAN_GALAR_ZEN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MARACTUS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DWEBBLE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CRUSTLE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SCRAGGY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SCRAFTY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SIGILYPH]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.YAMASK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.YAMASK_GALAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.COFAGRIGUS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TIRTOUGA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CARRACOSTA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ARCHEN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ARCHEOPS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TRUBBISH]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GARBODOR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ZORUA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ZORUA_HISUI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ZOROARK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ZOROARK_HISUI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MINCCINO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CINCCINO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GOTHITA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GOTHORITA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GOTHITELLE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SOLOSIS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DUOSION]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.REUNICLUS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DUCKLETT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SWANNA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.VANILLITE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.VANILLISH]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.VANILLUXE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DEERLING]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SAWSBUCK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.EMOLGA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KARRABLAST]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ESCAVALIER]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FOONGUS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.AMOONGUSS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FRILLISH]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.JELLICENT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ALOMOMOLA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.JOLTIK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GALVANTULA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FERROSEED]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FERROTHORN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KLINK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KLANG]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KLINKLANG]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TYNAMO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.EELEKTRIK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.EELEKTROSS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ELGYEM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BEHEEYEM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.LITWICK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.LAMPENT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CHANDELURE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.AXEW]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FRAXURE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.HAXORUS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CUBCHOO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BEARTIC]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CRYOGONAL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SHELMET]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ACCELGOR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.STUNFISK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.STUNFISK_GALAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MIENFOO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MIENSHAO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DRUDDIGON]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GOLETT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GOLURK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PAWNIARD]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BISHARP]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BOUFFALANT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.RUFFLET]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BRAVIARY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BRAVIARY_HISUI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.VULLABY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MANDIBUZZ]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.HEATMOR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DURANT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DEINO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ZWEILOUS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.HYDREIGON]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.LARVESTA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.VOLCARONA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.COBALION]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TERRAKION]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.VIRIZION]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TORNADUS_INCARNATE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TORNADUS_THERIAN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.THUNDURUS_INCARNATE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.THUNDURUS_THERIAN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.RESHIRAM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ZEKROM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.LANDORUS_INCARNATE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.LANDORUS_THERIAN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KYUREM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KYUREM_WHITE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KYUREM_BLACK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KELDEO_ORDINARY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KELDEO_RESOLUTE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MELOETTA_ARIA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MELOETTA_PIROUETTE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GENESECT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CHESPIN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.QUILLADIN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CHESNAUGHT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FENNEKIN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BRAIXEN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DELPHOX]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FROAKIE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FROGADIER]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GRENINJA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GRENINJA_BATTLE_BOND]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GRENINJA_ASH]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BUNNELBY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DIGGERSBY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FLETCHLING]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FLETCHINDER]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TALONFLAME]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SCATTERBUG]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SPEWPA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.VIVILLON]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.LITLEO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PYROAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FLABEBE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FLOETTE_RED]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FLOETTE_YELLOW]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FLOETTE_ORANGE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FLOETTE_BLUE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FLOETTE_WHITE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FLOETTE_ETERNAL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FLORGES]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SKIDDO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GOGOAT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PANCHAM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PANGORO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FURFROU]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ESPURR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MEOWSTIC_MALE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MEOWSTIC_FEMALE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.HONEDGE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DOUBLADE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.AEGISLASH_SHIELD]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.AEGISLASH_BLADE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SPRITZEE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.AROMATISSE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SWIRLIX]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SLURPUFF]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.INKAY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MALAMAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BINACLE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BARBARACLE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SKRELP]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DRAGALGE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CLAUNCHER]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CLAWITZER]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.HELIOPTILE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.HELIOLISK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TYRUNT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TYRANTRUM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.AMAURA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.AURORUS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SYLVEON]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.HAWLUCHA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DEDENNE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CARBINK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GOOMY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SLIGGOO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SLIGGOO_HISUI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GOODRA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GOODRA_HISUI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KLEFKI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PHANTUMP]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TREVENANT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PUMPKABOO_AVERAGE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PUMPKABOO_SMALL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PUMPKABOO_LARGE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PUMPKABOO_SUPER]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GOURGEIST_AVERAGE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GOURGEIST_SMALL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GOURGEIST_LARGE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GOURGEIST_SUPER]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BERGMITE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.AVALUGG]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.AVALUGG_HISUI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.NOIBAT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.NOIVERN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.XERNEAS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.YVELTAL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ZYGARDE_50]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ZYGARDE_10]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ZYGARDE_10_POWER_CONSTRUCT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ZYGARDE_50_POWER_CONSTRUCT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ZYGARDE_COMPLETE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DIANCIE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.HOOPA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.HOOPA_UNBOUND]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.VOLCANION]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ROWLET]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DARTRIX]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DECIDUEYE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DECIDUEYE_HISUI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.LITTEN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TORRACAT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.INCINEROAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.POPPLIO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BRIONNE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PRIMARINA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PIKIPEK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TRUMBEAK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TOUCANNON]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.YUNGOOS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GUMSHOOS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GUMSHOOS_TOTEM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GRUBBIN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CHARJABUG]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.VIKAVOLT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.VIKAVOLT_TOTEM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CRABRAWLER]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CRABOMINABLE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ORICORIO_BAILE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ORICORIO_POM_POM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ORICORIO_PAU]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ORICORIO_SENSU]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CUTIEFLY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.RIBOMBEE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.RIBOMBEE_TOTEM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ROCKRUFF]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ROCKRUFF_OWN_TEMPO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.LYCANROC_MIDDAY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.LYCANROC_MIDNIGHT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.LYCANROC_DUSK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.WISHIWASHI_SOLO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.WISHIWASHI_SCHOOL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MAREANIE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TOXAPEX]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MUDBRAY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MUDSDALE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DEWPIDER]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ARAQUANID]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ARAQUANID_TOTEM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FOMANTIS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.LURANTIS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.LURANTIS_TOTEM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MORELULL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SHIINOTIC]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SALANDIT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SALAZZLE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SALAZZLE_TOTEM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.STUFFUL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BEWEAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BOUNSWEET]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.STEENEE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TSAREENA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.COMFEY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ORANGURU]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PASSIMIAN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.WIMPOD]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GOLISOPOD]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SANDYGAST]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PALOSSAND]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PYUKUMUKU]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TYPE_NULL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SILVALLY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MINIOR_RED_METEOR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MINIOR_ORANGE_METEOR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MINIOR_YELLOW_METEOR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MINIOR_GREEN_METEOR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MINIOR_BLUE_METEOR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MINIOR_INDIGO_METEOR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MINIOR_VIOLET_METEOR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MINIOR_RED]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MINIOR_ORANGE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MINIOR_YELLOW]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MINIOR_GREEN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MINIOR_BLUE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MINIOR_INDIGO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MINIOR_VIOLET]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KOMALA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TURTONATOR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TOGEDEMARU]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TOGEDEMARU_TOTEM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MIMIKYU_DISGUISED]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MIMIKYU_BUSTED]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MIMIKYU_TOTEM_DISGUISED]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MIMIKYU_TOTEM_BUSTED]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BRUXISH]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DRAMPA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DHELMISE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.JANGMO_O]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.HAKAMO_O]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KOMMO_O]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KOMMO_O_TOTEM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TAPU_KOKO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TAPU_LELE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TAPU_BULU]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TAPU_FINI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.COSMOG]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.COSMOEM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SOLGALEO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.LUNALA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.NIHILEGO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BUZZWOLE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PHEROMOSA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.XURKITREE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CELESTEELA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KARTANA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GUZZLORD]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.NECROZMA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.NECROZMA_DUSK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.NECROZMA_DAWN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.NECROZMA_ULTRA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MAGEARNA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MAGEARNA_ORIGINAL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MARSHADOW]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.POIPOLE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.NAGANADEL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.STAKATAKA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BLACEPHALON]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ZERAORA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MELTAN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MELMETAL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GROOKEY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.THWACKEY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.RILLABOOM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SCORBUNNY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.RABOOT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CINDERACE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SOBBLE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DRIZZILE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.INTELEON]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SKWOVET]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GREEDENT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ROOKIDEE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CORVISQUIRE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CORVIKNIGHT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BLIPBUG]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DOTTLER]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ORBEETLE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.NICKIT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.THIEVUL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GOSSIFLEUR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ELDEGOSS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.WOOLOO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DUBWOOL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CHEWTLE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DREDNAW]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.YAMPER]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BOLTUND]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ROLYCOLY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CARKOL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.COALOSSAL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.APPLIN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FLAPPLE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.APPLETUN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SILICOBRA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SANDACONDA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CRAMORANT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CRAMORANT_GULPING]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CRAMORANT_GORGING]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ARROKUDA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BARRASKEWDA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TOXEL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TOXTRICITY_AMPED]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TOXTRICITY_LOW_KEY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SIZZLIPEDE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CENTISKORCH]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CLOBBOPUS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GRAPPLOCT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SINISTEA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.POLTEAGEIST]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.HATENNA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.HATTREM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.HATTERENE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.IMPIDIMP]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MORGREM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GRIMMSNARL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.OBSTAGOON]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PERRSERKER]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CURSOLA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SIRFETCHD]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MR_RIME]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.RUNERIGUS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MILCERY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ALCREMIE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FALINKS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PINCURCHIN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SNOM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FROSMOTH]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.STONJOURNER]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.EISCUE_ICE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.EISCUE_NOICE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.INDEEDEE_MALE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.INDEEDEE_FEMALE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MORPEKO_FULL_BELLY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MORPEKO_HANGRY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CUFANT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.COPPERAJAH]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DRACOZOLT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ARCTOZOLT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DRACOVISH]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ARCTOVISH]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DURALUDON]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DREEPY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DRAKLOAK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DRAGAPULT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ZACIAN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ZACIAN_CROWNED]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ZAMAZENTA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ZAMAZENTA_CROWNED]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ETERNATUS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ETERNATUS_ETERNAMAX]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KUBFU]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.URSHIFU_SINGLE_STRIKE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.URSHIFU_RAPID_STRIKE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ZARUDE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ZARUDE_DADA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.REGIELEKI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.REGIDRAGO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GLASTRIER]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SPECTRIER]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CALYREX]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CALYREX_ICE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CALYREX_SHADOW]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.WYRDEER]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KLEAVOR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.URSALUNA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.URSALUNA_BLOODMOON]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BASCULEGION_MALE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BASCULEGION_FEMALE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SNEASLER]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.OVERQWIL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ENAMORUS_INCARNATE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ENAMORUS_THERIAN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SPRIGATITO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FLORAGATO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MEOWSCARADA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FUECOCO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CROCALOR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SKELEDIRGE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.QUAXLY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.QUAXWELL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.QUAQUAVAL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.LECHONK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.OINKOLOGNE_MALE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.OINKOLOGNE_FEMALE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TAROUNTULA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SPIDOPS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.NYMBLE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.LOKIX]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PAWMI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PAWMO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PAWMOT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TANDEMAUS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MAUSHOLD_FAMILY_OF_THREE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MAUSHOLD_FAMILY_OF_FOUR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FIDOUGH]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DACHSBUN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SMOLIV]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DOLLIV]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ARBOLIVA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SQUAWKABILLY_GREEN_PLUMAGE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SQUAWKABILLY_BLUE_PLUMAGE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SQUAWKABILLY_YELLOW_PLUMAGE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SQUAWKABILLY_WHITE_PLUMAGE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.NACLI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.NACLSTACK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GARGANACL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CHARCADET]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ARMAROUGE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CERULEDGE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TADBULB]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BELLIBOLT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.WATTREL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KILOWATTREL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MASCHIFF]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MABOSSTIFF]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SHROODLE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GRAFAIAI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BRAMBLIN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BRAMBLEGHAST]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TOEDSCOOL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TOEDSCRUEL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KLAWF]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CAPSAKID]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SCOVILLAIN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.RELLOR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.RABSCA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FLITTLE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ESPATHRA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TINKATINK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TINKATUFF]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TINKATON]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.WIGLETT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.WUGTRIO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BOMBIRDIER]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FINIZEN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PALAFIN_ZERO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PALAFIN_HERO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.VAROOM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.REVAVROOM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CYCLIZAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ORTHWORM]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GLIMMET]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GLIMMORA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GREAVARD]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.HOUNDSTONE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FLAMIGO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CETODDLE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CETITAN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.VELUZA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DONDOZO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TATSUGIRI_CURLY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TATSUGIRI_DROOPY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TATSUGIRI_STRETCHY]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ANNIHILAPE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CLODSIRE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FARIGIRAF]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DUDUNSPARCE_TWO_SEGMENT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DUDUNSPARCE_THREE_SEGMENT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KINGAMBIT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GREAT_TUSK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SCREAM_TAIL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BRUTE_BONNET]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FLUTTER_MANE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SLITHER_WING]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SANDY_SHOCKS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.IRON_TREADS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.IRON_BUNDLE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.IRON_HANDS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.IRON_JUGULIS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.IRON_MOTH]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.IRON_THORNS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FRIGIBAX]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ARCTIBAX]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.BAXCALIBUR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GIMMIGHOUL_CHEST]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GIMMIGHOUL_ROAMING]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GHOLDENGO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.WO_CHIEN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CHIEN_PAO]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TING_LU]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.CHI_YU]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ROARING_MOON]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.IRON_VALIANT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KORAIDON_APEX_BUILD]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KORAIDON_LIMITED_BUILD]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KORAIDON_SPRINTING_BUILD]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KORAIDON_SWIMMING_BUILD]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.KORAIDON_GLIDING_BUILD]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MIRAIDON_ULTIMATE_MODE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MIRAIDON_LOW_POWER_MODE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MIRAIDON_DRIVE_MODE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MIRAIDON_AQUATIC_MODE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MIRAIDON_GLIDE_MODE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.WALKING_WAKE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.IRON_LEAVES]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.DIPPLIN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.POLTCHAGEIST]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.SINISTCHA]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.OKIDOGI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.MUNKIDORI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.FEZANDIPITI]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.OGERPON]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.OGERPON_WELLSPRING_MASK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.OGERPON_HEARTHFLAME_MASK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.OGERPON_CORNERSTONE_MASK]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.ARCHALUDON]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.HYDRAPPLE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.GOUGING_FIRE]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.RAGING_BOLT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.IRON_BOULDER]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.IRON_CROWN]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TERAPAGOS]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TERAPAGOS_TERASTAL]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.TERAPAGOS_STELLAR]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	},
	[Species.PECHARUNT]: {
		levelUp: [],
		egg: [],
		tutor: [],
		machine: []
	}
} as Record<Species, ILearnsetData>;