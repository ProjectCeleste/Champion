<template>
    <div class="tooltip">
        <div class="tooltip-header">
            <img :src="C.imagesHost + '/Art/UserInterface/Icons/' + icon" class="tooltip-icon">
            <div class="tooltip-header-text">
                <span class="tooltip-title">{{ title }}</span>
                <div class="tooltip-cost">
                    <span class="tooltip-cost-item" v-if="cost.food"><img :src="C.imagesHost + 'Art/UserInterface/InGame/ResourceFood_ua.png'">{{ cost.food }}</span>
                    <span class="tooltip-cost-item" v-if="cost.wood"><img :src="C.imagesHost + 'Art/UserInterface/InGame/ResourceWood_ua.png'">{{ cost.wood }}</span>
                    <span class="tooltip-cost-item" v-if="cost.gold"><img :src="C.imagesHost + 'Art/UserInterface/InGame/ResourceGold_ua.png'">{{ cost.gold }}</span>
                    <span class="tooltip-cost-item" v-if="cost.stone"><img :src="C.imagesHost + 'Art/UserInterface/InGame/ResourceStone_ua.png'">{{ cost.stone }}</span>
                    <span class="tooltip-cost-item" v-if="cost.pop"><img :src="C.imagesHost + 'Art/UserInterface/InGame/ResourcePopulationHover_ua.png'">{{ cost.pop }}</span>
                </div>
            </div>
        </div>
        <div class="tooltip-content">
            <span class="tooltip-description">{{ description }}</span>
            <ul class="upgrades-list" v-if="upgrades">
                <li v-for="(upgrade, key) in upgrades" v-bind:key="key"
                    v-bind:class="{
                        'text-positive': upgrade.positive === true,
                        'text-negative': upgrade.positive === false,
                        'text-neutral': upgrade.positive === null
                    }">
                    {{ upgrade.text }}
                </li>
            </ul>
            <div class="stats-list" v-if="stats">
                <div class="stat-row"><span class="stat-title" v-if="type">Type: </span><span class="stat-value text-type" v-if="type">{{ type }}</span></div>
                <div v-for="(value, key) in stats" v-bind:key="key" class="stat-row">
                    <span class="stat-title">{{ key /* TODO bind key with display text */ }}: </span>
                    <span class="stat-value">{{ value }}</span>
                    <img src="https://images.projectceleste.com/Art/UserInterface/Icons/UnitStats/US_MaxHealth_ua.png" class="stat-icon"> <!-- TODO bind key with icon -->
                </div>
            </div>
        </div>
    </div>
</template>
<script>
    export default {
        name: 'Tooltip',
        props: {
            title: String,
            icon: String,
            description: String,
            type: String,
            cost: {
                type: Object,
                default: function() { 
                    return {
                        food: 0,
                        wood: 0,
                        gold: 0,
                        stone: 0,
                        pop: 0
                    }
                }
            },
            upgrades: Array,
            // Example value:
            // [
            //     {text: '+x% upgrade', positive: true},
            //     {text: '-x% downgrade', positive: false},
            //     {text: 'Neutral', positive: null},
            // ],
            // TODO separate value from text?
            stats: Object,
            // Example value:
            // {
            //     MaxHitpoints: 2000,
            //     Damage: 10.5,
            //     TrainTime: '12s',
            // },
        }
    }
</script>
<style scoped lang="scss">
.tooltip {
    box-shadow: 0 2px 4px -1px rgba(25,43,51,.2),0 4px 5px 0 rgba(25,43,51,.14),0 1px 10px 0 rgba(25,43,51,.12);
    border: .2rem solid $border-color-tooltip;
    border-radius: $border-radius-tooltip;
    margin: 0 auto;
    background: $background-color-tooltip;
    padding: 5px;
    font-size: $font-size;
    color: $font-color;
    text-align: left;
    float: left;
}

.tooltip .tooltip-header {
    display: flex;
    flex-direction: row;
    margin-bottom: 0.75rem;
}

.tooltip .tooltip-header .tooltip-header-text {
    display: flex;
    flex-direction: column;
}

.tooltip .tooltip-title {
    font-size: $font-size-lg;
    font-weight: 700;
    white-space: nowrap;
}

.tooltip .tooltip-title, .tooltip .tooltip-cost {
    margin-top: 0;
    margin-bottom: 0.25rem;
}

.tooltip .tooltip-cost .tooltip-cost-item:not(:last-child) {
    margin-right: 0.5rem;
}

.tooltip .tooltip-cost .tooltip-cost-item > img {
    width: 16px;
    height: 16px;
    vertical-align: text-bottom;
    margin-right: 0.075rem;
}

.tooltip .tooltip-icon {
    display: inline-block;
    width: 54px;
    height: 54px;
    margin-right: 0.75rem;
}

.tooltip .tooltip-content {
    display: flex;
    flex-direction: column;
}

.tooltip .tooltip-description {
    margin-bottom: 0.75rem;
}

.text-positive {
    color: $color-positive;
}

.text-negative {
    color: $color-negative;
}

.text-neutral {
    color: $color-neutral;
}

.text-type {
    color: $color-unit-type;
    font-weight: 700;
    text-shadow: 1px 0 1px #192b33;
}

.tooltip .upgrades-list {
    line-height: $line-height-ul;
    list-style: none;
    position: relative;
    padding-left: 1rem;
    margin: 0;
}

.tooltip .upgrades-list li {
    position: relative;
}

.tooltip .upgrades-list li:before {
    content: '';
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    left: -0.75rem;
    background: $font-color;
    border-radius: 50%;
    width: .375rem;
    height: .375rem;
    pointer-events: none;
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;
    box-shadow: 1px 0 1px #000;
}

.tooltip .stats-list {
    display: flex;
    flex-direction: column;
    width: 100%;
}

.tooltip .stats-list .stat-row:not(:last-child) {
    margin-bottom: 5px;
}

.tooltip .stats-list .stat-row {
    display: flex;
    align-items: center;
}

.tooltip .stats-list .stat-row .stat-title {
    flex-grow: 1;
    line-height: 18px;
}

.tooltip .stats-list .stat-row .stat-value {
    text-align: right;
    line-height: 18px;
}

.tooltip .stats-list .stat-row .stat-icon {
    width: 16px;
    height: 16px;
    margin-left: 3px;
}
</style>