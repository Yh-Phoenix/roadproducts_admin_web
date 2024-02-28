<!-- 路产赔偿数量情况统计表 -->
<template>
  <div class="app-container">
    <div class="params">
      <el-form :inline="true" ref="ruleForm" :model="formInline">
        <el-form-item label="所属公司" prop="companyId">
          <el-select
            v-model="formInline.companyId"
            clearable
            placeholder="请选择"
            @change="change"
          >
            <el-option
              v-for="item in depList"
              :key="item.deptId"
              :label="item.deptName"
              :value="item.deptId"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="所属中队" prop="orgId">
          <!-- <el-select v-model="formInline.orgId" clearable placeholder="请选择">
            <el-option
              v-for="item in orgList"
              :key="item.deptId"
              :label="item.deptName"
              :value="item.deptId"
            ></el-option>
          </el-select> -->
          <el-cascader
            :key="cascaderKey"
            :options="orgList"
            @change="handleChange"
            :props="{ value: 'id' }"
          ></el-cascader>
        </el-form-item>
        <el-form-item label="统计时间">
          <el-radio-group v-model="formInline.resource" @change="changeTJSJ">
            <el-radio :label="1">本月</el-radio>
            <el-radio :label="2">本年</el-radio>
            <el-radio :label="3">自定义</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="">
          <el-date-picker
            :disabled="formInline.resource == 3 ? false : true"
            v-model="formInline.date"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
          >
          </el-date-picker>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="getData">查询</el-button>
        </el-form-item>
        <el-form-item>
          <el-button @click="resetForm('ruleForm')">重置</el-button>
        </el-form-item>
      </el-form>
      <el-row>
        <el-button type="primary" @click="exportReport()"
          >导出报表<i class="el-icon-arrow-right"></i
        ></el-button>
      </el-row>
    </div>
    <!-- 表格数据 -->
    <div>
      <!-- :pager-config="table.page" -->
      <vxe-grid
        highlight-hover-row
        stripe
        resizable
        auto-resize
        max-height="730"
        @page-change="handlePageChange"
        :loading="table.loading"
        :columns="columns"
        :data="table.datas"
        class="mytable-scrollbar"
      >
      </vxe-grid>
    </div>
  </div>
</template>

<script>
import moment from "moment";
import { getlistPBCSLReport } from "@/api/businessReport/index.js";
import { getDeptList } from "@/api/common.js";
import { TreeDept } from "@/api/system/dept";

export default {
  data() {
    return {
      cascaderKey: 0,

      formInline: {
        companyId: "",
        orgId: "",
        resource: 1,
        timeType: "MONTH",
        date: [],
      },
      depList: [],
      orgList: [],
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
        { field: "companyDesc", title: "单位名称", align: "center" },
        { field: "deptDesc", title: "部门名称", align: "center" },
        {
          title: "当月路赔情况(万元)",
          align: "center",
          children: [
            { field: "thisClaimCnt", title: "事件总数", align: "center" },
            { field: "thisHandleCnt", title: "已办结数", align: "center" },
            { field: "thisUnHandleCnt", title: "未办结数", align: "center" },
            { field: "thisHandleRate", title: "办结率", align: "center" },
            { field: "thisTotalAmount", title: "应收金额", align: "center" },
            { field: "thisReceivedAmount", title: "实收金额", align: "center" },
            {
              field: "thisUnReceivedAmount",
              title: "未收金额",
              align: "center",
            },
          ],
        },
        {
          title: "截止至当月累计情况(万元)",
          align: "center",
          children: [
            { field: "sumClaimCnt", title: "事件总数", align: "center" },
            { field: "sumHandleCnt", title: "已办结数", align: "center" },
            { field: "sumUnHandleCnt", title: "未办结数", align: "center" },
            { field: "sumHandleRate", title: "办结率", align: "center" },
            { field: "sumTotalAmount", title: "应收金额", align: "center" },
            { field: "sumReceivedAmount", title: "实收金额", align: "center" },
            {
              field: "sumUnReceivedAmount",
              title: "未收金额",
              align: "center",
            },
            // { field: "sumRate", title: "赔付率", align: "center" },
          ],
        },
      ],
    };
  },
  mounted() {
    this.getDptData();
    this.getData();
  },
  methods: {
    // 级联选择器
    handleChange(id) {
      this.formInline.orgId = id[id.length - 1];
    },

    exportReport() {
      this.table.loading = true;
      switch (this.formInline.resource) {
        case 1:
          this.formInline.timeType = "MONTH";
          break;
        case 2:
          this.formInline.timeType = "YEAR";
          break;
        case 3:
          this.formInline.timeType = "CUSTOM";
          this.formInline.startTime = this.formInline.date[0]
            ? moment(this.formInline.date[0]).format("YYYY-MM-DD") + " 00:00:00"
            : "";
          this.formInline.endTime = this.formInline.date[1]
            ? moment(this.formInline.date[1]).format("YYYY-MM-DD") + " 00:00:00"
            : "";
          break;
      }
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
      };
      this.download(
        "/roadProducts/businessReport/exportPBCSLReport",
        {
          ...param,
        },
        `路产赔偿数量情况统计表_${new Date().getTime()}.xlsx`
      );
      this.table.loading = false;
    },
    change(event) {
      if (!event) {
        this.orgList = [];
        this.formInline.orgId = "";
        this.cascaderKey=0;
        return false;
      }
      this.getUserListData(event);
    },
    async getUserListData(deptId) {
      const res = await TreeDept(deptId);
      this.cascaderKey++;
      this.orgList = res.data;
    },
    changeTJSJ(value) {
      if (value != 3) {
        this.formInline.date = [];
      }
    },
    async getDptData() {
      const res = await getDeptList({ type: 1, status: 0 });
      this.depList = res.data;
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
      switch (this.formInline.resource) {
        case 1:
          this.formInline.timeType = "MONTH";
          break;
        case 2:
          this.formInline.timeType = "YEAR";
          break;
        case 3:
          this.formInline.timeType = "CUSTOM";
          this.formInline.startTime = this.formInline.date[0]
            ? moment(this.formInline.date[0]).format("YYYY-MM-DD") + " 00:00:00"
            : "";
          this.formInline.endTime = this.formInline.date[1]
            ? moment(this.formInline.date[1]).format("YYYY-MM-DD") + " 00:00:00"
            : "";
          break;
      }
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
      };
      const res = await getlistPBCSLReport(param);
      this.table.datas = res.rows;
      this.table.page.total = res.total;
      this.table.loading = false;
    },
  },
};
</script>

<style lang="scss" scoped>
.params {
  display: flex;
}
</style>