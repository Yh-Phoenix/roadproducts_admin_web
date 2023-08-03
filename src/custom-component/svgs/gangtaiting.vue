<template>
    <div class="svg-star-container">
        <svg t="1687675424739" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5749" width="200" height="200"><path d="M512 258.56c-139.97056 0-253.44 113.46432-253.44 253.44 0 139.97056 113.46944 253.44 253.44 253.44s253.44-113.46944 253.44-253.44c0-139.97568-113.46944-253.44-253.44-253.44z m0 435.2c-100.3776 0-181.76-81.3824-181.76-181.76 0-100.38272 81.3824-181.76 181.76-181.76s181.76 81.37728 181.76 181.76c0 100.3776-81.3824 181.76-181.76 181.76z" fill="#FF5400" p-id="5750"></path><path d="M512 364.37504c-81.536 0-147.62496 66.08896-147.62496 147.62496S430.464 659.62496 512 659.62496s147.62496-66.08896 147.62496-147.62496S593.536 364.37504 512 364.37504z m0 223.49312c-41.9072 0-75.8784-33.9712-75.8784-75.86304 0-41.92256 33.9712-75.8784 75.8784-75.8784 41.91232 0 75.8784 33.96096 75.8784 75.8784 0 41.91744-33.96608 75.86304-75.8784 75.86304z" fill="#FF5400" p-id="5751"></path></svg>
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
            default: () => { },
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
}</style>
