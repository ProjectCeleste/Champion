<template>
    <transition name="fade" @after-leave="selectedMap = null">
        <div class="maps-list-container" @click.stop="">
            <h4 class="text-heading">Maps</h4>
            <ul class="maps-list">
                <li v-for="map in this.maps" :key="map" @click="selectedMap = selectedMap == map ? null : map">
                    <img :src="require(`../assets/img/maps/MapPics${map}.png`)" class="maps-list-img">
                </li>
            </ul>
            <keep-alive>
                <mapdetails v-if="selectedMap" :map="mapsData[selectedMap]" :identifier="selectedMap"/>
            </keep-alive>
        </div>
    </transition>
</template>
<script>
    export default {
        name: 'MapsList',
        data() {
            return {
                maps: require('../maps.json'),
                mapsData: require('../maps_data.json'),
                selectedMap: null
            }
        }
    }
</script>
<style scoped lang="scss">
.maps-list-container {
    position: absolute;
    background-image: url('~@/assets/img/maps/MapsListBG.png');
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
    width: 356px;
    height: 855px;
    min-width: 356px;
    min-height: 855px;
    margin-left: 90px;
    z-index: 0;

    .maps-list {
        margin-top: 21px;
        margin-bottom: 23px;
        list-style: none;
        text-align: left;
        padding-left: 26px;
        padding-right: 32px;

        li:hover {
            cursor: pointer;
        }

        li:not(:first-child) {
            margin-top: -2px;
        }

        li:nth-child(2), li:nth-child(6) {
            margin-top: -3px;
        }

        li:nth-child(5) {
            margin-top: 0px;
        }

        li:nth-child(8) {
            margin-top: 1px;;
        }

        .maps-list-img {
            width: 298px;
            height: 72px;
        }
    }

    .text-heading {
        padding-top: 18px;
        font-size: 25px;
        padding-right: 11px;
    }

}
</style>
