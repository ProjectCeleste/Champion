<template>
    <div class="civ-drawer">
        <h4 class="text-heading">Civilizations</h4>
        <ul class="civ-drawer-list">
            <li v-for="(value, civ) in C.civs" :key="civ" @click="$router.push('/' + civ)">
                <img :src="icon(civ)" class="civ-drawer-list-img">
                {{ civ | capitalize }}
            </li>
        </ul>
    </div>
</template>
<script>
    export default {
        name: 'CivDrawer',
        data() {
            return {
            }
        },
        watch:{
            $route() {
                this.$forceUpdate()
            }
        },
        methods: {
            icon: function(civ) {
                return this.$route.name.startsWith(civ) ? this.C.imagesHost + this.C.civIcons[civ] : require(`../assets/img/civ/${civ}-Unselected.png`)
            }
        }
    }
</script>
<style scoped lang="scss">
.civ-drawer {

    background-image: url('~@/assets/img/civ/CivsListBG.png');
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
    width: 300px;
    height: 550px;
    min-width: 300px;
    min-height: 550px;

    .civ-drawer-list {
        margin-top: 23px;
        margin-bottom: 23px;
        list-style: none;
        text-align: left;
        padding: 4px 20px;

        &:hover {
            cursor: pointer;
        }

        li {
            color: $font-color;
            font-size: 20px;
            text-shadow: 2px 0 2px #192b33;
            font-family: 'Ashley Crawford MT';
            padding: 0.5rem;
        }

        li:not(:last-child) {
            margin-bottom: 11px;
        }

        .civ-drawer-list-img {
            width: 40px;
            height: 40px;
            margin-right: 0.5rem;
            vertical-align: middle;
        }
    }

    .text-heading {
        margin-top: 18px;
        font-size: 18px;
    }

}
</style>
