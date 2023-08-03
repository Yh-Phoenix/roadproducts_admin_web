<template>
  <div class="svg-triangle-container">
    <svg t="1687682101555" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="6040" width="200" height="200"><path d="M770.36032 868.00896V147.83488c0-28.1088-19.54816-27.6992-19.54816-27.6992H347.75552c-28.1088 0-27.0848 29.32736-27.0848 29.32736v122.71104s-37.7088-0.08704-53.77024 1.12128c-16.32768 1.22368-13.04064 22.81472-13.04064 22.81472V493.2608c0 26.0608 13.04064 26.0608 13.04064 26.0608H320.1024s0.32256 304.6912 0 350.32064c-0.256 35.48672 34.78528 34.22208 34.78528 34.22208h389.42208c28.4928-0.00512 26.05056-35.85536 26.05056-35.85536z m-48.06144-16.28672H375.2448V464.33792H321.46944V336.0256h54.9888V179.6096h345.8304l0.01024 672.11264z" fill="#FF5400" p-id="6041"></path><path d="M697.86112 317.69088H402.1248v163.75296h295.73632V317.69088z m-52.54656 107.54048H454.67648V373.90848h190.63808v51.32288z" fill="#FF5400" p-id="6042"></path></svg></div>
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
