<template>
    <div class="techtree-element"
        @mouseover="onMouseOver"
        @mouseleave="onMouseLeave"
        @mousemove="onMouseMove">

        <img :src="C.imagesHost + item.icon">
    </div>
</template>
<script>
    export default {
        name: 'TechTreeItem',
        props: {
            item: Object
        },
        methods: {
            onMouseOver() {
                window.GlobalEvent.$emit('TechTreeItemHover', this.item)
            },
            onMouseLeave() {
                window.GlobalEvent.$emit('TechTreeItemHover', null)
            },
            onMouseMove(event) {
                window.GlobalEvent.$emit('TechTreeItemHoverMove', event)
            }
        }
    }
</script>
