<template>
  <div class="techtree-container">
    <navigation />
    <router-view />
  </div>
</template>
<script>
export default {
  name: "TechTreeContainer"
}
</script>
<style scoped lang="scss">
.techtree-container {
  display: flex;
  position: relative;
  padding: 2rem;
}
</style>
