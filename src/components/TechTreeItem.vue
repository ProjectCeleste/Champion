<template>
    <div class="techtree-element"
        @mouseover="hover = true"
        @mouseleave="hover = false"
        @mousemove="onMouseMove">

        <img :src="C.imagesHost + item.icon">
        <keep-alive>
            <tooltip v-if="hover"
                :title="item.title"
                :icon="item.iconHover"
                :description="item.description"
                :type="item.type"
                :cost="item.cost"
                :upgrades="item.upgrades"
                :stats="item.stats"
                :style="'top:' + y + 'px; left:' + x + 'px;'"
                ref="tooltip"/>
        </keep-alive>
    </div>
</template>
<script>
    export default {
        name: 'TechTreeItem',
        props: {
            item: Object
        },
        data() {
            return {
                hover: false,
                x: 0,
                y: 0,
            }
        },
        methods: {
            onMouseMove(event) {
                if(this.hover) { // Making it relative to body would be better (prevent resizing relative to tech tree container)
                    this.x = event.clientX + 15 - this.$el.parentElement.getBoundingClientRect().left

                    if(this.x + this.$el.parentElement.getBoundingClientRect().left + this.$refs.tooltip.$el.clientWidth + 6 > document.body.clientWidth) {
                        this.x = event.clientX - this.$refs.tooltip.$el.clientWidth - 15 - this.$el.parentElement.getBoundingClientRect().left - 6
                    }

                    if(this.x < 0) {
                        this.x = window.innerWidth - this.$refs.tooltip.$el.clientWidth - this.$el.parentElement.getBoundingClientRect().left - 6
                    }

                    this.y = event.clientY + 15 - this.$el.parentElement.getBoundingClientRect().top

                    if(this.y + this.$el.parentElement.getBoundingClientRect().top + this.$refs.tooltip.$el.clientHeight + 6 > window.innerHeight) {
                        this.y = event.clientY - this.$refs.tooltip.$el.clientHeight - 15 - this.$el.parentElement.getBoundingClientRect().top
                    }

                    if(this.y < 0) {
                        this.y = window.innerHeight - this.$refs.tooltip.$el.clientHeight - this.$el.parentElement.getBoundingClientRect().top - 6
                    }
                }
            }
        }
    }
</script>
<style scoped lang="scss">
.tooltip {
    position: absolute;
}
</style>
