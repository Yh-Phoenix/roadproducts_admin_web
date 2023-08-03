<template>
    <div class="svg-triangle-container">
        <svg t="1687682349722" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="7356" width="200" height="200"><path d="M34.03264 495.71328s78.51008-53.76 131.41504-25.6 67.40992 52.90496 116.90496 33.28c41.81504-17.92 41.81504-11.95008 55.46496-6.83008s34.13504-4.27008 54.61504-15.36 59.73504-6.23616 90.45504 4.992 56.31488 32.31744 86.18496 32.00512 55.47008-25.04704 81.07008-19.92704 67.40992-7.68 90.44992-17.92 66.56-4.43904 100.70016 9.71776c34.12992 14.16704 61.44 45.74208 115.2 17.5872 27.29984-14.50496 45.23008 6.82496 29.00992 25.6-16.20992 18.76992-75.95008 34.99008-96.43008 26.44992-20.48-8.52992-64.84992-39.51104-91.29984-41.50272-26.46016-2.00704-53.76-2.01728-76.8 3.95264-23.04 5.98016-53.65248 5.26848-70.83008 10.24-14.10048 4.08576-99.65056 26.46016-137.28768 3.42016-37.63712-23.04-72.76544-33.93536-99.93728-23.81312-34.13504 12.71296-62.29504 16.98304-87.04 12.71296-13.55776-2.33984-15.36 19.63008-54.61504 22.19008s-88.74496-20.32128-105.81504-34.90304c-17.07008-14.58176-58.88-9.29792-77.65504 0-18.77504 9.30304-64.84992 20.39296-53.75488-12.02688" fill="#FF5400" p-id="7357"></path></svg></div>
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
            this.drawTriangle(width, height)
        },

        drawTriangle(width, height) {
            // 五角星十个坐标点的比例集合
            const points = [
                [0.5, 0.05],
                [1, 0.95],
                [0, 0.95],
            ]

            const coordinatePoints = points.map(point => width * point[0] + ' ' + height * point[1])
            this.points = coordinatePoints.toString()
        },
    },
}
</script>

<style lang="scss" scoped>
.svg-triangle-container {
    width: 100%;
    height: 100%;

    svg {
        width: 100%;
        height: 100%;
    }

    .v-text {
        position: absolute;
        top: 72%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 50%;
        height: 40%;
    }
}
</style>
