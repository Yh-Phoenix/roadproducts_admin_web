<template>
  <div class="svg-triangle-container">
    <svg t="1687682114850" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="6187" width="200" height="200"><path d="M512 256c-141.38368 0-256 114.61632-256 256s114.61632 256 256 256c141.37856 0 256-114.61632 256-256s-114.62144-256-256-256z m29.73184 74.10176v83.34336h-37.26336V327.86944c2.50368-0.09728 5.00736-0.18944 7.53152-0.18944 10.13248 0 20.04992 0.84992 29.73184 2.42176zM504.46848 456.96h37.26336v46.79168h-37.26336V456.96zM327.68 512c0-81.67424 53.14048-150.90176 126.72-175.08864v76.53376H394.67008c-19.63008 0-21.33504 17.92-21.33504 17.92l0.85504 25.59488H454.4v46.79168h-92.16v46.22848h92.16c-5.14048 40.69376-49.32608 74.2912-74.5984 90.39872C347.56608 607.19104 327.68 561.93024 327.68 512z m184.32 184.32a183.3984 183.3984 0 0 1-101.03808-30.18752l6.75328-4.37248c76.16-48.00512 86.75328-111.78496 86.75328-111.78496h37.26336v111.78496h49.20832v-111.78496h70.81984v-46.22336h-70.81984V456.96h62.28992v-43.51488h-62.28992V345.41568C653.2352 374.9888 696.32 438.45632 696.32 512c0 101.79584-82.52416 184.32-184.32 184.32z" fill="#FF5400" p-id="6188"></path></svg> </div>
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
