<template>
    <div class="techtree-element"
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
            onMouseLeave() {
                window.GlobalEvent.$emit('TechTreeItemHover', null)
            },
            onMouseMove(event) {
                window.GlobalEvent.$emit('TechTreeItemHoverMove', event, this.item)
            }
        }
    }
</script>
