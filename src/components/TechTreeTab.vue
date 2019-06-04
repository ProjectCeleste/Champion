<template>
    <div class="techtree-tab">
        <img class="techtree-background" :src="C.imagesHost + C.backgrounds[tab].replace(/%CIV%/g, C.civs[civ])">
        <div v-for="i in 4" :class="['techtree-elements-container', 'age-' + i]" :key="i">
            <techtreeitem
                v-for="item in C.data[civ][tab][i - 1]"
                :key="item.tech"
                :class="['tt-col-' + item.position.col, 'tt-row-' + item.position.age + '-' + item.position.row]"
                :item="item"/>
            <!-- <template v-for="j in 7">
                <div v-for="k in 58" :key="k" :class="['debug-grid', 'tt-col-' + k, 'tt-row-' + i + '-' + j]"></div>
            </template> -->
        </div>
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

    $age-height: 175px;
    $top-offset: 107px;
    .techtree-elements-container {
        z-index: 1;
        position: relative;
        height: $age-height;
        width: 939px;
        margin: auto; 
        top: $top-offset;
        left: 12px; // Temp patch

        .techtree-element {
            position: absolute;
            display: flex;
            // border: 1px solid black;
            transform: translate(-50%, -50%);
        }

        // &.age-1 {
        //     background: rgba(255, 0, 0, 0.5);
        // }

        // &.age-2 {
        //     background: rgba(0, 255, 0, 0.5);
        // }

        // &.age-3 {
        //     background: rgba(0, 0, 255, 0.5);
        // }

        // &.age-4 {
        //     background: rgba(255, 255, 0, 0.5);
        // }

        .debug-grid {
            position: absolute;
            width: 2px;
            height: 2px;
            background: rgb(0, 255, 0);
            transform: translate(-50%, -50%);
        }
    }

}

$maxcol: 58;
@for $i from 1 through $maxcol {
    .tt-col-#{$i} {
        left: ($i / $maxcol) * 100%;
    }
}

$maxrow: 8;
@for $age from 1 through 4 {
    @for $i from 1 through $maxrow {
        .tt-row-#{$age}-#{$i} {
            top: (($i - 1) / ($maxrow - 1)) * 100%;
        }
    }
}
</style>
