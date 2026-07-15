<!-- 8/1换完新地图 -->
<template>
  <div class="app_container" v-loading="loading">

    <div id="container"></div>

    <div class="tree_wrap">
      <div class="t_title1">进行中工单列表</div>

      <div class="search-input" style="display: flex; align-items: center;">
        <el-input placeholder="请输入车牌号码" prefix-icon="el-icon-search" v-model="licensePlate">
        </el-input>
        <el-button size="mini" type="primary" round @click="searchLicensePlate" style="margin-left: 10px;">搜索</el-button>
      </div>

      <div class="my-switch" style="display: flex; align-items: center;color: #222;margin: 15px 0 ;">
        <el-switch v-model="onlyShowOnlineVehicles" @change="changeSwitch">
        </el-switch>
        <span style="margin-left: 6px;">
          只显示在线车辆
        </span>
      </div>

      <h5>巡查列表</h5>
      <el-tree :default-expand-all="isLaunch" v-loading="treeLoading" node-key="id" :data="treeData.xcTree" :props="defaultProps" ref="tree" class="xxx_tree"
        highlight-current @node-click="nodeClick">
        <div class="custom-tree-node" slot-scope="{ node, data }">
          <p :style="{ opacity: data.status == 1 || !data.vehicleNo ? 1 : 0.4 }" style="display: flex; align-items: center;font-size: 15px;">
            <i v-if="!data.vehicleNo" class="el-icon-folder"></i>
            <i v-else class="el-icon-truck"></i>

            <span style="margin-left: 3px; font-size: 14px;">{{ data.label }}</span>
          </p>
        </div>
      </el-tree>

      <h5>清障列表</h5>
      <el-tree :default-expand-all="isLaunch" v-loading="treeLoading" node-key="id" :data="treeData.qzTree" :props="defaultProps" ref="tree2" class="xxx_tree"
        highlight-current @node-click="nodeClick2">
        <div class="custom-tree-node" slot-scope="{ node, data }">
          <p :style="{ opacity: data.status == 1 || !data.vehicleNo ? 1 : 0.4 }" style="display: flex; align-items: center;font-size: 15px;">
            <i v-if="!data.vehicleNo" class="el-icon-folder"></i>
            <i v-else class="el-icon-truck"></i>

            <span style="margin-left: 3px; font-size: 14px;">{{ data.label }}</span>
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
            【{{info.title }}】{{ info.vehcli }}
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

      <div @click="closeVideoView" class="close_icon" style="position: absolute;right: 4px;top: 0px;width: 12px;height: 12px;cursor: pointer;z-index: 1;">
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
import AMapLoader from "@amap/amap-jsapi-loader";
import { getInfo } from "@/api/clearanceRescue/index.js";
import { getFindLatestGps, searchStory, searchNow, getInWorkVehicleList } from "@/api/home.js";
import moment from "moment";
import newPolyline from "@/components/Newpolyline";
import VideoPreview from "@/components/VideoPreview/VideoPreview";
import {
  reqTVehicleInfoInfo,
} from "@/api/organizationManagement";


let map, AMap, Loca, loca, infoWindow;
let layerIcon = []
let playingMarkerIndex = -1  // 正在播放的车辆索引
let playingPolylines = []    // 播放中的轨迹线
let hiddenMarkers = []       // 隐藏的车辆标记


export default {
  watch: {},
  components: { VideoPreview, newPolyline },
  data() {
    return {
      dataList: [],
      directionOffset: 0,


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

    // 先确保地图 SDK 加载完成，再做任何依赖 AMap 的操作，否则会报
    // "Cannot read properties of undefined (reading 'Marker')" 等错误
    this.initMap().then(() => {
      if (this.$route.query.id && this.$route.query.type == 1) {
        this.getRwData(this.$route.query.id, {})
      }
      if (this.$route.query.id && this.$route.query.type == 2) {
        this.getQzData(this.$route.query.id, {})
      }
    }).catch(err => {
      console.error('地图加载失败：', err)
    })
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

          // devicePlatform 如果是通过首页的【查看进行中工单】按钮点击进来的  则不会传devicePlatform   只会在点击左边车辆列表时才获取  所以需要拿this.info.devicePlatform
          info.devicePlatform = this.info.devicePlatform || ''
          info.devicePlatformDesc = this.info.devicePlatformDesc || ''
          info.id = data.id
          this.positionx = { lat: lat || this.$route.query.lat, lng: lng || this.$route.query.lng }
          this.show = true

          this.info = info

          console.log(789465, this.info, this.isShow, this.carData)
          //  openInfo(this.info, markerIndex)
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

          // devicePlatform 如果是通过首页的【查看进行中工单】按钮点击进来的  则不会传devicePlatform   只会在点击左边车辆列表时才获取  所以需要拿this.info.devicePlatform
          info.devicePlatform = this.info.devicePlatform || ''
          info.devicePlatformDesc = this.info.devicePlatformDesc || ''





          info.id = data.id
          this.positionx = { lat: lat || this.$route.query.lat, lng: lng || this.$route.query.lng }
          this.show = true
          this.info = info

          if (!this.isShow) {
            if (this.info.devicePlatform != 4) {
              this.getPoition({ vehicleNum: this.carData.wreckerNumber, relationId: data, pageSize: 5000, type: 2 })
            } else {
              this.getPoition({ vehicleNum: this.carData.wreckerNumber, relationId: data, pageSize: 5000, type: 2, devicePlatform: this.info.devicePlatform, vehicleIndexCode: this.$route.query.vehicleIndexCode })
            }
            // type  1-巡查 2-清障

          } else {
            if (this.info.devicePlatform != 4) {
              this.getNowPoition({ beginTime: this.carData.createTime, endTime: moment(new Date()).format('YYYY-MM-DD HH:mm:ss'), vehiclePlate: this.carData.wreckerNumber, pageSize: 5000 })
            } else {
              this.getNowPoition({ beginTime: this.carData.createTime, endTime: moment(new Date()).format('YYYY-MM-DD HH:mm:ss'), vehiclePlate: this.carData.wreckerNumber, pageSize: 5000, devicePlatform: this.info.devicePlatform, vehicleIndexCode: this.$route.query.vehicleIndexCode })
            }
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
      // 地图 SDK 尚未加载完成时直接返回，避免 new AMap.Marker 报错
      if (typeof AMap === 'undefined' || !map) {
        this.$message.warning("地图加载中，请稍后再试");
        return;
      }
      this.loading = true
      let that = this;
      this.loading = true
      this.polylinePath = []
      playingMarkerIndex = 0;
      if (layerIcon && layerIcon.length) {
        layerIcon.forEach((marker, i) => {
          marker.hide();
          hiddenMarkers.push(i);
        });
      }




      await searchStory(data).then(
        res => {

          if (!res.rows || res.rows.length == 0) {
            that.$message.warning("当前工单没有历史轨迹！");
            return;
          }
          if (res.rows.length > 0) {
            res.rows = res.rows.filter(i => i.longitude > 1 && i.latitude > 1)
          }

          playingPolylines.forEach(polyline => {
            map.remove(polyline);
          });
          playingPolylines = [];

          // if (layerIcon && layerIcon.length) {
          //   layerIcon.forEach((marker, i) => {
          //     marker.hide();
          //   });
          // }



          let lineArr = []
          let url = require('@/assets/start.png');
          let url2 = require('@/assets/end.png');
          layerIcon.push(new AMap.Marker({
            position: [res.rows[0].longitude, res.rows[0].latitude],
            icon: url,
            anchor: "center",
            visible: true,
            offset: new AMap.Pixel(0, 0),

          })
          )
          map.add(layerIcon[layerIcon.length - 1]);


          layerIcon.push(new AMap.Marker({
            position: [res.rows[res.rows.length - 1].longitude, res.rows[res.rows.length - 1].latitude],
            icon: url2,
            anchor: "center",
            offset: new AMap.Pixel(0, 0),

          })
          )


          map.add(layerIcon[layerIcon.length - 1]);

        
          // that.openInfo({ ...res.rows[res.rows.length - 1], ...data, ...this.info }, 0)

          res.rows.forEach(item => { lineArr.push([item.longitude, item.latitude]) })
  var distance = Math.round(AMap.GeometryUtil.distanceOfLine(lineArr));
   that.openInfo({ ...res.rows[res.rows.length - 1], ...data, ...this.info }, 0,distance > 0 ? this.preciseDiv(distance, 1000) : 0)

          // 绘制轨迹
          var polyline = new AMap.Polyline({
            map: map,
            path: lineArr,
            showDir: true,
            strokeColor: "#28F",  //线颜色
            strokeWeight: 6,      //线宽
          });
          playingPolylines.push(polyline);

          var passedPolyline = new AMap.Polyline({
            map: map,
            strokeColor: "#AF5",  //线颜色
            strokeWeight: 6,      //线宽
          });
          playingPolylines.push(passedPolyline);
          map.setFitView();

          this.loading = false;




          // var distance = Math.round(AMap.GeometryUtil.distanceOfLine(lineArr));

          // console.log("distance", distance);
        }
      )
    },
    convertFrom(lnglat, type) {
      // 百度转高德，只能一个一个转
      return new Promise((resolve, reject) => {
        AMap.convertFrom(lnglat, type, function (_status, result) {
          if (result.info === 'ok') {
            resolve(result.locations[0]);
          } else {
            reject(new Error(result.info));
          }
        });
      });
    },

    // 获取实时轨迹坐标点
    async getNowPoition(data) {
      // 地图 SDK 尚未加载完成时直接返回，避免 new AMap.Marker 报错
      if (typeof AMap === 'undefined' || !map) {
        this.$message.warning("地图加载中，请稍后再试");
        return;
      }
      let that = this;
      this.loading = true
      this.polylinePath = []
      // 记录正在播放的车辆索引
      playingMarkerIndex = 0;
      // 更新按钮状态
      // buttonState.value = 'playing';
      if (layerIcon && layerIcon.length) {
        layerIcon.forEach((marker, i) => {
          marker.hide();
          hiddenMarkers.push(i);
        });
      }



      // import mapdw from '@/assets/mapdw.png'
      let arr = []
      await searchNow(data).then(
        res => {
          console.log("res.data", res.data)
          if (!res.data || res.data.length == 0) {
            that.$message.warning("车辆轨迹为空！");
            return;
          }


          playingPolylines.forEach(polyline => {
            map.remove(polyline);
          });
          playingPolylines = [];

          if (layerIcon && layerIcon.length) {
            layerIcon.forEach((marker, i) => {
              marker.hide();
            });
          }



          let lineArr = []
          let url = require('@/assets/start.png');
          let url2 = require('@/assets/car.png');
          layerIcon.push(new AMap.Marker({
            position: [res.data[0].longitude, res.data[0].latitude],
            icon: url,
            anchor: "center",
            visible: true,
            offset: new AMap.Pixel(0, 0),

          })
          )
          map.add(layerIcon[layerIcon.length - 1]);


          layerIcon.push(new AMap.Marker({
            position: [res.data[res.data.length - 1].longitude, res.data[res.data.length - 1].latitude],
            icon: url2,
            anchor: "center",
            // visible: true,
            offset: new AMap.Pixel(0, 0),

          })
          )


          map.add(layerIcon[layerIcon.length - 1]);



          res.data.forEach(item => { lineArr.push([item.longitude, item.latitude]) })
          let distance = Math.round(AMap.GeometryUtil.distanceOfLine(lineArr));
          console.log("distance", distance);
          that.openInfo({ ...res.data[res.data.length - 1], ...data, ...this.info }, 0, distance > 0 ? this.preciseDiv(distance, 1000) : 0)
          // 绘制轨迹
          var polyline = new AMap.Polyline({
            map: map,
            path: lineArr,
            showDir: true,
            strokeColor: "#28F",  //线颜色
            strokeWeight: 6,      //线宽
          });
          playingPolylines.push(polyline);

          var passedPolyline = new AMap.Polyline({
            map: map,
            strokeColor: "#AF5",  //线颜色
            strokeWeight: 6,      //线宽
          });
          playingPolylines.push(passedPolyline);
          map.setFitView();

          // 再次检查 layerIcon[index] 是否存在
          if (layerIcon[0]) {
            // layerIcon[0].on('moving', function (e) {
            //   passedPolyline.setPath(e.passedPath);
            //   map.setCenter(e.target.getPosition(), true);

            //   // 应用方向偏移量，使车辆图片朝向前进方向
            //   const currentAngle = e.target.getAngle();
            //   const adjustedAngle = currentAngle + this.directionOffset;
            //   layerIcon[playingMarkerIndex].setAngle(adjustedAngle);
            // });

            // 轨迹播放完成事件
            // layerIcon[index].on('moveend', function (e) {
            //   // 自动关闭回放
            //   stopAnimationAuto();
            // });

            // 放大到焦点车辆
            // map.setFitView();

            // layerIcon[0].moveAlong(lineArr, {
            //   // 每一段的时长
            //   duration: 500,//可根据实际采集时间间隔设置
            //   // JSAPI2.0 是否延道路自动设置角度在 moveAlong 里设置
            //   autoRotation: true,
            // });
          }


          console.log(111, this.polyline)
          this.loading = false;



          //   var distance = Math.round(AMap.GeometryUtil.distanceOfLine(lineArr));

          // console.log("distance2", distance);


        }
      )
    }, getDecimalLength(num) {
      const parts = num.toString().split('.');
      return parts[1] ? parts[1].length : 0;
    }, preciseDiv(a, b) {
      const aDecimals = this.getDecimalLength(a);
      const bDecimals = this.getDecimalLength(b);
      const factorA = Math.pow(10, aDecimals);
      const factorB = Math.pow(10, bDecimals);
      return (Math.round(a * factorA) / Math.round(b * factorB)) * Math.pow(10, bDecimals - aDecimals);
    },

    startAnimation(vehicleId, companyId, index) {
      if (!vehicleId) {
        this.$message.warning("车辆信息有误！");
        return;
      }

      // 检查 layerIcon 和 index 是否有效
      if (!layerIcon || !layerIcon[index]) {
        this.$message.warning("车辆标记不存在！");
        return;
      }


      // 记录正在播放的车辆索引
      playingMarkerIndex = index;

      // 更新按钮状态
      // buttonState.value = 'playing';

      // 隐藏其他车辆标记
      layerIcon.forEach((marker, i) => {
        if (i !== index) {
          marker.hide();
          hiddenMarkers.push(i);
        }
      });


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
            this.$message.warning("工单未开始/车辆不在线！")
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
            this.$message.warning("工单未开始/车辆不在线！")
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
    },


    initMap() {
      // 返回加载 Promise，供依赖地图的逻辑在调用前 await，避免 AMap 未就绪时报错
      return AMapLoader.load({
        key: "e6ccaaf7bdcc8d83bb1dbb5f20bc0309", // 申请好的Web端开发者Key，首次调用 load 时必填
        version: "2.0", // 指定要加载的 JSAPI 的版本，缺省时默认为 1.4.15
        plugins: ["AMap.Scale", "AMap.ToolBar", "AMap.ControlBar", 'AMap.Geocoder', 'AMap.Marker', 'AMap.CitySearch', 'AMap.Geolocation', 'AMap.AutoComplete', 'AMap.InfoWindow', 'AMap.DistrictSearch', 'AMap.Object3DLayer', 'AMap.Autocomplete', 'AMap.PlaceSearch', 'AMap.OverView', 'AMap.MapType', 'AMap.PolyEditor', 'AMap.CircleEditor', , "AMap.HawkEye", "AMap.MouseTool", 'AMap.MoveAnimation'], // 需要使用的的插件列表，如比例尺'AMap.Scale'等 'AMapUI': { // 是否加载 AMapUI
        'AMapUI': { // 是否加载 AMapUI
          'version': '1.1', // AMapUI 缺省 1.1
          'plugins': ['overlay/SimpleMarker', 'overlay/SvgMarker'] // 需要加载的 AMapUI ui插件
        },
        'Loca': { // 是否加载 Loca， 缺省不加载
          'version': '2.0.0' // Loca 版本，缺省 1.3.2
        }

      }).then((AMapPro) => {
        AMap = AMapPro
        Loca = window.Loca
        map = new AMap.Map("container", {
          center: [112.523842, 37.8158], //初始地图中心点
          zoom: 7,
          showLabel: true,
          viewMode: '2D',
        });



        // 行政线 - 省级
        var distProvince = new AMap.DistrictLayer.Province({
          zIndex: 10, //设置图层层级
          zooms: [2, 20], //设置图层显示范围
          adcode: "140000", //设置行政区 adcode
          depth: 0, //设置数据显示层级，0：显示国家面，1：显示省级
        });

        // 设置省级行政区图层样式
        distProvince.setStyles({
          "stroke-width": 2, //描边线宽
          "province-stroke": "#ADB0B8", //描边颜色
          fill: "rgba(0,0,0,0)",
        });

        // 市级行政区
        var distCity = new AMap.DistrictLayer.Province({
          zIndex: 11, //设置图层层级，比省级高一层
          zooms: [2, 20], //设置图层显示范围
          adcode: "140000", //设置行政区 adcode
          depth: 2, //设置数据显示层级，2：显示市一级
        });



        // 设置市级行政区图层样式
        distCity.setStyles({
          "stroke-width": 1, //描边线宽
          "city-stroke": "#ADB0B8", //描边颜色
          fill: "rgba(0,0,0,0)", // 初始透明
        });

        map.add(distProvince);
        map.add(distCity);







        loca = new Loca.Container({
          map,
        });
        window._loca = loca;
        console.log(222)













      })
    },

    openInfo(item, index, mileage) {
      // 检查 layerIcon 和 index 是否有效

      if (!layerIcon || !layerIcon[index]) {
        console.error('Invalid marker index:', index);
        return;
      }

      var infowin = [];

      infowin.push(`<div style='text-align:left;padding:0 12px;height:24px;line-height:24px;background:#FF6000;color:#fff'>【${item.title}】${item.vehcli}</div>`);
      infowin.push(`<div style='padding:0 12px;text-align:left;margin-top:4px'><i class='el-icon-caret-right'></i>任务类型：${item.typeName}</div>`);
      if (item.type == 2 && !this.isShow) {
        infowin.push(`<div style='padding:0 12px;text-align:left;'><i class='el-icon-caret-right'></i>清障类型：${item.saveType}</div>`);
      }
      if (this.isShow) {
        infowin.push(`<div style='padding:0 12px;text-align:left;'><i class='el-icon-caret-right'></i>时间：${item.time}</div>`);
        infowin.push(`<div style='padding:0 12px;text-align:left;'><i class='el-icon-caret-right'></i>速度：${item.speed || 0}km/h</div>`);
      }
      infowin.push(`<div style='padding:0 12px;text-align:left;'><i class='el-icon-caret-right'></i>位置：${item.location || item.patrolRoadName}</div>`);
      if (item.type == 1 && !this.isShow) {
        infowin.push(`<div style='padding:0 12px;text-align:left;'><i class='el-icon-caret-right'></i>巡查里程：${item.driveMileage || 0}</div>`);
      }
      if (item.type == 2 && !this.isShow) {
        infowin.push(`<div style='padding:0 12px;text-align:left;'><i class='el-icon-caret-right'></i>行驶里程：${item.totalMileage || 0}</div>`);
      }
      infowin.push(`<div style='padding:0 12px;text-align:left;'><i class='el-icon-caret-right'></i>流程节点：${item.statusName}</div>`);
      infowin.push(`<div style='padding:0 12px;text-align:left;'><i class='el-icon-caret-right'></i>${item.type == 1 ? '巡查' : '清障'}人员：${item.usrName}</div>`);
      infowin.push(`<div style='padding:0 12px;text-align:left;'><i class='el-icon-caret-right'></i>${item.type == 1 ? '巡查' : '清障'}开始时间：${item.startTime}</div>`);
      if (item.type == 2 && !this.isShow) {
        infowin.push(`<div style='padding:0 12px;text-align:left;'><i class='el-icon-caret-right'></i>被救援车号：${item.bsaveCar || '-'}</div>`);
      }
      infowin.push(`<div style='padding:0 12px;text-align:left;'><i class='el-icon-caret-right'></i>设备平台：${item.devicePlatformDesc}</div>`);
      if (mileage > 0) {
        infowin.push(`<div style='padding:0 12px;text-align:left;' ><i class='el-icon-caret-right'></i>行驶公里数：${mileage}公里</div>`);
      }

      infowin.push(`<div style='padding:0 12px 4px;text-align:left;'><img src='${require('@/assets/shipin.png')}' onclick='openVideoView(${JSON.stringify(this.info)})' style='width:20px;height:20px;margin:10px 10px 0;cursor:pointer;' alt=''></div>`);


      infowin.push("</div>");

      // 使用正确的 index 而不是 layerIcon.length - 1
      layerIcon[index].content = infowin.join("<br/>");

      if (!window.openVideoView) {
        window.openVideoView = this.openVideoView;
      }



      infoWindow = new AMap.InfoWindow({
        content: infowin.join(""),
        offset: new AMap.Pixel(0, -30),
      });
      infoWindow.open(map, [item.longitude, item.latitude]);
    }






  },
  beforeDestroy() {
  },
};
</script>

<style scoped lang="scss">
#container {
  width: 100%;
  height: calc(100vh - 140px);
}
.app_container {
  width: 100%;
  position: relative;

  .overlay_xx {
    margin: 4px 0;
    font-size: 14px;
    width: 100%;
    background-color: #ffffff;
    color: #000;
    border: 2px solid #ff6000;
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
.xxx_tree.el-tree--highlight-current
  .el-tree-node
  > .el-tree-node__children
  > .is-checked
  > .el-tree-node__content
  > .el-tree-node__label {
  color: #ff6000 !important;
}

.xxx_tree.el-tree--highlight-current
  .el-tree-node.is-current
  > .el-tree-node__content {
  color: #ff6000 !important;
}
</style>
