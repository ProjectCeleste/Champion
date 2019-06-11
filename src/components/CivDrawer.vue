<template>
    <div class="civ-drawer-container">
        <div class="civ-drawer-button" @click="open = !open" @click.stop=""></div>
        <transition name="fade">
            <div class="civ-drawer" v-show="open" @click.stop="">
                <h4 class="text-heading">Civilizations</h4>
                <ul class="civ-drawer-list">
                    <li v-for="(value, civ) in C.civs" :key="civ" @click="$router.push('/' + civ)">
                        <img :src="icon(civ)" class="civ-drawer-list-img">
                        {{ civ | capitalize }}
                    </li>
                </ul>
            </div>
        </transition>
    </div>
</template>
<script>
    export default {
        name: 'CivDrawer',
        data() {
            return {
                open: false
            }
        },
        watch:{
            $route() {
                this.$forceUpdate()
            }
        },
        methods: {
            icon: function (civ) {
                return this.$route.name.startsWith(civ) ? this.C.imagesHost + this.C.civIcons[civ] : require(`../assets/img/civ/${civ}-Unselected.png`)
            },
            onClickOutside () {
                this.open = false
            },
            bindClickOutside () {
                document.addEventListener('click', this.onClickOutside)
            },
            unbindClickOutside () {
                document.removeEventListener('click', this.onClickOutside)
            }
        },
        mounted() {
            this.bindClickOutside()
        },
        beforeDestroy () {
            this.unbindClickOutside()
        }
    }
</script>
<style scoped lang="scss">
.civ-drawer-container {

    padding-right: 1rem;
    position: relative;
    z-index: 999;

    .civ-drawer-button {
        width: 85px;
        height: 88px;
        position: relative;
        z-index: 1;
        background-image: url('~@/assets/img/List-Normal.png');

        &:hover {
            cursor: pointer;
            background-image: url('~@/assets/img/List-Hover.png');
        }
    }

    .civ-drawer {
        position: absolute;
        background-image: url('~@/assets/img/civ/CivsListBG.png');
        background-repeat: no-repeat;
        background-position: center;
        background-size: cover;
        width: 316px;
        height: 550px;
        min-width: 300px;
        min-height: 550px;
        margin-left: 35px;
        margin-top: -35px;
        z-index: 0;

        .civ-drawer-list {
            margin-top: 23px;
            margin-bottom: 23px;
            list-style: none;
            text-align: left;
            padding-top: 3px;
            padding-left: 28px;
            padding-right: 32px;

            &:hover {
                cursor: pointer;
            }

            li {
                color: $font-color;
                font-size: 20px;
                text-shadow: 2px 0 2px #192b33;
                font-family: 'Ashley Crawford MT';
                padding: 3px 8px;
            }

            li:not(:last-child) {
                margin-bottom: 9px;
            }

            li:nth-child(3), li:nth-child(4) {
                margin-bottom: 10px;
            }

            .civ-drawer-list-img {
                width: 50px;
                height: 50px;
                margin-right: 0.5rem;
                vertical-align: middle;
            }
        }

        .text-heading {
            padding-top: 18px;
            font-size: 18px;
            padding-right: 11px;
        }

    }
}
</style>
