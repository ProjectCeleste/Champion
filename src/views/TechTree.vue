<template>
    <div class="techtree">
        <div class="techtree-tab-selectors">
            <techtreetabselector tab="military"/>
            <techtreetabselector tab="economy"/>
            <techtreetabselector tab="utility"/>
        </div>
        <img class="techtree-civ-icon" :src="C.imagesHost + C.civIcons[civ]">
        <h1 class="techtree-header text-heading">Technology</h1>
        <keep-alive>
            <router-view></router-view>
        </keep-alive>
    </div>
</template>
<script>
    export default {
        name: 'TechTree',
        props: {
            civ: {type: String, required: true},
        },
        data() {
            return {}
        },
        methods: {
        }
    }
</script>
<style scoped lang="scss">
.techtree {
    position: relative;
    margin: auto;

    .techtree-tab-selectors {
        display: flex;
        flex-direction: row;
        z-index: 1;

        position: absolute;
        top: 27px;
        right: 31px;

        .techtree-tab-selector:not(:last-child) {
            margin-right: 3px;
        }
    }

    .techtree-header {
        position: absolute;
        z-index: 1;
        left: 163px;
        top: 62px;
    }

    .techtree-civ-icon {
        position: absolute;
        z-index: 1;
        width: 100px;
        height: 100px;
        left: 13px;
        top: 12px;
    }

    .techtree-tab {
        z-index: 0;
    }
}
</style>
