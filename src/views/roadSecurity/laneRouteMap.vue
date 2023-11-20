<!-- 8/1换完新地图 -->
<template>
  <div class="app_container" v-loading="loading">
    <baidu-map class="map" style="width: 100%; height: 860px" :zoom="startPosition.lng ? 12:8" :scroll-wheel-zoom="true"
               :double-click-zoom="false" :center="startPosition.lng ? startPosition:baiduMap.center" @ready="ready" >
      <newPolyline :path="polylinePath" stroke-color="green" :stroke-opacity="1" arrow
                   :stroke-weight="4" :icons="icons"></newPolyline>
      <!-- 行驶中车辆图标 -->
      <bm-marker :top="true" v-if="carPosition" :position="carPosition"  :icon="{
        url: newCar,
        size: { width: 40, height: 50 },
      }"       :offset="{ width: 2, height: -18 }"></bm-marker>
      <!-- 清障救援事件发生点 -->
            <bm-marker :top="true" v-if="savePositon" :position="savePositon" :icon="{
       url: mapSave,
       size: { width: 64, height: 64 },
     }" :offset="{ width: 2, height: -18 }"></bm-marker>
      <bm-marker :top="true" :position="startPosition" :icon="{
       url: mapStart,
       size: { width: 36, height: 44 },
     }" :offset="{ width: 2, height: -18 }"></bm-marker>
      <!-- 图标点·结束 -->
      <bm-marker :top="true" :position="endPosition" v-if="endPosition.lng && endPosition.lat" :icon="{
        url: mapEnd,
        size: { width: 36, height: 44 },
      }" :offset="{ width: 2, height: -18 }"></bm-marker>
    </baidu-map>

    <!--    <el-row type="flex" class="mapBox" justify="center" :gutter="20">-->
    <!--      <div id="rightBox" class="rightBox"></div>-->
    <!--    </el-row>-->

    <!--  -->
    <div class="tree_wrap" v-if="isShow">
      <div class="t_title1">进行中工单列表</div>
      <!-- <div class="t_title2">路网巡查任务</div> -->
      <el-tree
        :data="data"
        :props="defaultProps"
        default-expand-all
        node-key="id"
        ref="tree"
        class="xxx_tree"
        highlight-current
        @node-click="nodeClick"
      >
      </el-tree>
      <!-- <div class="t_title2">清障救援任务</div> -->
    </div>
  </div>
</template>

<script>
var _BMap,
  _map,
  _time;
import {
  reqInWorkOrder,
  gettReportRoadInfo,
  reqFindVehicleInfo,
  reqListLatestInfos,
  reqTRoadProductsGpsLs,
} from "@/api/roadSecurity/index.js";
import {getInfo} from "@/api/clearanceRescue/index.js";
import {getFindLatestGps, searchStory,searchNow} from "@/api/home.js";
import moment from "moment";
import newPolyline from "@/components/Newpolyline";

export default {
  watch: {},
  components: {newPolyline},
  data() {
    return {
      // 车旋转角度
      carRotation:null,
      carPosition:null,
      savePositon:null,
      BMap:null,
      newCar:require('@/assets/images/greencar.png'),
      mapCar1:null,
      mapCar: require('@/assets/images/car.png'),
      mapCarLeft:require('@/assets/images/car1.png'),
      mapStart: require('@/assets/images/laneRouteStart.png'),
      mapEnd: require('@/assets/images/laneRouteEnd.png'),
      mapSave:require('@/assets/images/救援服务.png'),
      icons:[],
      startPosition: {lng: null, lat: null},
      endPosition: {lng: null, lat: null},
      loading: false,
      // endPosition: {lng: 116.423493, lat: 39.907445},
      polylinePath: [
        // {lng: 116.404, lat: 39.915},
        // {lng: 116.405, lat: 39.920},
        // {lng: 116.423493, lat: 39.907445},
        // {lng: 116.923493, lat: 39.407445},
        // {lng: 116.423493, lat: 39.907445},
      ],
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
        center: {lng: 112.534529, lat: 37.890675}, // 地图展示中心点坐标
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
        position: {lng: 112.549248, lat: 37.857014},
        nodeData: "",
      },
      defaultProps: {
        children: "children",
        label: "label",
      },
      data: [],
      index_i: 0,


      // 新地图数据
      gpsNum: '',
      list: [],

    };
  },
  created() {
  },
  mounted() {
    this.getInWorkOrder();
    if (this.$route.query.status) {
      this.isShow = true
    }
    if (this.$route.query.id && this.$route.query.type == 1) {
      this.getRwData(this.$route.query.id)
    }
    if (this.$route.query.id && this.$route.query.type == 2) {
      this.getQzData(this.$route.query.id)
    }
  },
  methods: {
    ready({ BMap, map }) {
      this.BMap = BMap
  },
    // 获取路网巡查详情
    async getRwData(data) {
      await gettReportRoadInfo(data).then(
        res => {
          this.carData = res.data
          this.startPosition = {lng: Number(res.data.childList[0]?.lng), lat: Number(res.data.childList[0]?.lat)}
          if (res.data.childList[0]?.endLng) {
            this.endPosition = {lng: Number(res.data.childList[0]?.endLng), lat: Number(res.data.childList[0]?.endLat)}
          }
        }
      )
      if(!this.isShow){
        this.getPoition({relationId: data, pageSize: 5000})
      }else{
        this.getNowPoition({beginTime:this.carData.createTime,endTime:moment(new Date()).format('YYYY-MM-DD HH:mm:ss'),vehiclePlate:this.carData.patrolNub,pageSize: 5000})
      }

    },
    //   获取清障详情
    async getQzData(data) {
      await getInfo(data).then(
        res => {
          res.data.nodeList?.map((item) => {
            if (item.rStatus == 1) {
              this.startPosition.lng = Number(item.lng)
              this.startPosition.lat = Number(item.lat)
            }
            if(item.rStatus == 2){
              this.savePositon = {lng:Number(item.lng),lat:Number(item.lat)}
            }
            if (item.rStatus == 5 && item.lng && item.lat) {
              this.endPosition.lng = Number(item.lng)
              this.endPosition.lat = Number(item.lat)
            }
          })
          if(!this.isShow){
        this.getPoition({relationId: data, pageSize: 5000})
      }else{
        this.getNowPoition({beginTime:this.carData.createTime,endTime:moment(new Date()).format('YYYY-MM-DD HH:mm:ss'),vehiclePlate:this.carData.patrolNub,pageSize: 5000})
      }
        }
      )
    },
    //   获取历史轨迹坐标点
    async getPoition(data) {
      this.loading = true
      this.polylinePath = []
      let arr = []
      arr.push(this.startPosition)
      await searchStory(data).then(
        res => {
          res.rows.map((item) => {
            if (item.latitude && item.longitude)
              arr.push({lng: Number(item.longitude), lat: Number(item.latitude)})
          })
          if(arr.length == 1){
            this.$message.warning("当前工单没有历史轨迹！")
            this.endPosition ={lng: null, lat: null}
          }else{
            this.polylinePath = arr
            if(this.polylinePath.length != 1){
            let sy = new this.BMap.Symbol(BMap_Symbol_SHAPE_FORWARD_OPEN_ARROW, {
              scale: 0.6, // 图标缩放大小
              strokeColor: "#fff", // 设置矢量图标的线填充颜色
              strokeWeight: "2" // 设置线宽
            });
            let icons = new BMap.IconSequence(sy, "10%", "3%");
            this.icons.push(icons)
          }
            if (this.endPosition.lng) this.polylinePath.push(this.endPosition)
          }
          this.loading = false
        },
      )
    },
    // 获取实时轨迹坐标点
    async getNowPoition(data){
      this.loading = true
      this.polylinePath = []
      let arr = []
      arr.push(this.startPosition)
          await searchNow(data).then(
            res=>{
              res.data.map((item) => {
            if (item.latitude && item.longitude)
              arr.push({lng: Number(item.longitude), lat: Number(item.latitude)})
          })
          this.polylinePath = arr
          if(this.polylinePath.length > 1){
            this.carRotation = this.getAngle(this.polylinePath[this.polylinePath.length -2],this.polylinePath[this.polylinePath.length -1])
            if(this.carRotation>90 && this.carRotation<180){
              this.mapCar1 = this.mapCarLeft
              this.carRotation = this.carRotation -90
            }else if(this.carRotation>180&& this.carRotation<270){
              this.mapCar1 = this.mapCarLeft
              this.carRotation = this.carRotation -180
            }else if(this.carRotation>270){
              this.mapCar1 = this.mapCar
              this.carRotation = this.carRotation -270
            }
            else{
              this.mapCar1 = this.mapCar
            }
            this.carPosition = this.polylinePath[this.polylinePath.length -1]
            let sy = new this.BMap.Symbol(BMap_Symbol_SHAPE_FORWARD_OPEN_ARROW, {
              scale: 0.6, // 图标缩放大小
              strokeColor: "#fff", // 设置矢量图标的线填充颜色
              strokeWeight: "2" // 设置线宽
            });
            let icons = new BMap.IconSequence(sy, "10%", "3%");
            this.icons.push(icons)
          }
          this.loading = false
            }
          )
    },
    // 计算车辆位置的角度
    getAngle(startPoint, endPoint) {
      const PI = Math.PI;
      const x = Math.abs(endPoint.lng - startPoint.lng);
      const y = Math.abs(endPoint.lat - startPoint.lat);
      const z = Math.sqrt(Math.pow(x, 2) + Math.pow(y, 2));
      let angle = (Math.asin(y / z) / PI) * 180;
      if (endPoint.lng >= startPoint.lng && endPoint.lat >= startPoint.lat) {
        angle = angle + 0;
      } else if (endPoint.lng < startPoint.lng && endPoint.lat >= startPoint.lat) {
        angle = 180 - angle;
      } else if (endPoint.lng < startPoint.lng && endPoint.lat < startPoint.lat) {
        angle = 180 + angle;
      } else if (endPoint.lng >= startPoint.lng && endPoint.lat < startPoint.lat) {
        angle = 360 - angle;
      }
      return angle;
    },
    async getInWorkOrder() {
      let {data} = await reqInWorkOrder();
      this.data = data;
      const id = this.$route.query.id;
      const type = this.$route.query.type;
      if (id) {
        const ids = this.$route.query.id;
        if(!ids){
          this.setCheckedKeys([id]);
        }
        // this.nodeClick({id, type}, {}, {});
      }
    },
    // 设置选中节点
    setCheckedKeys(ls = []) {
      this.$refs.tree.setCheckedKeys(ls);
    },
    nodeClick(e, n, v) {
  
      this.setCheckedKeys([]);
      // this.baiduMap.path = [];
      // console.log({
      //   e: e,
      //   n: n,
      //   v: v,
      // });
      let id = e?.id;
      if (e.type == 1) {
        this.getRwData(id)
      }
      if (e.type == 2) {
        this.getQzData(id)
      }
    },
  },
  beforeDestroy() {
  },
};
</script>

<style scoped lang="scss">
.app_container {
  width: 100%;
  position: relative;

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
}

.bm-view {
  width: 100%;
  box-sizing: border-box;
  height: calc(100vh - 84px);
}
</style>
<style>
.xxx_tree.el-tree--highlight-current .el-tree-node > .el-tree-node__children > .is-checked > .el-tree-node__content > .el-tree-node__label {
  color: #ff6000 !important;
}

.xxx_tree.el-tree--highlight-current .el-tree-node.is-current > .el-tree-node__content {
  color: #ff6000 !important;
}
</style>
