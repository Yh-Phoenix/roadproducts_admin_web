<template>
    <div class="svg-triangle-container">
        <svg t="1711015647156" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="9819" width="16" height="16"><path d="M37.376 592.896s-1.024 27.136 15.36 27.136h176.64c-6.656 10.752-10.752 23.04-10.752 36.864 0 37.376 30.208 67.584 67.584 67.584s67.584-30.208 67.584-67.584c0-12.8-3.584-25.6-10.752-36.864h342.016c-6.656 10.752-10.752 23.04-10.752 36.864 0 37.376 30.208 67.584 67.584 67.584s67.584-30.208 67.584-67.584c0-12.8-3.584-25.6-10.752-36.864h163.84s26.624-8.704 26.624-27.136V502.784s-2.56-28.16-15.36-34.816c-12.8-6.656-299.52-157.184-299.52-157.184s-24.576-11.264-40.96-11.264H428.032s-23.04 0-23.04 17.92v107.52s0 9.216-11.264 9.216h-327.68s-29.696-2.56-29.184 21.504c1.024 24.064 0.512 137.216 0.512 137.216z m668.16 64.512c0-19.456 15.36-35.328 34.816-35.328h1.024c19.456 0 34.816 15.872 34.304 35.328 0 19.456-15.872 34.816-35.328 34.304-18.944 0-34.304-15.36-34.816-34.304z m-454.656 0c0-19.456 15.36-35.328 34.816-35.328h1.024c19.456 0 34.816 15.872 34.304 35.328 0 19.456-15.872 34.816-35.328 34.304-19.456 0-34.816-15.36-34.816-34.304z m-165.888-69.632c-17.92 0-15.36-12.8-15.36-12.8s-1.024-82.944 0-95.744 13.824-14.336 13.824-14.336H414.72c21.504 0 21.504-24.064 21.504-24.064V347.136c0-11.776 13.824-11.776 13.824-11.776h171.52c13.824 0 24.576 6.144 24.576 6.144s290.304 149.504 295.936 152.064c6.144 2.56 13.824 18.432 13.824 18.432v59.392c0 14.336-14.336 16.896-14.336 16.896H84.992v-0.512z" p-id="9820" fill="#ff5400"></path></svg>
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
}</style>
