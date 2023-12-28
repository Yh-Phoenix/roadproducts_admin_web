<!-- 赔补偿列表 -->
<template>
  <div class="app-container">
    <div class="params">
      <el-form :inline="true" ref="ruleForm" :model="formInline">
        <el-form-item label="单位名称" prop="companyDesc">
          <!-- <el-input v-model="formInline.companyDesc" clearable placeholder="请选择单位名称"></el-input> -->
          <el-select v-model="formInline.companyId" placeholder="请选择单位名称">
            <el-option v-for="item in deplist" :key="item.deptId" :label="item.deptName" :value="item.deptId">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleQuery">查询</el-button>
        </el-form-item>
        <el-form-item>
          <el-button @click="resetForm('ruleForm')">重置</el-button>
        </el-form-item>
      </el-form>
      <div style="margin-bottom: 20px">
        <el-button @click="toPages({}, null)" type="primary">新增业务</el-button>
      </div>
    </div>
    <!-- 表格数据 -->
    <div style="width: 100%;">
      <vxe-grid highlight-hover-row stripe :auto-resize="true" max-height="600" @page-change="handlePageChange"
        :pager-config="table.page" :loading="table.loading" :columns="columns" :data="table.datas">
        <template #option="{ row }">
        <!-- <el-button type="text" @click="handleDetail(row)">详情</el-button>
          <el-button v-if="row.businessStatus == '待完善' || row.businessStatus == '待改正'"
            @click="toPages(row, true)" type="text">修改</el-button>
          <el-button v-if="row.businessStatus == '待完善' || row.businessStatus == '待改正'"
                        @click="toFileUpPages(row)" type="text">文书信息填报</el-button> -->

          <el-row>
            <el-col :span="6">
              <el-button size="mini" style=" padding: 7px 2px;" icon="el-icon-delete" type="danger"
                @click="handleDelete(row)" v-hasPermi="['compensation:delete']">删除</el-button>
            </el-col>

            <el-col :span="6">
              <el-button size="mini" style=" padding: 7px;" type="primary" @click="handleDetail(row)">详情</el-button>
            </el-col>

            <el-col :span="6">
              <el-button size="mini" style=" padding: 7px 2px;"
                v-if="row.businessStatus == '待完善' || row.businessStatus == '待改正'" @click="toPages(row, true)"
                type="success"><i class="el-icon-edit"></i> 修改</el-button>
            </el-col>

            <el-col :span="6">
              <el-button size="mini" style=" padding: 7px 2px;"
                v-if="row.businessStatus == '待完善' || row.businessStatus == '待改正'" @click="toFileUpPages(row)"
                type="warning"><i class="el-icon-folder-opened"></i>文书</el-button>
            </el-col>
          </el-row>

        </template>
      </vxe-grid>
    </div>
  </div>
</template>

<script>
import { getReportClaimList, removeWorkOrder } from "@/api/compensation/anaysis.js";
import { getDeptListByUser } from '@/api/common.js'
export default {
  name:'List',
  data() {
    return {
      formInline: {
        companyId: null,
      },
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
          title: "业务编号",
          field: "businessId",
          align: "center",
        },
        {
          title: "业务状态",
          field: "businessStatus",
          align: "center",
        },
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
          title: "事件路段",
          field: "accidentRoad",
          align: "center",
        },
        {
          title: "事件时间",
          field: "accidentTime",
          align: "center",
        },
        {
          title: "上报人",
          field: "reporter",
          align: "center",
        },
        {
          title: "操作",
          slots: { default: "option" },
          align: "center",
        },
      ],
      deplist: []
    };
  },
  mounted() {
    this.getData();
    getDeptListByUser().then(
      res => {
        this.deplist = res.data
      }
    )
  },
  methods: {

    //dd删除按钮操作
    handleDelete(data) {
      this.$confirm(`此操作将删除${data.businessId}该工单, 是否继续?`, "提示", {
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

              removeWorkOrder({ id: data.businessId, reason: value, }).then((res) => {
                this.getData();
                this.$message({
                  message: "已删除",
                  type: "success",
                });
              });
            })
        })
    },

    handleQuery() {
      this.table.page.currentPage = 1
      this.getData()
    },
    toPages(data = {}, type) {
      this.$router.push({
        path: "/compensationManagement/tReportClaimInfo",
        query: {
          id: data.businessId,
          type,
        },
      });
    },
    toFileUpPages(data) {
      this.$router.push({
        path: "compensationFileUpload",
        query: {
          id: data.businessId,
        },
      });
    },
    handleDetail(data) {
      this.$router.push({
        path: "compensationDetails",
        query: {
          id: data.businessId,
        },
      });
    },
    resetForm(formName) {
      this.formInline.companyId = null
      this.getData()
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
      const res = await getReportClaimList(param);
      this.table.datas = res.rows;
      this.table.page.total = res.total;
      this.table.loading = false;
    },
  },
};
</script>


<style lang="scss" scoped>
.app-container {

  .btn-group {
    display: flex;
    justify-content: space-between;
    flex-wrap: nowrap;
  }

}
</style>
