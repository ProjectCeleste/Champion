const fs      = require('fs')
const parser  = require('fast-xml-parser')
const helpers = require('./helpers.js')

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

equipment.forEach(e => {
    const civ = e.civ
    let tech = Array.isArray(e.ranks.rank) ? helpers.findByAttribute(e.ranks.rank, 'tech') : e.ranks.rank.attr.tech
    const override = helpers.findByAttributeValue(overrides, 'name', tech)

    if(override) {
        tech = override['#text']
    }

    if(tech) {
        // Info from techtreex.xml
        const info = helpers.findByAttributeValue(techtree, 'name', tech)

        if(info) {
            const food  = helpers.findByAttributeValue(info.Cost, 'resourcetype', 'Food')
            const wood  = helpers.findByAttributeValue(info.Cost, 'resourcetype', 'Wood')
            const gold  = helpers.findByAttributeValue(info.Cost, 'resourcetype', 'Gold')
            const stone = helpers.findByAttributeValue(info.Cost, 'resourcetype', 'stone')

            const description = helpers.findByAttributeValue(language, '_locid', info.RolloverTextID)
            // TODO handle description html entities

            // TODO handle effects

            const entry = {
                tech: tech,
                displayName: helpers.findByAttributeValue(language, '_locid', info.DisplayNameID)['#text'],
                description: description ? description['#text'] : null,
                icon: 'Art/' + e.icon.replace(/\\/g, '/'),
                position: {
                    tab: e.uipanel, // TODO separate tech in one array per tab
                    row: e.uirow,
                    col: e.uicol
                },
                cost: {
                    food:  food  ? food['#text']  | 0 : 0,
                    wood:  wood  ? wood['#text']  | 0 : 0,
                    gold:  gold  ? gold['#text']  | 0 : 0,
                    stone: stone ? stone['#text'] | 0 : 0,
                    pop:   0,
                }
            }

            console.log(entry)
        }

    }
})
