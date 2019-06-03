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
    buildHighlitWords(language) {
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
        highlightedWords.sort()

        // Woad raiders conflict with raiders
        // Swap them to solve this
        const indexR  = highlightedWords.indexOf('Raider')
        const indexWR = highlightedWords.indexOf('Woad Raider')

        const tmp = highlightedWords[indexR]
        highlightedWords[indexR]  = highlightedWords[indexWR]
        highlightedWords[indexWR] = tmp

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
    // Save a JSON element to a file
    save(json, file) {
        const fs = require('fs');
        fs.writeFile(file, JSON.stringify(json), 'utf8', err => {
            if(err) throw err
            console.log('Saved ' + file)
        });
    }
}