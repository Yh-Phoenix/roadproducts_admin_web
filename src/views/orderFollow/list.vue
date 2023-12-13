<!-- 工单回访列表 -->
<template>
  <div class="app-container">
    <div class="params">
      <el-form :inline="true" ref="ruleForm" :model="formInline">
        <el-form-item label="客户名称：" prop="rescuedName">
          <el-input v-model="formInline.rescuedName" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="联系电话：" prop="policePhone">
          <el-input v-model="formInline.policePhone" placeholder="请输入"></el-input>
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
      <vxe-grid highlight-hover-row stripe resizable auto-resize max-height="600" @page-change="handlePageChange"
        :pager-config="table.page" :loading="table.loading" :columns="columns" :data="table.datas">
        <template #type="{ row }">
          <span>{{ row.rescueVehicleList?row.rescueVehicleList.map(t => t.qzLxName).join(' '):'' }}</span>
        </template>
        <template #rescuedName="{ row }">
          <span>{{ row.rescueVehicleList?row.rescueVehicleList.map(t => t.rescuedName).join(' '):'' }}</span>
        </template>
        <template #hfStatus="{ row }">
          <span>{{ row.hfStatus == 1 ? '已回访' : '未回访' }}</span>
        </template>
        <template #option="{ row }">
          <el-button @click="toEdit(row)" type="text" v-if="row.hfStatus != 1">回访</el-button>
          <el-button @click="handleDetail(row)" type="text">查看</el-button>
        </template>
      </vxe-grid>
    </div>
  </div>
</template>

<script>
import { getgdList } from "@/api/clearanceRescue/index.js";
export default {
  data() {
    return {
      formInline: {
        rescuedName: "",
        policePhone: "",
      },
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
      { type: "seq", title: "序号", align: "center" },

        {
          title: "客户名称",
          // field: "rescuedName",
          align: "center",
          slots: { default: 'rescuedName' }

        },
        {
          title: "业务类型",
          // field: "type",
          align: "center",
          slots: { default: 'type' }
        },
        {
          title: "所属公司",
          field: "company",
          align: "center",
        },
        {
          title: "业务状态",
          field: "statusName",
          align: "center",
        },
        {
          title: "金额",
          field: "qzfwf",
          align: "center",
        },
        {
          title: "车牌号",
          field: "wreckerNumber",
          align: "center",
        },
        {
          title: "联系电话",
          field: "policePhone",
          align: "center",
        },
        {
          title: "业务时间",
          field: "singDate",
          align: "center",
        },
        {
          title: "回访状态",
          field: "hfStatus",
          align: "center",
          slots: { default: 'hfStatus' }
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
    // this.getDptData()
    this.getData()
  },
  methods: {
    // async getDptData() {
    //   const res = await getDeptList({ parentId: 100, status: 0 });
    //   this.depList = res.data;
    // },
    toEdit(data) {
      this.$router.push({
        path: "/clearanceRescue/clearanceDetails",
        query: {
          id: data.id,
          type: 'hf'
        },
      });
    },
    handleDetail(data) {
      this.$router.push({
        path: '/clearanceRescue/clearanceDetails',
        query: {
          id: data.id,
          type: 'xhf'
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
      const res = await getgdList(param);
      console.log(res);
      this.table.datas = res.rows;
      this.table.page.total = res.total;
      this.table.loading = false;
    },
  },
};
</script>

<style></style>