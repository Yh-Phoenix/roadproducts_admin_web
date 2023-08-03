<template>
    <div class="svg-star-container">
        <svg t="1687682420918" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="8089" width="200" height="200"><path d="M748.3904 861.85472l-186.34752-162.82624c-5.22752-4.5824-16.53248-13.93152-27.3408-20.37248v-115.75808l178.06336 155.58144a23.9616 23.9616 0 1 0 31.53408-36.08064l-186.3424-162.816a22.91712 22.91712 0 0 0-4.13696-2.88256c95.21664-15.11936 168.00256-97.55648 168.00256-197.02272 0-110.19264-89.32864-199.5264-199.53152-199.5264-110.19776 0-199.53152 89.33376-199.53152 199.5264 0 94.35136 65.5104 173.35296 153.51808 194.13504-5.12 0.3072-10.17344 2.1504-14.33088 5.77024l-186.35776 162.816a23.9616 23.9616 0 1 0 31.5392 36.08064l180.98176-158.12096v122.77248a162.75968 162.75968 0 0 0-22.08256 15.89248L279.68512 861.8496a23.9616 23.9616 0 1 0 31.5392 36.07552l186.34752-162.81088a45.1072 45.1072 0 0 0 2.048-1.93024h28.84608c0.6656 0.68608 1.33632 1.33632 2.01728 1.93024l186.34752 162.81088a23.97184 23.97184 0 0 0 33.81248-2.26304 23.92576 23.92576 0 0 0-2.2528-33.80736zM372.1984 319.6672c0-82.89792 67.20512-150.10816 150.10304-150.10816 82.89792 0 150.10304 67.2 150.10304 150.10816s-67.20512 150.10816-150.10304 150.10816c-82.8928 0-150.10304-67.21024-150.10304-150.10816z" fill="#FF5400" p-id="8090"></path></svg>
    </div>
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
