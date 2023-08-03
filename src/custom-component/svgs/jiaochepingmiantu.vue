<template>
    <div class="svg-triangle-container">
        <svg t="1687682088027" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5894" width="200" height="200"><path d="M860.78976 299.08992H163.2a14.5152 14.5152 0 0 0-14.51008 14.5152v396.78464a14.5152 14.5152 0 0 0 14.51008 14.52032h697.58976a14.52032 14.52032 0 0 0 14.52032-14.52032V313.60512a14.52032 14.52032 0 0 0-14.52032-14.5152zM175.78496 423.7824l103.04-81.02912v337.14176l-103.04-80.98304V423.7824z m131.2-93.00992h405.76v362.44992h-405.76V330.77248z m433.92512 12.89728l107.31008 84.56192v168.33536l-107.31008 84.36736V343.66976z m107.31008-6.71744v55.4496l-78.19776-61.62944h71.36768c3.76832 0 6.83008 2.76992 6.83008 6.17984zM182.61504 330.77248H248.5248L175.78496 387.968V336.9472c0-3.4048 3.06176-6.17472 6.83008-6.17472z m-6.83008 356.27008v-52.33664l74.43968 58.51648H182.61504c-3.76832 0-6.83008-2.7648-6.83008-6.17984z m665.60512 6.17984h-70.56896l77.39904-60.83072v54.65088c0 3.41504-3.06176 6.17984-6.83008 6.17984z" fill="#FF5400" p-id="5895"></path></svg>  </div>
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
