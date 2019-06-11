<template>
    <transition name="fade">
        <div class="maps-list-container" @click.stop="">
            <h4 class="text-heading">Maps</h4>
            <ul class="maps-list">
                <li v-for="map in C.maps" :key="map">
                    <img :src="require(`../assets/img/maps/MapsList${map}.png`)" class="maps-list-img">
                </li>
            </ul>
        </div>
    </transition>
</template>
<script>
    export default {
        name: 'MapsList'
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
        margin-top: 23px;
        margin-bottom: 23px;
        list-style: none;
        text-align: left;
        padding-top: 4px;
        padding-left: 32px;
        padding-right: 32px;

        li {
            margin-bottom: 7px;
        }

        li:nth-child(1) {
            margin-bottom: 6px;
        }

        li:nth-child(7) {
            margin-bottom: 9px;
        }

        .maps-list-img {
            width: 288px;
            height: 63px;
        }
    }

    .text-heading {
        padding-top: 18px;
        font-size: 25px;
        padding-right: 11px;
    }

}
</style>
