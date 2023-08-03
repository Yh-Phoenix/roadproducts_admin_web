<template>
    <div class="svg-triangle-container">
        <svg t="1687682702713" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="8967" width="200" height="200"><path d="M783.32928 349.87008H240.67584c-40.07936 0-72.57088 32.49152-72.57088 72.56576v179.13344c0 40.06912 32.49152 72.56064 72.57088 72.56064h542.65344c40.06912 0 72.56576-32.49152 72.56576-72.56064V422.43584c0-40.07424-32.49664-72.56576-72.56576-72.56576zM819.2 572.34432c0 33.36192-25.98912 60.40064-58.05056 60.40064H262.85568c-32.06656 0-58.05568-27.03872-58.05568-60.40064V451.6608c0-33.36704 25.98912-60.40576 58.05568-60.40576h498.29376c32.06144 0 58.05056 27.03872 58.05056 60.40576v120.68352z" fill="#FF5400" p-id="8968"></path><path d="M766.70464 412.16H257.29024a29.02528 29.02528 0 0 0-29.02528 29.02528v141.62944a29.02528 29.02528 0 0 0 29.02528 29.02528h509.4144a29.0304 29.0304 0 0 0 29.0304-29.02528V441.18528a29.0304 29.0304 0 0 0-29.0304-29.02528z m-10.87488 153.01632c0 5.03296-5.59104 9.11872-12.48256 9.11872H280.64256c-6.8864 0-12.47232-4.08576-12.47232-9.11872V457.97376c0-5.03296 5.58592-9.11872 12.47232-9.11872h462.70976c6.90176 0 12.48256 4.08576 12.48256 9.11872l-0.00512 107.20256z" fill="#FF5400" p-id="8969"></path></svg></div>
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
