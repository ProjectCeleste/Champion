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
    }
}