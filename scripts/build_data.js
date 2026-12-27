import fs from 'node:fs'
import { XMLParser } from 'fast-xml-parser'
import helpers from './helpers.js'
import * as constants from '../src/constants.js'

const readJSON = file => JSON.parse(fs.readFileSync(file, 'utf8'))

const equipmentXML = fs.readFileSync('./gamedata/equipment.xml').toString()
const protoXML = fs.readFileSync('./gamedata/protoAge4.xml').toString()
const stringsXML = fs.readFileSync('./gamedata/stringtablex.xml').toString()
const techtreeXML = fs.readFileSync('./gamedata/techtreex.xml').toString()
const overridesXML = fs.readFileSync('./gamedata/techtreexStatlessOverrides.xml').toString()
const protoOverridesXML = fs.readFileSync('./gamedata/protoAge4StatlessOverrides.xml').toString()
const mapsXML = fs.readFileSync('./gamedata/Set_Multiplayer.set').toString()

const parser = new XMLParser({
    attributeNamePrefix: "",
    attributesGroupName: "attr",
    textNodeName: "#text",
    ignoreAttributes: false,
    allowBooleanAttributes: true,
    parseTagValue: true,
    parseAttributeValue: true,
    trimValues: true,
    // The code below matches on the encoded text, such as "&lt;color=...&gt;"
    processEntities: false,
})

const equipment = parser.parse(equipmentXML).equipmentdata.equipment
const proto = parser.parse(protoXML).Proto.Unit
const language = parser.parse(stringsXML).stringtable.language.string
const techtree = parser.parse(techtreeXML).TechTree.Tech
const pvpOverrides = parser.parse(overridesXML).TechTreeOverrides.Tech
const mapsSrc = parser.parse(mapsXML).randomMaps.map
const protoOverrides = parser.parse(protoOverridesXML).ProtoUnitOverrides.ProtoUnitOverride

const highlightedWords = helpers.buildHighlightedWords(language)

const maps = helpers.buildMaps(mapsSrc)

const overrides = readJSON('./gamedata/overrides.json')
const ageOverrides = readJSON('./gamedata/ageOverrides.json')
const tabOverrides = readJSON('./gamedata/tabOverrides.json')
const data = {}

for (let key in constants.civs) {
    data[key] = {
        military: [],
        economy: [],
        utility: []
    }

    // Split by age
    for (let keyTab in data[key]) {
        data[key][keyTab] = []
        for (let i = 0; i < 4; i++) {
            data[key][keyTab][i] = []
        }
    }
}

function parseTech(e, tech, data) {
    const override = helpers.findByAttributeValue(pvpOverrides, 'name', tech)

    if (override) {
        tech = override['#text']
    }

    // Info from techtreex.xml
    const info = helpers.findByAttributeValue(techtree, 'name', tech)

    let age = e.agerequirement

    if (info.Prereqs && info.Prereqs.SpecificAge && info.Icon != 'UserInterface\\Icons\\Techs\\GreekTrireme64_ua') {
        age = parseInt(info.Prereqs.SpecificAge.match(/\d$/)[0]) + 1
    }

    if (ageOverrides[tech]) {
        age = ageOverrides[tech]
    }

    let tab

    switch (e.uipanel) {
        case 1:
            tab = 'military'
            break
        case 2:
            tab = 'economy'
            break
        case 3:
            tab = 'utility'
            break
    }

    if (tabOverrides[tech]) {
        tab = tabOverrides[tech]
    }

    // Exceptions (different name)
    let civ
    switch (e.civ) {
        case 'Egyptian':
            civ = 'egypt'
            break
        case 'Celtic':
            civ = 'celt'
            break
        case 'Persian':
            civ = 'persia'
            break
        case 'Babylonian':
            civ = 'babylon'
            break
        default: civ = e.civ
    }

    if (helpers.findTech(data[civ.toLowerCase()][tab][age - 1], tech)) {
        return
    }

    if (info) {
        const upgrades = []
        const stats = {}

        // Proto overrides

        let unit, food, wood, gold, stone, pop, time, type
        let description = helpers.findByAttributeValue(language, '_locid', info.RolloverTextID)
        let isUpgrade = false

        const effect = info.Effects ? info.Effects.Effect : undefined
        if (Array.isArray(effect)) {
            for (let keyEffect in effect) {
                const ef = effect[keyEffect]
                if (ef.attr.subtype == 'AllowedAge') {
                    age += ef.attr.amount
                } else if (ef.attr.type == 'TechStatus' && ef.attr.status == 'obtainable') {
                    parseTech(e, ef['#text'], data)
                }
            }
        }

        if(description) {
            isUpgrade = true
            food  = helpers.findByAttributeValue(info.Cost, 'resourcetype', 'Food')
            wood  = helpers.findByAttributeValue(info.Cost, 'resourcetype', 'Wood')
            gold  = helpers.findByAttributeValue(info.Cost, 'resourcetype', 'Gold')
            stone = helpers.findByAttributeValue(info.Cost, 'resourcetype', 'Stone')
            time = info.ResearchPoints
            const split = helpers.parseCivSpecific(description['#text'], constants.civs[civ.toLowerCase()]).split('*')
            description = split[0].replace(/&lt;color=0\.32 0\.65 1\.0&gt;(.*?)&lt;\/color&gt;/g, "$1")

            for (let i = 1; i < split.length; i++) {
                upgrades.push(helpers.parseUpgrade(split[i]))
            }
        } else {
            const effects = Array.isArray(effect) ? effect : [effect]
            let e
            for (let i = 0; i < effects.length; i++) {
                if (effects[i].attr.subtype === "Enable") {
                    e = effects[i]
                    break
                }
            }
            if (!e) {
                return
            }
            const unitName = e.Target['#text']
            unit = helpers.findByAttributeValue(proto, 'name', unitName)
            type = helpers.findType(unit)
            description = helpers.findByAttributeValue(language, '_locid', unit.RolloverTextID)['#text']
            const override = helpers.findByAttributeValue(protoOverrides, 'name', unitName)

            food = helpers.findByAttributeValue(unit.Cost, 'resourcetype', 'Food')
            wood = helpers.findByAttributeValue(unit.Cost, 'resourcetype', 'Wood')
            gold = helpers.findByAttributeValue(unit.Cost, 'resourcetype', 'Gold')
            stone = helpers.findByAttributeValue(unit.Cost, 'resourcetype', 'stone')
            pop = unit.PopulationCount
            if (override && override.Cost) {
                const foodTmp = helpers.findByAttributeValue(override.Cost, 'resourcetype', 'Food')
                if (foodTmp) {
                    food = foodTmp
                }

                const woodTmp = helpers.findByAttributeValue(override.Cost, 'resourcetype', 'Wood')
                if (woodTmp) {
                    wood = woodTmp
                }

                const goldTmp = helpers.findByAttributeValue(override.Cost, 'resourcetype', 'Gold')
                if (goldTmp) {
                    gold = goldTmp
                }

                const stoneTmp = helpers.findByAttributeValue(override.Cost, 'resourcetype', 'Stone')
                if (stoneTmp) {
                    stone = stoneTmp
                }
            }

            if (override && override.PopulationCount) {
                pop = override.PopulationCount
            }

            helpers.parseUnitStats(unit, stats)

            if (override) {
                helpers.parseUnitStats(override, stats)
            }

            // Priest of Set exception
            // Replace convert with chaos
            if (unitName == 'Eg_Spc_PriestSet') {
                stats['RateChaos'] = stats['RateStandardConvertable']
                delete stats['RateStandardConvertable']
                stats['MaxRangeChaos'] = stats['MaxRangeConvert']
                delete stats['MaxRangeConvert']
            }

            if(type == 'Building') {
                unit.Icon = unit.Icon.replace(/\\/g, '/').replace(/Buildings/g, 'buildings').replace(/\/[^/]*$/, function(v) { return v.toLowerCase() })
            }

            let tacticsFile = unit.Tactics
            if (override && override.Tactics) {
                tacticsFile = override.Tactics
            }

            let tactics
            if (tacticsFile) {
                tactics = parser.parse(fs.readFileSync('./gamedata/tactics/' + tacticsFile).toString()).tactics.action

                for (let keyTactic in tactics) {
                    const tactic = tactics[keyTactic]
                    if (tactic.targetspeedboost && tactic.targetspeedboost < 1.0) {
                        stats['Snare'] = tactic.targetspeedboost.toFixed(2)
                    } else if (tactic.name == 'Heal') {
                        if (tactic.affectstargetsincombat == '') {
                            stats['RateHealInCombat'] = stats['RateHeal']
                            delete stats['RateHeal']
                        }
                        if (tactic.aoehealradius !== undefined && tactic.aoehealradius != '') {
                            stats['HealingArea'] = tactic.aoehealradius.toFixed(0)
                        }
                    } else if (tactic.name && tactic.name['#text'] === 'SelfHeal' && tactic.rate['#text'] > 0 && tactic.active) {
                        stats['SelfHeal'] = tactic.rate['#text']
                    }
                }
            }

            if(override && override.RolloverTextID) {
                description = helpers.findByAttributeValue(language, '_locid', override.RolloverTextID)['#text']
            }

        }

        const cost = {}

        if (food) { cost.f = food['#text'] }
        if (wood) { cost.w = wood['#text'] }
        if (gold) { cost.g = gold['#text'] }
        if (stone) { cost.s = stone['#text'] }
        if (pop) { cost.p = pop }
        if (time) { cost.t = time }

        const locid = helpers.findByAttributeValue(language, '_locid', isUpgrade ? info.DisplayNameID : unit.DisplayNameID)
        if (locid === null) {
            return
        }

        const entry = {
            tech: tech,
            title: locid['#text'].replace(/&apos;/g, '\''),
            type: type,
            desc: helpers.parseDescription(description, constants.civs[civ.toLowerCase()]),
            icon: e.icon.replace(/\\/g, '/') + '_Normal_ua.webp',
            iconHover: (isUpgrade ?
                            info.Icon.replace(/\\/g, '/').replace(/Techs/g, 'techs') :
                            unit.Icon.replace(/\\/g, '/')
                        ) + '.webp',
            pos: {
                r: helpers.isFloat(e.uirow) ? helpers.convertFloat(e.uirow) : e.uirow,
                c: helpers.isFloat(e.uicol) ? helpers.convertFloat(e.uicol) : e.uicol
            },
            cost: cost
        }

        if (upgrades.length) {
            entry.up = upgrades
        }

        if (Object.entries(stats).length !== 0) {
            entry.stats = stats
        }

        data[civ.toLowerCase()][tab][age - 1].push(entry)
    }
}

for (let key in equipment) {
    const e = equipment[key]
    let tech = Array.isArray(e.ranks.rank) ? helpers.findByAttribute(e.ranks.rank, 'tech') : e.ranks.rank.attr.tech
    if (e.attr.id === 1122) {
        const ravenTech = {
            attr: {
                name: "No_Ct_UnitRaven1"
            },
            Effects: {
                Effect: {
                    attr: {
                        subtype: "Enable"
                    },
                    Target: {
                        attr: {
                            type: "ProtoUnit",
                        },
                        "#text": "No_Raven"
                    }
                }
            }
        }
        
        techtree.push(ravenTech)
        tech = "No_Ct_UnitRaven1"
    }


    if (tech) {
        parseTech(e, tech, data)
    }

}

const ignoredReq = ['EgyptCapStartCiv', 'GreekCivOld', 'Advisor_Aapep_R', 'Age1', 'PVP_NorseCapAge2']
// Remove tech if override requirements are not met
for (let keyCiv in data) {
    const civ = data[keyCiv]
    for (let keyTab in civ) {
        const tab = civ[keyTab]
        for (let keyAge in tab) {
            const age = tab[keyAge]
            for (let i = age.length - 1; i >= 0; i--) {
                const tech = age[i]
                const info = helpers.findByAttributeValue(techtree, 'name', tech.tech)
                if (info.Prereqs && info.Prereqs.TechStatus) {
                    const req = info.Prereqs.TechStatus['#text']
                    if (ignoredReq.indexOf(req) == -1 && !helpers.findTechInTab(tab, req)) {
                        age.splice(i, 1)
                    }
                }
            }
        }
    }
}

// Overrides
for (let keyCiv in overrides) {
    const civ = overrides[keyCiv]
    for (let keyTab in civ) {
        const tab = civ[keyTab]
        for (let keyAge in tab) {
            const age = tab[keyAge]
            for (let keyTech in age) {
                const tech = age[keyTech]
                const originalAge = data[keyCiv][keyTab][keyAge]
                const originalData = helpers.findTech(originalAge, tech.tech)
                if (!originalData) {
                    // PersiaTechBarracksUnlock1
                    // PVP_PersiaTechVillagerUnlock
                    originalAge.push(tech)
                } else {
                    for (const key in tech) {
                        if (typeof tech[key] != 'string' && Object.entries(tech[key]).length !== 0) {
                            for (const keySub in tech[key]) {
                                if (key === 'pos' && helpers.isFloat(tech[key][keySub])) {
                                    originalData[key][keySub] = helpers.convertFloat(tech[key][keySub])
                                    continue
                                }
                                originalData[key][keySub] = tech[key][keySub]
                            }
                        } else {
                            originalData[key] = tech[key]
                        }
                    }
                }
            }
        }
    }
}

const missingIcons = helpers.findMissingIcons(data, './src/assets/img/Art')
if (missingIcons.length) {
    console.error('These icons are missing from src/assets/img/Art (names are case-sensitive):')
    missingIcons.forEach(line => console.error('  ' + line))
    process.exit(1)
}

helpers.save(highlightedWords, './src/highlight.json')
helpers.save(data, './src/data.json')
helpers.save(maps, './src/maps.json')
