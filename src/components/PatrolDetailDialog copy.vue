<template>
  <el-dialog
    :visible="visible"
    width="80vw"
    append-to-body
    
    @close="handleClose"
    @open="onOpen"
    title="详细信息"
  >
    <!-- 自定义标题：路段名称 + 队伍 + 路线信息 + 警示图标 -->
    <div  class="pd-header">
      <div class="pd-header__icon">
        <img src="@/assets/icon2.png" alt="">
      </div>
      <div class="pd-header__main">
        <div class="pd-header__title">
          <span class="pd-header__name">{{ info.officeName }}</span>
          <!-- <span class="pd-header__sub">{{ info.teamName }}</span> -->
        </div>
        <div class="pd-header__route">
          <span>路线编号：<span style="color: #333;">{{ info.roadNum }}</span> </span>
          <span>路线名称：<span style="color: #333;">{{ info.roadName }}</span></span>
          <span>巡查方向：<span style="color: #333;">{{ info.directionType }}</span></span>
        </div>
      </div>
    </div>

    <!-- 主体：左侧信息面板 + 右侧地图面板 -->
    <div class="pd-body">
      <!-- 左侧信息面板 -->
      <div class="pd-left">
        <div class="pd-section">
          <div class="pd-section__title">基本信息</div>
          <div class="pd-section__content">
            <div class="pd-row" v-for="item in basicInfo" :key="item.label">
              <span class="pd-row__label">{{ item.label }}：</span>
              <span class="pd-row__value">{{ item.value }}</span>
            </div>
          </div>
        </div>

        <div class="pd-section">
          <div class="pd-section__title">异常描述</div>
          <div class="pd-section__content" v-if="!info||!info.patrolDetail||info.patrolDetail.length==0">无</div>
          <div class="pd-section__content" v-for="(n, idx) in info.patrolDetail" :key="idx">
            <p class="pd-abnormal">{{ n.contentInfo }}</p>
            <div class="pd-imgs">
              <el-image
                v-for="(url, i) in splitImgs(n.url)"
                :key="i"
                class="pd-img"
                :src="url"
                :preview-src-list="splitImgs(n.url)"
                fit="cover"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧地图面板：仅展示巡查轨迹 -->
      <div class="pd-right">
        <div class="pd-section__title pd-map-title">巡查轨迹</div>
        <div class="pd-map" ref="mapContainer" v-loading="mapLoading"></div>
      </div>
    </div>

    <!-- <span slot="footer" class="dialog-footer">
      <el-button @click="handleClose">关 闭</el-button>
    </span> -->
  </el-dialog>
</template>

<script>
import AMapLoader from '@amap/amap-jsapi-loader'
import { gpsList } from "@/api/trajectory/trajectory.js";



// 示例轨迹坐标，接入时由父组件通过 :path 传入真实轨迹覆盖即可
const DEMO_PATH = [
  [112.5238, 37.8158],
  [112.5312, 37.8211],
  [112.5418, 37.8276],
  [112.5526, 37.8339],
  [112.5641, 37.8402],
  [112.5733, 37.8451],
]

// haversine 计算两点间距离（米），用于剔除 GPS 飞点
function distM(a, b) {
  const R = 6371000
  const toRad = d => (d * Math.PI) / 180
  const dLat = toRad(b[1] - a[1])
  const dLng = toRad(b[0] - a[0])
  const lat1 = toRad(a[1])
  const lat2 = toRad(b[1])
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

export default {
  name: 'PatrolDetailDialog',
  props: {
    // 弹窗显隐，可用 :visible.sync 双向绑定
    visible: {
      type: Boolean,
      default: false,
    },
    // 详情数据，缺省时使用图片中的示例值
    data: {
      type: Object,
      default: () => ({}),
    },
    // 轨迹坐标点数组，支持 [lng, lat] 或 { longitude, latitude }
    path: {
      type: Array,
      default: () => DEMO_PATH,
    },
  },
  data() {
    return {
      mapLoading: false,
      // 轨迹坐标点（由 gpsList 接口返回）
      gpsPoints: [],
    }
  },
  computed: {
    info() {
      // patrolDetail 可能为空或非合法 JSON，需安全解析
      let patrolDetail = []
      if (this.data.patrolDetail) {
        try {
          patrolDetail = JSON.parse(this.data.patrolDetail) || []
        } catch (e) {
          patrolDetail = []
        }
      }
      return {
        ...this.data,
        patrolDetail,
      }
    },
    basicInfo() {
      const d = this.data
      return [
        { label: '巡查日期', value: d.createTime || '' },
        { label: '巡查开始时间', value: d.startTime || '' },
        { label: '巡查结束时间', value: d.endTime || '' },
        { label: '起点桩号', value: d.startStake || '' },
        { label: '终点桩号', value: d.endStake || '' },
        { label: '巡查负责人', value: d.fzMan || '' },
        { label: '巡查记录人', value: d.recordMan || '' },
      ]
    },
    normalizedPath() {
      // 字段语义：lngGcj02=经度，latGcj02=纬度；高德坐标顺序为 [经度, 纬度]
      const sorted = (this.gpsPoints || [])
        .filter(p => p && !isNaN(Number(p.lngGcj02)) && !isNaN(Number(p.latGcj02))
          && Number(p.lngGcj02) > 1 && Number(p.latGcj02) > 1)
        .slice()
        .sort((a, b) => {
          const ta = (a && a.patrolTime) || ''
          const tb = (b && b.patrolTime) || ''
          return ta < tb ? -1 : ta > tb ? 1 : 0
        })
        .map(p => [Number(p.lngGcj02), Number(p.latGcj02)])
      const JUMP_M = 2000
      const result = []
      for (const pt of sorted) {
        if (!result.length || distM(result[result.length - 1], pt) <= JUMP_M) {
          result.push(pt)
        }
      }
      return result
    },
  },
  watch: {
    gpsPoints() {
      // 地图已就绪时，轨迹数据变化则重绘
      if (this.mapInstance) this.drawPath()
    },
  },
  beforeDestroy() {
    this.destroyMap()
  },
  methods: {
    // 逗号分隔、图片字符串拆分为数组
    splitImgs(url) {
      if (!url) return []
      return String(url)
        .split(',')
        .map(u => u.trim())
        .filter(Boolean)
    },
    onOpen() {
      // 拉取轨迹数据（参数为当前记录 id）
      this.fetchGps()
      // 弹窗打开后再初始化地图，确保容器已渲染
      this.$nextTick(() => {
        if (!this.mapInstance) {
          this.initMap()
        } else {
          this.drawPath()
        }
      })
    },
    // 请求轨迹列表
    async fetchGps() {
      const id = this.info && this.info.id
      if (!id) {
        this.gpsPoints = []
        return
      }
      try {
        const res = await gpsList({ id,"type": "养护巡查"})
        // 兼容分页（rows）与普通列表（data）两种返回结构
        this.gpsPoints = res.rows || res.data || []
      } catch (err) { 
        console.error('轨迹获取失败：', err)
        this.gpsPoints = []
      }
    },
    handleClose() {
      // 关闭弹窗时停止轨迹回放并清空覆盖物，避免动画在后台继续运行
      this.clearOverlays()
      this.$emit('update:visible', false)
      this.$emit('close')
    },
    initMap() {
      this.mapLoading = true
      AMapLoader.load({
        key: 'e6ccaaf7bdcc8d83bb1dbb5f20bc0309', 
        version: '2.0',
        plugins: ['AMap.Scale', 'AMap.ToolBar', 'AMap.MoveAnimation'],
      })
        .then(AMapPro => {
          this.amap = AMapPro
          this.mapInstance = new AMapPro.Map(this.$refs.mapContainer, {
            center: [112.523842, 37.8158],
            zoom: 7,
            showLabel: true,
            viewMode: '2D',
          })
          this.mapInstance.addControl(new AMapPro.Scale())
          this.drawPath()
        })
        .catch(err => {
          console.error('地图加载失败：', err)
        })
        .finally(() => {
          this.mapLoading = false
        })
    },
    // 绘制轨迹：仅起点、终点标记 + 轨迹线，无信息窗等其他功能
    drawPath() {
      if (!this.mapInstance || !this.amap) return
      const AMap = this.amap
      this.clearOverlays()

      const points = this.normalizedPath
      if (!points.length) return

      const startMarker = new AMap.Marker({
        position: points[0],
        icon: require('@/assets/start.png'),
        anchor: 'center',
        offset: new AMap.Pixel(0, 0),
      })
      const endMarker = new AMap.Marker({
        position: points[points.length - 1],
        icon: require('@/assets/end.png'),
        anchor: 'center',
        offset: new AMap.Pixel(0, 0),
      })
      // 完整轨迹线
      const polyline = new AMap.Polyline({
        path: points,
        showDir: true,
        strokeColor: '#28F',
        strokeWeight: 6,
      })
      // 已走过的轨迹线（随移动Marker实时延伸）
      const passedPolyline = new AMap.Polyline({
        strokeColor: '#AF5',
        strokeWeight: 6,
      })
      // 移动的车辆Marker（用于轨迹回放动画）
      const movingMarker = new AMap.Marker({
        position: points[0],
        // icon: 'https://a.amap.com/jsapi_demos/static/demo-center-v2/car.png',
        icon:require("@/assets/images/carxc.png"),
        anchor: 'center',
        offset: new AMap.Pixel(0, 0),
      })
      // 移动时刷新已走过轨迹，并聚焦跟随小车（模仿 laneRouteMap 的 getNowPoition）
      movingMarker.on('moving', (e) => {
        passedPolyline.setPath(e.passedPath)
        this.mapInstance.setCenter(e.target.getPosition(), true)
      })

      this.mapInstance.add([startMarker, endMarker, polyline, passedPolyline, movingMarker])
      this.overlays = [startMarker, endMarker, polyline, passedPolyline, movingMarker]
      this.movingMarker = movingMarker
      // 聃焦到整条轨迹（与高德官方示例一致）
      this.mapInstance.setFitView()

      // 高德 moveAlong 的 duration 为「每一段」时长，按段数均摊使总时长约 10s，
      // 这样无论轨迹点多少都能看到明显的移动效果
      const segCount = Math.max(1, points.length - 1)
      const duration = Math.max(30, Math.round(100000 / segCount))
      movingMarker.moveAlong(points, {
        duration,
        autoRotation: true,
      })
    },
    clearOverlays() {
      // 先停止正在播放的动画
      if (this.movingMarker && typeof this.movingMarker.stopMove === 'function') {
        this.movingMarker.stopMove()
      }
      this.movingMarker = null
      if (this.mapInstance && this.overlays && this.overlays.length) {
        this.mapInstance.remove(this.overlays)
      }
      this.overlays = []
    },
    destroyMap() {
      if (this.mapInstance) {
        this.mapInstance.destroy()
        this.mapInstance = null
      }
      this.amap = null
      this.overlays = []
    },
  },
}
</script>

<style scoped lang="scss">
/* 标题区 */
.pd-header {
  display: flex;
  align-items: center;
  padding-bottom: 10px;
  border-bottom: 1px solid #D8D8D8;

  &__title {
    display: flex;
    align-items: baseline;
  }

  &__name {
    font-size: 18px;
    font-weight: bold;
    color: #333;
    margin-right: 12px;
  }

  &__sub {
    font-size: 14px;
    color: #666;
  }

  &__route {
    margin-top: 6px;
    font-size: 14px;
    color: #999;

    span {
      margin-right: 18px;
    }
  }

  &__icon img{
    width: 40px;
    height: 40px;
    border-radius: 4px;
    margin-right: 10px;
  }
}

::v-deep .el-dialog__body {
  padding-top: 10px;
  border-top: 1px solid #D8D8D8;
}

/* 主体两栏 */
.pd-body {
    
  display: flex;
  align-items: stretch;
  gap: 12px;
}

.pd-left {
  padding-top: 10px;
  flex: 0 0 340px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  border-right: 1px solid #D8D8D8;
}

.pd-right {
  padding-top: 10px;
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

/* 通用分块 */
.pd-section {
  border-radius: 4px;
  background: #fff;
  overflow: hidden;

  &__title {
    font-size: 15px;
    font-weight: bold;
    color: #333;
    padding: 8px 12px;
  }

  &__content {
    padding: 10px 12px;
  }
}

/* 基本信息行 */
.pd-row {
  display: flex;
  font-size: 14px;
  line-height: 34px;

  &__label {
    flex: 0 0 100px;
    color: #999;
  }

  &__value {
    color: #333;
  }
}

/* 异常描述 */
.pd-abnormal {
  margin: 0 0 10px;
  font-size: 13px;
  line-height: 22px;
  color: #666;
}

.pd-imgs {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.pd-img {
  width: calc(33.3% - 5px);
  height: 96px;
  border-radius: 4px;
  background: #eee;
}

/* 地图区 */
.pd-map-title {
  border-radius: 4px 4px 0 0;
}

.pd-map {
  flex: 1;
  min-height: 600px;
  border-radius: 0 0 4px 4px;
}
</style>
