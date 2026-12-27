import fs from 'node:fs'
import path from 'node:path'

function filewalker(dir, mode, done) {
    let results = []

    fs.readdir(dir, function (err, list) {
        if (err) return done(err)

        var pending = list.length

        if (!pending) return done(null, results)

        list.forEach(function (file) {
            file = path.resolve(dir, file)

            fs.stat(file, function (err, stat) {
                // If directory, execute a recursive call
                if (stat && stat.isDirectory()) {
                    if (mode == 'DIR_ONLY') {
                        results.push(file)
                    }

                    filewalker(file, mode, function (err, res) {
                        results = results.concat(res)
                        if (!--pending) done(null, results)
                    })
                } else {
                    if (mode == 'FILES_ONLY' && dir != '../src/assets/img/Art/UserInterface/Icons/Techs') {
                        results.push(file)
                    }

                    if (!--pending) done(null, results)
                }
            })
        })
    })
}

const dirs = ["../src/assets/img/Art/UserInterface/Icons/Techs", "../src/assets/img/Art/UserInterface/Icons/Buildings"]
const modes = ['FILES_ONLY', 'DIR_ONLY']

for (let keyMode in modes) {
    for (let keyDir in dirs) {
        filewalker(dirs[keyDir], modes[keyMode], function (err, data) {
            if (err) {
                throw err
            }

            for (let key in data) {
                const path = data[key].replace(/\\/g, '/')
                const file = path.substring(path.lastIndexOf('/') + 1).toLowerCase().replace(/normal/g, 'Normal')
                fs.rename(path, path.replace(/\/([^/]*)$/, '/' + file), function (err) {
                    if (err) console.log('ERROR: ' + err)
                })
            }
        })
    }
}