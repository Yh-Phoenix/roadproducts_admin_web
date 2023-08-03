<template>
    <div class="svg-star-container">
        <svg t="1687682489409" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="8527" width="200" height="200"><path d="M792.62208 240.85504a36.48512 36.48512 0 0 0-51.15904 6.66112l-141.30688 183.59296a36.352 36.352 0 0 0-7.54176 22.4H447.12448a36.28544 36.28544 0 0 0-7.53664-22.4L298.29632 247.51104a36.48 36.48 0 1 0-57.82528 44.49792l124.28288 161.49504H217.15456v48.64s208.64 233.6 240 270.08c45.44 41.6 96 0 96 0l241.28-270.08v-48.64h-119.4496l124.28288-161.49504a36.47488 36.47488 0 0 0-6.64576-51.15392z m-285.87008 469.15584L336.72704 534.2208h338.13504l-168.11008 175.79008z" fill="#FF5400" p-id="8528"></path></svg></div>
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
