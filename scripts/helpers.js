const fs = require('fs')
const https = require('https')

module.exports = {
    // Returns the first object having the given value for the
    // given attribute in the given array
    findByAttributeValue(arr, attributeName, value) {
        if (Array.isArray(arr)) {
            for (let key in arr) {
                const obj = arr[key]
                for (let keyAttr in obj.attr) {
                    if (keyAttr == attributeName && obj.attr[keyAttr] == value) {
                        return obj
                    }
                }
            }
            return null
        }

        if (arr) {
            for (let keyAttr in arr.attr) {
                if (keyAttr == attributeName && arr.attr[keyAttr] == value) {
                    return arr
                }
            }
        }
        return null
    },
    // Returns the value of the attribute of the first object having this
    // attribute in the given array
    findByAttribute(arr, attributeName) {
        for (let key in arr) {
            const obj = arr[key]
            for (let keyAttr in obj.attr) {
                if (keyAttr == attributeName) {
                    return obj[attributeName]
                }
            }
        }
        return undefined
    },
    buildHighlightedWords(language, progress) {
        const highlightedWords = []
        const regex = /&lt;color=0\.32 0\.65 1\.0&gt;(.*?)&lt;\/color&gt;/g
        for (let key in language) {
            const string = language[key]
            if (string['#text']) {
                const text = new String(string['#text']).valueOf()
                let words
                while ((words = regex.exec(text)) !== null) {
                    if (highlightedWords.indexOf(words[1]) === -1) {
                        highlightedWords.push(words[1])
                    }
                }
            }
        }
        highlightedWords.push('Ship')
        highlightedWords.push('Support')
        highlightedWords.push('Storehouse')
        highlightedWords.push('Decurions')
        highlightedWords.push('Centurions')
        highlightedWords.push('Aquilifers')
        highlightedWords.sort()

        // Woad raiders conflict with raiders
        // Siege Tower conflict with Siege
        // Swap them to solve this
        this.swap(highlightedWords, 'Raider', 'Woad Raider')
        this.swap(highlightedWords, 'Siege', 'Siege Tower')
        this.swap(highlightedWords, 'Bowman', 'Cretan Bowman')
        this.swap(highlightedWords, 'Axeman', 'Throwing Axeman')

        if (progress) {
            progress.update(language.length + 1)
        }

        return highlightedWords
    },
    swap(array, word1, word2) {
        const indexR = array.indexOf(word1)
        const indexWR = array.indexOf(word2)

        const tmp = array[indexR]
        array[indexR] = array[indexWR]
        array[indexWR] = tmp
    },
    parseCivSpecific(string, civId) {
        if (string.includes(`{${civId}^`)) {
            string = string.replace(/\{E\^(.*?)\^\}/g, '')
                .replace(new RegExp(`\\{${civId}\\^(.*?)\\^\\}`, 'g'), '$1')
                .replace(/\{C[0-9]{2}\^(.*?)\^\}/g, '')
        } else {
            string = string.replace(/\{E\^(.*?)\^\}/g, '$1')
                .replace(/\{C[0-9]{2}\^(.*?)\^\}/g, '')
                
        }
        return string
    },
    parseUpgrade(string) {
        string = string.replace(/&lt;color=0\.32 0\.65 1\.0&gt;(.*?)&lt;\/color&gt;/g, "$1").replace(/\\n/g, '<br>')
        const positive = string.match(/&lt;color=0\.0 1\.0 0\.0&gt;((.+|(?!&lt;color=))?)&lt;\/color&gt;/)
        if (positive) {
            string = string.replace(positive[0], '')
                .replace(/&lt;color=0\.0 1\.0 0\.0&gt;((.+|(?!&lt;color=))?)&lt;\/color&gt;/g, '$1')
                .replace(/&lt;\/color&gt;/g, "") // Fix for persian spearman champion
            const text = positive[1].replace(/&lt;\/color&gt;/g, "").replace(/&lt;color=0\.0 1\.0 0\.0&gt;/g, "") // Fix for india Karma
            return { text: text + string, positive: true }
        }

        const negative = string.match(/&lt;color=1\.0 0\.0 0\.0&gt;((.+|(?!&lt;color=))?)&lt;\/color&gt;/)
        if (negative) {
            string = string.replace(negative[0], '')
            return { text: negative[1] + string, positive: false }
        }

        const neutral = string.match(/&lt;color=1\.0 1\.0 0\.0&gt;((.+|(?!&lt;color=))?)&lt;\/color&gt;/)
        if (neutral) {
            const text = neutral[1].replace(/&lt;color=1\.0 1\.0 0\.0&gt;((.+|(?!&lt;color=))?)&lt;\/color&gt;/, '$1') // Fix for indian Vani's Grip
            return { text: text, positive: null }
        }

        return string
    },
    parseDescription(string, civId) {
        return this.parseCivSpecific(string, civId)
                    .replace(/&lt;color=1\.0 0\.0 0\.0&gt;(.*?)&lt;\/color&gt;/g, '<span class="text-negative">$1</span>')
                    .replace(/&lt;color=0\.0 1\.0 0\.0&gt;(.*?)&lt;\/color&gt;/g, '<span class="text-positive">$1</span>')
                    .replace(/&lt;color=1\.0 1\.0 0\.0&gt;(.*?)&lt;\/color&gt;/g, '<span class="text-neutral">$1</span>')
                    .replace(/&lt;color=0\.94 0\.51 0\.23&gt;(.*?)&lt;\/color&gt;/g, '<span class="text-bronze">$1</span>')
                    .replace(/&lt;color=0\.58 0\.74 0\.81&gt;(.*?)&lt;\/color&gt;/g, '<span class="text-silver">$1</span>')
                    .replace(/&lt;color=0\.92 0\.64 0\.19&gt;(.*?)&lt;\/color&gt;/g, '<span class="text-golden">$1</span>')
                    .replace(/&lt;color=0\.32 0\.65 1\.0&gt;(.*?)&lt;\/color&gt;/g, '<span class="text-highlight">$1</span>')
                    .replace(/&lt;icon=&quot;\(32\)\(UserInterface\/InGame\/ResourceWood_ua\)&quot;&gt;/g, `<span class="resource wood"></span>`)
                    .replace(/&lt;icon=&quot;\(32\)\(UserInterface\/InGame\/ResourceFood_ua\)&quot;&gt;/g, `<span class="resource food"></span>`)
                    .replace(/&lt;icon=&quot;\(32\)\(UserInterface\/InGame\/ResourceStone_ua\)&quot;&gt;/g, `<span class="resource stone"></span>`)
                    .replace(/&lt;icon=&quot;\(32\)\(UserInterface\/InGame\/ResourceGold_ua\)&quot;&gt;/g, `<span class="resource gold"></span>`)
                    .replace(/\\n/g, `<br/>`)
    },
    parseUnitStats(unit, stats) {
        if (unit.MaxHitpoints) {
            stats['MaxHitpoints'] = unit.MaxHitpoints
        }

        //Action effects and bonuses
        if (Array.isArray(unit.ProtoAction)) {
            for (let keyAction in unit.ProtoAction) {
                const action = unit.ProtoAction[keyAction]
                this.parseAction(action, stats)
            }
        } else if (unit.ProtoAction) {
            this.parseAction(unit.ProtoAction, stats)
        }

        //Armor
        if (Array.isArray(unit.Armor)) {
            for (let keyArmor in unit.Armor) {
                const armor = unit.Armor[keyArmor]
                if (armor.attr.value == 0) {
                    delete stats['Armor' + armor.attr.type]
                } else {
                    stats['Armor' + armor.attr.type] = armor.attr.value.toFixed(2)
                }
            }
        } else if (unit.Armor) {
            if (unit.Armor.attr.value == 0) {
                delete stats['Armor' + unit.Armor.attr.type]
            } else {
                stats['Armor' + unit.Armor.attr.type] = unit.Armor.attr.value.toFixed(2)
            }
        }

        if (unit.LOS) {
            stats['LOS'] = unit.LOS
        }

        if (unit.MaxVelocity) {
            stats['MaxVelocity'] = unit.MaxVelocity
        }

        if (unit.TrainPoints) {
            stats.TrainPoints = unit.TrainPoints + 's'
        } else if (unit.BuildPoints) {
            stats.BuildPoints = unit.BuildPoints + 's'
        }

        if(unit.BuildLimit) {
            stats.BuildLimit = unit.BuildLimit
        }
    },
    // Parse the given ProtoAction object and puts the result in the
    // given stats object
    parseAction(action, stats) {
        const ignoredEffects = [
            'GatherEconomic', 'DamageBonusUnitTypeMobileStorehouse1',
            'DamageBonusDeer', 'DamageBonusAntelope', 'DamageBonusDeerAlpine', 'DamageBonusCamel', 'DamageBonusDeerRed', 'DamageBonusGazelle', 'DamageBonusIn_SacredCow',
            'GatherCon_Res_BerryBush_C'
        ]

        const name = action.Name

        if (action.DamageType) {
            stats['Damage' + action.DamageType] = action.Damage
        } else if (action.Damage) {
            // Overrides not telling damage type
            const damageType = this.findDamageType(stats)
            if (damageType) {
                switch (action.Name) {
                    case 'RangedAttack':
                        stats[damageType] = action.Damage
                        break
                    case 'MeleeAttack':
                        stats[damageType] = action.Damage
                        break
                    // Other?
                }
            }
        }

        if (action.DamageArea == 0) {
            delete stats['DamageArea']
        } else if (action.DamageArea) {
            stats['DamageArea'] = action.DamageArea
        }

        if (action.DamageBonus) {
            if (Array.isArray(action.DamageBonus)) {
                for (let keyDmgBonus in action.DamageBonus) {
                    const bonus = action.DamageBonus[keyDmgBonus]
                    if (ignoredEffects.indexOf('DamageBonus' + bonus.attr.type) == -1) {
                        stats['DamageBonus' + bonus.attr.type] = 'x' + bonus['#text'].toFixed(2)
                    }
                }
            } else if (ignoredEffects.indexOf('DamageBonus' + action.DamageBonus.attr.type) == -1) {
                stats['DamageBonus' + action.DamageBonus.attr.type] = 'x' + action.DamageBonus['#text'].toFixed(2)
            }
        }

        if (name == 'Convert') {
            if (Array.isArray(action.Rate)) {
                for (let i = 0; i < action.Rate.length; i++) {
                    const rate = action.Rate[i]

                    if (rate.attr.type == 'StandardConvertable') {
                        const range = action.MaxRange ? (Array.isArray(action.MaxRange) ? action.MaxRange[i] : action.MaxRange) : undefined

                        stats['Rate' + rate.attr.type] = rate['#text']
                        if (range) {
                            stats['MaxRangeConvert'] = range
                        }
                    }
                }
            } else if (action.Rate.attr.type == 'StandardConvertable') {
                const range = action.MaxRange

                stats['Rate' + action.Rate.attr.type] = action.Rate['#text']
                if (range) {
                    stats['MaxRangeConvert'] = range
                }
            }
        } else if (action.MaxRange) {
            if (name == 'Heal') {
                stats['Rate' + name] = action.Rate['#text']
                stats['MaxRange' + name] = action.MaxRange
            } else if (name != "MeleeAttack" && name != "AreaHeal") {
                stats.MaxRange = action.MaxRange
            }
        }

        if (name == 'Gather') {
            if (Array.isArray(action.Rate)) {
                for (let keyGather in action.Rate) {
                    const gather = action.Rate[keyGather]
                    if (ignoredEffects.indexOf(name + gather.attr.type) == -1) {
                        stats[name + gather.attr.type] = gather['#text'].toFixed(2)
                    }
                }
            } else if (ignoredEffects.indexOf(name + action.Rate.attr.type) == -1) {
                stats[name + action.Rate.attr.type] = action.Rate['#text'].toFixed(2)
            }
        } else if (name == 'FishGather') {
            stats[name] = action.Rate['#text'].toFixed(2)
        }
    },
    // Find the first damage stat and return its name
    findDamageType(stats) {
        for (let key in stats) {
            if (key.indexOf('Damage') == 0 && key.indexOf('DamageBonus') != 0 && key != 'DamageArea') {
                return key
            }
        }
        return undefined
    },
    findType(unit) {
        const typeMapping = {
            AbstractInfantry: 'Infantry',
            AbstractCavalry: 'Cavalry',
            AbstractArcher: 'Ranged',
            Building: 'Building',
            Ship: 'Ship',
            AbstractArtillery: 'Siege',
            AbstractPriest: 'Priest',
            Huntable: 'Huntable',
            Herdable: 'Herdable'
        }

        for (let key in unit.UnitType) {
            const type = typeMapping[unit.UnitType[key]]
            if (type) {
                return type
            }
        }
        return undefined
    },
    getOverridesLength(overrides) {
        let count = 0
        for (let keyCiv in overrides) {
            const civ = overrides[keyCiv]
            for (let keyTab in civ) {
                const tab = civ[keyTab]
                for (let keyAge in tab) {
                    count += tab[keyAge].length
                }
            }
        }
        return count
    },
    findTechInTab(tab, techName) {
        for (let key in tab) {
            const tech = this.findTech(tab[key], techName)
            if (tech) {
                return tech
            }
        }

        return undefined
    },
    findTech(arr, techName) {
        for (let key in arr) {
            const tech = arr[key]
            if (tech.tech == techName) {
                return tech
            }
        }

        return undefined
    },
    buildMaps(mapsSrc, progress) {
        const maps = []
        let index = 0
        for (let key in mapsSrc) {
            const map = mapsSrc[key]
            maps.push(map['#text'].substring(map['#text'].lastIndexOf('\\') + 1))
            if (progress) {
                progress.update(++index)
            }
        }
        return maps
    },
    removeTechAttribute(data) {
        for (let keyCiv in data) {
            const civ = data[keyCiv]
            for (let keyTab in civ) {
                const tab = civ[keyTab]
                for (let keyAge in tab) {
                    const age = tab[keyAge]
                    for (let i = age.length - 1; i >= 0; i--) {
                        const tech = age[i]
                        delete tech.tech
                    }
                }
            }
        }
    },
    placeHolderIfMissing(icon) {
        const path = `./src/assets/img/Art/${icon}`
        if (!fs.existsSync(path)) {
            this.downloadImage('https://via.placeholder.com/64', path)
        }
    },
    downloadImage(url, dest) {
        if (!fs.existsSync(dest)) {
            console.log('Download image: ' + url + ' to ' + dest)

            fs.promises.mkdir(dest.substring(0, dest.lastIndexOf('/')), { recursive: true })
                .then(() => {
                    https.get(url, (res) => {

                        if (res.statusCode == 200) {
                            const file = fs.createWriteStream(dest)
                            res.on('data', (d) => {
                                file.write(d)
                            })

                            res.on('end', () => {
                                file.end()
                            })
                        } else {
                            console.error('GET ' + url + ' returned code ' + res.statusCode)
                        }

                    }).on('error', (e) => {
                        console.error(e)
                    })
                }).catch(console.error)
        }
    },
    isFloat(n) {
        return Number(n) === n && n % 1 !== 0
    },
    convertFloat(n) {
        return n.toString().replace(/\./, '-')
    },
    // Save a JSON element to a file
    save(json, file) {
        const fs = require('fs')
        fs.writeFile(file, JSON.stringify(json), 'utf8', err => {
            if (err) throw err
        })
    }
}