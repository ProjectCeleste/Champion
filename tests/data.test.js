// Checks the generated data against the images and constants the app uses.
// Tech icons are checked by scripts/build_data.js, which fails if one is missing.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { test } from 'node:test'
import { backgrounds, civNames, civs, tabs, unitStats } from '../src/constants.js'

const readJSON = file => JSON.parse(fs.readFileSync(new URL(`../src/${file}`, import.meta.url), 'utf8'))
const images = new Set(
    fs.readdirSync(new URL('../src/assets/img', import.meta.url), { recursive: true })
        .map(file => file.replace(/\\/g, '/'))
)
const assertImage = path => assert.ok(images.has(path), `missing image: ${path}`)

test('every civilization has techs in every tab', () => {
    const data = readJSON('data.json')
    for (const civ in civs) {
        assert.ok(civNames[civ], `no name for ${civ}`)
        for (const tab in tabs) {
            assert.equal(data[civ][tab].length, 4, `${civ} ${tab} should have 4 ages`)
            assert.ok(data[civ][tab].flat().length > 0, `${civ} ${tab} is empty`)
        }
    }
})

test('every tech has a title and a position', () => {
    for (const civ of Object.values(readJSON('data.json'))) {
        for (const tech of Object.values(civ).flat(2)) {
            assert.ok(tech.title, `${tech.tech} has no title`)
            assert.ok(tech.pos?.r !== undefined && tech.pos?.c !== undefined, `${tech.tech} has no position`)
        }
    }
})

test('civilization, tab and stat images exist', () => {
    for (const civ in civs) {
        assertImage(`civ/${civ}.webp`)
        assertImage(`civ/${civ}-Unselected.webp`)
        for (const tab in tabs) {
            assertImage(backgrounds[tab].replace(/%CIV%/g, civs[civ]))
        }
    }
    for (const { unselected, hover, clicked, selected } of Object.values(tabs)) {
        [unselected, hover, clicked, selected].forEach(assertImage)
    }
    for (const { icon } of Object.values(unitStats)) {
        assertImage(`Art/UserInterface/Icons/UnitStats/${icon}`)
    }
})

test('every map in rotation has details and images', () => {
    const maps = readJSON('maps.json')
    const details = readJSON('maps_data.json')
    assert.ok(maps.length > 0)
    for (const map of maps) {
        assert.ok(details[map], `no entry for ${map} in maps_data.json`)
        assertImage(`maps/MapPics${map}.webp`)
        assertImage(`maps/MapThumb_${map}.webp`)
    }
})
