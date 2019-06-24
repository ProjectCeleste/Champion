<template>
    <transition name="fade">
        <div class="map-details-container" @click.stop="">
            <h4 class="text-heading">{{ map.name }}</h4>
            <img :src="require(`../assets/img/maps/MapDetails${identifier}.png`)" class="map-details-img">
            <div class="map-details-info-container">
                <mapdetailsinfo type="size" :value="map.size"/>
            </div>
            <span class="text-green-shadow">Resource distribution:</span>
            <div class="map-details-info-container">
                <mapdetailsinfo type="berries" :value="map.resources.berries"/>
                <mapdetailsinfo type="huntables" :value="map.resources.huntables"/>
                <mapdetailsinfo type="wood" :value="map.resources.wood"/>
                <mapdetailsinfo type="gold" :value="map.resources.gold"/>
                <mapdetailsinfo type="stone" :value="map.resources.stone"/>
                <mapdetailsinfo type="fish" :value="map.resources.fish"/>
            </div>
        </div>
    </transition>
</template>
<script>
    export default {
        name: 'MapsList',
        props: {
            map: {
                type: Object,
                required: true
            },
            identifier: {
                type: String,
                required: true
            }
        }
    }
</script>
<style scoped lang="scss">
.map-details-container {
    position: absolute;
    background-image: url('~@/assets/img/maps/MapDetailsBG.png');
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
    width: 404px;
    height: 460px;
    min-width: 404px;
    min-height: 460px;
    margin-left: 5px;
    z-index: 0;
    top: 0;
    left: 100%;

    display: flex;
    flex-direction: column;

    .text-heading {
        padding: 13px 0px;
        font-size: 22px;
    }

    .text-green-shadow {
        font-size: 95%;
        font-family: 'Ashley Crawford MT';
        text-align: center;
        text-shadow: 0 0 8px #00ff00;
        margin: 10px 0px;
    }

    .map-details-info-container {
        display: table;
        width: 100%;
        padding: 0 22px;

        & > span {
            display: table-row;
        }
    }

    .map-details-img {
        width: 380px;
        height: 187px;
        margin: 0 auto;
        margin-top: 6px;
        margin-bottom: 20px;
    }

}
</style>
