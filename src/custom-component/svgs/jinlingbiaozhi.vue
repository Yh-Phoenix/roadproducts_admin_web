<template>
  <div class="svg-triangle-container">
    <svg t="1687682140323" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="6479" width="200" height="200"><path d="M511.99488 120.1408c-115.85024 0-209.7664 93.91104-209.7664 209.7664 0 104.06912 75.80672 190.38208 175.19104 206.86848v332.51328a34.57536 34.57536 0 0 0 34.58048 34.57024 34.57024 34.57024 0 0 0 34.57536-34.57024v-332.51328c99.38432-16.49152 175.19616-102.79936 175.19616-206.86848-0.01024-115.85536-93.93152-209.7664-209.77664-209.7664z m146.7648 209.7664c0 24.95488-6.25152 48.45568-17.23904 69.02784L427.4432 209.98656a146.03264 146.03264 0 0 1 84.54656-26.83392c81.06496-0.00512 146.76992 65.69984 146.76992 146.75456zM511.98976 476.66176c-81.04448 0-146.74944-65.71008-146.74944-146.75456 0-23.8592 5.72928-46.37696 15.84128-66.28864l212.9664 187.99616a146.16576 146.16576 0 0 1-82.05824 25.04704z" fill="#FF5400" p-id="6480"></path></svg> </div>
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
