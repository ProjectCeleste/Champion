<template>
    <div class="techtree">
        <techtreeitem :item="{
            title:'War Elephant',
            icon:'Units/EWarElephant64_ua.png',
            stats: {
                MaxHitpoints: 150,
                Damage: 10.5,
                ArmorInfantry: 0.57,
                TrainTime: '12s',
            }
        }"/>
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
</style>
