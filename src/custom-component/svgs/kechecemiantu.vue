<template>
    <div class="svg-triangle-container">
        <svg t="1687682159589" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="6625" width="200" height="200"><path d="M971.48416 502.84544v-184.32c0-26.45504-12.8-23.04-12.8-23.04s-865.28 0.85504-886.61504 0-18.77504 23.04-18.77504 23.04-1.70496 263.68-0.09728 285.01504 18.01728 20.48 18.01728 20.48l164.78208-0.82432a66.72896 66.72896 0 0 0-12.1088 38.3744c0 37.04832 30.03904 67.09248 67.09248 67.09248 37.04832 0 67.09248-30.03392 67.09248-67.09248 0-14.53056-4.66944-27.93984-12.51328-38.93248l340.12672-1.69984a66.60608 66.60608 0 0 0-13.78304 40.63232c0 37.04832 30.03904 67.09248 67.09248 67.09248 37.03808 0 67.09248-30.0288 67.09248-67.09248 0-21.74464-10.38848-41.02144-26.42944-53.26848 52.91008-23.7312 164.99712-74.0096 177.3312-79.85664 15.34464-7.68 14.49472-25.6 14.49472-25.6zM290.97984 697.29792a35.7376 35.7376 0 1 1 0.00512-71.47008 35.7376 35.7376 0 0 1-0.00512 71.47008z m448.00512 0a35.7376 35.7376 0 1 1 0.00512-71.47008 35.7376 35.7376 0 0 1-0.00512 71.47008z m198.83008-204.69248l-198.82496 93.87008H86.18496v-253.44h851.63008v159.56992z" fill="#FF5400" p-id="6626"></path><path d="M159.36 572.0064h66.97984a14.52544 14.52544 0 0 0 14.51008-14.5152V361.8816a14.52544 14.52544 0 0 0-14.51008-14.5152H159.36a14.52032 14.52032 0 0 0-14.51008 14.5152v195.6096a14.52032 14.52032 0 0 0 14.51008 14.5152z m16.96256-187.7504c0-2.87744 1.12128-5.21728 2.49344-5.21728h28.05248c1.38752 0 2.49344 2.33984 2.49344 5.21728v150.86592c0 2.88256-1.11616 5.21728-2.49344 5.21728h-28.05248c-1.38752 0-2.49344-2.33472-2.49344-5.21728V384.256z" fill="#FF5400" p-id="6627"></path></svg> </div>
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
