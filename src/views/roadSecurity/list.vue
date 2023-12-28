<!-- 路网巡查任务列表 -->
<template>
  <div class="app-container">
    <div class="params">
      <el-form :inline="true" ref="ruleForm" :model="formInline">
        <el-form-item label="巡查车牌号" prop="patrolNub">
          <el-select v-model="formInline.patrolNub" clearable placeholder="请选择">
            <el-option v-for="item in cllist" :key="item.id" :label="item.vehicleNo" :value="item.vehicleNo"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="所属公司" prop="companyId">
          <el-select v-model="formInline.companyId" clearable placeholder="请选择运营公司">
            <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName" :value="item.deptId"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="getData" icon="el-icon-search">查询</el-button>
        </el-form-item>
        <el-form-item>
          <el-button @click="resetForm('ruleForm')" icon="el-icon-refresh">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <!-- 表格数据 -->
    <div class="my-vxe-grid">
      <vxe-grid :cell-style="setStatusColor" highlight-hover-row stripe resizable auto-resize max-height="600"
        @page-change="handlePageChange" :pager-config="table.page" :loading="table.loading" :columns="columns"
        :data="table.datas">
        <template #optionPatrolRoad="{ row }">
          {{ renPatrolRoad(row) }}
        </template>
      <!-- <template #patrolNubId="{ row }">
          {{ cllist.filter(e => e.id == row.patrolNubId)[0] && cllist.filter(e => e.id == row.patrolNubId)[0].vehicleNo }}
          </template> -->
        <template #rwjsTime="{ row }">
          {{ row.rwksTime + "~" + row.rwjsTime }}
          <!-- {{ row.patrolDate }} -->
        </template>

        <template #option="{ row }">
          <div class="btn-group">
            <el-button style="width: 61px; padding: 7px" type="primary" @click="handleDelete(row)">删除</el-button>
            <el-button v-if="row.is_del" style="width: 61px; padding: 7px" type="warning"
              @click="handleDel(row)">取消</el-button>
            <el-button style="width: 61px; padding: 7px" type="primary" @click="handleDetail(row)">详情</el-button>
            <el-button style="width: 61px; padding: 7px" type="success" @click="handleEdit(row)"
              v-if="row.is_del">修改</el-button>
          </div>
        </template>
      </vxe-grid>
    </div>
  </div>
</template>

<script>
import {
  getList,
  reqTReportRoadInfoRemove,
  cancelTReportRoadInfoRemove,
} from "@/api/roadSecurity/index.js";
import {
  getDeptList,
  gettVehicleInfo,
  getDeptListByUser,
} from "@/api/common.js";
export default {
  name:'RoadSecurityList',
  data() {
    return {
      formInline: {
        companyId: "",
        patrolNub: "",
      },
      businessTypeList: [],
      cllist: [],
      depList: [],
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
          title: "公司名称",
          field: "companyDesc",
          align: "center",
        },
        {
          title: "工单编号",
          field: "businessId",
          align: "center",
        },
        {
          title: "签发领导",
          field: "signer",
          align: "center",
        },
        {
          title: "巡查路段",
          field: "patrolRoad",
          slots: { default: "optionPatrolRoad" },
          align: "center",
        },
        // {
        //   title: "巡查班长",
        //   field: "leader",
        //   align: "center"
        // },
        {
          title: "巡查人员",
          field: "patrolUserName",
          align: "center",
        },
        {
          title: "巡查车号",
          field: "patrolNub",
          align: "center",
        },
        // {
        //   title: "巡查司机",
        //   field: "driver",
        //   align: "center"
        // },
        {
          title: "巡查时间",
          field: "rwjsTime",
          slots: { default: "rwjsTime" },
          align: "center",
        },
        {
          title: "状态",
          field: "statusName",
          align: "center",
        },
        {
          title: "操作",
          slots: { default: "option" },
          align: "center",
        },
      ],
    };
  },
  mounted() {
    this.getDptData();
    this.getData();
    this.gettVehicleInfoList();
  },
  methods: {
    handleDel(row) {
      this.$confirm(`此操作将取消${row.businessId}该工单, 是否继续?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.$prompt(`请填写取消原因?`, "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            inputValidator: (value) => {
              if (!value) {
                return "取消原因不能为空";
              }
            },
          })
            .then(({ value }) => {
              cancelTReportRoadInfoRemove({
                id: row.id,
                cancelReason: value,
              }).then((res) => {
                console.log(res);

                if (res.code == 200) {
                  this.$message({
                    type: "success",
                    message: "已取消!",
                  });
                  this.getData();
                }
              });
            })
            .catch(() => { });
        })
        .catch(() => { });
    },

    handleDelete(row) {
      // this.$confirm(`此操作将删除${data.businessId}该工单, 是否继续?`, "提示", {
      //   confirmButtonText: "确定",
      //   cancelButtonText: "取消",
      //   type: "warning",
      // }).then((res) => {
      //   reqTReportRoadInfoRemove(data.id).then((res) => {
      //     this.$message({
      //       type: "success",
      //       message: "已删除!",
      //     });
      //     this.getData();
      //   });
      // });


      this.$confirm(`此操作将删除${row.businessId}该工单, 是否继续?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.$prompt(`请填写删除原因?`, "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            inputValidator: (value) => {
              if (!value) {
                return "删除原因不能为空";
              }
            },
          })
            .then(({ value }) => {
              reqTReportRoadInfoRemove({
                id: row.businessId,
                reason: value,
              }).then((res) => {

                if (res.code == 200) {
                  this.$message({
                    type: "success",
                    message: "已删除!",
                  });
                  this.getData();
                }
              });
            })
            .catch(() => { });
        })
        .catch(() => { });


    },

    // 删除工单
    async setDel(row) {
      let res = await reqTReportRoadInfoRemove(row.id);
      console.log(res);
      if (res.code == 200) {
        this.$message({
          type: "success",
          message: "成功!",
        });
        this.getData();
      }
    },
    renPatrolRoad(row) {
      let arr = row.roadList.map((e) => e.roadDesc);
      return arr.join(",");
    },
    async gettVehicleInfoList() {
      const user = this.$store.getters.userInfo;
      const res = await gettVehicleInfo({ orgId: user.deptId == 99 ? '' : user.deptId });
      this.cllist = res.rows;
    },
    async getDptData() {
      const res = await getDeptListByUser();
      this.depList = res.data;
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
    handleEdit(data) {
      this.$router.push({
        path: "roadSecurityReport",
        query: {
          id: data.id,
        },
      });
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },
    handlePageChange({ currentPage, pageSize }) {
      this.table.page.currentPage = currentPage;
      this.table.page.pageSize = pageSize;
      this.getData();
    },
    async getData() {
      let u = this.$store.getters.userInfo;
      // console.log(u);
      this.table.loading = true;
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
      };
      const res = await getList(param);
      res.rows.forEach((item) => {
        if (item.createBy == u.userId && item.statusName == "已指派")
          item.is_del = true;
        else item.is_del = false;
      });
      this.table.datas = res.rows;
      this.table.page.total = res.total;
      this.table.loading = false;
    },

    setStatusColor({ row, columnIndex }) {
      if (row.statusName == "已指派" && columnIndex == 7) {
        return { color: "#0084FF" };
      } else if (row.statusName == "巡查中" && columnIndex == 7) {
        return { color: "#FF7E00" };
      } else if (columnIndex == 7) {
        return { color: "#B35DB8" };
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.app-container {
  background-color: #eef2f6;

  .params {
    height: 55px;
    background-color: #fff;
    padding: 10px 15px 15px;
  }

  .my-vxe-grid {
    margin-top: 25px;
    padding: 15px;
    background-color: #fff;
  }

  .btn-group {
    display: flex;
    justify-content: center;
    flex-wrap: nowrap;
  }
}
</style>