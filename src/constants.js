let data
let highlight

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

module.exports = {
	imagesHost: 'https://images.projectceleste.com/',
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
	backgrounds: {
		economy: 'Art/UserInterface/CapitalTech/%CIV%/EconomyTechBackground%CIV%_ua.png',
		military: 'Art/UserInterface/CapitalTech/%CIV%/MilitaryTechBackground%CIV%_ua.png',
		utility: 'Art/UserInterface/CapitalTech/%CIV%/UtilityTechBackground%CIV%_ua.png'
	},
	civIcons: {
		greek: 'Art/UserInterface/Avatar/RegionShieldGreece4_ua.png',
		celt: 'Art/UserInterface/Avatar/RegionShieldC03_4_ua.png',
		persia: 'Art/UserInterface/Avatar/RegionShieldC04_4_ua.png',
		babylon: 'Art/UserInterface/Avatar/RegionShieldC06_4_ua.png',
		norse: 'Art/UserInterface/Avatar/RegionShieldC07_4_ua.png',
		egypt: 'Art/UserInterface/Avatar/RegionShieldEgypt4_ua.png'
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
	unitStatsIconsPrefix: 'Art/UserInterface/Icons/UnitStats/',
	unitStats: {
		'MaxHitpoints': {text: 'Health', icon: 'US_MaxHealth_ua.png'},
		'ArmorRanged': {text: 'Pierce Armor', icon: 'US_RangedArmor_ua.png'},
		'LOS': {text: 'Line-of-sight', icon: 'US_SightRange_ua.png'},
		'BuildPoints': {text: 'Build Time', icon: 'US_BuildTime_ua.png'},
		'DamageHand': {text: 'Melee-Infantry DPS', icon: 'US_MeleeDPS_ua.png'},
		'DamageBonusAbstractCavalry': {text: 'Cavalry Bonus Damage', icon: 'US_BonusDamagevsCavalry_ua.png'},
		'ArmorHand': {text: 'Melee-Inf. Armor', icon: 'US_InfArmor_ua.png'},
		'ArmorCavalry': {text: 'Melee-Cav. Armor', icon: 'US_CavArmor_ua.png'},
		'ArmorSiege': {text: 'Crush Armor', icon: 'US_SeigeArmor_ua.png'},
		'MaxVelocity': {text: 'Speed', icon: 'US_Speed_ua.png'},
		'TrainPoints': {text: 'Train Time', icon: 'US_BuildTime_ua.png'},
		'DamageBonusAbstractInfantry': {text: 'Infantry Bonus Damage', icon: 'US_BonusDamagevsInfantry_ua.png'},
		'DamageRanged': {text: 'Pierce DPS', icon: 'US_RangeDPS_ua.png'},
		'MaxRange': {text: 'Maximum Range', icon: 'US_WeaponRange_ua.png'},
		'DamageBonusAbstractArcher': {text: 'Ranged Bonus Damage', icon: 'US_BonusDamagevsRanged_ua.png'},
		// 'DamageBonusGr_Cav_Sarissophoroi': {text: '?', icon: 'US_CavalryDPS_ua.png'},
		'DamageCavalry': {text: 'Melee-Cavalry DPS', icon: 'US_CavalryDPS_ua.png'},
		'DamageBonusBuilding': {text: 'Building Bonus Damage', icon: 'US_BonusDamagevsBuilding_ua.png'},
		'DamageSiege': {text: 'Crush DPS', icon: 'US_CrushDPS_ua.png'},
		'DamageArea': {text: 'Splash Area', icon: 'US_AreaDamage_ua.png'},
		'DamageBonusShip': {text: 'Ship Bonus Damage', icon: 'US_BonusDamagevsShip_ua.png'},
		'GatherAbstractFish': {text: 'Gathering Fish', icon: 'US_FoodGatherRate_ua.png'},
		'MaxRangeHeal': {text: 'Healing Range', icon: 'US_WeaponRange_ua.png'},
		'RateHeal': {text: 'Healing Rate', icon: 'US_HealRate_ua.png'},
		'RateConvertableCavalry': {text: 'Convert Cavalry Rate', icon: 'US_ConvertRate_ua.png'},
		'MaxRangeConvertConvertableCavalry': {text: 'Convert Cavalry Range', icon: 'US_WeaponRange_ua.png'},
		'RateConvertableInfantry': {text: 'Convert Infantry Rate', icon: 'US_ConvertRate_ua.png'},
		'MaxRangeConvertConvertableInfantry': {text: 'Convert Infantry Range', icon: 'US_WeaponRange_ua.png'},
		'RateConvertableSiege': {text: 'Convert Siege Rate', icon: 'US_ConvertRate_ua.png'},
		'MaxRangeConvertConvertableSiege': {text: 'Convert Siege Range', icon: 'US_WeaponRange_ua.png'},
		'GatherCon_Res_BerryBush_C': {text: 'Gathering Berries', icon: 'US_FoodGatherRate_ua.png'},
		'GatherStone': {text: 'Gathering Stone', icon: 'US_StoneGatherRate_ua.png'},
		'GatherAbstractFarm': {text: 'Gathering Farms', icon: 'US_FoodGatherRate_ua.png'},
		// 'GatherEconomic': {text: '?', icon: 'US_GoldGatherRate_ua.png'},
		'FishGather': {text: 'Gathering Fish', icon: 'US_FoodGatherRate_ua.png'},
		'GatherTree': {text: 'Gathering Wood', icon: 'US_WoodGatherRate_ua.png'},
		'GatherHuntable': {text: 'Gathering Huntable', icon: 'US_FoodGatherRate_ua.png'},
		'GatherGold': {text: 'Gathering Gold', icon: 'US_GoldGatherRate_ua.png'},
		'GatherAbstractFruit': {text: 'Gathering Berries', icon: 'US_FoodGatherRate_ua.png'},
		'DamageBonusAbstractArtillery': {text: 'Siege Bonus Damage', icon: 'US_BonusDamagevsSiege_ua.png'},
		'DamageBonusHuntable': {text: 'Huntable Bonus Damage', icon: 'US_BonusDamagevsHuntable_ua.png'},
		'DamageBonusUnitTypeVillager1': {text: 'Villager Bonus Damage', icon: 'US_BonusDamagevsVillager_ua.png'},
		// 'DamageBonusUnitTypeMobileStorehouse1': {text: '?', icon: 'US_BonusDamagevsVillager_ua.png'},
		'DamageBonusAbstractPriest': {text: 'Support Unit Bonus Damage', icon: 'US_BonusDamagevsPriests_ua.png'},
		'RateStandardConvertable': {text: 'Convertion Rate', icon: 'US_ConvertRate_ua.png'},
		'MaxRangeConvertStandardConvertable': {text: 'Conversion Range', icon: 'US_WeaponRange_ua.png'},
		'MaxRangeConvert': {text: 'Conversion Range', icon: 'US_WeaponRange_ua.png'},
		// 'DamageBonusDeer': {text: '?', icon: 'US_BonusDamagevsHuntable_ua.png'},
		// 'DamageBonusAntelope': {text: '?', icon: 'US_BonusDamagevsHuntable_ua.png'},
		// 'DamageBonusDeerAlpine': {text: '?', icon: 'US_BonusDamagevsHuntable_ua.png'},
		// 'DamageBonusCamel': {text: '?', icon: 'US_BonusDamagevsHuntable_ua.png'}
	}
}