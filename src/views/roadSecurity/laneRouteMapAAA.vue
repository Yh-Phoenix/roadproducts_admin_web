<template>
  <div class="app_container">
    <baidu-map
      class="bm-view"
      :center="baiduMap.center"
      :zoom="baiduMap.zoom"
      @ready="handler"
    >
      <!--缩放-->
      <bm-navigation anchor="BMAP_ANCHOR_TOP_LEFT"></bm-navigation>
      <!--定位-->
      <bm-geolocation
        anchor="BMAP_ANCHOR_BOTTOM_RIGHT"
        :showAddressBar="true"
        :autoLocation="true"
      ></bm-geolocation>
      <!-- 图标点·开始 -->
      <bm-marker
        v-if="baiduMap.isMapStatus"
        :top="true"
        @click="setShowBmLabel(this, 1)"
        :position="bmMarkerMap.startPosition"
        :icon="{
          url: require('@/assets/images/laneRouteStart.png'),
          size: { width: 42, height: 52 },
        }"
        :offset="{ width: 2, height: -18 }"
      ></bm-marker>
      <!-- 图标点·中途 -->
      <!-- <bm-marker
        :top='true'
        @click="setShowBmLabel"
        :position="{ lng: 116.405, lat: 39.92 }"
        :icon="{url: require('@/assets/images/laneRoutez.png'), size: {width: 42, height: 52}}"
        :offset="{ width: 2,height: 100}"
      ></bm-marker> -->
      <!-- 图标点·结束 -->
      <bm-marker
        v-if="baiduMap.isMapStatus"
        :top="true"
        @click="setShowBmLabel(this, 2)"
        :position="bmMarkerMap.endPosition"
        :icon="{
          url: bmMarkerMap.img,
          size: { width: 42, height: 52 },
        }"
        :offset="{ width: 2, height: -18 }"
      ></bm-marker>
      <!-- 巡查信息框 -->
      <bm-label
        v-if="bmLabelMap.isBmLabel"
        :content="bmLabelMap.nodeData"
        :position="bmLabelMap.position"
        :labelStyle="{ border: 'none' }"
        :offset="{ width: -130, height: -260 }"
      />
    </baidu-map>
    <!--  -->
    <div class="tree_wrap" v-show="isShow">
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
import { getInfo } from "@/api/clearanceRescue/index.js";
import { getFindLatestGps } from "@/api/home.js";
export default {
  watch: {},
  components: {},
  data() {
    return {
      isShow:false,
      isShowLoading: false,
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
      bmMarkerMap: {
        img: require("@/assets/images/laneRouteEnd.png"),
        // 开始·结束图标点位置坐标
        startPosition: {},
        endPosition: {},
      },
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
      data: [],
      index_i:0,
    };
  },
  created() {
  },
  mounted() {
    this.getInWorkOrder();
    console.log(this.$route.query)
    if(this.$route.query.status) {
      this.isShow = true
    }
  },
  methods: {
    handler({ BMap, map }) {
      _BMap = BMap;
      _map = map;
      // 鼠标缩放
      _map.enableScrollWheelZoom(true);

      _map.centerAndZoom(
        new _BMap.Point(this.baiduMap.center.lng, this.baiduMap.center.lat),
        10
      );

      _map.addEventListener("click", function (e) {
        // 点击地点获取经纬度
        console.log(e.point.lng, e.point.lat);
      });
    },
    async getInWorkOrder() {
      let { data } = await reqInWorkOrder();
      // console.log(data);
      this.data = data;
      const id = this.$route.query.id;
      const type = this.$route.query.type;
      if (id) {
        this.nodeClick({ id, type }, {}, {});
        this.setCheckedKeys([id]);
      }
    },
    setShowBmLabel(e, v) {
      console.log(this.baiduMap.path);
      let path = this.baiduMap.path[this.baiduMap.path.length-1];



      let obj = {};
      if (this.lwData.rw_type == 1) {
        if(!this.lwData?.childList?.[0].endLocation)
          path = this.baiduMap.path[this.baiduMap.path.length-1];
        else path = this.lwData?.childList?.[0].endLocation;
        // 路网信息填充
        let t = this.lwData.createTime;
        if (this.lwData.status == 1) t = this.lwData.yksTime;
        if (this.lwData.status == 2) t = this.lwData.xczTime;
        if (this.lwData.status == 3) t = this.lwData.jsTime;
        obj = {
          title: this.lwData.companyDesc + this.lwData.orgDesc,
          patrolNub: this.lwData.patrolNub,
          businessId: this.lwData.businessId,
          businessType: "路网巡查",
          createTime: t,
          laneSD: this.lwData.rw_speed || 0,
          laneSSLC: "",
          laneWZ:
            v == 1
              ? this.lwData?.childList?.[0].location
              : path,
          laneLCJD: this.lwData.statusName,
          patrolUserName: this.lwData.patrolUserName,
          rwksTime: this.lwData.rwksTime,
        };
      } else {
        if(!this.lwData?.nodeList?.[0].locationName)
          path = this.baiduMap.path[this.baiduMap.path.length-1];
        else path = this.lwData?.nodeList?.[0].locationName;
        // 清障信息填充
        let t = this.lwData.createTime;
        if (this.lwData.status == 1) t = this.lwData?.nodeList?.[3].createTime;
        if (this.lwData.status == 2) t = this.lwData?.nodeList?.[2].createTime;
        if (this.lwData.status == 3) t = this.lwData?.nodeList?.[1].createTime;
        if (this.lwData.status == 4) t = this.lwData?.nodeList?.[0].createTime;
        obj = {
          title: this.lwData.company + this.lwData.orgDesc,
          patrolNub: this.lwData.wreckerNumber,
          businessId: this.lwData.workNumber,
          businessType: "清障救援",
          createTime: t,
          laneSD: this.lwData.rw_speed || 0,
          laneSSLC: "",
          laneWZ:
            v == 1
              ? this.lwData?.nodeList?.[3].locationName
              : path,
          laneLCJD: this.lwData.statusName,
          patrolUserName: this.lwData.personnel,
          rwksTime: this.lwData.yksTime,
        };
      }

      this.setBmLabelMap(obj);
      this.bmLabelMap.position = e.Ov;
      this.$nextTick(() => {
        this.bmLabelMap.isBmLabel = !this.bmLabelMap.isBmLabel;
      });
    },
    // 设置选中节点
    setCheckedKeys(ls = []) {
      this.$refs.tree.setCheckedKeys(ls);
    },
    nodeClick(e, n, v) {
      this.setCheckedKeys([]);
      this.baiduMap.path = [];
      console.log({
        e: e,
        n: n,
        v: v,
      });

      let id = e?.id;
      if (id) {
        this.bmLabelMap.isMapStatus = false;
        this.bmLabelMap.isBmLabel = false;
        if (e.type == 1) this.getDetails(e);
        else this.getQzInfo(e);
      }
    },
    async getFindVehicleInfo(e) {
      let res1 = await reqFindVehicleInfo(e?.vehicleNum);
      let v = res1?.data?.indexCode;
      if (v) {
        console.log({
          '位置:':v
        })
        let res2 = await reqListLatestInfos([v]);
        let speed = res2?.data?.[0].speed || 0;
        this.lwData.rw_speed = speed / 100000;
        this.baiduMap.indexCode = v;



        // 获取实时车辆经纬度
        if (this.lwData.rw_type == 1) {
          if (this.lwData.statusName != "已结束") this.getLaneGps();
        }else{
          if (this.lwData.status != 5) this.getLaneGps();
        }
      }
    },
    async getLaneGps() {
      let res = await getFindLatestGps(this.baiduMap.indexCode);
      let pathArr = [];
      // console.log([res?.data?.[0].longitude,res?.data?.[0].latitude]);
      if (res?.data?.[0]) {
        let lng = res?.data?.[0].longitude;
        let lat = res?.data?.[0].latitude;
        // 判断清障2  -   路网1
        if (this.lwData.rw_type == 1) {
          let obj = this.lwData?.childList?.[0];
          if (!this.bmMarkerMap.startPosition.lng) {
            this.bmMarkerMap.startPosition = { lng: obj.lng, lat: obj.lat };
            // this.bmMarkerMap.startPosition = { lng:112.534529, lat:37.890675 };
            // pathArr.push([112.534529, 37.890675]);
            pathArr.push([Number(obj.lng), Number(obj.lat)]);
            console.log(`-------------------  1`)
          }
        } else {

          let obj = {lng:'',lat:''};

          let ls = this.lwData?.nodeList
          ls.forEach(item => {
            if(item.rStatus == 1) obj = item;
          });


          if (!this.bmMarkerMap.startPosition.lng) {
            console.log(`-------------------  2`)
            this.bmMarkerMap.startPosition = { lng: obj.lng, lat: obj.lat };
            pathArr.push([Number(obj.lng), Number(obj.lat)]);
          }
        }
        // ------------
        let gpsLs = await reqTRoadProductsGpsLs({relationId:this.lwData.id,pageSize:1000});
        let ztLs = [];
        if(gpsLs?.rows){
          gpsLs?.rows.forEach((item)=>{
            ztLs.push([Number(item.longitude),Number(item.latitude)])
          })
        }
        pathArr = [...pathArr,...ztLs];

        // ------------
        this.bmMarkerMap.endPosition = { lng: lng, lat: lat };
        pathArr.push([lng, lat]);

        console.log({
          gpsLs:gpsLs,
          ztLs:ztLs,
          hb:pathArr
        })

        let result = pathArr.reduce((function () {
          let map = {};
          return function (result, next) {
            let key = next[0];
            if (!map[key]) {
              map[key] = true;
              result.push(next);
            }
            return result;
          };
        })(), []);
        console.log(result)
        this.baiduMap.path = result;

        this.setShowDrivingRoute(this.baiduMap.path);
        this.$nextTick(() => {
          this.baiduMap.isMapStatus = true;
        });
        // _time = setTimeout(this.getLaneGps,5000);
      }
    },
    // 清障
    async getQzInfo(e) {
      const { data } = await getInfo(e.id);
      console.log(data);
      this.lwData = data;
      this.lwData.rw_type = e.type;

      if(!e.vehicleNum) e.vehicleNum = data.wreckerNumber;
      this.getFindVehicleInfo(e);
      // 历史路线
      if (data.status == "5") {
        const row = {
          lng: data?.nodeList?.[3]?.lng,
          lat: data?.nodeList?.[3]?.lat,
          endLng: data?.nodeList?.[0]?.lng,
          endLat: data?.nodeList?.[0]?.lat,
        };
        this.setBmMarkerMap(row)
      };
    },
    // 路网
    async getDetails(e) {
      const { data } = await gettReportRoadInfo(e.id);
      console.log(data,'@@@');
      if(!e.vehicleNum) e.vehicleNum = data.patrolNub;
      this.lwData = data;
      this.lwData.rw_type = e.type;
      this.getFindVehicleInfo(e);
      // 历史路线
      if (data.statusName == "已结束")
        this.setBmMarkerMap(data?.childList?.[0]);
    },
    async setBmMarkerMap(obj) {
      // -----
      let pathArr = [];
      pathArr.push([obj.lng, obj.lat])
      let gpsLs = await reqTRoadProductsGpsLs({relationId:this.lwData.id});
        let ztLs = [];
        if(gpsLs?.rows){
          gpsLs?.rows.forEach((item)=>{
            ztLs.push([Number(item.longitude),Number(item.latitude)])
          })
        }
        pathArr = [...pathArr,...ztLs];

        pathArr.push([obj.endLng, obj.endLat])

        let result = pathArr.reduce((function () {
          let map = {};
          return function (result, next) {
            let key = next[0];
            if (!map[key]) {
              map[key] = true;
              result.push(next);
            }
            return result;
          };
        })(), []);
        // console.log(result)
      // -----
      // this.bmMarkerMap.startPosition = { lng: 112.534529, lat: 37.890675 };
      // this.bmMarkerMap.endPosition = { lng: 112.240172, lat: 37.605802 };
      this.bmMarkerMap.startPosition = { lng: obj.lng, lat: obj.lat };
      this.bmMarkerMap.endPosition = { lng: obj.endLng, lat: obj.endLat };
      // this.bmMarkerMap.img = require("@/assets/images/laneRouteEnd.png");

      // var path = [
      //   [112.534529, 37.890675],
      //   [112.240172, 37.605802],
      // ];
      // var path = [
      //   [obj.lng, obj.lat],
      //   [obj.endLng, obj.endLat],
      // ];
      this.setShowDrivingRoute(result);

      this.$nextTick(() => {
        this.baiduMap.isMapStatus = true;
      });
    },
    setShowDrivingRoute(path) {

      for (let i = 0; i < path.length; i += 1) {
        var walking = new _BMap.DrivingRoute(_map, {
          renderOptions: {
            map: _map,
            autoViewport: true,
          },
          onPolylinesSet: function (routes) {
            let searchRoute = routes[0].getPolyline(); //导航路线
            _map.removeOverlay(searchRoute); //移除查询出来 的路线
          },
          onMarkersSet: function (routes) {
            _map.removeOverlay(routes[0].marker); //删除起点
            _map.removeOverlay(routes[routes.length - 1].marker); //删除终点
          },
        });
        var start = new _BMap.Point(path[i][0], path[i][1]);
        var end = new _BMap.Point(path[i + 1][0], path[i + 1][1]);
        walking.search(start, end);
        walking.setSearchCompleteCallback(function () {
          var plan = walking.getResults()?.getPlan(0);
          for (let j = 0; j < plan.getNumRoutes(); j++) {
            var pts = plan.getRoute(j)?.getPath();
            var polyline = new _BMap.Polyline(pts, {
              strokeColor: "#ff0000",
              strokeWeight: 5,
              strokeOpacity: 1,
            }); //重新划路线
            _map.addOverlay(polyline);
          }
        });
      }
    },
    setBmLabelMap(obj) {
      // <div style="padding:0 10px;text-align:left;"><i class='el-icon-caret-right'></i>实时里程：${obj.laneSSLC}</div>
      this.bmLabelMap.nodeData = `<div style = "width:260px;background-color:#FFFFFF;color:#000;border:2px solid #FF6000;">
        <div style="text-align:center;height:24px;line-height:24px;background:#FF6000;color:#fff">【${obj.title}】${obj.patrolNub}</div>
        <div style="padding:0 10px;text-align:left;margin-top:10px"><i class='el-icon-caret-right'></i>工单号：${obj.businessId}</div>
        <div style="padding:0 10px;text-align:left;"><i class='el-icon-caret-right'></i>任务类型：${obj.businessType}</div>
        <div style="padding:0 10px;text-align:left;"><i class='el-icon-caret-right'></i>时间：${obj.createTime}</div>
        <div style="padding:0 10px;text-align:left;"><i class='el-icon-caret-right'></i>速度：${obj.laneSD}km/h</div>
        <div style="padding:0 10px;text-align:left;overflow: hidden;white-space: nowrap;text-overflow: ellipsis;"><i class='el-icon-caret-right'></i>位置：${obj.laneWZ?obj.laneWZ:''}</div>
        <div style="padding:0 10px;text-align:left;"><i class='el-icon-caret-right'></i>流程节点：${obj.laneLCJD}</div>
        <div style="padding:0 10px;text-align:left;overflow: hidden;white-space: nowrap;text-overflow: ellipsis;"><i class='el-icon-caret-right'></i>巡查人员：${obj.patrolUserName}</div>
        <div style="padding:0 10px 10px;text-align:left;"><i class='el-icon-caret-right'></i>巡查开始时间：${obj.rwksTime}</div>
      </div>`;
    },
  },
  beforeDestroy() {
    if (_time) {
      clearInterval(_time);
      _time = null;
    }
  },
};
</script>

<style scoped lang="scss">
.app_container {
  width: 100%;
  position: relative;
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
<style >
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
