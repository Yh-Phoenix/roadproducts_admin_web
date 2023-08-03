<!-- 清障服务详情 -->
<template>
  <div class="app-container">
    <div class="com_details">
      <div class="title_wrap">
        <div class="title">清障服务基本信息</div>
        <div>
          <el-popover placement="right" trigger="manual"  v-model="visible">
<!--            <el-row >-->
<!--              <div style="font-weight: bold;">请选择回放日期</div>-->
<!--            </el-row>-->
<!--            <br />-->
<!--            <el-row>-->
<!--              <el-date-picker-->
<!--                v-model="videoDate"-->
<!--                type="datetimerange"-->
<!--                range-separator="至"-->
<!--                start-placeholder="请选择回放开始日期"-->
<!--                end-placeholder="请选择回放结束日期"-->
<!--                value-format="timestamp"-->
<!--              >-->
<!--              </el-date-picker>-->
<!--            </el-row>-->
<!--            <br />-->
<!--            <el-row style="text-align: center;">-->
<!--               <el-button @click="toLaneVideoMap(detailInfo)" type="primary">确定</el-button>-->
<!--            </el-row>-->
<!--            <el-button slot="reference"  @click="visible = !visible">查看回放</el-button>-->
            <el-button slot="reference"  @click="toLaneVideoMap(detailInfo)">查看回放</el-button>
          </el-popover>
          <el-button @click="toLaneRouteMap(detailInfo)">查看轨迹</el-button>
        </div>
      </div>
      <el-divider></el-divider>
      <div style="display: flex;justify-content: space-between;">
        <div>
          <div class="tb_list" style="margin-top:0">
            <div class="tb_item">
              <div class="left">签发人:</div>
              <div class="right">{{ detailInfo.singLssue }}</div>
            </div>
            <div class="tb_item">
              <div class="left">签发日期:</div>
              <div class="right">{{ detailInfo.singDate }}</div>
            </div>
          </div>
          <div class="tb_list">
            <div class="tb_item">
              <div class="left">清障路段:</div>
              <div class="right">{{ detailInfo.section }}</div>
            </div>
            <div class="tb_item">
              <div class="left">路线方向:</div>
              <div class="right">{{ detailInfo.direction }}</div>
            </div>
            <div class="tb_item">
              <div class="left">信息来源:</div>
              <div class="right">{{ setRenTxt(detailInfo.sourceId,xxlyList)}}</div>
            </div>
          </div>
          <div class="tb_list" v-for="item in detailInfo.rescueVehicleList" :key="item.id">
            <div class="tb_item">
              <div class="left">客户姓名:</div>
              <div class="right">{{ item.rescuedName }}</div>
            </div>
            <div class="tb_item">
              <div class="left">车牌号码:</div>
              <div class="right">{{ item.rescuedWreckerNumber }}</div>
            </div>
            <div class="tb_item">
              <div class="left">车辆类型:</div>
              <div class="right">{{item.vehicleTypeName}}</div>
            </div>
            <div class="tb_item">
              <div class="left">清障类型:</div>
              <div class="right">{{item.qzLxName}}</div>
            </div>
<!--            <div class="tb_item">-->
<!--              <div class="left">品牌:</div>-->
<!--              <div class="right">{{ detailInfo.brand }}</div>-->
<!--            </div>-->
          </div>
          <div class="tb_list">
            <div class="tb_item">
              <div class="left">清障服务费:</div>
              <div class="right">{{ detailInfo.qzfwf }}元</div>
            </div>
            <!-- <div class="tb_item">
              <div class="left">事故类型:</div>
              <div class="right">{{ sglxList.filter(e => e.dictValue == detailInfo.sglxId)[0] && sglxList.filter(e =>
                e.dictValue == detailInfo.sglxId)[0].dictLabel }}</div>
            </div> -->
            <div class="tb_item">
              <div class="left">事件描述:</div>
              <div class="right">{{ detailInfo.note }}</div>
            </div>
          </div>
          <div class="tb_list">
            <div class="tb_item">
              <div class="left">清障车号:</div>
              <div class="right">{{ detailInfo.wreckerNumber }}</div>
            </div>
            <div class="tb_item">
              <div class="left">清障司机:</div>
              <div class="right">{{ detailInfo.driver }}</div>
            </div>
            <div class="tb_item">
              <div class="left">清障人员:</div>
              <div class="right">{{ detailInfo.personnel }}</div>
            </div>
          </div>
          <div class="tb_list">
            <div class="tb_item">
              <div class="left">出车时间:</div>
              <div class="right">{{ detailInfo.yksTime }}</div>
            </div>
            <div class="tb_item">
              <div class="left">出车里程:</div>
              <div class="right">{{ detailInfo.departureMileage }}</div>
            </div>
            <div class="tb_item">
              <div class="left">清障注意事项:</div>
              <div class="right">{{ detailInfo.node }}</div>
            </div>
          </div>
          <div class="tb_list">
            <div class="tb_item">
              <div class="left">收车时间:</div>
              <div class="right">{{ detailInfo.yddTime }}</div>
            </div>
            <div class="tb_item">
              <div class="left">收车里程:</div>
              <div class="right">{{ detailInfo.collectionMileage }}</div>
            </div>
            <div class="tb_item">
              <div class="left">加油（升）:</div>
              <div class="right">{{ detailInfo.refuel }}</div>
            </div>
          </div>
          <div class="tb_list">
            <!-- <div class="tb_item">
              <div class="left">客户名称:</div>
              <div class="right">{{ detailInfo.rescuedName }}</div>
            </div> -->
            <div class="tb_item">
              <div class="left">清障注意事项:</div>
              <div class="right">{{ detailInfo.record }}</div>
            </div>
          </div>
        </div>
      </div>
      <el-divider></el-divider>
      <div class="title">清障记录</div>
      <el-divider></el-divider>
      <div v-if="detailInfo.nodeList && detailInfo.nodeList.length > 0">
        <div v-for="(item, index) in detailInfo.nodeList" :key="index">({{ index + 1 }}) {{ item.onsiteRecord }}</div>
      </div>
      <el-divider></el-divider>
      <div class="title">流程进度</div>
      <div>
        <div style="margin:20px 0;display: flex;border-left: 5px solid #409EFF;">
          <div style="margin-right: 50px;margin-left: 10px;">救援车：{{ detailInfo.wreckerNumber }}</div>
          <div>救援人员：{{ detailInfo.personnel }}</div>
        </div>
        <el-steps space="14%" :active="active">
          <el-step v-for="(item, index) in stepList" :key="index" :title="item.title" :status="item.status">
            <template slot="description">
              <div>{{ item.time }}</div>
            </template>
          </el-step>
        </el-steps>
      </div>
      <el-divider></el-divider>
      <div class="title">清障照片记录</div>
      <div class="imgList">
        <div class="img_item" v-for="(item, index) in imgList" :key="index">
          <viewer :images="imgList">
            <img style="width: 80px; height: 60px; object-fit: cover" :src="imgUrl + item.fileUrl" alt="" />
          </viewer>
          <span>图片{{ index + 1 }}</span>
        </div>
      </div>
      <el-divider></el-divider>
      <div class="title">清帐记录存档</div>
      <div style="margin-top:20px">
        <el-table :data="detailInfo.attachDocList" style="width: 100%">
          <el-table-column prop="id" align="center" label="被救援车牌号">
          </el-table-column>
          <el-table-column prop="fileType" align="center" label="存档记录">
          </el-table-column>
          <el-table-column prop="" align="center" label="操作">
            <el-button type="text">预览</el-button>
            <el-button type="text">打印</el-button>
            <el-button type="text">下载</el-button>
          </el-table-column>
        </el-table>
      </div>
      <el-divider></el-divider>
      <div>
        <div v-if="edit">
          审批结果：
          <template>
            <el-button style="margin-left:20px" size="small" v-for="(item, index) in statusList" :key="index"
              @click="handleType(item.type)" :type="item.type == param.status ? 'primary' : ''">{{ item.title
              }}</el-button>
          </template>
        </div>
        <div style="margin-top:20px;display: flex;" v-if="edit">
          <div style="flex-shrink: 0;margin-right: 20px;"> 审批意见：</div>
          <el-input v-if="edit" type="textarea" :rows="2" placeholder="请输入内容" v-model="param.spyj">
          </el-input>
        </div>
        <div v-if="info">
          审批结果： {{ detailInfo.statusName }}
        </div>
        <div style="margin-top:20px;display: flex;" v-if="info">
          审批意见：
          {{ detailInfo.spyj }}
        </div>
      </div>
      <!-- 回访 -->
      <div>
        <div class="title">服务质量评价</div>
        <div v-if="hf == 1"><el-rate style="margin:20px 0 30px 0" v-model="zlfw.rate"></el-rate></div>
        <div v-if="hf == 2"><el-rate style="margin:20px 0 30px 0" disabled v-model="detailInfo.rate"></el-rate></div>
        <div v-if="hf == 1"><el-input type="textarea" :rows="4" placeholder="客户意见"
            v-model="zlfw.customerCommt"></el-input>
        </div>
        <div v-if="hf == 2">
          意见：{{ detailInfo.customerCommt }}
        </div>
        <div class="btn">
          <el-button @click="setUp" type="primary" v-if="edit">提交</el-button>
          <el-button @click="handleHF" type="primary" v-if="hf == 1">提交</el-button>
          <el-button @click="goBack">返回</el-button>
        </div>
      </div>
    </div>
    <!--  -->
    <template v-if="isVideoPreview">
      <video-preview :show.sync="isVideoPreview" :videoMap='videoMap'></video-preview>
    </template>
  </div>
</template>

<script>
import moment from "moment";
import { getDictList } from '@/api/common.js'
import { getInfo, addClearanceRescue, editHF } from '@/api/clearanceRescue/index.js'
const VideoPreview = () => import("@/components/VideoPreview/VideoPreview");
export default {
  components: { VideoPreview },
  data() {
    return {
      active:null,
      imgUrl: process.env.VUE_APP_BASE_API,
      zlfw: {
        rate: 0,
        customerCommt: '',
        hfStatus: 1
      },
      imgList: [],
      hf: '',
      edit: false,
      info: false,
      param: {
        status: 6,
        spyj: "",
      },
      detailInfo: {},
      xxlyList: [],
      cxList: [],
      sglxList: [],
      visible:false,
      isVideoPreview:false,
      videoDate:[],
      videoMap:{},

      stepList: [
        {
          title: '开始',
          time: '',
          status: ''
        },
        {
          title: '出发',
          time: '',
          status: ''
        },
        {
          title: '到达',
          time: '',
          status: ''
        },
        {
          title: '作业',
          time: '',
          status: ''
        },
        {
          title: '结束',
          time: '',
          status: ''
        },
        {
          title: '收车',
          time: '',
          status: ''
        },
      ],
      statusList: [
        {
          title: "通过",
          type: 6,
        },
        {
          title: "不通过",
          type: 7,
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
    }
  },
  mounted() {
    this.edit = this.$route.query.type == 'edit' ? true : false
    this.info = this.$route.query.type == 'info' ? true : false;
    this.hf = this.$route.query.type == 'hf' ? 1 : this.$route.query.type == 'xhf' ? 2 : '';
    this.getData()
    this.getCdList()
  },
  methods: {
    setShowStatus() {
      for (let i = 0; i < this.statusList.length; i++) {
        if (this.statusList[i].type == this.param.status) {
          return this.statusList[i].title;
        }
      }
    },
    async handleHF() {
      this.zlfw.id = this.$route.query.id
      const res = await editHF(this.zlfw)
      if (res.code == 200) {
        this.$message.success('回访成功')
        this.goBack();
      }
    },
    toLaneRouteMap(row) {
      console.log(row)
      this.$router.push({
        path: "/roadSecurity/laneRouteMap",
        query: {
          type: 2,
          id: row.id
        }
      })
    },
    setUp() {
      let title = "";
      for (let i = 0; i < this.statusList.length; i++) {
        if (this.statusList[i].type == this.param.status) {
          title = `确认${this.statusList[i].title}审批吗?`;
          break;
        }
      }
      this.$confirm(title, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          const user = this.$store.getters.userInfo
          let obj = {
            id: this.$route.query.id,
            status: this.param.status,
            spyj: this.param.spyj,
            singLssue: user.userName,
            singLssueId: user.userId,
            approver: user.userName
          };
          addClearanceRescue(obj, "edit")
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
            .catch((err) => {
            });
        })
        .catch(() => { });
    },
    toLaneVideoMap(row) {
      // this.visible = !this.visible
      // if(this.videoDate.length != 2){
      //     this.$notify({
      //     title: '警告',
      //     message: '请选择回放日期！',
      //     type: 'warning'
      //   });
      //   return;
      // };
      let startTime =new Date(this.detailInfo.yksTime).getTime()
      let endTime = new Date(this.detailInfo.yjsTime).getTime()
      this.videoMap = {
        vehcli: row.wreckerNumber,
        // startTimeStamp: this.videoDate[0]/1000,
        // endTimeStamp: this.videoDate[1]/1000,
        startTimeStamp: startTime/1000,
        endTimeStamp: endTime/1000,
        playTimeStamp: this.videoDate[0]/1000,
      };
      // this.visible = false;
      this.isVideoPreview = true;
    },
    handleType(type) {
      this.param.status = type;
    },
    async getData() {
      this.imgList = []
      const id = this.$route.query.id
      const res = await getInfo(id)
      this.detailInfo = res.data;
      this.param.status = res.data.status;
      this.param.spyj = res.data.spyj;
      if (this.detailInfo?.nodeList?.length > 0) {
        this.detailInfo.nodeList.forEach(e => {
          this.imgList = [...this.imgList, ...e.fileList]
        })
      };
      let sss = 0;
      if (this.detailInfo.transfer != null) {
        this.stepList.unshift({
          title: '转单',
          time: '',
          status: 'success'
        })
        sss++
        // this.stepList[0].time = this.detailInfo.ypdTime
        // this.stepList[0].status = 'success'
      }
      if (this.detailInfo.ypdTime) {
        this.stepList[0 + sss].time = this.detailInfo.ypdTime
        this.stepList[0 + sss].status = 'finish'
        this.active =1
      }
      if (this.detailInfo.yksTime) {
        this.stepList[1 + sss].time = this.detailInfo.yksTime
        this.stepList[1 + sss].status = 'finish'
        this.active =2
      }
      if (this.detailInfo.yddTime) {
        this.stepList[2 + sss].time = this.detailInfo.yddTime
        this.stepList[2 + sss].status = 'finish'
        this.active =3
      }
      if (this.detailInfo.zyzTime) {
        this.stepList[3 + sss].time = this.detailInfo.zyzTime
        this.stepList[3 + sss].status = 'finish'
        this.active =4
      }
      if (this.detailInfo.yjsTime) {
        this.stepList[4 + sss].time = this.detailInfo.yjsTime
        this.stepList[4 + sss].status = 'finish'
        this.active =5
      }
      if (this.detailInfo.collectionDate) {
        this.stepList[5 + sss].time = this.detailInfo.collectionDate
        this.stepList[5 + sss].status = 'finish'
        this.active =6
      }
    },
    setRenTxt(v,ls){
      console.log(v,ls)
      let n = '';
      ls.forEach((item)=>{
        if(item.dictValue == v) n = item.dictLabel
      })
      return n;
    },
    async getCdList() {
      const res1 = await getDictList({ dictType: 'qzjy_xxly' })
      this.xxlyList = res1.rows
      const res3 = await getDictList({ dictType: 'qzjy_bjyc_type' })
      this.cxList = res3.rows
      const res2 = await getDictList({ dictType: 'qzjy_sglx' })
      this.sglxList = res2.rows
    },
    handleType(type) {
      this.param.status = type
    },
    goBack() {
      this.$router.go(-1)
    }
  }
}
</script>

<style lang="scss" scoped>
.com_details {
  box-sizing: border-box;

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
    }
  }

  .btn {
    margin-top: 40px;
    text-align: center;
  }

  ::v-deep .el-rate__icon {
    font-size: 35px;
  }
}
</style>
