<template>
    <div class="techtree-container">
        <router-view></router-view>
    </div>
</template>
<script>
    export default {
        name: 'TechTreeContainer',
    }
</script>
<style scoped lang="scss">
.techtree-container {
    display: flex;
    position: relative;
}
</style>
