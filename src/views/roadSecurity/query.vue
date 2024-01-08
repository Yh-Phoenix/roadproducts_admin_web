<!-- 路网巡查查询 -->
<template>
  <div class="app-container">
    <div class="params">
      <el-form :inline="true" ref="ruleForm" :model="formInline">
        <el-form-item label="单位名称" prop="companyId">
          <el-select
            v-model="formInline.companyId"
            clearable
            placeholder="请选择"
            @change="deptTreeChange"
          >
            <el-option
              v-for="item in depList"
              :key="item.deptId"
              :label="item.deptName"
              :value="item.deptId"
            ></el-option>
          </el-select>
          <!-- <DeptTree @changeFn="deptTreeChange"></DeptTree> -->
        </el-form-item>
        <el-form-item label="部门名称" prop="orgId">
          <!-- <el-select v-model="formInline.orgId" clearable placeholder="请选择">
            <el-option
              v-for="item in depList"
              :key="item.deptId"
              :label="item.deptName"
              :value="item.deptId"
            ></el-option>
          </el-select> -->

          <el-cascader
            :show-all-levels="false"
            :key="cascaderKey"
            :disabled="!formInline.companyId"
            :options="orgList"
            @change="handleChange"
            :props="{ value: 'id' }"
            ref="cascader"
          ></el-cascader>
        </el-form-item>

        <el-form-item label="巡查路段" prop="patrolRoadId">
          <el-select
            v-model="formInline.patrolRoadId"
            clearable
            placeholder="请选择"
          >
            <el-option
              v-for="item in lxList"
              :key="item.id"
              :label="item.roadDesc"
              :value="item.id"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="巡查时间" prop="xcdate">
          <el-date-picker
            v-model="formInline.xcdate"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
          >
          </el-date-picker>
          <!-- <el-date-picker v-model="formInline.patrolDate"  value-format="yyyy-MM-dd" type="date"  placeholder="选择日期时间">
        </el-date-picker> -->
        </el-form-item>

        <el-form-item label="任务状态" prop="status">
          <el-select v-model="status" clearable placeholder="请选择">
            <el-option
              v-for="item in statusOpt"
              :key="item.id"
              :label="item.label"
              :value="item.val"
            ></el-option>
          </el-select>
        </el-form-item>

        <!-- <el-form-item label="业务编号" prop="businessId">
          <el-input v-model="formInline.businessId" clearable placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="业务状态" prop="status">
          <el-select v-model="formInline.status" clearable placeholder="请选择">
            <el-option v-for="item in statusList" :key="item.type" :label="item.name" :value="item.type"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="记录人" prop="reporter">
          <el-input v-model="formInline.reporter" clearable placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="记录时间" prop="date">
          <el-date-picker v-model="formInline.date" type="daterange" range-separator="至" start-placeholder="开始日期"
            end-placeholder="结束日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="上报人" prop="uploader">
          <el-input v-model="formInline.uploader" clearable placeholder="请输入"></el-input>
        </el-form-item> -->

        <el-form-item label="工单是否回退" prop="optReturn">
          <el-select
            v-model="formInline.optReturn"
            clearable
            placeholder="请选择"
          >
            <el-option
              v-for="item in optReturnList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="getData">查询</el-button>
          <el-button @click="resetForm('ruleForm')">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <!-- 表格数据 -->
    <div>
      <vxe-grid
        highlight-hover-row
        stripe
        resizable
        auto-resize
        max-height="600"
        @page-change="handlePageChange"
        :pager-config="table.page"
        :loading="table.loading"
        :columns="columns"
        :data="table.datas"
        @sort-change="sortChange"
        :sort-config="{remote:true}"
      >
        <template #patrolNubId="{ row }">
          {{
            cllist.filter((e) => e.id == row.patrolNubId)[0] &&
            cllist.filter((e) => e.id == row.patrolNubId)[0].vehicleNo
          }}
        </template>
        <template #option="{ row }">
          <!-- <el-popover placement="right" trigger="manual" v-model="visible">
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
               <el-button @click="toLaneVideoMap(row)" type="primary">确定</el-button>
            </el-row>
            <el-button slot="reference" @click="visible = !visible" type="text">查看回放</el-button>
          </el-popover>

          <el-button type="text" @click="toLaneRouteMap(row)"
            >查看轨迹</el-button
          > -->
          <el-row>
            <el-col :span="6">
              <el-button type="text" @click="handleDetail(row)">查看</el-button>
            </el-col>
            <el-col :span="6">
              <el-button type="text" @click="handlePrint(row)">打印</el-button>
            </el-col>

            <!-- <el-col :span="6">
              <el-button type="text" @click="handleDelete(row)">删除</el-button>
            </el-col> -->

            <el-col :span="6" v-hasPermi="['system:workOrderReturn:workOrderReturn']">
              <el-button type="text" @click="handleFallback(row)"
                >回退</el-button
              >
            </el-col>
          </el-row>
        </template>
        <template #rwksTime="{ row }">
          {{ row.rwksTime + "~" + row.rwjsTime }}
          <!-- {{ row.patrolDate }} -->
        </template>
      </vxe-grid>
    </div>
    <!--  -->
    <template v-if="isVideoPreview">
      <video-preview
        :show.sync="isVideoPreview"
        :videoMap="videoMap"
      ></video-preview>
    </template>
  </div>
</template>

<script>
import moment from "moment";
import {
  getcxList,
  reqTReportRoadInfoRemove,
  fallback,
} from "@/api/roadSecurity/index.js";
import {
  getDeptList,
  gettVehicleInfo,
  getMainRoadInfoList,
  getDeptListByUser,
  workOrderFallback,
  getDepartmentList,
} from "@/api/common.js";
const VideoPreview = () => import("@/components/VideoPreview/VideoPreview");
import DeptTree from "@/components/DeptTree/index.vue";
export default {
  components: { VideoPreview, DeptTree },
  name:'RoadSecurityQuery',
  data() {
    return {
      //工单是否回退筛选条件
      optReturnList: [
        {
          label: "否",
          value: 0,
        },
        {
          label: "是",
          value: 1,
        },
      ],

      // 联级选择器的key
      cascaderKey: 0,
      // 状态
      status: "",
      fallbackAuthority: "",
      //  状态下拉框数据
      statusOpt: [
        {
          id: 0,
          val: 3,
          label: "已完结",
        },
        {
          id: 1,
          val: 6,
          label: "已取消",
        },
      ],
      visible: false,
      isVideoPreview: false,
      videoDate: [],
      cllist: [],
      videoMap: {},
      formInline: {
        companyId: "",
        orgId: "",
        status: "",
        date: [],
        xcdate: [],
        patrolRoadId: "",
        patrolDate: "",
        reporter: "",
        startTime: "",
        endTime: "",
        beginReportTime: "",
        endReportTime: "",
        businessId: "",
        uploader: "",
        optReturn: "",
        isAsc:null
      },
      businessTypeList: [],
      depList: [],
      orgList: [],
      lxList: [],
      statusList: [
        {
          type: 0,
          name: "已指派",
        },
        {
          type: 1,
          name: "已开始",
        },
        {
          type: 2,
          name: "巡查中",
        },
        {
          type: 3,
          name: "已结束",
        },
        {
          type: 4,
          name: "完结",
        },
        {
          type: 5,
          name: "终止",
        },
        {
          type: 9,
          name: "忽略",
        },
      ],
      // 表格配置
      table: {
        loading: false,
        page: {
          total: 0,
          currentPage: 1,
          pageSize: 10,
          align: "left",
          pageSizes: [10, 20, 50],
          layouts: [
            "Sizes",
            "PrevJump",
            "PrevPage",
            "Number",
            "NextPage",
            "NextJump",
            "FullJump",
            "Total",
          ],
          perfect: true,
        },
        datas: [],
      },
      columns: [
        {
          title: "操作",
          slots: { default: "option" },
          align: "center",
        },
        {
          title: "业务状态",
          field: "statusName",
          align: "center",
        },
        {
          title: "业务编号",
          field: "businessId",
          align: "center",
        },
        // {
        //   title: "业务类别",
        //   field: "businessType",
        //   align: "center"
        // },
        // {
        //   title: "上报人",
        //   field: "uploader",
        //   align: "center"
        // },
        {
          title: "单位名称",
          field: "companyDesc",
          align: "center",
        },
        {
          title: "部门名称",
          field: "orgDesc",
          align: "center",
        },
        {
          title: "巡查车号",
          field: "patrolNub",
          align: "center",
        },
        {
          title: "巡查路段",
          field: "patrolRoadName",
          align: "center",
        },
        {
          title: "出车里程",
          field: "startMileage",
          align: "center",
        },
        {
          title: "收车里程",
          field: "endMileage",
          align: "center",
        },
        {
          title: "趟次名称",
          field: "patrolTimesName",
          align: "center",
        },
        {
          title: "巡查时间",
          field: "rwksTime",
          slots: { default: "rwksTime" },
          align: "center",
          sortable: true,
        },
      ],
    };
  },
  mounted() {
    // admin或者大队长显示回退按钮
    this.$store.state.user.roles.map((t) => {
      if (t == "admin" || t == "ddz") {
        this.fallbackAuthority = true;
      }
    });

    this.getDptData();
    this.getData();
    this.gettVehicleInfoList();
    this.getMainRoadInfoData();
  },
  methods: {
    // 排序
    sortChange(e){
      this.formInline.isAsc = e.order
      this.getData()
    },
    // 部门级联选择器
    handleChange(ids) {
      // console.log(ids);
      this.formInline.orgId = ids[ids.length - 1];

      this.getMainRoadInfoData(this.formInline.orgId)
    },

    // 单位名称选择方法
    async deptTreeChange() {
      this.cascaderKey++;
      let { data } = await getDepartmentList(this.formInline.companyId);
      this.orgList = data;
    },

    toLaneVideoMap(row) {
      console.log(this.videoDate);
      if (this.videoDate.length != 2) {
        this.$notify({
          title: "警告",
          message: "请选择回放日期！",
          type: "warning",
        });
        return;
      }
      this.videoMap = {
        vehcli: row.patrolNub,
        startTimeStamp: this.videoDate[0] / 1000,
        endTimeStamp: this.videoDate[1] / 1000,
        playTimeStamp: this.videoDate[0] / 1000,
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
    async getMainRoadInfoData(orgId) {
      // const user = this.$store.getters.userInfo;
      const res = await getMainRoadInfoList({ orgId });

      this.lxList = res.rows;
    },
    async gettVehicleInfoList() {
      const user = this.$store.getters.userInfo;
      const res = await gettVehicleInfo({ orgId: user.deptId });
      this.cllist = res.rows;
    },
    async getDptData() {
      const res = await getDeptListByUser();
      this.depList = res.data;
    },
    handlePrint(data, type) {
      this.$router.push({
        path: "roadSecurityPrint",
        query: {
          id: data.id,
          type,
        },
      });
    },
    handleDetail(data, type) {
      this.$router.push({
        path: "roadSecurityDetails",
        query: {
          id: data.id,
          type,
        },
      });
    },
    // 删除方法
    handleDelete(data) {
      reqTReportRoadInfoRemove(data.id).then((res) => {
        this.getData();
      });
    },
    // 回退方法
    handleFallback(data) {
    

      this.$confirm(`此操作将回退${data.businessId}该工单, 是否继续?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.$prompt(`请填写回退原因?`, "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            inputValidator: (value) => {
              if (!value) {
                return "回退原因不能为空";
              }
            },
          })
            .then(({ value }) => {
              workOrderFallback({
                businessId: data.businessId,
                returnReason: value,
                businessType: "XC",
                rId:data.id
              }).then((res) => {
                this.getData();
                this.$message({
                  message: "已回退",
                  type: "success",
                });
              });
            })
            .catch(() => {});
        })
        .catch(() => {});
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
      this.cascaderKey = 0;
      this.$refs.cascader.checkedValue = [];
    },
    handlePageChange({ currentPage, pageSize }) {
      this.table.page.currentPage = currentPage;
      this.table.page.pageSize = pageSize;
      this.getData();
    },
    async getData() {
      this.table.loading = true;
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
      };
      if (this.status == 6) {
        param.status = this.status;
      }
      if (param.xcdate?.length > 0) {
        param.startTime = moment(param.xcdate[0]).format("YYYY-MM-DD");
        param.endTime = moment(param.xcdate[1]).format("YYYY-MM-DD");
      }
      if (param.date?.length > 0) {
        param.beginReportTime = moment(param.date[0]).format("YYYY-MM-DD");
        param.beginReportTime = moment(param.date[1]).format("YYYY-MM-DD");
      }
      const res = await getcxList(param);
      this.table.datas = res.rows;
      // this.table.datas = [1];
      this.table.page.total = res.total;
      this.table.loading = false;
    },
  },
};
</script>

<style lang="scss" scoped>
::v-deep .el-input--medium .el-input__inner {
  width: 155px;
}
</style>