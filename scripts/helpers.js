module.exports = {
    // Returns the first object having the given value for the
    // given attribute in the given array
    findByAttributeValue(arr, attributeName, value) {
        if(Array.isArray(arr)) {
            for(let key in arr) {
                const obj = arr[key]
                for(let keyAttr in obj.attr) {
                    if(keyAttr == attributeName && obj.attr[keyAttr] == value) {
                        return obj
                    }
                }
            }
            return null;
        }

        if(arr) {
            for(let keyAttr in arr.attr) {
                if(keyAttr == attributeName && arr.attr[keyAttr] == value) {
                    return arr
                }
            }
        }
        return null;
    },
    // Returns the value of the attribute of the first object having this
    // attribute in the given array
    findByAttribute(arr, attributeName) {
        for(let key in arr) {
            const obj = arr[key]
            for(let keyAttr in obj.attr) {
                if(keyAttr == attributeName) {
                    return obj[attributeName]
                }
            }
        }
        return undefined;
    },
    buildHighlitWords(language, progress) {
        const highlightedWords = []
        const regex = /&lt;color=0\.32 0\.65 1\.0&gt;(.*?)&lt;\/color&gt;/g
        for(let key in language) {
            const string = language[key]
            if(string['#text']) {
                const text = new String(string['#text']).valueOf()
                while (words = regex.exec(text)) {
                    if(highlightedWords.indexOf(words[1]) === -1) {
                        highlightedWords.push(words[1])
                    }
                }
            }
        }
        highlightedWords.push("Ship")
        highlightedWords.push("Support")
        highlightedWords.sort()

        // Woad raiders conflict with raiders
        // Swap them to solve this
        const indexR  = highlightedWords.indexOf('Raider')
        const indexWR = highlightedWords.indexOf('Woad Raider')

        const tmp = highlightedWords[indexR]
        highlightedWords[indexR]  = highlightedWords[indexWR]
        highlightedWords[indexWR] = tmp
        progress.update(language.length + 1)

        return highlightedWords
    },
    parseUpgrade(string) {
        const positive = string.match(/&lt;color=0\.0 1\.0 0\.0&gt;(.*?)&lt;\/color&gt;/)
        if(positive) {
            return {text: positive[1], positive: true}
        }

        const negative = string.match(/&lt;color=1\.0 0\.0 0\.0&gt;(.*?)&lt;\/color&gt;/)
        if(negative) {
            return {text: negative[1], positive: false}
        }

        const neutral = string.match(/&lt;color=1\.0 1\.0 0\.0&gt;(.*?)&lt;\/color&gt;/)
        if(neutral) {
            return {text: neutral[1], positive: null}
        }

        return string
    },
    // Parse the given ProtoAction object and puts the result in the
    // given stats object
    parseAction(action, stats) {
        const name = action.Name

        if(action.DamageType) {
            stats['Damage' + action.DamageType] = action.Damage
        }

        if(action.DamageArea) {
            stats['DamageArea'] = action.DamageArea
        }

        if(action.DamageBonus) {
            if(Array.isArray(action.DamageBonus)) {
                for(let keyDmgBonus in action.DamageBonus) {
                    const bonus = action.DamageBonus[keyDmgBonus]
                    stats['DamageBonus' + bonus.attr.type] = 'x' + bonus['#text']
                }
            } else {
                stats['DamageBonus' + action.DamageBonus.attr.type] = 'x' + action.DamageBonus['#text']
            }
        }

        if(name == 'Convert') {
            for(let i = 0 ; i < action.Rate.length ; i++) {
                const rate = action.Rate[i]
                const range = action.MaxRange[i]

                stats['Rate' + rate.attr.type] = rate['#text']
                stats['MaxRangeConvert' + rate.attr.type] = range // TODO show only one convert range as they are all the same
            }
        } else if(action.MaxRange) {
            if(name == 'Heal') {
                stats['MaxRange' + name] = action.MaxRange
                stats['Rate' + name] = action.Rate['#text']
            } else {
                stats.MaxRange = action.MaxRange
            }
        }

        if(name == 'Gather') {
            if(Array.isArray(action.Rate)) {
                for(let keyGather in action.Rate) {
                    const gather = action.Rate[keyGather]
                    stats[name + gather.attr.type] = gather['#text']
                }
            } else {
                stats[name + action.Rate.attr.type] = action.Rate['#text']
            }
        } else if(name == 'FishGather') {
            stats[name] = action.Rate['#text']
        }
    },
    findType(unit) {
        const typeMapping = {
            AbstractInfantry: 'Infantry',
            AbstractCavalry: 'Cavalry',
            AbstractArcher: 'Ranged',
            Building: 'Building',
            Ship: 'Ship',
            AbstractArtillery: 'Siege',
            UnitTypeVillager1: 'Villager', // TODO check in-game type
            UnitTypeMobileStorehouse1: 'Villager',
            AbstractPriest: 'Support', // TODO check in-game type
        }

        for(let key in unit.UnitType) {
            const type = typeMapping[unit.UnitType[key]]
            if(type) {
                return type
            }
        }
        return null
    },
    // Save a JSON element to a file
    save(json, file) {
        const fs = require('fs');
        fs.writeFile(file, JSON.stringify(json), 'utf8', err => {
            if(err) throw err
            console.log('Saved ' + file)
        });
    }
}