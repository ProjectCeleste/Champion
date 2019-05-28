<template>
    <div class="civ-drawer">
        <h4 class="text-heading">Civilizations</h4>
        <ul class="civ-drawer-list">
            <li v-for="(value, civ) in C.civs" :key="civ" @click="$router.push('/' + civ)">
                <img :src="C.imagesHost + C.civIcons[civ]" class="civ-drawer-list-img">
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
    }
</script>
<style scoped lang="scss">
.civ-drawer {

    background-image: url(#{$images-host}/Art/UserInterface/PreGame/CivCards/DefaultCardBackground.png);
    background-repeat: no-repeat;
    background-position: left top;
    background-size: cover;
    width: 300px;
    height: 370px;
    min-width: 300px;
    min-height: 370px;

    .civ-drawer-list {
        margin-top: 0.5rem;
        margin-bottom: 0.5rem;
        list-style: none;
        text-align: left;
        padding: 4px 20px;

        &:hover {
            cursor: pointer;
        }

        li {
            color: $font-color;
            font-size: 18px;
            text-shadow: 2px 0 2px #192b33;
            font-family: 'Ashley Crawford MT';
            padding: 0.5rem;
        }

        .civ-drawer-list-img {
            width: 32px;
            height: 32px;
            vertical-align: middle;
        }
    }

    .text-heading {
        padding-right: 35px;
        margin-top: 6px;
        font-size: 22px;
    }

}
</style>
