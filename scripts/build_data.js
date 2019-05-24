const fs      = require('fs')
const parser  = require('fast-xml-parser')
const helpers = require('./helpers.js')

const equipmentXML = fs.readFileSync('./gamedata/equipment.xml').toString()
const protoXML     = fs.readFileSync('./gamedata/protoAge4.xml').toString()
const stringsXML   = fs.readFileSync('./gamedata/stringtablex.xml').toString()
const techtreeXML  = fs.readFileSync('./gamedata/techtreex.xml').toString()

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
const language  = parser.parse(stringsXML, options).stringtable.language
const techtree  = parser.parse(techtreeXML, options).TechTree
