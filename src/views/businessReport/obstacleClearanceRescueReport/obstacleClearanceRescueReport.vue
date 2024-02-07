<!-- 清障救援报表 -->
<template>
  <div class="app-container">
    <div class="params">
      <el-form style="width: 100%;" :inline="true" ref="ruleForm" :model="formInline">
        <el-row>
          <el-col :span="5">
            <el-form-item label="所属公司" prop="companyId">
              <el-select v-model="formInline.companyId" clearable placeholder="请选择">
                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                  :value="item.deptId"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="14">
            <ParamsCard @parentQueryFn="getData"></ParamsCard>
          </el-col>
        </el-row>
        <!-- <el-form-item label="所属部门" prop="companyId">
          <el-select v-model="formInline.companyId" clearable placeholder="请选择">
            <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName" :value="item.deptId"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="清账路段" prop="companyId">
          <el-select v-model="formInline.companyId" clearable placeholder="请选择">
            <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName" :value="item.deptId"></el-option>
          </el-select>
        </el-form-item> -->
        <!-- <div>
          <el-form-item label="统计时间">
          <el-radio-group v-model="formInline.resource" @change="changeTJSJ">
            <el-radio :label="1">本月</el-radio>
            <el-radio :label="2">本年</el-radio>
            <el-radio :label="3">自定义</el-radio>
          </el-radio-group>
        </el-form-item>
        </div>
        <div>
          <el-form-item label="">
          <el-date-picker :disabled="formInline.resource == 3 ? false : true" v-model="formInline.date" type="daterange"
            range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="getData">查询</el-button>
        </el-form-item>
        <el-form-item>
          <el-button @click="resetForm('ruleForm')">重置</el-button>
        </el-form-item>
        </div> -->
      </el-form>
      <el-row>
        <el-button type="primary" @click="exportReport()">导出报表<i class="el-icon-arrow-right"></i></el-button>
      </el-row>
    </div>
    <!-- 表格数据 -->
    <div>
      <vxe-grid border resizable auto-resize max-height="600" @page-change="handlePageChange" :loading="table.loading"
        :columns="columns" :data="table.datas">
      </vxe-grid>
      <vxe-pager background size="small" :current-page="table.page.currentPage" :page-size="table.page.pageSize"
        :total="table.page.total" :layouts="['PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Sizes', 'Total']"
        @page-change="handlePageChange1">
      </vxe-pager>
    </div>
  </div>
</template>

<script>
import moment from 'moment'
import { getlistQZJYReport } from '@/api/businessReport/index.js'
import { getDeptList } from "@/api/common.js";
import ParamsCard from '@/components/ParamsCard';

export default {
  components: { ParamsCard },
  data() {
    return {
      formInline: {
        companyId: "",
        deptId: null,
        resource: 1,
        timeType: 'MONTH',
        date: []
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
        {
          title: "所属公司",
          field: "companyDesc",
          align: "center",
        },
        {
          title: "清障单位",
          field: "orgDesc",
          align: "center",
        },
        {
          title: "清障路段",
          field: "roadDesc",
          align: "center",
        },
        {
          title: "清障数量",
          field: "qzsl",
          align: "center",
        },
        {
          title: "清障救援金额",
          field: "qzjyje",
          align: "center",
        },
        {
          title: "10分钟出发率",
          field: "within10MinutesSetOut",
          align: "center",
        },
        {
          title: "30~40分钟到达率",
          field: "within30To40MinutesReach",
          align: "center",
        },
        {
          title: "2小时完成作业率",
          field: "within2HourComplete",
          align: "center",
        },
        {
          title: "清障类型",
          align: "center",
          children: [
            { field: 'sgTotal', title: '事故', align: "center", },
            { field: 'gzTotal', title: '故障', align: "center", },
            { field: 'qtTotal', title: '其它', align: "center", },
          ]
        },
        {
          title: "信息来源",
          align: "center",
          children: [
            { field: 'xxzxTotal', title: '信息中心', align: "center", },
            { field: 'xcTotal', title: '巡查', align: "center", },
            { field: 'sjTotal', title: '司机', align: "center", },
          ]
        },
        {
          title: "清障车辆类型数量",
          align: "center",
          children: [
            { field: 'vehicleClass1', title: '1类', align: "center", },
            { field: 'vehicleClass2', title: '2类', align: "center", },
            { field: 'vehicleClass3', title: '3类', align: "center", },
            { field: 'vehicleClass4', title: '4类', align: "center", },
            { field: 'vehicleClass5', title: '5类', align: "center", },
            { field: 'vehicleClass6', title: '6类', align: "center", },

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
  },
  methods: {

    // 表格合并咧方法
    // colspanMethod({ row, $rowIndex, column, data }) {
    //   console.log(column);
    //   let fields = ['companyDesc', 'orgDesc']
    //   let cellValue = row[column.property]
    //   if (cellValue && fields.includes(column.property)) {
    //     let prevRow = data[$rowIndex - 1]
    //     let nextRow = data[$rowIndex + 1]
    //     if (prevRow && prevRow[column.property] == cellValue) {
    //       return { rowspan: 0, colspan: 0 }
    //     } else {
    //       let countRowspan = 1
    //       while (nextRow && nextRow[column.property] == cellValue) {
    //         nextRow = data[++countRowspan + $rowIndex]
    //       }
    //       if (countRowspan > 1) {
    //         return { rowspan: countRowspan, colspan: 1 }
    //       }
    //     }
    //   }
    // },
    handlePageChange1({ currentPage, pageSize }) {
      this.table.page.currentPage = currentPage
      this.table.page.pageSize = pageSize
      this.getData()
    },
    exportReport() {
      this.table.loading = true;
      // switch (this.formInline.resource) {
      //   case 1:
      //     this.formInline.timeType = 'MONTH';
      //     break;
      //   case 2:
      //     this.formInline.timeType = 'YEAR';
      //     break;
      //   case 3:
      //     this.formInline.timeType = 'CUSTOM';
      //     this.formInline.startTime = this.formInline.date[0] ? moment(this.formInline.date[0]).format('YYYY-MM-DD') + ' 00:00:00' : ''
      //     this.formInline.endTime = this.formInline.date[1] ? moment(this.formInline.date[1]).format('YYYY-MM-DD') + ' 00:00:00' : ''
      //     break;
      // }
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
    async getData(propsObj) {

      if (propsObj && propsObj.timeType == 'CUSTOM') {
        this.formInline.timeType = propsObj.timeType
        this.formInline.startTime = propsObj.startTime + ' 00:00:00'
        this.formInline.endTime = propsObj.endTime + ' 00:00:00'
      } else if (propsObj && propsObj.timeType != 'CUSTOM') {
        this.formInline.timeType = propsObj.timeType || 'MONTH'
      }
      this.table.loading = true;

      // switch (this.formInline.resource) {
      //   case 1:
      //     this.formInline.timeType = 'MONTH';
      //     break;
      //   case 2:
      //     this.formInline.timeType = 'YEAR';
      //     break;
      //   case 3:
      //     this.formInline.timeType = 'CUSTOM';
      //     this.formInline.startTime = this.formInline.date[0] ? moment(this.formInline.date[0]).format('YYYY-MM-DD') + ' 00:00:00' : ''
      //     this.formInline.endTime = this.formInline.date[1] ? moment(this.formInline.date[1]).format('YYYY-MM-DD') + ' 00:00:00' : ''
      //     break;
      // }
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
      };
      const res = await getlistQZJYReport(param);
      console.log(res.data);
      // console.log(res);
      // this.table.datas = res.rows;
      // this.table.page.total = res.total;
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
  justify-content: space-between;
}
</style>