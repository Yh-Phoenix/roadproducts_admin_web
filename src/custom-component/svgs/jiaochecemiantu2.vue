<template>
    <div class="svg-star-container">
        <svg t="1711015920607" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="10014" width="16" height="16"><path d="M162.304 625.152h124.928c-9.216 11.264-14.848 26.112-14.848 41.984 0 36.864 30.208 67.072 67.072 67.072 36.864 0 67.072-30.208 67.072-67.072 0-15.36-5.12-30.208-14.848-41.984h244.224c-9.216 11.264-14.848 26.112-14.848 41.984 0 36.864 30.208 67.072 67.072 67.072 36.864 0 67.072-30.208 67.072-67.072 0-15.36-5.12-30.208-14.848-41.984h122.368s12.8 0 15.36-12.8 0-156.16 0-156.16 3.584-20.48-21.504-21.504-188.416 0-188.416 0l-70.656-129.536s-7.68-13.824-29.184-14.336c-21.504-1.024-198.656 0-198.656 0s-15.36-1.536-22.016 14.336c-6.656 16.384-52.224 126.976-52.224 126.976H160.768s-16.384 1.024-16.384 16.896v159.744s-0.512 16.384 17.92 16.384z m526.336 76.8c-19.456 0-35.328-15.872-35.328-35.328 0-19.456 15.872-35.328 35.328-35.328s35.328 15.872 35.328 35.328c0 19.456-15.872 35.328-35.328 35.328z m-384-34.816c0-19.456 15.36-35.328 34.816-35.84 19.456 0 35.328 15.872 35.328 35.328 0 19.456-15.872 35.328-35.328 35.328-18.944 0-34.304-15.36-34.816-34.816z m-128-77.824v-122.88h123.904c19.456 0 24.064-21.504 24.064-21.504l53.76-116.224H568.32s62.976 118.784 70.144 128.512c6.656 10.24 22.016 8.704 22.016 8.704h173.056c12.8 0 13.824 12.8 13.824 12.8V588.8h-670.72v0.512z" fill="#FF5400" p-id="10015"></path></svg></div>
</template>

<script>
import OnEvent from '../common/OnEvent'

export default {
    extends: OnEvent,
    props: {
        propValue: {
            type: String,
            required: true,
            default: '',
        },
        element: {
            type: Object,
            default: () => {},
        },
    },
    data() {
        return {
            points: '',
        }
    },
    watch: {
        'element.style.width': function () {
            this.draw()
        },
        'element.style.height': function () {
            this.draw()
        },
    },
    mounted() {
        this.draw()
    },
    methods: {
        draw() {
            const { width, height } = this.element.style
            this.drawPolygon(width, height)
        },

        drawPolygon(width, height) {
            // 五角星十个坐标点的比例集合
            const points = [
                [0.5, 0],
                [0.625, 0.375],
                [1, 0.375],
                [0.75, 0.625],
                [0.875, 1],
                [0.5, 0.75],
                [0.125, 1],
                [0.25, 0.625],
                [0, 0.375],
                [0.375, 0.375],
            ]

            const coordinatePoints = points.map(point => width * point[0] + ' ' + height * point[1])
            this.points = coordinatePoints.toString()
        },
    },
}
</script>

<style lang="scss" scoped>
.svg-star-container {
    width: 100%;
    height: 100%;

    svg {
        width: 100%;
        height: 100%;
    }

    .v-text {
        position: absolute;
        top: 58%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 50%;
        height: 40%;
    }
}
</style>
