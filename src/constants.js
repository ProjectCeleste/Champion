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
	}
}