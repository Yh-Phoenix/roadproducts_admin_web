<template>
    <div class="svg-star-container">
        <svg t="1687675279373" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5310" width="200" height="200"><path d="M944.2048 392.96H79.79008a14.5152 14.5152 0 0 0-14.51008 14.51008v209.0496a14.5152 14.5152 0 0 0 14.51008 14.52032h864.41472a14.52032 14.52032 0 0 0 14.5152-14.52032v-209.0496a14.52032 14.52032 0 0 0-14.5152-14.51008z m-252.11392 196.68992l110.70464-155.30496h54.8864l-110.70976 155.30496h-54.88128z m-105.71264 0l110.70976-155.30496h54.88128l-110.70976 155.30496h-54.88128z m-105.7024 0l110.70976-155.30496h54.8864l-110.70976 155.30496h-54.8864z m-105.7024 0l110.70464-155.30496h54.8864l-110.70976 155.30496H374.97344z m-105.70752 0l110.70464-155.30496h54.8864L324.1472 589.64992H269.26592z m-105.70752 0l110.70464-155.30496h54.88128l-110.70464 155.30496H163.5584zM107.73504 441.60512c0-4.00896 3.6608-7.26016 8.17664-7.26016h107.53024l-110.36672 154.82368c-3.10784-1.024-5.33504-3.6608-5.33504-6.76864l-0.00512-140.79488z m808.52992 140.79488c0 3.99872-3.6608 7.24992-8.18688 7.24992h-110.28992l110.67904-155.26912c4.34176 0.18432 7.78752 3.33312 7.78752 7.22432l0.01024 140.79488z" fill="#FF5400" p-id="5311"></path></svg>    </div>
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
