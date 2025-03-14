<!-- 8/1换完新地图 -->
<template>
  <div class="app_container" v-loading="loading">
    <baidu-map class="map" style="width: 100%; height: 860px" :zoom="zoom" :scroll-wheel-zoom="true"
      :double-click-zoom="false" :center="startPosition.lng ? startPosition : baiduMap.center" @ready="ready"
      ref="BdMap">
      <!-- <newPolyline :path="[...polylinePath]" stroke-color="green" :stroke-opacity="1" arrow :stroke-weight="4"
        :icons="icons" v-if="polylinePath.length > 0">
      </newPolyline> -->
      <!-- 行驶中车辆图标 -->
      <bm-marker @click="startClick" :top="true" v-if="carPosition" :position="carPosition" :icon="{
        url: newCar,
        size: { width: 40, height: 50 },
      }" :offset="{ width: 2, height: -18 }"></bm-marker>

      <!-- <bm-info-window :offset="{ width: 0, height: -28 }" :position="carPosition || endPosition"
        :show="(carPosition || Boolean(endPosition.lng)) && isShowTooltip"> -->
      <bm-info-window :offset="{ width: 0, height: -28 }"
        :position="carPosition || (endPosition.lng && endPosition.lat) || baiduMap.center"
        :show="[1, 2].includes(Number(info.type))">
        <div class="overlay_xx">
          <div style="text-align:left;padding:0 12px;height:24px;line-height:24px;background:#FF6000;color:#fff">
            【{{
              info.title }}】{{ info.vehcli }}
          </div>
          <div style="padding:0 12px;text-align:left;margin-top:4px"><i class='el-icon-caret-right'></i>任务类型：{{
            info.typeName }}</div>
          <div style="padding:0 12px;text-align:left;" v-if="info.type == 2 && !isShow"><i
              class='el-icon-caret-right'></i>清障类型：{{
                info.saveType
              }}</div>
          <div style="padding:0 12px;text-align:left;" v-if="isShow"><i class='el-icon-caret-right'></i>时间：{{ info.time
          }}
          </div>
          <div style="padding:0 12px;text-align:left;" v-if="isShow"><i class='el-icon-caret-right'></i>速度：{{ info.speed
            || 0
          }}km/h</div>
          <!-- <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>实时里程：0km</div> -->
          <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>位置：{{
            info.location || info.patrolRoadName
          }}</div>
          <div style="padding:0 12px;text-align:left;" v-if="info.type == 1 && !isShow"><i
              class='el-icon-caret-right'></i>巡查里程：{{
                info.driveMileage || 0
              }}</div>
          <div style="padding:0 12px;text-align:left;" v-if="info.type == 2 && !isShow"><i
              class='el-icon-caret-right'></i>行驶里程：{{
                info.totalMileage || 0
              }}</div>
          <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>流程节点：{{
            info.statusName }}
          </div>
          <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>{{ info.type ==
            1 ?
            '巡查' :
            '清障' }}人员：{{ info.usrName }}</div>
          <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>{{ info.type ==
            1 ?
            '巡查' :
            '清障' }}开始时间：{{ info.startTime }}
          </div>
          <div style="padding:0 12px;text-align:left;" v-if="info.type == 2 && !isShow"><i
              class='el-icon-caret-right'></i>被救援车号：{{
                info.bsaveCar || '-'
              }}</div>
          <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>设备平台：{{
            info.devicePlatformDesc }}
          </div>
          <!-- v-if="carPosition && carPosition.lng" -->
          <div style="padding:0 12px 4px;text-align:left;">
            <img src="@/assets/shipin.png" @click="openVideoView(info)"
              style="width:20px;height:20px;margin: 10px 10px 0;cursor: pointer;" alt="">
          </div>
        </div>
      </bm-info-window>

      <!-- 清障救援事件发生点 -->
      <!-- <bm-marker :top="true" v-if="savePositon" :position="savePositon" :icon="{
        url: mapSave,
        size: { width: 64, height: 64 },
      }" :offset="{ width: 2, height: -18 }"></bm-marker> -->

      <bm-marker :top="true" :position="startPosition" :icon="{
        url: mapStart,
        size: { width: 36, height: 44 },
      }" :offset="{ width: 2, height: -18 }"></bm-marker>
      <!-- 图标点·结束 -->
      <bm-marker :top="true" :position="endPosition" v-if="endPosition.lng && endPosition.lat" :icon="{
        url: mapEnd,
        size: { width: 36, height: 44 },
      }" :offset="{ width: 2, height: -18 }"></bm-marker>
      <!-- <bm-info-window :offset="{ width: 0, height: -28 }" :position="endPosition" :show="Boolean(endPosition.lng)">
        <div class="overlay_xx">
          <div style="text-align:left;padding:0 12px;height:24px;line-height:24px;background:#FF6000;color:#fff">
            【{{
              info.title }}】{{ info.vehcli }}
          </div>
          <div style="padding:0 12px;text-align:left;margin-top:4px"><i class='el-icon-caret-right'></i>任务类型：{{
            info.typeName }}</div>
          <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>位置：{{
            info.location || info.patrolRoadName
          }}</div>
          <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>行驶里程：{{
            info.location || info.patrolRoadName
          }}</div>
          <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>流程节点：{{
            info.statusName }}
          </div>
          <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>{{ info.type ==
            1 ?
            '巡查' :
            '清障' }}人员：{{ info.usrName }}</div>
          <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>{{ info.type ==
            1 ?
            '巡查' :
            '清障' }}开始时间：{{ info.startTime }}
          </div>
        </div>
      </bm-info-window> -->
    </baidu-map>

    <!--    <el-row type="flex" class="mapBox" justify="center" :gutter="20">-->
    <!--      <div id="rightBox" class="rightBox"></div>-->
    <!--    </el-row>-->


    <div class="tree_wrap">
      <div class="t_title1">进行中工单列表</div>

      <div class="search-input" style="display: flex; align-items: center;">
        <el-input placeholder="请输入车牌号码" prefix-icon="el-icon-search" v-model="licensePlate">
        </el-input>
        <el-button size="mini" type="primary" round @click="searchLicensePlate"
          style="margin-left: 10px;">搜索</el-button>
      </div>

      <div class="my-switch" style="display: flex; align-items: center;color: #222;margin: 15px 0 ;">
        <el-switch v-model="onlyShowOnlineVehicles" @change="changeSwitch">
        </el-switch>
        <span style="margin-left: 6px;">
          只显示在线车辆
        </span>
      </div>


      <h5>巡查列表</h5>
      <el-tree :default-expand-all="isLaunch" v-loading="treeLoading" node-key="id" :data="treeData.xcTree"
        :props="defaultProps" ref="tree" class="xxx_tree" highlight-current @node-click="nodeClick">
        <div class="custom-tree-node" slot-scope="{ node, data }">
          <p :style="{ opacity: data.status == 1 || !data.vehicleNo ? 1 : 0.4 }"
            style="display: flex; align-items: center;font-size: 15px;">
            <i v-if="!data.vehicleNo" class="el-icon-folder"></i>
            <i v-else class="el-icon-truck"></i>

            <span style="margin-left: 3px; font-size: 14px;">{{ data.label }}</span>

            <!-- <span v-if="!data.vehicleNo">({{ data.vehicleOnlineCnt }}/{{ data.vehicleTotalCnt }})</span> -->
          </p>
        </div>
      </el-tree>

      <h5>清障列表</h5>
      <el-tree :default-expand-all="isLaunch" v-loading="treeLoading" node-key="id" :data="treeData.qzTree"
        :props="defaultProps" ref="tree2" class="xxx_tree" highlight-current @node-click="nodeClick2">
        <div class="custom-tree-node" slot-scope="{ node, data }">
          <p :style="{ opacity: data.status == 1 || !data.vehicleNo ? 1 : 0.4 }"
            style="display: flex; align-items: center;font-size: 15px;">
            <i v-if="!data.vehicleNo" class="el-icon-folder"></i>
            <i v-else class="el-icon-truck"></i>

            <span style="margin-left: 3px; font-size: 14px;">{{ data.label }}</span>

            <!-- <span v-if="!data.vehicleNo">({{ data.vehicleOnlineCnt }}/{{ data.vehicleTotalCnt }})</span> -->
          </p>
        </div>
      </el-tree>
    </div>

    <div v-if="isVideoPreview" class="right_video"
      style="position: absolute;right: 20px;top: 40px;width: 450px;height: 750px;background-color: #fff;padding:  15px;box-sizing: border-box;display: flex;flex-direction: column;justify-content: space-around;">

      <div class="video_view">
        <template v-if="isVideoPreview">
          <video-preview :show.sync="isVideoPreview" :videoMap='videoMap'></video-preview>
        </template>
      </div>


      <div class="basic_information">
        <h3>基础信息</h3>
        <div class="overlay_xx">
          <div style="text-align:left;padding:0 12px;height:24px;line-height:24px;background:#FF6000;color:#fff">
            【{{
              info.title }}】{{ info.vehcli }}
          </div>
          <div style="padding:0 12px;text-align:left;margin-top:4px"><i class='el-icon-caret-right'></i>任务类型：{{
            info.typeName }}</div>
          <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>时间：{{ info.time
          }}
          </div>
          <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>速度：{{ info.speed
          }}km/h</div>
          <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>位置：{{
            info.location || info.patrolRoadName
          }}</div>
          <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>流程节点：{{
            info.statusName }}
          </div>
          <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>{{ info.type ==
            1 ?
            '巡查' :
            '清障' }}人员：{{ info.usrName }}</div>
          <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>{{ info.type ==
            1 ?
            '巡查' :
            '清障' }}开始时间：{{ info.startTime }}
          </div>

          <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>设备平台：{{
            info.devicePlatformDesc }}
          </div>

        </div>
      </div>

      <div @click="closeVideoView" class="close_icon"
        style="position: absolute;right: 4px;top: 0px;width: 12px;height: 12px;cursor: pointer;z-index: 1;">
        <i class="el-icon-close"></i>
      </div>
    </div>
    <div class="back">
      <el-button type="primary" size="small" @click="routerBack">返回</el-button>
    </div>
  </div>
</template>

<script>
var _BMap,
  _map,
  _time;
import {
  gettReportRoadInfo,
  getVehicleTreeSelect,
  getVehicleInfoList
} from "@/api/roadSecurity/index.js";
import { getInfo } from "@/api/clearanceRescue/index.js";
import { getFindLatestGps, searchStory, searchNow, getInWorkVehicleList } from "@/api/home.js";
import moment from "moment";
import newPolyline from "@/components/Newpolyline";
import VideoPreview from "@/components/VideoPreview/VideoPreview";
import {
  reqTVehicleInfoInfo,
} from "@/api/organizationManagement";
export default {
  watch: {},
  components: { VideoPreview, newPolyline },
  data() {
    return {
      polyline: null,
      zoom: 12,
      // 搜索用的车牌号码
      licensePlate: '',
      //是否展开
      isLaunch: false,
      // 是否只显示在线车辆
      onlyShowOnlineVehicles: false,
      // bm-info-window 弹出框数据
      info: [],
      // 是否显示弹出框
      isShowTooltip: false,
      // 弹出框位置
      positionx: {},
      // 是否打开视频页面
      isVideoPreview: false,
      //传给视频页面的数据
      videoMap: {},

      // 车旋转角度
      carRotation: null,
      carPosition: null,
      savePositon: null,
      BMap: null,
      newCar: require('@/assets/images/greencar.png'),
      mapCar1: null,
      mapCar: require('@/assets/images/car.png'),
      mapCarLeft: require('@/assets/images/car1.png'),
      mapStart: require('@/assets/images/laneRouteStart.png'),
      // mapStart: require('@/assets/images/start.png'),
      // mapEnd: require('@/assets/images/laneRouteEnd.png'),
      mapEnd: require('@/assets/images/end.png'),
      mapSave: require('@/assets/images/救援服务.png'),
      icons: [],
      startPosition: { lng: null, lat: null },
      endPosition: { lng: null, lat: null },
      loading: false,
      polylinePath: [],
      isShow: false,
      isShowLoading: false,

      // 车辆信息
      carData: {},
      lwData: {}, // 信息框数据
      baiduMap: {
        isMapStatus: false,
        show: true,
        dragging: true,
        zoom: 10,
        center: { lng: 112.534529, lat: 37.890675 }, // 地图展示中心点坐标
        indexCode: "",
        path: [],
      },
      // bmMarkerMap: {
      //   img: require("@/assets/images/laneRouteEnd.png"),
      //   // 开始·结束图标点位置坐标
      //   startPosition: {},
      //   endPosition: {},
      // },
      bmLabelMap: {
        // 信息框·数据集
        isBmLabel: false,
        position: { lng: 112.549248, lat: 37.857014 },
        nodeData: "",
      },
      defaultProps: {
        children: "children",
        label: "label",
      },
      // 左边部门树数据
      treeData: [],
      treeLoading: false,
      // localTreeData: [],
      index_i: 0,


      // 新地图数据
      gpsNum: '',
      list: [],
      xcDeptType: [],
      qzDeptType: [],
    };
  },
  created() {

  },
  mounted() {

    this.getConfigKey("sys.dept.deptType.xc").then(response => {
      this.xcDeptType = response.data?.split(',')
    });
    this.getConfigKey("sys.dept.deptType.xc").then(response => {
      this.qzDeptType = response.data?.split(',')
    });

    this.info.devicePlatformDesc = this.$route.query?.devicePlatformDesc || ''
    this.info.devicePlatform = this.$route.query?.devicePlatform || ''


    this.getInWorkOrder();
    if (this.$route.query.status) {
      this.isShow = true
    }
    if (this.$route.query.id && this.$route.query.type == 1) {
      this.getRwData(this.$route.query.id, {})
    }
    if (this.$route.query.id && this.$route.query.type == 2) {
      this.getQzData(this.$route.query.id, {})
    }
  },
  methods: {
    ready({ BMap, map }) {
      this.BMap = BMap
    },
    // 关闭视频页面
    closeVideoView() {
      this.isVideoPreview = false
      this.isShowTooltip = true
    },

    // 打开视频页面
    openVideoView(v) {
      this.videoMap = v;
      this.isVideoPreview = true
      this.isShowTooltip = false
    },


    // 获取路网巡查详情
    async getRwData(data, { lng, lat }) {
      this.isShowTooltip = false
      await gettReportRoadInfo(data).then(
        res => {
          this.carData = res.data
          // console.log(this.carData);
          // this.startPosition = { lng: Number(res.data.childList[0]?.lng), lat: Number(res.data.childList[0]?.lat) }
          // if (res.data.childList[0]?.endLng) {
          //   this.endPosition = { lng: Number(res.data.childList[0]?.endLng), lat: Number(res.data.childList[0]?.endLat) }
          // }
          let info = {}
          info.title = res.data.companyDesc + res.data.orgDesc
          info.vehcli = res.data.patrolNub
          info.typeName = '路网巡查'
          info.type = 1
          if (!res.data.endMileage) res.data.endMileage = 0;
          if (!res.data.startMileage) res.data.startMileage = 0;
          info.driveMileage = Number(res.data.endMileage) - Number(res.data.startMileage)
          info.statusName = res.data.statusName
          info.usrName = res.data.patrolUserName
          info.startTime = res.data.yksTime
          info.startTime = res.data.yksTime
          info.location = res.data?.patrolRoadName
          info.time = [res.data.yzpTime, res.data.yksTime, res.data.xczTime, res.data.jsTime, res.data.rwjsTime][res.data.status]
          // getFindLatestGps(indexCode || this.$route.query.vehicleIndexCode).then(res2 => {
          //   info.id = data.id
          //   info.speed = res2.data[0]?.speed
          //   setTimeout(() => {
          //     this.positionx = { lat: lat || this.$route.query.lat, lng: lng || this.$route.query.lng }
          //     this.show = true
          //   }, 0)
          // })

          // devicePlatform 如果是通过首页的【查看进行中工单】按钮点击进来的  则不会传devicePlatform   只会在点击左边车辆列表时才获取  所以需要拿this.info.devicePlatform
          info.devicePlatform = this.info.devicePlatform || ''
          info.devicePlatformDesc = this.info.devicePlatformDesc || ''
          info.id = data.id
          this.positionx = { lat: lat || this.$route.query.lat, lng: lng || this.$route.query.lng }
          this.show = true

          this.info = info


        }
      )
      if (!this.isShow) {
        this.getPoition({ vehicleNum: this.carData.patrolNub, relationId: data, pageSize: 5000, type: 1 })
      } else {
        this.getNowPoition({ beginTime: this.carData.createTime, endTime: moment(new Date()).format('YYYY-MM-DD HH:mm:ss'), vehiclePlate: this.carData.patrolNub, pageSize: 5000 })
      }

      this.isShowTooltip = true


    },
    //   获取清障详情
    async getQzData(data, { lng, lat }) {
      this.isShowTooltip = false

      await getInfo(data).then(
        res => {
          this.carData = res.data
          res.data.nodeList?.map((item) => {
            if (item.rStatus == 2) {
              this.savePositon = { lng: Number(item.lng), lat: Number(item.lat) }
            }
          })
          let info = {}
          info.title = res.data.company + res.data.orgDesc
          info.vehcli = res.data.wreckerNumber
          info.typeName = '清障救援'
          info.saveType = res.data.clearanceTypeDesc || res.data.rescueVehicleList?.[0]?.qzLxName
          info.bsaveCar = []
          res.data.rescueVehicleList.map((item) => {
            info.bsaveCar.push(item.rescuedWreckerNumber)
          })
          info.bsaveCar = info.bsaveCar.join(',')
          info.totalMileage = res.data.totalMileage
          info.type = 2
          info.statusName = res.data.statusName
          info.usrName = res.data.personnel
          info.startTime = res.data.yksTime
          if (this.isShow) {
            info.location = res.data.section
          } else {
            info.location = res.data.section + '-' + res.data.roadSectionTypeDesc + '-' + res.data.direction + '-K' + res.data.locationKm + '+' + res.data.locationM
          }
          info.time = [res.data.ypdTime, res.data.yksTime, res.data.zyzTime, res.data.yjsTime][res.data.status]
          // getFindLatestGps(indexCode || this.$route.query.vehicleIndexCode).then(res2 => {
          //   info.speed = res2.data[0]?.speed
          //   info.id = data.id
          //   setTimeout(() => {
          //     this.positionx = { lat: lat || this.$route.query.lat, lng: lng || this.$route.query.lng }
          //     this.show = true
          //   }, 0)
          // })

          // devicePlatform 如果是通过首页的【查看进行中工单】按钮点击进来的  则不会传devicePlatform   只会在点击左边车辆列表时才获取  所以需要拿this.info.devicePlatform
          info.devicePlatform = this.info.devicePlatform || ''
          info.devicePlatformDesc = this.info.devicePlatformDesc || ''





          info.id = data.id
          this.positionx = { lat: lat || this.$route.query.lat, lng: lng || this.$route.query.lng }
          this.show = true
          this.info = info

          if (!this.isShow) {
            // type  1-巡查 2-清障
            this.getPoition({ vehicleNum: this.carData.wreckerNumber, relationId: data, pageSize: 5000, type: 2 })
          } else {
            this.getNowPoition({ beginTime: this.carData.createTime, endTime: moment(new Date()).format('YYYY-MM-DD HH:mm:ss'), vehiclePlate: this.carData.wreckerNumber, pageSize: 5000 })
          }

          this.isShowTooltip = true

        }
      )
    },
    startClick() {
      this.isShowTooltip = false
      setTimeout(() => {
        this.isShowTooltip = true
      }, 0);
    },
    //   获取历史轨迹坐标点
    async getPoition(data) {
      this.loading = true
      this.polylinePath = []
      if (this.polyline) {
        this.$refs.BdMap.map.removeOverlay(this.polyline);  // 移除上一个 Polyline
      }
      let arr = []
      this.info.time = this.carData.yjsTime
      await searchStory(data).then(
        res => {
          if (res.rows.length > 0) {
            // 速度拿最后一个数据的
            this.info.speed = res.rows[res.rows.length - 1]?.speed
            this.startPosition = { lng: Number(res.rows[0].longitude), lat: Number(res.rows[0].latitude) }
            this.endPosition = { lng: Number(res.rows[res.rows.length - 1].longitude), lat: Number(res.rows[res.rows.length - 1].latitude) }
          }
          res.rows.map((item) => {
            if (item.latitude && item.longitude)
              // arr.push({ lng: Number(item.longitude), lat: Number(item.latitude) })
              arr.push(new this.BMap.Point(Number(item.longitude), Number(item.latitude)))
          })
          if (arr.length == 0) {
            this.$message.warning("当前工单没有历史轨迹！")
            // this.endPosition = { lng: null, lat: null }
          } else {

            this.polylinePath = arr
            if (this.polylinePath.length > 1) {
              let sy = new this.BMap.Symbol(BMap_Symbol_SHAPE_FORWARD_OPEN_ARROW, {
                scale: 0.6, // 图标缩放大小
                strokeColor: "#fff", // 设置矢量图标的线填充颜色
                strokeWeight: "3" // 设置线宽
              });
              let icons = new this.BMap.IconSequence(sy, '5px', '100px', false);
              this.icons.push(icons)
            }
            this.polyline = new this.BMap.Polyline(this.polylinePath, {
              strokeColor: "green",
              strokeWeight: 4,
              strokeOpacity: 1,
              arrow: true,
              icons: this.icons
            });
            this.$refs.BdMap.map.addOverlay(this.polyline);
          }
          this.loading = false
        },
      )
    },
    // 获取实时轨迹坐标点
    async getNowPoition(data) {
      this.loading = true
      this.polylinePath = []
      if (this.polyline) {
        this.$refs.BdMap.map.removeOverlay(this.polyline);  // 移除上一个 Polyline
      }
      let arr = []
      await searchNow(data).then(
        res => {
          if (res.data.length > 0) {
            // 速度拿最后一个数据的
            this.info.speed = res.data[res.data.length - 1]?.speed
            this.startPosition = { lng: Number(res.data[0].longitude), lat: Number(res.data[0].latitude) }
            // this.endPosition = {lng: Number(res.data[res.data.length-1].longitude), lat: Number(res.data[res.data.length-1].latitude)}
          }
          res.data.map((item) => {
            if (item.latitude && item.longitude)
              // arr.push({ lng: Number(item.longitude), lat: Number(item.latitude) })
              arr.push(new this.BMap.Point(Number(item.longitude), Number(item.latitude)))
          })
          this.polylinePath = arr
          if (this.polylinePath.length > 1) {
            this.carPosition = this.polylinePath[this.polylinePath.length - 1]
            let sy = new this.BMap.Symbol(BMap_Symbol_SHAPE_FORWARD_CLOSED_ARROW, {
              scale: 0.6, // 图标缩放大小
              strokeColor: "#fff", // 设置矢量图标的线填充颜色
              strokeWeight: "3" // 设置线宽
            });
            let icons = new this.BMap.IconSequence(sy, '5px', '100px', false);
            this.icons.push(icons)
          }else{
            // 没轨迹展示车标位置
            let arrPoint = []
            arrPoint.push(new this.BMap.Point(Number(this.$route.query.lng), Number(this.$route.query.lat)))
            this.carPosition = arrPoint
          }
          this.polyline = new this.BMap.Polyline(this.polylinePath, {
            strokeColor: "green",
            strokeWeight: 4,
            strokeOpacity: 1,
            arrow: true,
            icons: this.icons
          });
          this.$refs.BdMap.map.addOverlay(this.polyline);
          this.loading = false
        }
      )
    },
    changeSwitch(e) {
      this.getInWorkOrder()
      this.isLaunch = e
    },

    // 搜索车牌
    searchLicensePlate() {
      this.getInWorkOrder()
    },

    // 获取左边列表树
    async getInWorkOrder() {
      // let { data } = await reqInWorkOrder();
      this.treeLoading = true
      let { data } = await getVehicleTreeSelect({ optOnlineVehicle: this.onlyShowOnlineVehicles, licensePlate: this.licensePlate })
      const id = this.$route.query.id;
      const type = this.$route.query.type;

      this.treeData = data
      this.treeLoading = false


      if (id) {
        const ids = this.$route.query.id;
        if (!ids) {
          this.setCheckedKeys([id]);
        }
      }
    },

    // 点击中队时往里面子节点加获取到的车牌 类似懒加载效果
    async getcamera(id, treeName, vehicleClass) {

      // 只显示在线车辆状态下就不用加车牌列表
      if (this.onlyShowOnlineVehicles) {
        return
      }


      this.treeLoading = true
      debugger;
      let { rows } = await getVehicleInfoList({ orgId: id, vehicleClass })

      rows.map(t => {
        t.label = t.vehicleNo
      })
      // console.log(res);
      this.$nextTick(() => {
        this.$refs[treeName].updateKeyChildren(id, rows);
        //id 是对应要添加到那个节点的id
        //rows 是添加的新数据

        this.treeLoading = false

      });
    },


    // 设置选中节点
    setCheckedKeys(ls = []) {
      this.$refs.tree.setCheckedKeys(ls);
    },
    // 点击节点
    nodeClick(e, n, v) {

      // 如果是点车牌
      if (e.vehicleNo) {
        let type = e.vehicleClass

        // 先获取全部监控点列表
        getInWorkVehicleList({}).then(({ data }) => {
          // console.log(data);
          // 再通过点击的车牌去找出对应的对象 查询巡查或者清障信息需要用到该对象的id
          let obj = data.find(t => t.vehicleNum == e.vehicleNo)
          console.log(obj);

          if (!obj) {
            this.$message.warning("当前工单不在线！")
            return
          }
          let lat = obj.inWorkVehicleList?.[0].latitude
          let lng = obj.inWorkVehicleList?.[0].longitude
          this.info.devicePlatform = obj.devicePlatform || ''
          this.info.devicePlatformDesc = obj.devicePlatformDesc || ''
          this.isShow = true
          type == 1 ? this.getRwData(obj.id, { lat, lng }) : type == 2 ? this.getQzData(obj.id, { lat, lng }) : ''

        })


        return
      }

      // this.setCheckedKeys([]);
      // this.baiduMap.path = [];
      // console.log({
      //   e: e,
      //   n: n,
      //   v: v,
      // });
      let id = e?.id;
      // 101-巡查队、102-清障队、103-巡查清障队、104-大队  只有这四个中队才往数据里加车牌
      // 24-08-13改成通过配置系统参数的方式存储部门筛选
      if (this.xcDeptType.indexOf(e.deptType) != -1) {
        this.getcamera(id, 'tree', 1)
      }

      // if (e.type == 1) {
      //   this.getRwData(id)
      // }
      // if (e.type == 2) {
      //   this.getQzData(id)
      // }
    },

    // 点击节点
    nodeClick2(e, n, v) {

      // 如果是点车牌
      if (e.vehicleNo) {
        let type = e.vehicleClass

        // 先获取全部监控点列表
        getInWorkVehicleList({}).then(({ data }) => {
          // 再通过点击的车牌去找出对应的对象 查询巡查或者清障信息需要用到该对象的id
          let obj = data.find(t => t.vehicleNum == e.vehicleNo)

          if (!obj) {
            this.$message.warning("当前工单不在线！")
            return
          }
          let lat = obj.inWorkVehicleList?.[0].latitude
          let lng = obj.inWorkVehicleList?.[0].longitude
          // 如果是通过点击左边车辆列表的 则需要拿devicePlatform
          this.info.devicePlatform = obj.devicePlatform || ''
          this.info.devicePlatformDesc = obj.devicePlatformDesc || ''
          this.isShow = true
          type == 1 ? this.getRwData(obj.id, { lat, lng }) : type == 2 ? this.getQzData(obj.id, { lat, lng }) : ''

        })


        return
      }

      // this.setCheckedKeys([]);
      // this.baiduMap.path = [];
      // console.log({
      //   e: e,
      //   n: n,
      //   v: v,
      // });
      let id = e?.id;

      // 101-巡查队、102-清障队、103-巡查清障队、104-大队 只有这四个中队才往数据里加车牌
      if (this.qzDeptType.indexOf(e.deptType) != -1) {
        this.getcamera(id, 'tree2', 2)
      }

      // if (e.type == 1) {
      //   this.getRwData(id)
      // }
      // if (e.type == 2) {
      //   this.getQzData(id)
      // }
    },
    routerBack() {
      this.$router.back()
    }
  },
  beforeDestroy() {
  },
};
</script>

<style scoped lang="scss">
.app_container {
  width: 100%;
  position: relative;

  .overlay_xx {
    margin: 4px 0;
    font-size: 14px;
    width: 100%;
    background-color: #FFFFFF;
    color: #000;
    border: 2px solid #FF6000;
    box-sizing: border-box;
  }

  .mapBox {
    width: 100%;
    min-height: 847px;


    .rightBox {
      width: 100%;
      min-height: 847px;

    }
  }


  .tree_wrap {
    position: absolute;
    top: 20px;
    left: 20px;
    padding: 20px;
    background-color: #fff;
    min-width: 200px;
    // min-height: 800px;
    max-height: calc(100vh - 144px);
    overflow-y: auto;

    .t_title1 {
      color: #ff6000;
      font-weight: bold;
      font-size: 18px;
      margin-bottom: 20px;
    }

    .t_title2 {
      color: rgb(64, 158, 255);
      font-weight: bold;
      margin: 20px 0;
      font-size: 14px;
    }
  }

  .back {
    position: absolute;
    top: 0;
    right: 0;
    z-index: 9999;
  }
}

.bm-view {
  width: 100%;
  box-sizing: border-box;
  height: calc(100vh - 84px);
}
</style>
<style>
.xxx_tree.el-tree--highlight-current .el-tree-node>.el-tree-node__children>.is-checked>.el-tree-node__content>.el-tree-node__label {
  color: #ff6000 !important;
}

.xxx_tree.el-tree--highlight-current .el-tree-node.is-current>.el-tree-node__content {
  color: #ff6000 !important;
}
</style>
