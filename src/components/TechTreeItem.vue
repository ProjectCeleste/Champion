<template>
    <div class="techtree-element"
        @mouseleave="onMouseLeave"
        @mousemove="onMouseMove">

        <img :src="require(`../assets/img/Art/UserInterface/Icons/Techs/CivShared/C00_BuildingTechNetWeights_Normal_ua.png`)" :class="{'small-bldg-img': item.tech.indexOf('BldgFarm') != -1 || item.tech.indexOf('GoldMine') != -1 }">
    </div>
</template>
<script>
    export default {
        name: 'TechTreeItem',
        props: {
            item: Object
        },
        methods: {
            onMouseLeave() {
                window.GlobalEvent.$emit('TechTreeItemHover', null)
            },
            onMouseMove(event) {
                window.GlobalEvent.$emit('TechTreeItemHoverMove', event, this.item)
            }
        }
    }
</script>
<style scoped lang="scss">
.small-bldg-img {
    width: 100px;
    height: 100px;
}
</style>
