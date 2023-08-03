<template>
    <div class="svg-star-container">
        <svg t="1687682051187" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5602" width="200" height="200"><path d="M978.56 486.82496h-198.38976v-39.12704a2.89792 2.89792 0 0 0-2.89792-2.89792h-184.91904a2.88768 2.88768 0 0 0-2.88256 2.89792v39.12704h-128v-39.12704a2.89792 2.89792 0 0 0-2.89792-2.89792h-184.9344a2.89792 2.89792 0 0 0-2.89792 2.89792v39.12704H45.45024c-14.49472 0-26.24512 11.26912-26.24512 25.17504s11.7504 25.17504 26.24512 25.17504h225.27488v39.12704c0 1.60256 1.30048 2.89792 2.89792 2.89792H458.5472a2.89792 2.89792 0 0 0 2.89792-2.89792v-39.12704h128v39.12704c0 1.60256 1.30048 2.89792 2.8928 2.89792h184.91904a2.88768 2.88768 0 0 0 2.88768-2.89792v-39.12704h198.4c14.4896 0 26.24-11.26912 26.24-25.17504s-11.7248-25.17504-26.22464-25.17504zM415.03232 539.52H317.14304a2.89792 2.89792 0 0 1-2.89792-2.89792v-49.23904c0-1.60256 1.30048-2.8928 2.89792-2.8928H415.0272c1.60256 0 2.89792 1.30048 2.89792 2.8928l0.00512 49.23904a2.90304 2.90304 0 0 1-2.89792 2.89792z m321.61792-2.89792a2.89792 2.89792 0 0 1-2.89792 2.89792h-97.87904a2.88768 2.88768 0 0 1-2.88256-2.89792v-49.23904c0-1.60256 1.30048-2.8928 2.88256-2.8928h97.87904c1.60256 0 2.89792 1.30048 2.89792 2.8928v49.23904z" fill="#FF5400" p-id="5603"></path></svg> </div>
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
