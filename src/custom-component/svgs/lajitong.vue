<template>
    <div class="svg-star-container">
        <svg t="1687682256547" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="6918" width="200" height="200"><path d="M730.79808 248.81664c-11.20256-17.49504-50.54976-119.41376-195.70176-128.67584-209.48992 0-241.90976 128.67584-241.90976 128.67584l94.70464 243.968h87.7312v389.46304c0 11.9296 15.04768 21.61152 33.62816 21.61152 18.57536 0 33.63328-9.68192 33.63328-21.61152V492.78976h92.06784c0.01024 0 88.54016-212.06016 95.8464-243.97312z m-311.9616 184.91904L355.01568 255.6416s56.10496-77.17376 161.6128-72.05888c88.01792-5.11488 140.00128 43.2384 156.48256 66.91328-7.19872 26.76736-68.97664 183.2448-68.97664 183.2448l-185.29792-0.00512z" fill="#FF5400" p-id="6919"></path></svg></div>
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
