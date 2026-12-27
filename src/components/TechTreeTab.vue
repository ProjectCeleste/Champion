<template>
  <div class="techtree-tab">
    <img
      class="techtree-background"
      :src="image(C.backgrounds[tab].replace(/%CIV%/g, C.civs[civ]))"
    />
    <div class="techtree-age-container">
      <div v-for="i in 4" :class="['techtree-elements-container', 'age-' + i]" :key="i">
        <techtreeitem
          v-for="item in C.data[civ][tab][i - 1]"
          :key="item.tech"
          :class="['tt-col-' + item.pos.c, 'tt-row-' + item.pos.r]"
          :item="item"
        />
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: "TechTreeTab",
  props: {
    civ: { type: String, required: true },
    tab: { type: String, required: true } // economy, military or utility
  },
  data() {
    return {}
  },
  methods: {}
}
</script>
<style scoped lang="scss">
@use "sass:math";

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

  .techtree-age-container {
    width: 1024px;
    height: 1024px;
    position: absolute;

    .techtree-elements-container {
      z-index: 1;
      position: relative;
      height: 110.5px;
      width: 929px;
      margin: auto;
      top: 143.5px;
      margin-bottom: 63.5px;
      left: 13px;

      .techtree-element {
        position: absolute;
        display: flex;
        transform: translate(-50%, -50%);
      }
    }
  }
}

$maxcol: 58;
@for $i from 1 through $maxcol {
  .tt-col-#{$i} {
    left: math.div($i, $maxcol) * 100%;
  }
}

.tt-col-6-5 {
  left: math.div(6.5, $maxcol) * 100%;
}

$maxrow: 7;
@for $i from 1 through $maxrow {
  .tt-row-#{$i} {
    top: math.div($i - 1, $maxrow) * 100%;
  }
}

.tt-row-0 {
  top: 0;
}

.tt-row-0-5 {
  top: math.div(0.5 - 1, $maxrow) * 100%;
}

.tt-row-1-5 {
  top: math.div(1.5 - 1, $maxrow) * 100%;
}

.tt-row-2-5 {
  top: math.div(2.5 - 1, $maxrow) * 100%;
}

.tt-row-3-5 {
  top: math.div(3.5 - 1, $maxrow) * 100%;
}

.tt-row-4-5 {
  top: math.div(4.5 - 1, $maxrow) * 100%;
}

.tt-row-5-5 {
  top: math.div(5.5 - 1, $maxrow) * 100%;
}

.tt-row-6-5 {
  top: math.div(6.5 - 1, $maxrow) * 100%;
}

.tt-row-7-5 {
  top: math.div(7.5 - 1, $maxrow) * 100%;
}

.tt-row-8-5 {
  top: math.div(8.5 - 1, $maxrow) * 100%;
}

.tt-row-11 {
  top: math.div(11 - 1, $maxrow) * 100%;
}
</style>
