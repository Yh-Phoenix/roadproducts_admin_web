<template>
  <bm-overlay ref="customOverlay" pane="labelPane" :class="{ sample: true }" @draw="draw">
    <div class="overlay_xx">
      <div style="text-align:left;padding:0 12px;height:24px;line-height:24px;background:#FF6000;color:#fff">中队</div>
      <div style="padding:0 12px;text-align:left;margin-top:4px"><i class='el-icon-caret-right'></i>任务类型：路网巡查</div>
      <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>时间：2023-06-30 11:12:30</div>
      <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>速度：57km/h</div>
      <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>实时里程：57km</div>
      <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>位置：</div>
      <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>流程节点：巡查中</div>
      <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>巡查人员：何必问，张大军</div>
      <div style="padding:0 12px 4px;text-align:left;"><i class='el-icon-caret-right' @click="handleItem"></i>巡查开始时间：2023-06-30 11:12:30</div>
    </div>
  </bm-overlay>
</template>

<script>
export default {
  props: ['position'],
  watch: {
    position: {
      handler() {
        this.$refs.customOverlay.reload()
      },
      deep: true
    }
  },
  methods: {
    draw({ el, BMap, map }) {
      const { lng, lat } = this.position
      const pixel = map.pointToOverlayPixel(new BMap.Point(lng, lat))
      el.style.left = pixel.x - 60 + 'px'
      el.style.top = pixel.y - 20 + 'px'
    },
    handleItem(){
      console.log(111)
    }
  }
}
</script>

<style lang="scss" scoped>
.sample {
  color: #fff;
  text-align: center;
  position: absolute;
  font-size: 14px;
  z-index: 9999;

  .overlay_xx {
    width: 300px;
    background-color: #FFFFFF;
    color: #000;
    border: 2px solid #FF6000
  }
}
</style>