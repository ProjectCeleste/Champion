<template>
    <div class="techtree">
        <div class="techtree-tab-selectors">
            <techtreetabselector tab="military"/>
            <techtreetabselector tab="economy"/>
            <techtreetabselector tab="utility"/>
        </div>
        <router-view></router-view>
    </div>
</template>
<script>
    export default {
        name: 'TechTree',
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
        top: 28px;
        right: 30px;

        .techtree-tab-selector:not(:last-child) {
            margin-right: 3px;
        }
    }

    .techtree-tab {
        z-index: 0;
    }
}
</style>
