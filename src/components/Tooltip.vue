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
            <ul class="stats-list" v-if="upgrades">
                <li v-for="upgrade in upgrades" v-bind:key="upgrade"
                    v-bind:class="{
                        'text-positive': upgrade.positive === true,
                        'text-negative': upgrade.positive === false,
                        'text-neutral': upgrade.positive === null
                    }">
                    {{ upgrade.text }}
                </li>
            </ul>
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
        }
    }
</script>
<style scoped lang="scss">
.tooltip {
    box-shadow: 0 2px 4px -1px rgba(25,43,51,.2),0 4px 5px 0 rgba(25,43,51,.14),0 1px 10px 0 rgba(25,43,51,.12);
    border: .2rem solid $border-color-tooltip;
    border-radius: $border-radius-tooltip;
    position: relative;
    margin: 0 auto;
    background: $background-color-tooltip;
    padding: .35rem;
    font-size: $font-size;
    color: $font-color;
    text-align: left;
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

.text-positive, .text-negative, .text-neutral {
    font-weight: 700;
}

.text-positive {
    color: $color-positive;
}

.text-negative {
    color: $color-negative;
    text-shadow: 1px 0 1px #192b33;
}

.text-neutral {
    color: $color-neutral;
}

.tooltip .stats-list {
    line-height: $line-height-ul;
    list-style: none;
    position: relative;
    padding-left: 1rem;
    margin: 0;
}

.tooltip .stats-list li {
    position: relative;
}

.tooltip .stats-list li:before {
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
</style>