<template>
    <transition name="fade">
        <div class="patch-notes-container" @click.stop="">
            <button class="control-button button-left" :disabled="index <= 0" @click="index--"></button>
            <div class="patch-notes-image-container">
                <h4 class="text-heading">Patch Notes</h4>
                <img :src="require(`../assets/img/patchnotes/${C.patches[index]}`)">
            </div>
            <button class="control-button button-right" :disabled="index >= C.patches.length - 1" @click="index++"></button>
            <img class="patch-notes-overlay" :src="require(`../assets/img/Art/UserInterface/Core/PatchNotesViewerTopOverlay2.png`)">
        </div>
    </transition>
</template>
<script>
    export default {
        name: 'PatchNotes',
        data() {
            return {
                index: 0
            }
        }
    }
</script>
<style scoped lang="scss">
.patch-notes-container {
    position: absolute;
    width: 1024px;
    height: 602px;
    margin-left: 90px;
    z-index: 0;

    box-shadow: 5px 5px 5px 0px #000;

    display: flex;
    flex-direction: row;

    .patch-notes-image-container {
        display: flex;
        flex-direction: column;
        flex-grow: 1;

        & > img {
            width: 975px;
            max-width: 975;
            height: 548px;
            max-height: 548px;
            margin-top: -12px;
            background-color: #ccc6b4;
        }
    }

    .patch-notes-overlay {
        position: absolute;
        width: 1024px;
        height: 602px;
        z-index: 2;
    }

    .control-button {
        z-index: 4;
        width: 21px;
        height: 41px;
        border: none;
        margin: auto;
        background-color: transparent;
        background-repeat: no-repeat;
        background-position: center;
        background-size: cover;

        &:hover {
            cursor: pointer;
        }

        &:disabled {
            cursor: not-allowed;
        }

        &.button-left {
            transform: translate(14px, 2px);
            background-image: url('~@/assets/img/Art/UserInterface/Core/LeftButtonNormal.png');

            &:hover {
                background-image: url('~@/assets/img/Art/UserInterface/Core/LeftButtonRollover.png');
            }

            &:disabled {
                background-image: url('~@/assets/img/Art/UserInterface/Core/LeftButtonDisabled.png');
            }
        }

        &.button-right {
            transform: translate(-12px, 2px);
            background-image: url('~@/assets/img/Art/UserInterface/Core/RightButtonNormal.png');

            &:hover {
                background-image: url('~@/assets/img/Art/UserInterface/Core/RightButtonRollover.png');
            }

            &:disabled {
                background-image: url('~@/assets/img/Art/UserInterface/Core/RightButtonDisabled.png');
            }
        }
    }

    .text-heading {
        z-index: 3;
        padding-top: 14px;
        font-size: 21px;
        margin-bottom: 0;
        padding-right: 1px;
    }

}
</style>
