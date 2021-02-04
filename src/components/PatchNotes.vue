<template>
    <transition name="fade">
        <div class="patch-notes-container" @click.stop="">
            <button class="control-button button-left" :disabled="index <= 0" @click="index--"></button>
            <div class="patch-notes-image-container">
                <h4 class="text-heading">Patch Notes</h4>
                <img :src="require(`../assets/img/patchnotes/${this.patches[index]}`)">
            </div>
            <button class="control-button button-right" :disabled="index >= this.patches.length - 1" @click="index++"></button>
            <img class="patch-notes-overlay" :src="require(`../assets/img/Art/UserInterface/Core/PatchNotesViewerTopOverlay2.png`)">
        </div>
    </transition>
</template>
<script>
    export default {
        name: 'PatchNotes',
        data() {
            return {
                index: 0,
                patches: [
                    'Patch23-5.webp',
                    'Patch23-4.webp',
                    'Patch23-3.webp',
                    'Patch23-2.webp',
                    'Patch23-1.webp',
                    'Patch22-2.webp',
                    'Patch22-1.webp',
                    'Patch21.webp',
                    'Patch20.webp',
                    'Patch19.png',
                    'Patch18-2.png','Patch18-1.png',
                    'Patch17-2.png','Patch17-1.png',
                    'Patch16-2.png','Patch16-1.png',
                    'Patch15.png',
                    'Patch14-3.png','Patch14-2.png','Patch14-1.png',
                    'Patch13.png',
                    'Patch12.png',
                    'Patch11-2.png','Patch11-1.png',
                    'Patch10-2.png','Patch10-1.png',
                    'Patch9-2.png','Patch9-1.png',
                    'Patch8-2.png','Patch8-1.png',
                    'Patch7.1.png','Patch7.png',
                    'Patch6.2.png','Patch6.1.png',
                    'Patch6.png','Patch5.2.png',
                    'Patch5.1.png','Patch5.png',
                    'Patch4.png',
                    'Patch3.2-20170717.png','Patch3.1-20170712.png','Patch3-20170710.png',
                    'Patch2-20170705-2.png',
                    'Patch1-20170701.png'
                ]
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
        left: 0;
        top: 0;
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
