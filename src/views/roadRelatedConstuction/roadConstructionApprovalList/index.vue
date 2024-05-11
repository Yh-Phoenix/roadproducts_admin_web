<!-- 涉路施工审核列表 -->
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
      <!-- <el-row style="margin-bottom: 20px"><el-button @click="toAdd()" type="primary">新增</el-button></el-row> -->
      <vxe-grid highlight-hover-row stripe resizable auto-resize max-height="600" @page-change="handlePageChange"
        :pager-config="table.page" :loading="table.loading" :columns="columns" :data="table.datas">
        <template #option="{ row }">
          <!-- <el-button type="success"  @click="handleDetail(row, 'edit')" v-if="row.statusDesc == '待审核'">审核</el-button> -->
          <el-button type="success"  @click="handleDetail(row, 'edit')" v-if="row.statusDesc == '待审核'">审核</el-button>
          <el-button @click="handleDetail(row, 'info')" type="primary">详情</el-button>
          
        </template>
      </vxe-grid>
    </div>
  </div>
</template>

<script>
import { getlistHandle } from "@/api/roadRelatedConstuction/index.js";
import { getDeptList } from "@/api/common.js";
export default {
  data() {
    return {
      formInline: {
        companyId: "",
        businessType: "",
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
        // {
        //   title: "施工日期",
        //   field: "constructStartTime",
        //   align: "center",
        // },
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
        },
      ],
    };
  },
  mounted() {
    this.getDptData();
    this.getData();
  },
  methods: {
    async getDptData() {
      const res = await getDeptList({ parentId: '', status: 0 ,type:1});
      this.depList = res.data;
    },
    handleDetail(data, type) {
      this.$router.push({
        path: 'roadConstructionDetails',
        query: {
          id: data.businessId,
          type
        }
      })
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
      const res = await getlistHandle(param);
      this.table.datas = res.rows;
      this.table.page.total = res.total;
      this.table.loading = false;
    },
  },
};
</script>

<style></style>
