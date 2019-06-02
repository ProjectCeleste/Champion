<template>
    <div class="techtree-tab">
        <img class="techtree-background" :src="C.imagesHost + C.backgrounds[tab].replace(/%CIV%/g, C.civs[civ])">
        <techtreeitem v-for="item in C.data[civ][tab]" :key="item.tech" :item="item"/>
    </div>
</template>
<script>
    export default {
        name: 'TechTreeTab',
        props: {
            civ: {type: String, required: true},
            tab: {type: String, required: true}, // economy, military or utility
        },
        data() {
            return {
            }
        },
        methods: {
        }
    }
</script>
<style scoped lang="scss">
.techtree-tab {

    width: 1024px;
    height: 1024px;
    position: relative;

    .techtree-background {
        position: absolute;
        z-index: -1;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
    }

    .techtree-element {
        float: left;
        z-index: 1;
    }

}
</style>
