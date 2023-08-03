<template>
    <div class="svg-triangle-container">
        <svg t="1687682436809" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="8235" width="200" height="200"><path d="M748.38528 861.85472l-186.34752-162.83648c-5.23264-4.57216-16.53248-13.93152-27.35104-20.36736v-115.75296l178.06336 155.58656a23.9616 23.9616 0 1 0 31.53408-36.08576l-186.3424-162.81088a22.94272 22.94272 0 0 0-4.13696-2.88768c95.21664-15.11424 168.00256-97.55136 168.00256-197.0176 0-110.19264-89.32352-199.5264-199.52128-199.5264-110.20288 0-199.53152 89.33376-199.53152 199.5264 0 94.35136 65.5104 173.34784 153.51296 194.13504-5.11488 0.3072-10.17344 2.1504-14.32576 5.77024L275.6096 682.3936a23.9616 23.9616 0 0 0-2.27328 33.81248 23.9616 23.9616 0 0 0 33.81248 2.27328l180.97664-158.11584v122.77248a161.8688 161.8688 0 0 0-22.08256 15.89248l-186.34752 162.816a23.9616 23.9616 0 0 0 31.54432 36.07552l186.34752-162.81088c0.64512-0.57344 1.33632-1.21856 2.048-1.93536h28.84096c0.6656 0.6912 1.34656 1.33632 2.02752 1.93536l186.34752 162.81088a23.95136 23.95136 0 1 0 31.53408-36.06528zM372.1984 319.67232c0-82.89792 67.20512-150.10816 150.10304-150.10816V469.77536c-82.89792-0.00512-150.10304-67.20512-150.10304-150.10304z" fill="#FF5400" p-id="8236"></path></svg>    </div>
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
