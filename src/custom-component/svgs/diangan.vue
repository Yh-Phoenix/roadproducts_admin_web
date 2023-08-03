<template>
    <div class="svg-triangle-container">
        <svg t="1687675400798" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5603" width="200" height="200"><path d="M974.50496 374.61504a26.45504 26.45504 0 0 0-26.45504 26.45504v106.74176h-32.43008V437.07904c0-10.88512-11.84256-19.72224-26.44992-19.72224s-26.45504 8.832-26.45504 19.72224v70.72768H485.7344c-10.01984-30.37184-38.57408-52.31104-72.2944-52.31104S351.16544 477.44 341.1456 507.81184H226.13504V423.424c0-10.88512-11.84256-19.72736-26.45504-19.72736s-26.45504 8.83712-26.45504 19.72736v84.38272H140.8V387.41504a26.45504 26.45504 0 1 0-52.91008 0v120.3968H31.72352c-4.79744 0-8.68352 10.6752-8.68352 23.85408s3.88608 23.8592 8.68352 23.8592h56.17152v67.40992a26.45504 26.45504 0 1 0 52.91008 0V555.52h32.42496v43.42784c0 10.89024 11.84256 19.72224 26.45504 19.72224s26.45504-8.832 26.45504-19.72224V555.52H341.1456c10.01984 30.3616 38.57408 52.3008 72.2944 52.3008s62.27456-21.9392 72.2944-52.3008h376.98048v57.07776c0 10.89024 11.84256 19.72224 26.45504 19.72224s26.44992-8.832 26.44992-19.72224V555.52h32.43008v81.07008c0 14.61248 11.84256 26.44992 26.45504 26.44992s26.45504-11.84256 26.45504-26.44992v-235.52a26.44992 26.44992 0 0 0-26.45504-26.45504zM413.44 565.79072a34.10944 34.10944 0 0 1-31.93344-22.15936 58.0096 58.0096 0 0 0 1.21344-11.97056c0-4.3776-0.4608-8.43776-1.21344-11.96032a34.10944 34.10944 0 0 1 66.06336 11.96544 34.12992 34.12992 0 0 1-34.12992 34.1248z" fill="#FF5400" p-id="5604"></path></svg>    </div>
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
