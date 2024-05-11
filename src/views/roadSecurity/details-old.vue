<!-- 巡查详情 -->
<template>
  <div class="app-container">
    <div class="com_details">
      <div class="title_wrap">
        <div class="title">任务工单基本信息</div>
        <div>
          <el-popover placement="right" trigger="manual"  v-model="visible">
            <el-row >
              <div style="font-weight: bold;">请选择回放日期</div>
            </el-row>
            <br />
            <el-row>
              <el-date-picker
                v-model="videoDate"
                type="datetimerange"
                range-separator="至"
                start-placeholder="请选择回放开始日期"
                end-placeholder="请选择回放结束日期"
                value-format="timestamp"
              >
              </el-date-picker>
            </el-row>
            <br />
            <el-row style="text-align: center;">
               <el-button @click="toLaneVideoMap(detailInfo)" type="primary">确定</el-button>
            </el-row>
            <el-button slot="reference"  @click="visible = !visible">查看回放</el-button>
          </el-popover>
          <el-button @click="toLaneRouteMap(detailInfo)">查看轨迹</el-button>
        </div>
      </div>
      <el-divider></el-divider>
      <div style="display: flex; justify-content: space-between">
        <div>
          <div class="tb_list" style="margin-top: 0">
            <div class="tb_item">
              <div class="left">工单编号:</div>
              <div class="right">{{ detailInfo.businessId }}</div>
            </div>
          </div>
          <div class="tb_list">
            <div class="tb_item">
              <div class="left">所属公司:</div>
              <div class="right">{{ detailInfo.companyDesc }}</div>
            </div>
            <div class="tb_item">
              <div class="left">签发领导:</div>
              <div class="right">{{ detailInfo.signer }}</div>
            </div>
            <div class="tb_item">
              <div class="left">签发日期:</div>
              <div class="right">{{ detailInfo.qfrqTime }}</div>
            </div>
          </div>
          <div class="tb_list">
            <div class="tb_item">
              <div class="left">巡查时间:</div>
              <div class="right">
                <!-- {{ detailInfo.patrolDate }} -->
                {{ detailInfo.rwksTime }}~{{ detailInfo.rwjsTime }}
              </div>
            </div>
            <div class="tb_item">
              <div class="left">巡查路段:</div>
              <div class="right">{{ detailInfo.patrolRoad }}</div>
            </div>
            <div class="tb_item">
              <div class="left">巡查车辆:</div>
              <div class="right">{{ detailInfo.patrolNub }}</div>
            </div>
          </div>
          <!-- <div class="tb_list">
            <div class="tb_item">
              <div class="left">巡查班长:</div>
              <div class="right">{{ detailInfo.leader }}</div>
            </div>
            <div class="tb_item">
              <div class="left">巡查车辆:</div>
              <div class="right">{{ detailInfo.patrolNub }}</div>
            </div>
            <div class="tb_item">
              <div class="left">巡查司机:</div>
              <div class="right">{{ detailInfo.driver }}</div>
            </div>
          </div> -->
          <div class="tb_list">
            <div class="tb_item">
              <div class="left">巡查人员:</div>
              <div class="right">{{ detailInfo.patrolUserName }}</div>
            </div>
            <div class="tb_item">
              <div class="left">签发次数:</div>
              <div class="right">{{ detailInfo.signNum }}</div>
              <!-- <div class="right">{{ detailInfo.patrolTimes }}</div> -->
            </div>
            <div class="tb_item">
              <div class="left">巡查注意事项:</div>
              <div class="right">{{ detailInfo.inspectionPrecautions }}</div>
            </div>
          </div>
        </div>
      </div>
      <el-divider></el-divider>
      <div class="title">巡查情况</div>
      <el-divider></el-divider>
      <div style="display: flex; justify-content: space-between" v-for="(item, index) in detailInfo.childList"
        :key="item.id">
        <div>
          <div class="tb_item">
            <!-- <div class="left" style="color:#409eff">巡查第{{ index + 1 }}次</div> -->
            <div class="left" style="color:#409eff">{{ detailInfo.patrolTimesName }}</div>
          </div>
          <div class="tb_list" style="margin-top: 16px">
            <div class="tb_item">
              <div class="left">出车时间:</div>
              <div class="right">{{ item.startTime }}</div>
            </div>
            <div class="tb_item">
              <div class="left">出车里程指数:</div>
              <div class="right">{{ item.startMileage }}</div>
            </div>
            <div class="tb_item">
              <div class="left">车况:</div>
              <div class="right">{{ item.carCondition }}</div>
            </div>
          </div>
          <div class="tb_list">
            <div class="tb_item">
              <div class="left">收车时间:</div>
              <div class="right">{{ item.endTime }}</div>
            </div>
            <div class="tb_item">
              <div class="left">巡查里程:</div>
              <div class="right">{{ renXcli(item)}}</div>
            </div>
          </div>
          <div class="tb_list">
            <div class="tb_item">
              <div class="left">收车里程指数:</div>
              <div class="right">{{ item.endMileage }}</div>
            </div>
            <div class="tb_item">
              <div class="left">车辆运行和设备器材使用情况:</div>
              <div class="right">{{ item.healthDesc }}</div>
            </div>
            <div class="tb_item">
              <div class="left">加油情况:</div>
              <div class="right">{{ item.refuelDesc }}</div>
            </div>
            <div class="tb_item">
              <div class="left">备注:</div>
              <div class="right">{{ item.remark }}</div>
            </div>
          </div>
          <div class="tb_list">
            <div class="tb_item">
              <div class="left">天气:</div>
              <div class="right">{{ item.weather }}</div>
            </div>
            <div class="tb_item">
              <div class="left">路况:</div>
              <div class="right">{{ item.roadConditions }}</div>
            </div>
            <div class="tb_item">
              <div class="left">桥隧:</div>
              <div class="right">{{ item.bridgesTunnels }}</div>
            </div>
          </div>
          <div class="tb_list">
            <div class="tb_item">
              <div class="left">控制区:</div>
              <div class="right">{{ item.controlArea }}</div>
            </div>
            <div class="tb_item">
              <div class="left">路产设施:</div>
              <div class="right">{{ item.roadFacilities }}</div>
            </div>
            <div class="tb_item">
              <div class="left">涉路施工:</div>
              <div class="right">{{ item.roadConstruction }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <el-divider></el-divider>
    <div class="title">巡查记事记录</div>
    <el-divider></el-divider>
    <div v-for="(item, idx) in detailInfo.nodeList" :key="idx">
      <div>({{ idx + 1 }}) {{ item.patrolDesc }}</div>
    </div>
    <el-divider></el-divider>
    <div class="title">流程进度</div>
    <div>
      <div
        style="margin: 20px 0; display: flex; border-left: 5px solid #409eff"
      >
        <div style="margin-right: 50px; margin-left: 10px">
          巡查车辆：{{ detailInfo.patrolNub }}
        </div>
        <div>巡查班长：{{ detailInfo.leader }}</div>
      </div>
      <el-steps space="14%">
        <el-step
          v-for="(item, index) in stepList"
          :key="index"
          :title="item.title"
          :status="item.status"
        >
          <template slot="description">
            <div>{{ item.time }}</div>
          </template>
        </el-step>
      </el-steps>
    </div>
    <el-divider></el-divider>
    <div class="title">巡查照片记录</div>
    <div class="imgList">
      <div class="img_item" v-for="(item, index) in imgList" :key="index">
        <viewer :images="imgList">
          <img
            style="width: 80px; height: 60px; object-fit: cover"
            :src="imgUrl + item.fileUrl"
            alt=""
          />
        </viewer>
        <span>图片{{ index + 1 }}</span>
      </div>
    </div>
    <el-divider></el-divider>
    <div>
      <div v-if="edit">
        审核结果
        <el-button
          style="margin-left: 20px"
          size="small"
          v-for="(item, index) in statusList"
          :key="index"
          @click="handleType(item.type)"
          :type="item.type == param.status ? 'primary' : ''"
          >{{ item.title }}</el-button
        >
      </div>
      <div v-if="edit" style="margin-top: 20px; display: flex">
        <div style="flex-shrink: 0; margin-right: 20px">审核意见</div>
        <el-input
          type="textarea"
          :rows="2"
          placeholder="请输入内容"
          v-model="param.spyj"
        >
        </el-input>
      </div>
      <div v-if="info">审核结果：{{ detailInfo.statusName }}</div>
      <div v-if="info" style="margin-top: 20px">
        审核意见：{{ detailInfo.spyj }}
      </div>
      <div class="btn">
        <el-button @click="setUp" type="primary" v-if="edit">提交</el-button>
        <el-button @click="goBack">返回</el-button>
      </div>
    </div>
    <!--  -->
    <template v-if="isVideoPreview">
      <video-preview :show.sync="isVideoPreview" :videoMap='videoMap'></video-preview>
    </template>
  </div>
</template>

<script>
import { gettReportRoadInfo, reqjt } from "@/api/roadSecurity/index.js";
import { gettVehicleInfo } from "@/api/common.js";
const VideoPreview = () => import("@/components/VideoPreview/VideoPreview");
export default {
  components: { VideoPreview },
  data() {
    return {
      visible:false,
      isVideoPreview:false,
      videoDate:[],
      videoMap:{},
      cllist: [],
      edit: false,
      info: false,
      stepList: [
        {
          title: "签发",
          time: "",
          status: "",
        },
        {
          title: "开始",
          time: "",
          status: "",
        },
        {
          title: "巡查中",
          time: "",
          status: "",
        },
        {
          title: "结束",
          time: "",
          status: "",
        },
      ],
      imgList: [],
      imgUrl: process.env.VUE_APP_BASE_API,
      detailInfo: {},
      statusList: [
        {
          title: "通过",
          type: 4,
        },
        {
          title: "不通过",
          type: 5,
        },
        // {
        //   title: "终止",
        //   type: 6,
        // },
        // {
        //   title: "忽略",
        //   type: 9,
        // },
      ],
      param: {
        status: 4,
        spyj: "",
      },
    };
  },
  mounted() {
    this.edit = this.$route.query.type == "edit" ? true : false;
    this.info = this.$route.query.type == "info" ? true : false;
    this.getData();
  },
  methods: {
    toLaneVideoMap(row) {
      if(this.videoDate.length != 2){
          this.$notify({
          title: '警告',
          message: '请选择回放日期！',
          type: 'warning'
        });
        return;
      };
      this.videoMap = {
        vehcli: row.patrolNub,
        startTimeStamp: this.videoDate[0]/1000,
        endTimeStamp: this.videoDate[1]/1000,
        playTimeStamp: this.videoDate[0]/1000,
      };
      this.visible = false;
      this.isVideoPreview = true;
    },
    toLaneRouteMap(row) {
      console.log(row);
      this.$router.push({
        path: "/roadSecurity/laneRouteMap",
        query: {
          type: 1,
          id: row.id,
        },
      });
    },
    renXcli(item){
      if(!item.endMileage) item.endMileage = 0
      if(!item.startMileage) item.startMileage = 0
      return Number(item.endMileage)-Number(item.startMileage)
    },
    setUp() {
      let title = "";
      for (let i = 0; i < this.statusList.length; i++) {
        if (this.statusList[i].type == this.param.status) {
          title = `确认${this.statusList[i].title}审核吗?`;
          break;
        }
      }
      this.$confirm(title, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          let obj = {
            id: this.$route.query.id,
            status: this.param.status,
            spyj: this.param.spyj,
          };
          reqjt(obj)
            .then((res) => {
              let { code, msg } = res;
              if (code == 200) {
                this.$message({
                  message: msg,
                  type: "success",
                });
                this.goBack();
              }
            })
            .catch((err) => {});
        })
        .catch(() => {});
    },
    async getData() {
      const user = this.$store.getters.userInfo;
      const res2 = await gettVehicleInfo({ orgId: user.deptId });
      this.cllist = res2.rows;
      this.imgList = [];
      const id = this.$route.query.id;
      const res = await gettReportRoadInfo(id);
      this.detailInfo = res.data;
      this.detailInfo.nodeList = res.data.nodeList || [];
      if (this.detailInfo.nodeList.length > 0) {
        this.detailInfo.nodeList.forEach((e) => {
          this.imgList = [...this.imgList, ...e.fileList];
        });
      }
      let sss = 0;
      if (this.detailInfo.transfer != null) {
        this.stepList.unshift({
          title: "转单",
          time: "",
          status: "success",
        });
        sss++;
      }
      if (this.detailInfo.yzpTime) {
        this.stepList[0 + sss].time = this.detailInfo.yzpTime;
        this.stepList[0 + sss].status = "success";
      }
      if (this.detailInfo.yksTime) {
        this.stepList[1 + sss].time = this.detailInfo.yksTime;
        this.stepList[1 + sss].status = "success";
      }
      if (this.detailInfo.xczTime) {
        this.stepList[2 + sss].time = this.detailInfo.xczTime;
        this.stepList[2 + sss].status = "success";
      }
      if (this.detailInfo.jsTime) {
        this.stepList[3 + sss].time = this.detailInfo.jsTime;
        this.stepList[3 + sss].status = "success";
      }
      // this.detailInfo.patrolNub = res2.rows.filter(e => e.id == this.detailInfo.patrolNubId)[0]?.vehicleNo
      // let ls = res.data.roadList,
      //   arr = [];

      // for (let i = 0; i < ls.length; i++) {
      //   arr.push(ls[i].roadTypeName);
      //   arr.push(ls[i].roadDesc);
      //   if (ls[i].startDirection) {
      //     arr.push(ls[i].startDirection);
      //   }
      //   if (ls[i].endDirection) {
      //     arr.push(ls[i].endDirection);
      //   }
      // }
      let arr = res.data.roadList.map(e => e.roadDesc)
      this.detailInfo.patrolRoad = arr.join(",");
    },
    handleType(type) {
      this.param.status = type;
    },
    goBack() {
      this.$router.go(-1);
    },
  },
};
</script>

<style lang="scss" scoped>
.title_wrap{
    display: flex;
    align-items: center;
    justify-content:space-between;
  }
.title {
  font-size: 17px;
  font-weight: bold;
}

.tb_list {
  margin-top: 20px;
  color: #666;
  font-size: 14px;
  display: flex;

  .tb_item {
    display: flex;
    width: 460px;

    .left {
      width: 100px;
      color: #333;
    }
  }
}

.status {
  margin-right: 40px;
  font-size: 20px;

  .top {
    color: #666;
    font-size: 14px;
  }
}

.imgList {
  display: flex;
  width: 80px;
  height: 100px;
  margin-top: 20px;

  .img_item {
    margin-right: 20px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    border: 1px solid #ccc;
    border-radius: 4px;
    cursor: pointer;
  }
}

.btn {
  margin-top: 40px;
  text-align: center;
}
.item_r_info{
  padding: 0 20px;
  .title_item{
    margin-bottom: 20px;
    color: rgb(64, 158, 255);
  }
}
.item_r_info+.item_r_info{
  margin-top: 40px;
}
</style>
