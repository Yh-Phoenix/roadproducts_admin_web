<template>
  <div class="svg-triangle-container">
    <svg t="1687682005549" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5310" width="200" height="200"><path d="M960.8448 299.08992H63.15008A14.5152 14.5152 0 0 0 48.64 313.60512v396.78464a14.5152 14.5152 0 0 0 14.51008 14.52032h897.69472a14.52032 14.52032 0 0 0 14.5152-14.52032V313.60512a14.52032 14.52032 0 0 0-14.5152-14.5152zM75.73504 437.86752l196.48-95.50336v340.95104l-193.53088-103.95136a7.08096 7.08096 0 0 0-2.95424-0.83456l0.00512-140.66176z m6.83008-107.09504h149.07904L75.73504 406.55872V336.95232c0-3.40992 3.05664-6.17984 6.83008-6.17984z m-6.83008 356.27008V609.7408l155.40224 83.4816H82.56512c-3.77344 0-6.83008-2.7648-6.83008-6.17984z m872.53504 0c0 3.42016-3.06176 6.17984-6.83008 6.17984H300.37504V330.77248h641.06496c3.76832 0 6.83008 2.76992 6.83008 6.17984v350.09024z" fill="#FF5400" p-id="5311"></path></svg> </div>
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
