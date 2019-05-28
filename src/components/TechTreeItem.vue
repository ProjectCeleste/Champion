<template>
    <div class="techtree-element"
        @mouseover="hover = true"
        @mouseleave="hover = false"
        @mousemove="onMouseMove">

        <img src="https://images.projectceleste.com/Art/UserInterface/Icons/Techs/C02/C02_Military_TechTree/C02_UnitWarElephant_Normal_ua.png">
        <keep-alive>
            <tooltip v-if="hover"
                :title="item.title"
                :icon="item.icon"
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
                if(this.hover) {
                    this.x = event.clientX + 15;

                    if(this.x + this.$refs.tooltip.$el.clientWidth > window.innerWidth) {
                        this.x = event.clientX - this.$refs.tooltip.$el.clientWidth - 15;
                    }

                    if(this.x < 0) {
                        this.x = window.innerWidth - this.$refs.tooltip.$el.clientWidth;
                    }

                    this.y = event.clientY + 15;

                    if(this.y + this.$refs.tooltip.$el.clientHeight > window.innerHeight) {
                        this.y = event.clientY - this.$refs.tooltip.$el.clientHeight - 15;
                    }

                    if(this.y < 0) {
                        this.y = window.innerHeight - this.$refs.tooltip.$el.clientHeight;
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
