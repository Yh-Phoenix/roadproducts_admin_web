<!-- 涉路施工项目列表 -->
<template>
  <div class="app-container">
    <div class="params">
      <el-form :inline="true" ref="ruleForm" :model="formInline">
        <el-form-item label="项目名称：" prop="projectName">
          <el-input v-model="formInline.projectName" clearable placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="所属公司：" prop="companyId">
          <el-select v-model="formInline.companyId" clearable placeholder="请选择">
            <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName" :value="item.deptId"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="getData">查询</el-button>
        </el-form-item>
        <el-form-item>
          <el-button @click="resetForm('ruleForm')">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <!-- 表格数据 -->
    <div>
      <el-row style="margin-bottom: 20px;"><el-button @click="toAdd()" type="primary">新增</el-button></el-row>
      <vxe-grid :header-cell-style="headClass" :cell-style="setStatusColor" class="mytable-scrollbar" highlight-hover-row
        stripe auto-resize max-height="600" @page-change="handlePageChange" :pager-config="table.page"
        :loading="table.loading" :columns="columns" :data="table.datas">

        <template #date="{ row }">
          {{ row.constructStartTime }}-{{ row.constructEndTime }}
        </template>

        <template #option="{ row }">
          <div class="btn-group">
            <el-button style="margin: 8px 0;" size="mini" icon="el-icon-delete" type="danger" @click="handleDelete(row)"
              v-hasPermi="['roadRelatedConstuction:delete']">删除</el-button>
            <el-button style="margin: 8px 0;" size="mini" @click="handleDetail(row)" type="primary">详情</el-button>
            <el-button style="margin: 8px 0;" size="mini" icon="el-icon-edit" @click="toEdit(row)" type="success"
              v-if="['待完善', '待改正'].includes(row.statusDesc)">修改</el-button>

              <el-button style="margin: 8px 0;" size="mini" icon="el-icon-upload2" @click="toMaterialUploadDetails(row)"
              v-if="['待完善', '待改正'].includes(row.statusDesc)" type="warning">材料上传
            </el-button>
            <el-button style="margin: 8px 0;" size="mini" @click="toLicenseUploadDetails(row)" v-if="row.statusDesc == '许可上传'"
              type="warning ">许可证书上传</el-button>
          </div>

        </template>
      </vxe-grid>
    </div>
  </div>
</template>

<script>
import { getRoadConstructList,removeWorkOrder } from '@/api/roadRelatedConstuction/index.js'
import { getDeptList } from "@/api/common.js";
export default {
  name:'ProjectMaterialReportingList',
  data() {
    return {
      formInline: {
        companyId: "",
        businessType: "",
        statusList: [0, 1, 6]

      },
      businessTypeList: [],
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
        datas: [{ businessId: "1" }],
      },
      columns: [
        {
          title: "项目名称",
          field: "projectName",
          align: "center",
        },
        {
          title: "建设单位",
          field: "buildOrgName",
          align: "center",
        },
        {
          title: "施工单位",
          field: "constructOrgName",
          align: "center",
        },
        {
          title: "施工地点",
          field: "place",
          align: "center",
        },
        {
          title: "公司名称",
          field: "companyName",
          align: "center",
        },
        {
          title: "项目类型",
          field: "typeValue",
          align: "center",
        },
        {
          title: "施工日期",
          // field: "constructStartTime",
          slots: { default: "date" },
          align: "center",
        },
        // {
        //   title: "验收日期",
        //   field: "acceptanceTime",
        //   align: "center",
        // },
        {
          title: "状态",
          field: "statusDesc",
          align: "center",
        },
        {
          title: "操作",
          slots: { default: "option" },
          align: "center",
          width: '280px'
        },
      ],
    };
  },
  mounted() {
    this.getDptData()
    this.getData()
  },
  methods: {
    // 删除按钮操作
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
              removeWorkOrder({ id: data.businessId,reason:value }).then((res) => {
                this.getData();
                this.$message({
                  message: "已删除",
                  type: "success",
                });
              });
            })
        })
    },

    async getDptData() {
      const res = await getDeptList({ parentId: '', status: 0, type: 1 });
      this.depList = res.data;
    },
    toMaterialUploadDetails(data) {
      this.$router.push({
        path: "materialUploadDetails",
        query: {
          id: data.businessId,
        },
      });
    },
    toLicenseUploadDetails(data) {
      this.$router.push({
        path: "licenseUploadDetails",
        query: {
          id: data.businessId,
        },
      });
    },
    toAdd() {
      this.$router.push({
        path: "roadRelatedConstuctionReport",
        query: {
          type: true
        },
      });
    },
    toEdit(data) {
      localStorage.setItem('project', JSON.stringify(data))
      this.$router.push({
        path: "roadRelatedConstuctionReport",
        query: {
          businessId: data.businessId,
          type: true
        },
      });
    },
    handleDetail(data) {
      this.$router.push({
        path: "roadConstructionDetails",
        query: {
          id: data.businessId,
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
      this.table.loading = true;
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
      };
      const res = await getRoadConstructList(param);
      this.table.datas = res.rows;
      this.table.page.total = res.total;
      this.table.loading = false;
    },
    setStatusColor({ columnIndex }) {
      if (columnIndex == 8) {
        return { color: '#0084FF' }
      }

    },
    headClass() {
      return 'color:#6884B4'
    }
  },
};
</script>

<style lang="scss" scoped>
.app-container {

  // .mytable-scrollbar ::-webkit-scrollbar {
  //   display: none;
  // }


  .vxe-table--header-wrapper,
  .vxe-header--row,
  .vxe-table--header {
    background-color: #2C3846;
  }

  .btn-group {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
  }

}
</style>