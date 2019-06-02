module.exports = {
    // Returns the first object having the given value for the
    // given attribute in the given array
    findByAttributeValue(arr, attributeName, value) {
        for(let key in arr) {
            const obj = arr[key]
            for(let keyAttr in obj.attr) {
                if(keyAttr == attributeName && obj.attr[keyAttr] == value) {
                    return obj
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
        const highlitWords = []
        const regex = /&lt;color=0\.32 0\.65 1\.0&gt;(.*?)&lt;\/color&gt;/g
        for(let key in language) {
            const string = language[key]
            if(string['#text']) {
                const text = new String(string['#text']).valueOf()
                while (words = regex.exec(text)) {
                    if(highlitWords.indexOf(words[1]) === -1) {
                        highlitWords.push(words[1])
                    }
                }
            }
        }
        highlitWords.sort()
        return highlitWords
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