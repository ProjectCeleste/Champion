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
const proto     = parser.parse(protoXML, options).Proto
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
            const food  = helpers.findByAttributeValue(info.Cost, 'resourcetype', 'Food')
            const wood  = helpers.findByAttributeValue(info.Cost, 'resourcetype', 'Wood')
            const gold  = helpers.findByAttributeValue(info.Cost, 'resourcetype', 'Gold')
            const stone = helpers.findByAttributeValue(info.Cost, 'resourcetype', 'stone')
            const time  = info.ResearchPoints

            let description = helpers.findByAttributeValue(language, '_locid', info.RolloverTextID)

            if(description) {
                const split = description['#text'].split('*')
                description = split[0].replace(/&lt;color=0\.32 0\.65 1\.0&gt;(.*?)&lt;\/color&gt;/g, "$1")

                for(let i = 1 ; i < split.length ; i++) {
                    upgrades.push(helpers.parseUpgrade(split[i]))
                }
            }

            // TODO handle units

            const entry = {
                tech: tech,
                title: helpers.findByAttributeValue(language, '_locid', info.DisplayNameID)['#text'],
                // type: 'TODO',
                description: description,
                icon: 'Art/' + e.icon.replace(/\\/g, '/') + '_Normal_ua.png',
                iconHover: 'Art/' + info.Icon.replace(/\\/g, '/') + '.png',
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
                },
            }

            if(upgrades.length) {
                entry.upgrades = upgrades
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
