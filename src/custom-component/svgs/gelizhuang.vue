<template>
    <div class="svg-star-container">
        <svg t="1687681925866" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="15083" width="200" height="200"><path d="M304.21504 517.9648v-11.9296A14.52032 14.52032 0 0 0 289.69984 491.52H66.14016a14.52032 14.52032 0 0 0-14.5152 14.5152v11.9296A14.52032 14.52032 0 0 0 66.14016 532.48h223.55968a14.52032 14.52032 0 0 0 14.5152-14.5152zM957.52192 491.52H728.6784c-8.21248 0-14.85312 6.5024-14.85312 14.5152v11.9296c0 8.0128 6.65088 14.5152 14.85312 14.5152h228.8384c8.21248 0 14.848-6.5024 14.848-14.5152v-11.9296c0.01024-8.0128-6.64064-14.5152-14.84288-14.5152zM406.62016 506.0352v11.9296c0 8.0128 6.65088 14.5152 14.85312 14.5152h162.2784c8.21248 0 14.85824-6.5024 14.85824-14.5152v-11.9296c0-8.0128-6.65088-14.5152-14.85824-14.5152H421.47328c-8.20224 0-14.85312 6.5024-14.85312 14.5152z" fill="#FF5400" p-id="15084"></path><path d="M374.11328 512.01024l57.48224-57.49248a10.56768 10.56768 0 0 0-14.93504-14.94016L359.20384 497.0496 301.8496 439.49056a10.55744 10.55744 0 1 0-14.96064 14.90432L344.2688 511.98464l-57.47712 57.49248a10.56768 10.56768 0 0 0 14.92992 14.94016l57.45664-57.47712 57.35424 57.55904a10.55744 10.55744 0 1 0 14.96576-14.90432l-57.38496-57.58464zM670.42816 512.01024l57.48736-57.49248a10.56768 10.56768 0 0 0-14.93504-14.94016L655.52384 497.0496 598.1696 439.49056a10.5472 10.5472 0 0 0-14.92992-0.03072 10.5472 10.5472 0 0 0-0.03072 14.93504l57.37984 57.58976-57.48224 57.49248a10.56256 10.56256 0 1 0 14.94016 14.94016l57.45152-57.47712 57.34912 57.55904a10.55744 10.55744 0 1 0 14.97088-14.90432l-57.39008-57.58464z" fill="#FF5400" p-id="15085"></path></svg>    </div>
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
