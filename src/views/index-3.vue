<template>
  <div class="homepage">
    <div class="home home_left">

      <div class="border1">
        <div class="title">
          <div class="line"></div>
          <div class="title_name">本月巡查任务总里程</div>
        </div>
        <div class="kilometer">
          <span v-format="'#,##0'">{{ qzinfo.xcLcNumTotal }}</span>km
        </div>
        <div class="mileageCompleted">
          <span v-format="'#,##0'">已完成里程：{{ qzinfo.ywcXcLcNum }} km</span>
          <span class="right">环比上月同期：<span class="percentage"><i v-if="qzinfo.hbXcLcNum > 0"
                class="el-icon-caret-top"></i>
              <i v-else class="el-icon-caret-bottom"></i>
              {{ qzinfo.hbXcLcNum }}</span></span>
        </div>

      </div>

      <div class="border1 border2">
        <div class="title">
          <div class="line"></div>
          <div class="title_name">本月路赔情况统计</div>
        </div>
        <div class="content">
          <div class="c_left">
            <div>
              <span>路赔事件次数</span>
              <div class="num">
                <span v-format="'#,##0'">{{ pbcData.totalCount }}</span>次
              </div>
            </div>
            <div style="width: 130px">
              <div class="banjie">已办结：{{ pbcData.completedRatio }}%</div>
              <el-progress :stroke-width="10" :show-text="false" :percentage="pbcData.completedRatio"></el-progress>
            </div>
          </div>
          <div class="c_left c_right">
            <div>
              <span>路赔补偿总金额 </span>
              <div class="num">
                <span v-format="'#,##0'">{{ pbcData.totalAmount }}</span>元
              </div>
            </div>
            <div>
              <div class="money">
                <span>已收总金额</span>
                <span class="money_num">{{ pbcData.receivedAmount }}</span>
                <span>元</span>
              </div>
              <div class="money">
                <span>未收总金额 </span>
                <span class="money_num">{{ pbcData.unreceivedAmount }}</span>
                <span>元</span>
              </div>
            </div>
          </div>
        </div>
      </div>


      <div class="border1 border2">
        <div class="title">
          <div class="line"></div>
          <div class="title_name">本月清障救援情况统计</div>
        </div>
        <div class="content">
          <div class="c_left">
            <div>
              <span>清障救援次数 </span>
              <div class="num" style="margin-top: -3px">
                <span v-format="'#,##0'">{{ qzinfo.rescueNum }}</span>次
              </div>
            </div>
            <div>
              <span>作业里程总计</span>
              <div class="num" style="margin-top: -3px">
                <span v-format="'#,##0'">{{ qzinfo.totalMileage }}</span>km
              </div>
            </div>
           
          </div>
          <div class="c_left c_right">
            <div>
              <span>清障救援收入总金额 </span>
              <div class="num">
                <span v-format="'#,##0'">{{ qzinfo.totalAmount }}</span>元
              </div>
            </div>
            <div class="mileageCompleted">
              <span class="right" style="margin: 0">环比上月同期：<span class="percentage"><i v-if="qzinfo.hbTotalAmount > 0"
                    class="el-icon-caret-top"></i>
                  <i v-else class="el-icon-caret-bottom"></i>
                  {{ qzinfo.hbTotalAmount }}%</span></span>
            </div>
          </div>
        </div>
      </div>

      <div class="border1 border2">
        <div class="title">
          <div class="line"></div>
          <div class="title_name">本月涉路施工统计</div>
        </div>
        <div class="content">
          <div class="c_left">
            <div>
              <span>涉路施工次数</span>
              <div class="num">
                <span v-format="'#,##0'">{{ slsgData.totalCount }}</span>次
              </div>
            </div>
            <div class="mileageCompleted">
              <span class="right" style="margin: 0">环比上月同期：<span class="percentage"><i v-if="slsgData.monthCountRatio > 0"
                    class="el-icon-caret-top"></i>
                  <i v-else class="el-icon-caret-bottom"></i>
                  {{ slsgData.monthCountRatio }}%</span></span>
            </div>
       
          </div>
          <div class="c_left c_right">
            <div>
              <span>涉路施工赔补偿总金额</span>
              <div class="num">
                <span v-format="'#,##0'">{{ slsgData.totalAmount }}</span>元
              </div>
            </div>
            <div class="mileageCompleted">
              <span class="right" style="margin: 0">环比上月同期：<span class="percentage"><i
                    v-if="slsgData.monthAmountRatio > 0" class="el-icon-caret-top"></i>
                  <i v-else class="el-icon-caret-bottom"></i>
                  {{ slsgData.monthAmountRatio }}%</span></span>
            </div>
      
          </div>
        </div>
      </div>
    </div>

   


    <div class="home home_middle" style="margin: 0 20px;position: relative;">
      <div class="btn_x" @click="toLaneRouteMap()">
        查看进行中工单
      </div>
      <baidu-map class="map" style="width: 650px; height: 800px" :zoom="8" :scroll-wheel-zoom="true"
        :double-click-zoom="false" center="太原">
        <bm-boundary name="山西省" :strokeWeight="2" strokeColor="#0036FF" fillColor="#D9E5FB"
          :fillOpacity="0.5"></bm-boundary>
        <bm-marker v-for="(item, index) in pList" :position="item" :key="index" @click="handlePoint(item)"></bm-marker>
        <bm-info-window :offset="{ width: 0, height: -28 }" :position="positionx" :show="show">
          <div class="overlay_xx">
            <div style="text-align:left;padding:0 12px;height:24px;line-height:24px;background:#FF6000;color:#fff">【{{
              info.title }}】{{ info.vehcli }}
            </div>
            <div style="padding:0 12px;text-align:left;margin-top:4px"><i class='el-icon-caret-right'></i>任务类型：{{
              info.typeName }}</div>
            <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>时间：{{ info.time }}</div>
            <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>速度：{{ info.speed }}km/h</div>
            <!-- <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>实时里程：0km</div> -->
            <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>位置：{{ info.location }}</div>
            <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>流程节点：{{ info.statusName }}
            </div>
            <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>{{ info.type == 1 ? '巡查' :
              '清障' }}人员：{{ info.usrName }}</div>
            <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>{{ info.type == 1 ? '巡查' :
              '清障' }}开始时间：{{ info.startTime }}
            </div>
            <div style="padding:0 12px 4px;text-align:left;">
              <img src="@/assets/shipin.png" @click="handleSP(info)"
                style="width:20px;height:20px;margin: 10px 10px 0;cursor: pointer;" alt="">
              <img @click="toLaneRouteMap()" src="@/assets/guiji.png" style="width:20px;height:20px;cursor: pointer;"
                alt="">
            </div>
          </div>
        </bm-info-window>
        <!-- <my-overlay :position="positionx">
        </my-overlay> -->
      </baidu-map>
    </div>

        
    <div class="home home_right">
      <div class="border1">
        <div class="title">
          <div class="line"></div>
          <div class="title_name">本月巡查任务统计</div>
        </div>
        <div class="pieList">
          <div class="pie_item">
            <div ref="rws" style="height: 80px; width: 80px"></div>
            <div class="text">已完成任务数</div>
          </div>
          <div class="pie_item">
            <div ref="lds" style="height: 80px; width: 80px"></div>
            <div class="text">已完成路段数</div>
          </div>
          <div class="pie_item">
            <div ref="bms" style="height: 80px; width: 80px"></div>
            <div class="text">已完成公司/部门数</div>
          </div>
        </div>
      </div>
      <div class="border1 border2">
        <div class="title">
          <div class="line"></div>
          <div class="title_name">各公司/各单位赔补偿数量占比</div>
        </div>
        <div ref="pbcChart" style="height: 150px; width: 100%"></div>
      </div>
      <div class="border1 border2">
        <div class="title">
          <div class="line"></div>
          <div class="title_name">各公司/各单位清障救援任务量占比</div>
        </div>
        <div ref="qzjyChart" style="height: 150px; width: 100%"></div>
      </div>
      <div class="border1 border2">
        <div class="title">
          <div class="line"></div>
          <div class="title_name">涉路施工类型</div>
        </div>
        <div ref="slsgChart" style="height: 150px; width: 100%"></div>
      </div>
    </div>



    <template v-if="isVideoPreview">
      <video-preview :show.sync="isVideoPreview" :videoMap='videoMap'></video-preview>
    </template>
  </div>
</template>
<script>
import MyOverlay from '@/components/MyOverlay/index.vue'
import pieChartOption from "./echartsComponents/pieChartOne";
import czllChartOption from "./echartsComponents/pieChartTwo";
import sglxChartOption from "./echartsComponents/pieChartTwo";
import qzjyChartOption from "./echartsComponents/pieChartTwo";
import {
  getClaim,
  getRoadConstruct,
  getCount,
  getInWorkVehicleList,
  getFindLatestGps,
  setGpsList
} from "@/api/home.js";
import { getInfo } from '@/api/clearanceRescue/index.js'
import { gettReportRoadInfo } from '@/api/roadSecurity/index.js'
import moment from "moment";
const VideoPreview = () => import("@/components/VideoPreview/VideoPreview");
export default {
  components: { VideoPreview, MyOverlay, HomeCard },
  data() {
    return {
      info: {},
      isVideoPreview: false,
      timer: null,
      positionx: {},
      videoMap: {},
      show: false,
      pList: [],
      qzinfo: {},
      pbcData: {},
      slsgData: {},
      latArr: []
    };
  },
  mounted() {
    this.getData();
    this.getRoadConstructData();
    this.getCountData();
    this.getinWorkOrderData()
    // this.timer = setInterval(() => {
    //   this.getinWorkOrderData()
    // }, 10000)
  },
  destroyed() {
    clearInterval(this.timer)
  },
  methods: {
    async getinWorkOrderData() {
      const res = await getInWorkVehicleList()
      let arr = []
      res.data.forEach(e => {
        if (e.inWorkVehicleList?.length > 0) {
          e.lat = e.inWorkVehicleList[0].latitude
          e.lng = e.inWorkVehicleList[0].longitude
          e.vehicleIndexCode = e.inWorkVehicleList[0].vehicleIndexCode
        }
        const obj = {
          status: e.status,
          vehicleIndexCode: e.vehicleIndexCode,
          longitude: e.lng,
          latitude: e.lat,
          vehicleNum: e.vehicleNum,
          relationId: e.id,
          type: e.type,
        }
        arr.push(obj)
      })
      this.pList = res.data
      this.setGpsListData(arr)
    },
    async setGpsListData(data) {
      await setGpsList(JSON.stringify(data))
    },
    handleSP(v) {
      console.log(v);
      this.videoMap = v;
      this.isVideoPreview = true
    },
    toLaneRouteMap() {
      this.$router.push({
        path: "/roadSecurity/laneRouteMap",
        query: {
          type: this.info.type,
          id: this.info.id
        }
      })
    },
    async handlePoint(data) {
      this.show = false
      let res = ''
      let info = {}
      if (data.type == 1) {
        res = await gettReportRoadInfo(data.id)
        info.title = res.data.companyDesc + res.data.orgDesc
        info.vehcli = res.data.patrolNub
        info.typeName = '路网巡查'
        info.type = data.type
        info.statusName = res.data.statusName
        info.usrName = res.data.patrolUserName
        info.startTime = res.data.yksTime
        info.startTime = res.data.yksTime
        info.location = res.data?.childList[0]?.location
        info.time = [res.data.yzpTime, res.data.yksTime, res.data.xczTime, res.data.jsTime, res.data.rwjsTime][res.data.status]
      } else {
        res = await getInfo(data.id)
        info.title = res.data.company + res.data.orgDesc
        info.vehcli = res.data.wreckerNumber
        info.typeName = '清障救援'
        info.type = data.type
        info.statusName = res.data.statusName
        info.usrName = res.data.personnel
        info.startTime = res.data.yksTime
        info.location = res.data?.nodeList[0]?.locationName
        info.time = [res.data.ypdTime, res.data.yksTime, res.data.zyzTime, res.data.yjsTime][res.data.status]
      }
      const res2 = await getFindLatestGps(data?.inWorkVehicleList[0]?.vehicleIndexCode)
      // const res2 = await getFindLatestGps('f6f3b847ae434ae8af11a3ff7737ed90')
      info.id = data.id
      info.speed = res2.data[0]?.speed
      this.info = info
      setTimeout(() => {
        this.positionx = { lat: data.lat, lng: data.lng }
        this.show = true
      }, 0)
    },
    async getData() {
      const res = await getClaim({
        yearMonth: moment(new Date()).format("YYYY-MM"),
      });
      this.pbcData = res.data;
      let arr = res.data.statOrgList.map((e) => {
        return {
          value: e.claimCnt,
          name: e.orgDesc,
        };
      });
      let total = 0;
      total = arr.reduce((t, c) => {
        return t + c.value;
      }, 0);
      czllChartOption.init(this.$refs["pbcChart"]);
      czllChartOption.show(arr, "", total);
    },
    async getRoadConstructData() {
      const res = await getRoadConstruct({
        yearMonth: moment(new Date()).format("YYYY-MM"),
      });
      this.slsgData = res.data;
      let arr = res.data.statTypeList.map((e) => {
        return {
          value: e.totalCount,
          name: e.type,
        };
      });
      let total = 0;
      total = arr.reduce((t, c) => {
        return t + c.value;
      }, 0);
      sglxChartOption.init(this.$refs["slsgChart"]);
      sglxChartOption.show(arr, 2, total);
    },

    async getCountData() {
      const res = await getCount({
        yearMonth: moment(new Date()).format("YYYY-MM"),
      });
      this.qzinfo = res.data;
      console.log(this.qzinfo);
      pieChartOption.init(this.$refs["rws"]);
      pieChartOption.show({
        num: res.data.ywcRwNum ? res.data.ywcRwNum : 0,
        color: "#3ED2B9",
      });
      pieChartOption.init(this.$refs["lds"]);
      pieChartOption.show({
        num: res.data.ywcXjLdNum ? res.data.ywcRwNum : 0,
        color: "#0099FF",
      });
      pieChartOption.init(this.$refs["bms"]);
      pieChartOption.show({
        num: res.data.ywcXjRwGsNum ? res.data.ywcXjRwGsNum : 0,
        color: "#CC66CC",
      });
      let arr = res.data.companyGsGdRatioList.map((e) => {
        return {
          value: e.totalCount,
          name: e.company,
        };
      });
      let total = 0;
      total = arr.reduce((t, c) => {
        return t + c.value;
      }, 0);
      qzjyChartOption.init(this.$refs["qzjyChart"]);
      qzjyChartOption.show(arr, 2, total);
    },
  },
};
</script>
<style lang="scss" scoped>
.homepage {
  box-sizing: border-box;
  padding: 14px;
  font-family: Microsoft YaHei;
  font-weight: 400;
  display: flex;
  justify-content: space-between;
  height: 100%;
  overflow: auto;

  .overlay_xx {
    margin: 4px 5px 4px 4px;
    font-size: 14px;
    width: 300px;
    background-color: #FFFFFF;
    color: #000;
    border: 2px solid #FF6000
  }

  .home {
    .btn_x {
      z-index: 999;
      position: absolute;
      right: 20px;
      bottom: 20px;
      padding: 6px 10px;
      border-radius: 3px;
      display: flex;
      justify-content: center;
      align-content: center;
      color: #fff;
      font-size: 14px;
      background: linear-gradient(to right, #AE2FE1, #034DFE);
      cursor: pointer;
    }

    .border1 {
      box-sizing: border-box;
      width: 500px;
      height: 20.5%;
      background: #ffffff;
      border: 1px solid #e4e4e4;
      border-radius: 3px;
      margin-bottom: 16px;
      // padding: 16px 27px;
      color: #444444;

      &:last-child {
        margin-bottom: 0;
      }

      .title {
        display: flex;
        align-items: center;
        padding: 16px 27px 6px;

        .line {
          width: 5px;
          height: 14px;
          background: #2e74ee;
          border-radius: 2px;
        }

        .title_name {
          font-size: 16px;
          color: #1d6dd9;
          line-height: 22px;
          margin-left: 6px;
        }
      }

      .kilometer {
        padding: 26px 27px 16px;

        span {
          font-size: 36px;
          margin-right: 6px;
        }
      }

      .mileageCompleted {
        padding: 0 27px;
        font-size: 14px;

        .right {
          margin-left: 30px;

          .percentage {
            color: #ec4141;
          }
        }
      }
    }

    .border2 {
      height: 25%;

      .content {
        display: flex;
        justify-content: space-between;

        .c_left {
          flex: 1;
          box-sizing: border-box;
          height: 120px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          align-items: center;
          margin-top: 20px;
          text-align: center;

          span {
            font-size: 14px;
          }

          .num {
            margin-top: 10px;

            span {
              color: #fd3000;
              font-size: 30px;
              margin-right: 8px;
            }
          }

          .banjie {
            font-size: 14px;
            color: #222222;
            margin-bottom: 10px;
          }
        }

        .c_right {
          text-align: center;
          border-left: 1px solid #e4e4e4;

          .money {
            color: #222222;
            font-size: 14px;
            margin-top: 6px;

            .money_num {
              color: #ff4800;
            }
          }
        }
      }
    }
  }

  .home_right {
    .pieList {
      display: flex;
      padding: 10px 0;
      text-align: center;
      justify-content: space-around;

      .pie_item {
        display: flex;
        flex-direction: column;
        align-items: center;

        .text {
          font-size: 12px;
          color: #333333;
          margin-top: 6px;
        }
      }
    }
  }
}
</style>