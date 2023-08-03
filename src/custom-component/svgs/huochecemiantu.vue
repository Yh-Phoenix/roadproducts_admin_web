<template>
  <div class="svg-triangle-container">
    <svg t="1687681992433" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5164" width="200" height="200"><path d="M986.86976 593.07008s-0.85504-113.48992 0-137.38496-29.01504-21.33504-29.01504-21.33504h-327.68c-11.09504 0-11.09504-9.38496-11.09504-9.38496v-107.52c0-17.92-23.04-17.92-23.04-17.92H392.94976c-16.20992 0-40.96 11.09504-40.96 11.09504s-286.72 150.18496-299.52 157.00992-15.36 34.99008-15.36 34.99008v90.44992c0 18.76992 26.45504 27.31008 26.45504 27.31008h163.64544a67.03104 67.03104 0 0 0-10.90048 36.67968c0 37.22752 30.1824 67.41504 67.41504 67.41504s67.40992-30.18752 67.40992-67.41504c0-13.5424-4.02944-26.12224-10.90048-36.67968h341.79584a67.03104 67.03104 0 0 0-10.90048 36.67968c0 37.22752 30.1824 67.41504 67.40992 67.41504s67.40992-30.18752 67.40992-67.41504c0-13.5424-4.02944-26.12224-10.90048-36.67968h176.4608c16.21504 0 15.36-27.31008 15.36-27.31008zM283.7248 692.0448a34.99008 34.99008 0 1 1 0.00512-69.97504 34.99008 34.99008 0 0 1-0.00512 69.97504z m454.81472 0a34.99008 34.99008 0 1 1 0.00512-69.97504 34.99008 34.99008 0 0 1-0.00512 69.97504z m200.54016-104.09472H83.18976s-14.50496-2.24256-14.50496-16.74752V511.56992s7.68-15.76448 13.65504-18.32448S378.4448 341.3504 378.4448 341.3504s11.09504-5.97504 24.74496-5.97504h171.52s13.64992-0.00512 13.64992 11.94496V441.1904s0 23.88992 21.33504 23.88992h331.09504s12.79488 1.71008 13.64992 14.51008 0 95.56992 0 95.56992 2.56 12.78976-15.36 12.78976z" fill="#FF5400" p-id="5165"></path></svg> </div>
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
