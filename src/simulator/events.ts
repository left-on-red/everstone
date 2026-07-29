import { Move, Ability, StatusEffect, Weather } from '@/index';
import { BattlePokemon, BattleStatStage, BattleStatType, CritRatioStage } from '@/simulator';

type TriggerType = 'MOVE' | 'ABILITY' | 'HELD_ITEM' | 'EVENT';

interface ITrigger {
	type: TriggerType;
	pokemon: BattlePokemon;
}

interface IMoveTrigger extends ITrigger {
	type: 'MOVE';
	move: Move;
}

interface IAbilityTrigger extends ITrigger {
	type: 'ABILITY';
	ability: Ability;
}

interface IEventTrigger extends ITrigger {
	type: 'EVENT';
	event: BattleEvent;
}

type Trigger = IMoveTrigger | IAbilityTrigger | IEventTrigger;

type BattleEventType =
	'BROADCAST'
	| 'USE_MOVE'
	| 'TRY_ATTACK'
	| 'APPLY_DAMAGE'
	| 'APPLY_STAT_CHANGE'
	| 'APPLY_CRIT_RATIO_CHANGE'
	| 'APPLY_STATUS'
	| 'FORCE_SWITCH_OUT'
	| 'CHANGE_WEATHER';

interface IBattleEvent {
	type: BattleEventType;
	trigger: Trigger;
}

interface IBroadcastEvent extends IBattleEvent {
	type: 'BROADCAST';
	text: string;
}

interface IUseMoveEvent extends IBattleEvent {
	type: 'USE_MOVE';
	trigger: IMoveTrigger;
	target: Nullable<BattlePokemon>;
}

interface ITryAttackEvent extends IBattleEvent {
	type: 'TRY_ATTACK';
	trigger: IMoveTrigger;
}

interface IApplyDamageEvent extends IBattleEvent {
	type: 'APPLY_DAMAGE';
	damage: number;
}


interface IApplyStatChangeEvent extends IBattleEvent {
	type: 'APPLY_STAT_CHANGE';
	relative: boolean;
	stat: BattleStatType;
	stage: BattleStatStage;
}


interface IApplyCritRatioChangeEvent extends IBattleEvent {
	type: 'APPLY_CRIT_RATIO_CHANGE';
	relative: boolean;
	change: CritRatioStage;
}

interface IApplyStatusEvent extends IBattleEvent {
	type: 'APPLY_STATUS';
	effect: StatusEffect;
}

interface IForceSwitchOutEvent extends IBattleEvent {
	type: 'FORCE_SWITCH_OUT';
}

interface IChangeWeatherEvent extends IBattleEvent {
	type: 'CHANGE_WEATHER';
	weather: Weather;
}

export type BattleEvent =
	IBroadcastEvent
	| IUseMoveEvent
	| ITryAttackEvent
	| IApplyDamageEvent
	| IApplyStatChangeEvent
	| IApplyCritRatioChangeEvent
	| IApplyStatusEvent
	| IForceSwitchOutEvent
	| IChangeWeatherEvent;