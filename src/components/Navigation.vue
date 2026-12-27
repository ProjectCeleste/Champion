<template>
  <div class="nav-container">
    <transition name="fade">
      <civdrawer v-if="open === 'civs'" />
      <mapslist v-else-if="open === 'maps'" />
      <patchnotes v-else-if="open === 'patchnotes'" />
    </transition>
    <div
      title="Civilizations"
      class="nav-button civ-drawer-button"
      @click.stop="toggle('civs')"
    ></div>
    <div
      title="Current Ranked Maps"
      class="nav-button maps-button"
      @click.stop="toggle('maps')"
    ></div>
    <a
      title="Join the PvP Discord!"
      href="https://discord.gg/ecMmsTE"
      target="_blank"
      rel="noopener"
    >
      <div class="nav-button discord-button"></div>
    </a>
  </div>
</template>
<script>
export default {
  name: "Navigation",
  data() {
    return {
      open: null // civs, maps or patchnotes
    }
  },
  methods: {
    toggle(panel) {
      this.open = this.open === panel ? null : panel
    },
    onClickOutside() {
      this.open = null
    },
    bindClickOutside() {
      document.addEventListener("click", this.onClickOutside)
    },
    unbindClickOutside() {
      document.removeEventListener("click", this.onClickOutside)
    }
  },
  mounted() {
    this.bindClickOutside()
  },
  beforeUnmount() {
    this.unbindClickOutside()
  }
}
</script>
<style scoped lang="scss">
.nav-container {
  padding-right: 1rem;
  position: relative;
  z-index: 999;

  .nav-button {
    width: 85px;
    height: 88px;
    position: relative;
    z-index: 1;

    &.civ-drawer-button {
      background-image: url("@/assets/img/List-Normal.webp");

      &:hover {
        cursor: pointer;
        background-image: url("@/assets/img/List-Hover.webp");
      }
    }

    &.maps-button {
      background-image: url("@/assets/img/MapsList-Normal.webp");

      &:hover {
        cursor: pointer;
        background-image: url("@/assets/img/MapsList-Hover.webp");
      }
    }


    &.discord-button {
      background-image: url("@/assets/img/DiscordV2-Normal.webp");

      &:hover {
        cursor: pointer;
        background-image: url("@/assets/img/DiscordV2-Hover.webp");
      }
    }
  }
}
</style>
