<!-- 涉路施工查询 -->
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

        <el-form-item label="工单是否回退" prop="optReturn">
          <el-select v-model="formInline.optReturn" clearable placeholder="请选择">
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
        </el-form-item>
        <el-form-item>
          <el-button @click="resetForm('ruleForm')">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <!-- 表格数据 -->
    <div>
      <!-- <el-row style="margin-bottom: 20px"><el-button @click="toAdd()" type="primary">新增</el-button></el-row> -->
      <vxe-grid :cell-style="cellStyle" highlight-hover-row stripe resizable auto-resize max-height="600"
        @page-change="handlePageChange" :pager-config="table.page" :loading="table.loading" :columns="columns"
        :data="table.datas">

        <template #date="{ row }">
          {{ row.constructStartTime }}-{{ row.constructEndTime }}
        </template>
        <template #option="{ row }">
          <el-button @click="handleDetail(row)" type="primary">查看 </el-button>
          <!-- v-if="fallbackAuthority" -->
          <el-button v-hasPermi="['roadRelatedConstuction:jtld']"  @click="handleFallback(row)" type="warning">回退 </el-button>

        </template>
      </vxe-grid>
    </div>
  </div>
</template>

<script>
import { getRoadConstructList } from "@/api/roadRelatedConstuction/index.js";
import { getDeptList, workOrderFallback } from "@/api/common.js";

export default {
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

      formInline: {
        companyId: "",
        businessType: "",
        statusList: [4],
        optReturn:'',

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
          field: "status",
          align: "center",
        },
        {
          title: "操作",
          slots: { default: "option" },
          align: "center",
        },
      ],

      // 回退权限
      fallbackAuthority: false
    };
  },
  mounted() {
    // admin或者大队长显示回退按钮
    this.$store.state.user.roles.map(t => {
      if (t == 'admin' || t == 'jtld') {
        this.fallbackAuthority = true
      }
    })
    this.getDptData();
    this.getData();

  },
  methods: {

    cellStyle(data) {
      // console.log(data);
      // console.log(col);
    },

    // 回退方法
    handleFallback(data) {

      this.$confirm(`此操作将回退${data.businessId}该工单, 是否继续?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.$prompt(`请填写回退原因?`, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            inputValidator: (value) => {
              if (!value) {
                return '回退原因不能为空'
              }
            }
          }).then(({ value }) => {
            workOrderFallback({ businessId: data.businessId, returnReason: value, businessType: 'SL' }).then((res) => {
              this.getData()
              this.$message({
                message: '已回退',
                type: 'success'
              });
            })

          }).catch(() => {

          });


        })
        .catch(() => { });


    },

    async getDptData() {
      const res = await getDeptList({ parentId: 10137, status: 0 });
      this.depList = res.data;
    },
    handleDetail(data) {
      this.$router.push({
        path: 'roadConstructionDetails',
        query: {
          id: data.businessId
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
      const res = await getRoadConstructList(param);
      this.table.datas = res.rows;
      this.table.page.total = res.total;
      this.table.loading = false;
    },
  },
};
</script>

<style></style>
