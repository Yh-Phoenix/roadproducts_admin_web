<!-- 无人机详情 -->
<template>
  <div class="app-container">
    <div class="card">
      <div class="title_wrap">
        <div class="title">基本信息</div>
      </div>

      <div>
        <el-row>
          <el-col :span="4">
            <div class="tb_list" style="margin-top: 0">
              <div class="tb_item">
                <div class="left">工单编号:</div>
                <div class="right" :title="detailInfo.id">
                  {{ detailInfo.id }}
                </div>
              </div>
            </div>
          </el-col>

          <el-col :span="4">
            <div class="tb_item">
              <div class="left">单位名称:</div>
              <div class="right" :title="detailInfo.companyName">
                {{ detailInfo.companyName }}
              </div>
            </div>
          </el-col>

          <el-col :span="4">
            <div class="tb_item">
              <div class="left">部门名称:</div>
              <div class="right" :title="detailInfo.orgName">
                {{ detailInfo.orgName }}
              </div>
            </div>
          </el-col>
                 <el-col :span="4">
            <div class="tb_item">
              <div class="left">任务日期:</div>
              <div class="right" :title="detailInfo.taskTime">
                {{ detailInfo.taskTime }}
              </div>
            </div>
          </el-col>
          <el-col :span="4">
            <div class="tb_item">
              <div class="left">派发日期:</div>
              <div class="right" :title="detailInfo.pfTime">
                {{ detailInfo.pfTime }}
              </div>
            </div>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="4">
            <div class="tb_item">
              <div class="left">路段:</div>
              <div class="right" :title="detailInfo.roadName">
                {{ detailInfo.roadName || '' }}
              </div>
            </div>
          </el-col>


          <el-col :span="4">
            <div class="tb_item">
              <div class="left">无人机名称:</div>
              <div class="right" :title="detailInfo.droneName">
                {{ detailInfo.droneName }}
              </div>
            </div>
          </el-col>
        </el-row>

        <!-- <el-row>
          <el-col :span="16">
            <div class="tb_item">
              <div class="left">审核人员:</div>
              <div class="right" :title="detailInfo.approvalUserNames">
                {{ detailInfo.approvalUserNames }}
              </div>
            </div>
          </el-col>
        </el-row> -->
      </div>
    </div>


    <div class="card">
      <div class="title">流程进度</div>
      <div style="padding: 0 35px">
        <div style="margin: 20px 0; display: flex; border-left: 5px solid #409eff">
          <div style="margin-right: 50px; margin-left: 10px">
            巡查无人机：{{ detailInfo.droneName }}
          </div>
        </div>
        <el-steps space="14%" :active="active">
          <el-step v-for="(item, index) in stepList" :key="index" :title="item.title" :status="item.status">
            <template slot="description">
              <div>{{ item.time }}</div>
            </template>
          </el-step>
        </el-steps>
      </div>
    </div>

    <div class="card" v-if="detailInfo.nodeList && detailInfo.nodeList.length>0">
      <div class="title">巡查记事</div>
      <el-table :data="detailInfo.nodeList" style="width: 96%; margin: 0 30px">
          <el-table-column label="路段" align="center">
            <template slot-scope="scope">
              {{scope.row.roadName }}
            </template>
          </el-table-column>
            <el-table-column label="异常描述" align="center">
            <template slot-scope="scope">
              {{scope.row.abnormalDesc }}
            </template>
          </el-table-column>
            <el-table-column label="时间" align="center">
            <template slot-scope="scope">
              {{scope.row.time }}
            </template>
          </el-table-column>
            <el-table-column label="桩号" align="center">
            <template slot-scope="scope">
              K{{scope.row.stakeK }} + {{scope.row.stakeM }}
            </template>
          </el-table-column>
            <el-table-column label="照片" align="center">
            <template slot-scope="scope">
                <el-image style="width: 100px; height: 100px" :src="src + item.fileUrl" v-for="(item, index) in scope.row.photoList"
                  :preview-src-list="[src + item.fileUrl]">
                </el-image>
              </template>
          </el-table-column>
      </el-table>
    </div>

    <div class="card">
      <div class="title">照片记录</div>
        <el-table :data="[detailInfo]" style="width: 96%; margin: 0 30px">
            <el-table-column label="出发前照片" align="center">
              <template slot-scope="scope" v-for="(item, index) in detailInfo.ksPhotoList">
                <el-image style="width: 100px; height: 100px" :src="src + item.fileUrl"
                  :preview-src-list="[src + item.fileUrl]">
                </el-image>
              </template>
            </el-table-column>
            <el-table-column label="结束照片" align="center">
              <template slot-scope="scope" v-for="(item, index) in detailInfo.jsPhotoList">
                <el-image style="width: 100px; height: 100px" :src="src + item.fileUrl"
                  :preview-src-list="[src + item.fileUrl]">
                </el-image>
              </template>
            </el-table-column>
            <el-table-column label="收机照片" align="center">
              <template slot-scope="scope" v-for="(item, index) in detailInfo.sjPhotoList">
                <el-image style="width: 100px; height: 100px" :src="src + item.fileUrl"
                  :preview-src-list="[src + item.fileUrl]">
                </el-image>
              </template>
            </el-table-column>
        </el-table>
    </div>
    <!-- 审核记录 -->
    <div class="card" v-if="detailInfo.processList && detailInfo.processList.length > 0">
      <div class="title">审核记录</div>
      <div style="padding: 0 0 0 44px" v-for="p in detailInfo.processList" :key="p.id + Date.now()">
        <el-row>
          <el-col :span="4">
            <div class="tb_list" style="margin-top: 0">
              <div class="tb_item">
                <div class="left">时间:</div>
                <div class="right" :title="p.processTime">
                  {{ p.processTime }}
                </div>
              </div>
            </div>
          </el-col>
          <el-col :span="4">
            <div class="tb_list" style="margin-top: 0">
              <div class="tb_item">
                <div class="left">操作人:</div>
                <div class="right" :title="p.userName">{{ p.userName }}</div>
              </div>
            </div>
          </el-col>
          <el-col :span="4">
            <div class="tb_list" style="margin-top: 0">
              <div class="tb_item">
                <div class="left">审核状态:</div>
                <div class="right" :title="p.processStatus">
                  {{ p.processStatus }}
                </div>
              </div>
            </div>
          </el-col>
          <el-col :span="4">
            <div class="tb_list" style="margin-top: 0">
              <div class="tb_item">
                <div class="left">审核意见:</div>
                <div class="right" :title="p.systemMsg">{{ p.systemMsg }}</div>
              </div>
            </div>
          </el-col>
        </el-row>
      </div>
    </div>


    <div v-if="edit || info">
      <div v-if="edit">
        审核结果
        <el-button style="margin-left: 20px" size="small" v-for="(item, index) in statusList" :key="index"
          @click="handleType(item.type)" :type="item.type == param.status ? 'primary' : ''">{{ item.title }}</el-button>
      </div>
      <div v-if="edit" style="margin-top: 20px; display: flex">
        <div style="flex-shrink: 0; margin-right: 20px">审核意见</div>
        <el-input type="textarea" :rows="2" placeholder="请输入内容" v-model="param.approvalComment">
        </el-input>
      </div>
    </div>
    <div class="btn">
      <el-button @click="setUp" type="primary" v-if="edit">审核</el-button>
      <el-button @click="goBack">返回</el-button>
    </div>
  </div>
</template>

<script>
import { reqjt, auditRecord } from "@/api/roadSecurity/index.js";
import { getDroneDetail,updateDrone } from '@/api/drone'
export default {
  dicts: ['patrol_type_v1'],
  data() {
    return {
      isAudit: false,
      startStatusList: [
        {
          title: "通过",
          type: 2,
        },
        {
          title: "不通过",
          type: 3,
        },
      ],
      src: process.env.VUE_APP_BASE_API,
      active: null,
      visible: false,
      isVideoPreview: false,
      videoDate: [],
      videoMap: {},
      cllist: [],
      edit: false,
      info: false,
      stepList: [
        {
          title: "开始",
          time: "",
          status: "",
        },
        {
          title: "任务中",
          time: "",
          status: "",
        },
        {
          title: "结束",
          time: "",
          status: "",
        },
        {
          title: "收机",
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
          type: 6,
        },
        {
          title: "不通过",
          type: 7,
        },
      ],
      param: {
        status:6,
        spyj: "",
      },
      // 巡查基础数据表格
      basicsData: [
        {
          label: '基础信息',
          text: '状态'
        }
      ],
    };
  },
  mounted() {
    this.edit = this.$route.query.type == "edit" ? true : false;
    this.info = this.$route.query.type == "info" ? true : false;
    this.isAudit = this.$route.query.type == "audit" ? true : false;
    this.getData();

  },
  methods: {
    handleType(e){
      this.param.status = e
    },
    // 调度任务详情和路赔详情
    toDetailsView(id, type) {
      let path = type ? "/orderList/datails" : '/compensationManagement/compensationDetails'
      this.$router.push({
        path: path,
        query: {
          id,
          isParentId: type
        },
      });
    },

    // 巡查记事是否有异常
    isAbnormal(data, patrolType) {
      let str = '正常'
      if (data) {
        str = data.find(t => t.patrolType == patrolType) ? '有异常' : '正常'

      }

      return str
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
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true; // 开启确定按钮的 loading 状态
            let obj = {
              id: this.$route.query.id,
              status: this.param.status,
              approvalComment: this.param.approvalComment,
            };
            updateDrone(obj).then((res) => {
              let { code, msg } = res;
              if (code == 200) {
                this.$message({
                  message: msg,
                  type: "success",
                });
                this.goBack();
                instance.confirmButtonLoading = false; // 关闭确定按钮的 loading 状态
              }
            }).catch(reason => {
              instance.confirmButtonLoading = false; // 关闭确定按钮的 loading 状态
            })
            done(); // 关闭 confirm 弹窗
          } else {
            done(); // 关闭 confirm 弹窗
          }
        }
      }).then(res => { }).catch(reason => { })
    },
    async getData() {
      const id = this.$route.query.id;
      const res = await getDroneDetail(id);
      this.detailInfo = res.data;
      this.detailInfo.nodeList = res.data.nodeList || [];
      if (this.detailInfo.ksTime) {
        this.stepList[0].time = this.detailInfo.ksTime;
        this.stepList[0].status = "finish";
        this.active = 1;
      }

      if (this.detailInfo.status == 3) {
        this.stepList[1].status = "finish";
        this.active = 2;
      }
      if (this.detailInfo.jsTime) {
        this.stepList[1].status = "finish";
        this.stepList[2].time = this.detailInfo.jsTime;
        this.stepList[2].status = "finish";
        this.active = 3;
      }
      if (this.detailInfo.sjTime) {
        this.stepList[3].time = this.detailInfo.sjTime
        this.stepList[3].status = "finish";
        this.active = 4;
      }

    },
    goBack() {
      this.$router.go(-1);
    },
  },
};
</script>

<style lang="scss" scoped>
.app-container {
  background-color: #edf1f5;
  min-height: 100vh;

  .card {
    background-color: #fff;
    padding: 0 0 20px 0;
    margin-bottom: 20px;
    //min-height: 150px;

    .old-system-import {
      ul {
        border: 1px solid #eee;
        padding: 15px;
        display: flex;
        flex-direction: column;
      }

      ul li {
        list-style: none;
        display: flex;
        align-items: center;
        line-height: 18px;
        background-color: #f2f2f2;
        padding: 15px 0;
        border: 1px solid #eee;

        .tb_item {
          width: 25%;
          display: flex;
          justify-content: center;
          border-right: 1px solid #ccc;
        }

        &:last-child {
          background-color: #fff;

          .tb_item {
            border-right: none;

          }
        }
      }
    }

    .tb_item {
      display: flex;
      padding-left: 40px;
    }

    .title {
      width: 108px;
      height: 36px;
      line-height: 36px;
      background: #e1f1ff;
      border-radius: 4px;
      text-align: center;
      box-sizing: border-box;
      border-bottom-right-radius: 999px;
      position: relative;
      margin-bottom: 15px;

      &::before {
        display: block;
        content: "";
        width: 3px;
        height: 14px;
        background: #349dff;
        border-radius: 1px;
        position: absolute;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
      }
    }
  }
}

.title_wrap {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.title {
  // font-size: 17px;
  // font-weight: bold;
}

.over {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

// display: flex;

.tb_item {
  display: flex;
  // width: 460px;
  min-height: 40px;
  line-height: 40px;

  .left {
    // width: 100px;
    color: #666666;
    margin-right: 10px;
    // display: inline-block;
  }

  .right {
    color: #000000;
    //width:200px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    flex: 1;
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

.item_r_info {
  padding: 0 20px;

  .title_item {
    margin-bottom: 20px;
    color: rgb(64, 158, 255);
  }
}

.item_r_info+.item_r_info {
  margin-top: 40px;
}

.shenpi-item {
  padding: 0 0 16px 44px;
}

::v-deep .el-textarea__inner {
  width: 584px;
}

.fileName {
  margin-left: 20px;
  color: #46a6ff;
  cursor: pointer;
}
</style>
