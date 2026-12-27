<template>
    <div id="app">
        <router-view/>
        <tooltip v-if="hover"
            :title="item.title || item.tech || 'undefined'"
            :icon="item.iconHover"
            :description="item.desc"
            :type="item.type"
            :cost="item.cost"
            :upgrades="item.up"
            :stats="item.stats"
            :style="'top:' + y + 'px; left:' + x + 'px;'"
            ref="tooltip"/>
        <legalnotice />
    </div>
</template>
<script>
    export default {
        name: 'App',
        provide() {
            return {
                // Used by the tech tree items to control the tooltip
                tooltip: {
                    move: this.onMouseMove,
                    hide: () => this.onHover(null)
                }
            }
        },
        data() {
            return {
                hover: false,
                x: 0,
                y: 0,
                item: null
            }
        },
        methods: {
            onMouseMove(event, item) {
                this.onHover(item)
                if(this.hover) {
                    this.$nextTick(() => {
                        // The mouse may have left in the meantime
                        if (!this.$refs.tooltip) return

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
                    })
                }
            },
            onHover(item) {
                this.hover = item != null
                this.item = item
            },
        }
    }
</script>
<style lang="scss">
@use "./sass/app.scss";

#app {
    font-family: 'Avenir', Helvetica, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-align: center;
    color: #2c3e50;
    display: flex;
    flex-direction: column;
}

.tooltip {
    position: absolute;
    z-index: 999;
}
</style>
