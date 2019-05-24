module.exports = {
    findByAttribute(arr, attributeName, value) {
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
}