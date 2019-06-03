const fs        = require('fs')
const parser    = require('fast-xml-parser')
const helpers   = require('./helpers.js')
const constants = require('../src/constants.js')

const equipmentXML = fs.readFileSync('./gamedata/equipment.xml').toString()
const protoXML     = fs.readFileSync('./gamedata/protoAge4.xml').toString()
const stringsXML   = fs.readFileSync('./gamedata/stringtablex.xml').toString()
const techtreeXML  = fs.readFileSync('./gamedata/techtreex.xml').toString()
const overridesXML = fs.readFileSync('./gamedata/techtreexStatlessOverrides.xml').toString()

const options = {
    attributeNamePrefix : "",
    attrNodeName: "attr", //default is 'false'
    textNodeName : "#text",
    ignoreAttributes : false,
    ignoreNameSpace : false,
    allowBooleanAttributes : true,
    parseNodeValue : true,
    parseAttributeValue : true,
    trimValues: true,
    cdataTagName: "__cdata", //default is 'false'
    cdataPositionChar: "\\c",
    localeRange: "", //To support non english character in tag/attribute values.
    parseTrueNumberOnly: false,
}

const equipment = parser.parse(equipmentXML, options).equipmentdata.equipment
const proto     = parser.parse(protoXML, options).Proto.Unit
const language  = parser.parse(stringsXML, options).stringtable.language.string
const techtree  = parser.parse(techtreeXML, options).TechTree.Tech
const overrides = parser.parse(overridesXML, options).TechTreeOverrides.Tech

const highlitWords = helpers.buildHighlitWords(language)

const data = {}

for(let key in constants.civs) {
    data[key] = {
        military: [], // Split by age?
        economy: [],
        utility: [],
    }
}

for(let key in equipment) {
    const e = equipment[key]
    let civ = e.civ
    let tech = Array.isArray(e.ranks.rank) ? helpers.findByAttribute(e.ranks.rank, 'tech') : e.ranks.rank.attr.tech
    const override = helpers.findByAttributeValue(overrides, 'name', tech)

    if(override) {
        tech = override['#text']
    }

    if(tech) {
        // Info from techtreex.xml
        const info = helpers.findByAttributeValue(techtree, 'name', tech)

        if(info) {
            const upgrades = []
            const stats    = {}

            let unit, food, wood, gold, stone, time
            let description = helpers.findByAttributeValue(language, '_locid', info.RolloverTextID)

            if(description) {
                food  = helpers.findByAttributeValue(info.Cost, 'resourcetype', 'Food')
                wood  = helpers.findByAttributeValue(info.Cost, 'resourcetype', 'Wood')
                gold  = helpers.findByAttributeValue(info.Cost, 'resourcetype', 'Gold')
                stone = helpers.findByAttributeValue(info.Cost, 'resourcetype', 'stone')
                time  = info.ResearchPoints
                const split = description['#text'].split('*')
                description = split[0].replace(/&lt;color=0\.32 0\.65 1\.0&gt;(.*?)&lt;\/color&gt;/g, "$1")

                for(let i = 1 ; i < split.length ; i++) {
                    upgrades.push(helpers.parseUpgrade(split[i]))
                }
            } else {
                const effect = info.Effects.Effect
                unit = helpers.findByAttributeValue(proto, 'name', Array.isArray(effect) ? effect[0].Target['#text'] : effect.Target['#text'])
                // console.log(unit)

                food  = helpers.findByAttributeValue(unit.Cost, 'resourcetype', 'Food')
                wood  = helpers.findByAttributeValue(unit.Cost, 'resourcetype', 'Wood')
                gold  = helpers.findByAttributeValue(unit.Cost, 'resourcetype', 'Gold')
                stone = helpers.findByAttributeValue(unit.Cost, 'resourcetype', 'stone')
                // If no description, then it's a unit or building
                // TODO handle unit stats

                if(unit.TrainPoints) {
                    stats.TrainPoints = unit.TrainPoints + 's'
                } else if(unit.BuildPoints) {
                    stats.BuildPoints = unit.BuildPoints + 's'
                }

                //Armor
                if(Array.isArray(unit.Armor)) {
                    for(let keyArmor in unit.Armor) {
                        const armor = unit.Armor[keyArmor]
                        stats['Armor' + armor.attr.type] = armor.attr.value //undefined?
                    }
                } else if(unit.Armor) {
                    stats['Armor' + unit.Armor.attr.type] = unit.Armor.attr.value
                }

                //Action effects and bonuses
                for(let keyAction in unit.ProtoAction) {
                    const action = unit.ProtoAction[keyAction]
                    const name = action.Name

                    if(action.DamageType) {
                        stats['Damage' + action.DamageType] = action.Damage // Not always working (ex: Ballista)
                    }

                    if(name == 'Convert') {
                        // TODO specific convert range and rate
                        /* ACTION CONVERT
                        { Name: 'Convert',
                          Rate:
                           [ { '#text': 10, attr: [Object] },
                             { '#text': 10, attr: [Object] },
                             { '#text': 10, attr: [Object] },
                             { '#text': 10, attr: [Object] } ],
                          MaxRange: [ 32, 32, 32, 32 ] }
                          */
                    } else if(action.MaxRange) {
                        if(name == 'Heal') {
                            stats['MaxRange' + name] = action.MaxRange
                        } else {
                            stats.MaxRange = action.MaxRange
                        }
                    }

                    // TODO Rate

                    if(action.DamageBonus) {
                        if(Array.isArray(action.DamageBonus)) {
                            for(let keyDmgBonus in action.DamageBonus) {
                                const bonus = action.DamageBonus[keyDmgBonus]
                                stats['DamageBonus' + bonus.attr.type] = 'x' + bonus['#text']
                            }
                        } else {
                            stats['DamageBonus' + action.DamageBonus.attr.type] = 'x' + action.DamageBonus['#text'] // Not always working (ex: Ballista)
                        }
                    }
                }
            }

            const entry = {
                tech: tech,
                title: helpers.findByAttributeValue(language, '_locid', description ? info.DisplayNameID : unit.DisplayNameID)['#text'],
                // type: 'TODO',
                description: description ? description : helpers.findByAttributeValue(language, '_locid', unit.RolloverTextID)['#text'],
                icon: 'Art/' + e.icon.replace(/\\/g, '/') + '_Normal_ua.png',
                iconHover: 'Art/' + (description ? info.Icon.replace(/\\/g, '/') : unit.Icon.replace(/\\/g, '/')) + '.png',
                position: {
                    row: e.uirow, // TODO is it really useful?
                    col: e.uicol,
                    age: e.agerequirement
                },
                cost: {
                    food:  food  ? food['#text']  | 0 : 0,
                    wood:  wood  ? wood['#text']  | 0 : 0,
                    gold:  gold  ? gold['#text']  | 0 : 0,
                    stone: stone ? stone['#text'] | 0 : 0,
                    pop:   0,
                    time:  time | 0
                }
            }

            if(upgrades.length) {
                entry.upgrades = upgrades
            }

            if(Object.entries(stats).length !== 0) {
                console.log(stats)
                entry.stats = stats
            }

            let tab

            switch(e.uipanel) {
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

            // Exceptions (different name)
            switch(civ) {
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
            }

            data[civ.toLowerCase()][tab].push(entry)
        }

    }
}

helpers.save(highlitWords, './src/highlight.json')
helpers.save(data, './src/data.json')
