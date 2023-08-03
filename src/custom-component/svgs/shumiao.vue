<template>
  <div class="svg-triangle-container">
    <svg t="1687682717772" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="9114" width="200" height="200"><path d="M549.8112 231.58272s-12.8-10.24-33.28-10.24-33.28512 10.24-33.28512 10.24L235.776 505.43616c-11.95008 34.9184 28.2112 50.42688 28.2112 50.42688s118.55872 27.29984 147.56864 39.24992c14.11584 5.82656 33.10592 11.60704 54.36416 13.2864v179.75296a14.52032 14.52032 0 0 0 14.51008 14.51008h49.4848a14.53056 14.53056 0 0 0 14.5152-14.51008v-197.3504c116.15232-75.53024 246.016-67.36896 246.016-67.36896v-42.67008l-240.63488-249.18016z m-16.04608 273.39776c-26.45504 14.51008-46.93504 26.44992-87.46496 23.88992s-79.78496-42.66496-79.78496-42.66496l159.57504-171.52 117.76 136.53504c-0.00512 0-83.63008 39.24992-110.08512 53.76z" fill="#FF5400" p-id="9115"></path></svg></div>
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
