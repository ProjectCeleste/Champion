<template>
    <div class="techtree-element"
        @mouseover="hover = true"
        @mouseleave="hover = false"
        @mousemove="onMouseMove">

        <img src="https://images.projectceleste.com/Art/UserInterface/Icons/Techs/C02/C02_Military_TechTree/C02_UnitWarElephant_Normal_ua.png">
        <tooltip v-if="hover" 
            :title="item.title"
            :icon="item.icon"
            :description="item.description"
            :type="item.type"
            :cost="item.cost"
            :upgrades="item.upgrades"
            :stats="item.stats"
            :style="'top:' + y + 'px; left:' + x + 'px;'"/>

    </div>
</template>
<script>
    export default {
        name: 'TechTreeItem',
        props: {
            item: Object
        },
        data() {
            return {
                hover: false,
                x: 0,
                y: 0,
            }
        },
        methods: {
            onMouseMove(event) {
                if(this.hover) {
                    this.x = event.clientX + 15;
                    this.y = event.clientY + 15;
                }
            }
        }
    }
</script>
<style scoped lang="scss">
.tooltip {
    position: absolute;
}
</style>
