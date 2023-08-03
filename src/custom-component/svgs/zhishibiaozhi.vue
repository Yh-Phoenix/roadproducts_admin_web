<template>
    <div class="svg-star-container">
        <svg t="1687682821292" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="9552" width="200" height="200"><path d="M750.718529 304.779662c0-131.83094-106.887589-238.712702-238.706876-238.712702-131.83094 0-238.724355 106.881763-238.724355 238.712702 0 118.418281 86.267519 216.653481 199.366183 235.420716v378.380317a39.352345 39.352345 0 1 0 78.687211 0V540.200378c113.092837-18.773061 199.377836-116.996609 199.377837-235.420716z m-238.712702 167.01732c-92.23388 0-167.005667-74.771787-167.005668-167.011494 0-92.23388 74.771787-167.011494 167.005668-167.011493 92.25136 0 167.011494 74.771787 167.011493 167.011493s-74.771787 167.011494-167.011493 167.011494z" fill="#FF5400" p-id="9553"></path></svg></div>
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
