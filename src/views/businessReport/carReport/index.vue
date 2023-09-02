<!-- 清障救援报表 -->
<template>
  <div class="app-container">
    <div class="params">
      <el-form :inline="true" ref="ruleForm" :model="formInline">
        <el-form-item label="公司名称" prop="companyId">
          <el-select v-model="formInline.companyId" clearable placeholder="请选择" @change='companyChange'>
            <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName" :value="item.deptId"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="所属部门" prop="companyId">
          <el-select v-model="formInline.companyId" clearable placeholder="请选择">
            <el-option v-for="item in departList" :key="item.deptId" :label="item.deptName"
              :value="item.deptId"></el-option>
          </el-select>
        </el-form-item>

        <el-form-item label="车辆分类：" prop="vehicleClass">
          <el-select v-model="formInline.vehicleClass" clearable placeholder="请选择" @change="vehicleClassChange">
            <el-option v-for="item in CLFLList" :key="item.dictValue" :label="item.dictLabel"
              :value="item.dictValue"></el-option>
          </el-select>
        </el-form-item>

        <el-form-item label="车辆类型" prop="companyId">
          <el-select :disabled="!remark" v-model="formInline.companyId" clearable placeholder="请选择">
            <el-option v-show="item.remark == remark || !item.remark" v-for="item in carTypeList" :key="item.dictValue" :label="item.dictLabel"
              :value="item.dictValue"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="getData">查询</el-button>
        </el-form-item>
        <el-form-item>
          <el-button @click="resetForm('ruleForm')">重置</el-button>
        </el-form-item>
      </el-form>
      <el-row>
        <el-button type="primary" @click="exportReport()">导出报表<i class="el-icon-arrow-right"></i></el-button>
      </el-row>
    </div>
    <!-- 表格数据 -->
    <div>
      <!-- :pager-config="table.page" 分页功能(暂时不要) -->
      <vxe-grid border :span-method="colspanMethod" resizable auto-resize max-height="600" @page-change="handlePageChange"
        :loading="table.loading" :columns="columns" :data="table.datas">
      </vxe-grid>
    </div>
  </div>
</template>

<script>
import moment from 'moment'
import { getlistQZJYReport } from '@/api/businessReport/index.js'
import { getDeptList,getDictList } from "@/api/common.js";
import { getDicts } from '@/api/system/dict/data'
export default {
  data() {
    return {
      formInline: {
        companyId: "",
        resource: 1,
        timeType: 'MONTH',
        date: []
      },
      depList: [],
      departList: [],
      carTypeList: [],
      CLFLList:[],
      remark:'',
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
          title: "所属公司",
          field: "companyDesc",
          align: "center",
        },
        {
          title: "单位名称",
          field: "orgDesc",
          align: "center",
        },
        {
          title: "巡查车辆情况",
          align: "center",
          children: [
            { field: 'nickname', title: '在用车辆数量(辆)', align: "center", },
            { field: 'age', title: '维修维保数量(辆)', align: "center", },
            { field: 'age', title: '巡查车辆总计(辆)', align: "center", },
          ]
        },
        {
          title: "清障车辆情况",
          align: "center",
          children: [
            { field: 'nickname', title: '在用车辆数量(辆)', align: "center", },
            { field: 'age', title: '维修维保数量(辆)', align: "center", },
            { field: 'age', title: '清障车辆总计(辆)', align: "center", },
          ]
        },
        {
          title: "巡查车辆类型数量",
          field: "orgDesc",
          align: "center",
        },
        {
          title: "清障车辆类型数量",
          field: "qzsl",
          align: "center",
        },
        {
          title: "巡查车辆使用年限",
          align: "center",
          children: [
            { field: 'nickname', title: '3年以内', align: "center", },
            { field: 'age', title: '3-5年', align: "center", },
            { field: 'age', title: '5-10年', align: "center", },
            { field: 'age', title: '10年以上', align: "center", },
          ]
        },
        {
          title: "清障车辆使用年限",
          align: "center",
          children: [
            { field: 'nickname', title: '3年以内', align: "center", },
            { field: 'age', title: '3-5年', align: "center", },
            { field: 'age', title: '5-10年', align: "center", },
            { field: 'age', title: '10年以上', align: "center", },
          ]
        },
        {
          title: "巡查车辆行驶里程数(km)",
          align: "center",
          children: [
            { field: 'nickname', title: '10万以内', align: "center", },
            { field: 'nickname', title: '10-20万', align: "center", },
            { field: 'nickname', title: '20-30万', align: "center", },
            { field: 'nickname', title: '30万以上', align: "center", },
          ]
        },
        {
          title: "清障车辆行驶里程数(km)",
          align: "center",
          children: [
            { field: 'nickname', title: '10万以内', align: "center", },
            { field: 'nickname', title: '10-20万', align: "center", },
            { field: 'nickname', title: '20-30万', align: "center", },
            { field: 'nickname', title: '30万以上', align: "center", },
          ]
        },
      ],
    };
  },
  watch: {
    'formInline.resource': {
      handler(news) {
        if (news != 3) {
          this.formInline.date = []
        }
      }
    }
  },
  mounted() {
    this.getDptData();
    this.getData()
    getDicts('vehicle_type_v1').then(
      res => {
        this.carTypeList = res.data
      }
    )
  },
  methods: {
    vehicleClassChange(v) {
      // console.log(v);
      this.remark = v == 1 ? '巡查车辆' : '清障车辆'
    },
    // 表格合并咧方法
    colspanMethod({ row, $rowIndex, column, data }) {
      // console.log(row);
      let fields = ['companyDesc', 'orgDesc']
      let cellValue = row[column.property]
      if (cellValue && fields.includes(column.property)) {
        let prevRow = data[$rowIndex - 1]
        let nextRow = data[$rowIndex + 1]
        if (prevRow && prevRow[column.property] == cellValue) {
          return { rowspan: 0, colspan: 0 }
        } else {
          let countRowspan = 1
          while (nextRow && nextRow[column.property] == cellValue) {
            nextRow = data[++countRowspan + $rowIndex]
          }
          if (countRowspan > 1) {
            return { rowspan: countRowspan, colspan: 1 }
          }
        }
      }
    },
    async companyChange(value) {
      if (typeof (value) == 'number') {
        const res = await getDeptList({ parentId: value, status: 0 });
        this.departList = res.data;
      } else {
        this.departList = []
      }
    },
    exportReport() {
      this.table.loading = true;
      switch (this.formInline.resource) {
        case 1:
          this.formInline.timeType = 'MONTH';
          break;
        case 2:
          this.formInline.timeType = 'YEAR';
          break;
        case 3:
          this.formInline.timeType = 'CUSTOM';
          this.formInline.startTime = this.formInline.date[0] ? moment(this.formInline.date[0]).format('YYYY-MM-DD') + ' 00:00:00' : ''
          this.formInline.endTime = this.formInline.date[1] ? moment(this.formInline.date[1]).format('YYYY-MM-DD') + ' 00:00:00' : ''
          break;
      }
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
      };
      this.download('/roadProducts/businessReport/exportQZJYReport', {
        ...param
      }, `清障救援报表_${new Date().getTime()}.xlsx`)
      this.table.loading = false;
    },
    changeTJSJ(value) {
      if (value != 3) {
        this.formInline.date = [];
      }
    },
    async getDptData() {
      const res = await getDeptList({ parentId: 10137, status: 0 });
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
          this.formInline.timeType = 'MONTH';
          break;
        case 2:
          this.formInline.timeType = 'YEAR';
          break;
        case 3:
          this.formInline.timeType = 'CUSTOM';
          this.formInline.startTime = this.formInline.date[0] ? moment(this.formInline.date[0]).format('YYYY-MM-DD') + ' 00:00:00' : ''
          this.formInline.endTime = this.formInline.date[1] ? moment(this.formInline.date[1]).format('YYYY-MM-DD') + ' 00:00:00' : ''
          break;
      }
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
      };
      const res = await getlistQZJYReport(param);
      // console.log(res);
      // this.table.datas = res.rows;
      // this.table.page.total = res.total;
      this.table.datas = res.data;
      // this.table.page.total = res.data.length;
      this.table.loading = false;
      const res2 = await getDictList({ dictType: "vehicle_class" });
      this.CLFLList = res2.rows;
    },
  },
};
</script>

<style lang="scss" scoped>
.params {
  display: flex;
  justify-content: space-between;
}
</style>