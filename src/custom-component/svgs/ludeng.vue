<template>
  <div class="svg-triangle-container">
    <svg t="1687682278549" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="7064" width="200" height="200"><path d="M850.42176 254.03392h0.0512s-0.29696-0.24064-0.71168-0.60416a75.008 75.008 0 0 0-6.4256-5.41696c-28.4672-24.0128-133.36064-112.5632-139.43296-118.03648-7.02976-6.32832-18.2784-9.83552-18.2784-9.83552H361.23648c-12.65152 0-31.63136 15.81056-31.63136 15.81056l-139.4176 105.78432h0.02048c-24.37632 13.4656-40.88832 39.41376-40.88832 69.22752 0 43.6736 35.39968 79.07328 79.06816 79.07328S307.456 354.63168 307.456 310.9632c0-25.58976-12.20608-48.26624-31.0528-62.72C296.09472 233.24672 347.7504 193.7408 354.54976 187.0848c8.43776-8.25344 18.27328-6.5024 18.27328-6.5024s49.55648-0.13312 107.89888-0.21504v695.13728c0 15.6672 13.99808 28.35968 31.27296 28.35968s31.2832-12.69248 31.2832-28.35968V180.28544c60.61056-0.0512 115.59936-0.01024 121.94816 0.29184 14.76096 0.70144 21.79072 11.24352 21.79072 11.24352l63.28832 54.38464c-20.39808 14.30016-33.7664 37.95456-33.7664 64.75264 0 43.6736 35.39456 79.07328 79.07328 79.07328 43.66848 0 79.06304-35.4048 79.06304-79.07328 0.03072-22.3744-9.30304-42.53696-24.25344-56.92416zM228.3776 345.75872a34.79552 34.79552 0 1 1 0-69.59616 34.79552 34.79552 0 0 1 0 69.59616z m567.24992 0a34.7904 34.7904 0 0 1-34.80064-34.79552 34.78528 34.78528 0 0 1 34.80064-34.7904 34.78528 34.78528 0 0 1 34.78016 34.7904 34.78016 34.78016 0 0 1-34.78016 34.79552z" fill="#FF5400" p-id="7065"></path></svg></div>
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
