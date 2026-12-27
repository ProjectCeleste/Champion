<template>
  <div class="techtree-element" @mouseleave="onMouseLeave" @mousemove="onMouseMove">
    <img
      :src="image(`Art/${item.icon}`)"
      :class="{'small-bldg-img': item.title.indexOf('Farm') != -1 || item.title.indexOf('Gold Mine') != -1 || item.title.indexOf('Millarium') != -1  || item.title.indexOf('Plantation') != -1}"
    />
  </div>
</template>
<script>
export default {
  name: "TechTreeItem",
  inject: ["tooltip"],
  props: {
    item: Object
  },
  methods: {
    onMouseLeave() {
      this.tooltip.hide()
    },
    onMouseMove(event) {
      this.tooltip.move(event, this.item)
    }
  }
}
</script>
<style scoped lang="scss">
.small-bldg-img {
  width: 100px;
  height: 100px;
}
</style>
