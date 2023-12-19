<template>
    <div class="svg-triangle-container">
        <svg t="1702889902900" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5919" width="128" height="128"><path d="M368 512a144 144 0 1 0 288 0 144 144 0 1 0-288 0z" p-id="5920" fill="#d81e06"></path></svg>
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
  