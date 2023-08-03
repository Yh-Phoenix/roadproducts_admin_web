<template>
  <div class="svg-triangle-container">
    <svg t="1687682172999" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="6772" width="200" height="200"><path d="M961.4592 299.15136H190.05952s-4.7872-0.2816-12.49792 0h-2.42688c-0.73216 0-1.42848 0.10752-2.12992 0.21504-20.33664 1.17248-54.77376 6.15936-80.22528 25.39008-38.4 29.01504-43.52 75.09504-44.37504 98.13504s0 186.88 0 186.88-8.10496 96.86016 84.48 115.2c11.74016-0.512 28.33408-0.4096 39.79776-0.24576 0.79872 0.13312 1.60768 0.24576 2.45248 0.24576h786.3296a14.52544 14.52544 0 0 0 14.52032-14.5152V313.66656a14.52544 14.52544 0 0 0-14.52544-14.5152zM140.77952 693.82144s-15.04256 1.92-27.52-8.32c-16.36864-13.42976-32.93184-38.6816-35.2-74.24-2.2016-34.48832 0-200.32 0-200.32s5.33504-36.69504 22.4-53.12c10.76736-10.35264 22.40512-18.45248 33.7664-22.144 8.47872-2.75456 19.38432-3.78368 26.3936-4.1728v362.32704l-19.84-0.01024z m804.28032-7.06048c0 3.70176-3.00032 6.71232-6.71232 6.71232H198.23616c-3.70176 0-6.7072-3.01056-6.7072-6.71232V337.36192a6.7072 6.7072 0 0 1 6.7072-6.71232h740.12672c3.70176 0 6.71232 3.00544 6.71232 6.71232v349.39904h-0.01536z" fill="#FF5400" p-id="6773"></path></svg></div>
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
