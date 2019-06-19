let data
let highlight
let maps

try {
	data = require('./data.json')
} catch(err) {
	data = {}
}

try {
	highlight = require('./highlight.json')
} catch(err) {
	highlight = []
}

try {
	maps = require('./maps.json')
} catch(err) {
	maps = []
}

module.exports = {
	data: data,
	highlight: highlight,
	civs: {
		greek:   'C01',
		egypt:   'C02',
		persia:  'C04',
		celt:    'C03',
		babylon: 'C06',
		norse:   'C07',
	},
	civNames: {
		greek: 'Greeks',
		egypt: 'Egyptians',
		persia: 'Persians',
		celt: 'Celts',
		babylon: 'Babylonians',
		norse: 'Norse',
		roman: 'Romans',
	},
	backgrounds: {
		economy: 'Art/UserInterface/CapitalTech/%CIV%/EconomyTechBackground%CIV%_ua.png',
		military: 'Art/UserInterface/CapitalTech/%CIV%/MilitaryTechBackground%CIV%_ua.png',
		utility: 'Art/UserInterface/CapitalTech/%CIV%/UtilityTechBackground%CIV%_ua.png'
	},
	tabs: {
		economy: {
			unselected: 'Art/UserInterface/CapitalTech/EconomyTabUnselected_ua.png',
			hover: 'Art/UserInterface/CapitalTech/EconomyTabRollover_ua.png',
			clicked: 'Art/UserInterface/CapitalTech/EconomyTabClicked_ua.png',
			selected: 'Art/UserInterface/CapitalTech/EconomyTabSelected_ua.png',
			text: 'Economy'
		},
		military: {
			unselected: 'Art/UserInterface/CapitalTech/MilitaryTabUnselected_ua.png',
			hover: 'Art/UserInterface/CapitalTech/MilitaryTabRollover_ua.png',
			clicked: 'Art/UserInterface/CapitalTech/MilitaryTabClicked_ua.png',
			selected: 'Art/UserInterface/CapitalTech/MilitaryTabSelected_ua.png',
			text: 'Military'
		},
		utility: {
			unselected: 'Art/UserInterface/CapitalTech/UtilityTabUnselected_ua.png',
			hover: 'Art/UserInterface/CapitalTech/UtilityTabRollover_ua.png',
			clicked: 'Art/UserInterface/CapitalTech/UtilityTabClicked_ua.png',
			selected: 'Art/UserInterface/CapitalTech/UtilityTabSelected_ua.png',
			text: 'Utility'
		}
	},
	unitStats: {
		'Snare': {text: 'Snare', icon: 'US_Snare_ua.png'},
		'MaxHitpoints': {text: 'Max Health', icon: 'US_MaxHealth_ua.png'},
		'ArmorRanged': {text: 'Pierce Armor', icon: 'US_RangedArmor_ua.png'},
		'LOS': {text: 'Line-of-sight', icon: 'US_SightRange_ua.png'},
		'BuildPoints': {text: 'Build Time', icon: 'US_BuildTime_ua.png'},
		'DamageHand': {text: 'Melee-Infantry DPS', icon: 'US_MeleeDPS_ua.png'},
		'DamageBonusAbstractCavalry': {text: 'Bonus vs. Cavalry', icon: 'US_BonusDamagevsCavalry_ua.png'},
		'ArmorHand': {text: 'Melee-Inf. Armor', icon: 'US_InfArmor_ua.png'},
		'ArmorCavalry': {text: 'Melee-Cav. Armor', icon: 'US_CavArmor_ua.png'},
		'ArmorSiege': {text: 'Crush Armor', icon: 'US_SeigeArmor_ua.png'},
		'MaxVelocity': {text: 'Speed', icon: 'US_Speed_ua.png'},
		'TrainPoints': {text: 'Train Time', icon: 'US_BuildTime_ua.png'},
		'DamageBonusAbstractInfantry': {text: 'Bonus vs. Infantry', icon: 'US_BonusDamagevsInfantry_ua.png'},
		'DamageBonusUnitTypeBldgStorehouse': {text: 'Bonus vs. Storehouse', icon: 'US_BonusDamagevsBuilding_ua.png'},
		'DamageRanged': {text: 'Pierce DPS', icon: 'US_RangeDPS_ua.png'},
		'MaxRange': {text: 'Attack Range', icon: 'US_WeaponRange_ua.png'},
		'DamageBonusAbstractArcher': {text: 'Bonus vs. Ranged', icon: 'US_BonusDamagevsRanged_ua.png'},
		'DamageCavalry': {text: 'Melee-Cavalry DPS', icon: 'US_CavalryDPS_ua.png'},
		'DamageBonusBuilding': {text: 'Bonus vs. Buildings', icon: 'US_BonusDamagevsBuilding_ua.png'},
		'DamageSiege': {text: 'Crush DPS', icon: 'US_CrushDPS_ua.png'},
		'DamageArea': {text: 'Splash Area', icon: 'US_AreaDamage_ua.png'},
		'DamageBonusShip': {text: 'Bonus vs. Ships', icon: 'US_BonusDamagevsShip_ua.png'},
		'GatherAbstractFish': {text: 'Fish Gather Rate', icon: 'US_FoodGatherRate_ua.png'},
		'MaxRangeHeal': {text: 'Healing Range', icon: 'US_WeaponRange_ua.png'},
		'RateHeal': {text: 'Healing Rate (OoC)', icon: 'US_HealRate_ua.png'},
		'RateHealInCombat': {text: 'Healing Rate', icon: 'US_HealRate_ua.png'},
		'RateConvertableCavalry': {text: 'Convert Cavalry Rate', icon: 'US_ConvertRate_ua.png'},
		'MaxRangeConvertConvertableCavalry': {text: 'Convert Cavalry Range', icon: 'US_WeaponRange_ua.png'},
		'RateConvertableInfantry': {text: 'Convert Infantry Rate', icon: 'US_ConvertRate_ua.png'},
		'MaxRangeConvertConvertableInfantry': {text: 'Convert Infantry Range', icon: 'US_WeaponRange_ua.png'},
		'RateConvertableSiege': {text: 'Convert Siege Rate', icon: 'US_ConvertRate_ua.png'},
		'MaxRangeConvertConvertableSiege': {text: 'Convert Siege Range', icon: 'US_WeaponRange_ua.png'},
		'GatherCon_Res_BerryBush_C': {text: 'Berry Gather Rate', icon: 'US_FoodGatherRate_ua.png'},
		'GatherStone': {text: 'Stone Gather Rate', icon: 'US_StoneGatherRate_ua.png'},
		'GatherAbstractFarm': {text: 'Farm Gather Rate', icon: 'US_FoodGatherRate_ua.png'},
		'FishGather': {text: 'Fish Gather Rate', icon: 'US_FoodGatherRate_ua.png'},
		'GatherTree': {text: 'Wood Gather Rate', icon: 'US_WoodGatherRate_ua.png'},
		'GatherHuntable': {text: 'Hunt. Gather Rate', icon: 'US_FoodGatherRate_ua.png'},
		'GatherGold': {text: 'Gold Gather Rate', icon: 'US_GoldGatherRate_ua.png'},
		'GatherAbstractFruit': {text: 'Berry Gather Rate', icon: 'US_FoodGatherRate_ua.png'},
		'DamageBonusAbstractArtillery': {text: 'Bonus vs. Siege', icon: 'US_BonusDamagevsSiege_ua.png'},
		'DamageBonusHuntable': {text: 'Bonus vs. Huntable', icon: 'US_BonusDamagevsHuntable_ua.png'},
		'DamageBonusUnitTypeVillager1': {text: 'Bonus vs. Villager', icon: 'US_BonusDamagevsVillager_ua.png'},
		'DamageBonusAbstractPriest': {text: 'Bonus vs. Priests', icon: 'US_BonusDamagevsPriests_ua.png'},
		'RateStandardConvertable': {text: 'Convertion Rate', icon: 'US_ConvertRate_ua.png'},
		'MaxRangeConvertStandardConvertable': {text: 'Conversion Range', icon: 'US_WeaponRange_ua.png'},
		'MaxRangeConvert': {text: 'Conversion Range', icon: 'US_WeaponRange_ua.png'}
	},
	statsOrder: {
        MaxHitpoints: 0,
        GatherAbstractFruit: 1, GatherCon_Res_BerryBush_C: 2, GatherHuntable: 3, GatherAbstractFarm: 4, GatherTree: 5, GatherGold: 6, GatherStone: 7, GatherAbstractFish: 8, FishGather: 8,
        DamageHand: 9, DamageRanged: 9, DamageCavalry: 9, DamageSiege: 9,
        DamageBonusAbstractCavalry: 10, DamageBonusAbstractInfantry: 10, DamageBonusAbstractArcher: 10, DamageBonusBuilding: 10, DamageBonusUnitTypeBldgStorehouse: 10,
        DamageBonusAbstractArtillery: 10, DamageBonusHuntable: 10, DamageBonusUnitTypeVillager1: 10, DamageBonusAbstractPriest: 10, DamageBonusShip: 10,
        Snare: 11, MaxRange: 12,
        RateStandardConvertable: 12, RateConvertableCavalry: 12, RateConvertableInfantry: 12, RateConvertableSiege: 12,
        MaxRangeConvert: 13,
        RateHeal: 16, RateHealInCombat: 16, MaxRangeHeal: 17,
        DamageArea: 18,
        ArmorHand: 19, ArmorRanged: 20, ArmorCavalry: 21, ArmorSiege: 22,
        LOS: 23, MaxVelocity: 24, TrainPoints: 25, BuildPoints: 26

    },
	maps: maps,
	patches: [
		'Patch15.png','Patch14-3.png','Patch14-2.png','Patch14-1.png','Patch13.png','Patch12.png',
		'Patch11-2.png','Patch11-1.png','Patch10-2.png','Patch10-1.png','Patch9-2.png','Patch9-1.png',
		'Patch8-2.png','Patch8-1.png','Patch7.1.png','Patch7.png','Patch6.2.png','Patch6.1.png',
		'Patch6.png','Patch5.2.png','Patch5.1.png','Patch5.png','Patch4.png','Patch3.2-20170717.png',
		'Patch3.1-20170712.png','Patch3-20170710.png','Patch2-20170705-2.png','Patch1-20170701.png'
	]
}