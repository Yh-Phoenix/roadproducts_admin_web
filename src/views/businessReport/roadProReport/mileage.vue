<!-- 清障救援报表 -->
<template>
  <div class="app-container" v-loading="table.loading">
    <div class="params">
      <el-form :inline="true" ref="ruleForm" :model="formInline">
        <!-- <el-form-item label="公司名称" prop="companyId">
          <el-select v-model="formInline.companyId" clearable placeholder="请选择">
            <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
              :value="item.deptId"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="getData">查询</el-button>
        </el-form-item>
        <el-form-item>
          <el-button @click="resetForm('ruleForm')">重置</el-button>
        </el-form-item> -->
      </el-form>
      <el-row>
        <el-button  type="primary" @click="exportReport()">导出报表<i class="el-icon-arrow-right"></i></el-button>
      </el-row>
    </div>
    <!-- 表格数据 -->
    <div>
      <!-- :pager-config="table.page" 分页功能(暂时不要) -->
      <vxe-grid border :span-method="colspanMethod" resizable auto-resize max-height="730"
        @page-change="handlePageChange" :loading="table.loading" :columns="columns" :data="table.datas"
        class="mytable-scrollbar">
        <template #operation="{ row }">
          <span @click="toDetails(row)" style="color: #3378ee;cursor: pointer;" v-if="row.companyDesc != '总计'">详情</span>
        </template>

      </vxe-grid>
    </div>
  </div>
</template>

<script>
import moment from 'moment'
import { getRoadMileageReport } from '@/api/businessReport/index.js'
import { getDeptList } from "@/api/common.js";
export default {
  data() {
    return {
      isDept: false,
      formInline: {
        companyId: null,
        // resource: 1,
        // timeType: 'MONTH',
        // date: []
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
        { type: 'seq', width: 50, title: "序号", align: "center", },
        { field: 'companyDesc', title: '所属公司', align: "center", },
        { field: 'total', title: '路段总长(km)', align: "center", },
        { field: 'zxMileage', title: '主线路段里程(km)', align: "center", },
        { field: 'fzxMileage', title: '匝道、连接线里程(km)', align: "center", },
        { field: 'qlMileage', title: '桥梁里程(km)', align: "center", },
        { field: 'sdMileage', title: '隧道里程(km)', align: "center", },
        { field: 'qsRatio', title: '桥隧占比', align: "center", },
        { title: '操作', align: "center", slots: { default: 'operation' }, width: 100 },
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
    },
  },
  mounted() {
    this.getDptData();
    this.getData()
    console.log(this.$st);
  },
  methods: {



    // 详情按钮点击
    toDetails(data) {
      console.log(data);
      this.$router.push({
        path: '/propertyInfo/list',
        query: {
          companyId: data.companyId,
          orgId: data.deptId
        }
      })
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

    exportReport() {
      this.table.loading = true;
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
      };
      this.download('/roadProducts/businessReport/exportStatRoadMileage', {
        ...param
      }, `路产里程报表_${new Date().getTime()}.xlsx`)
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
      if (this.formInline.companyId) {
        this.columns = [
          { type: 'seq', width: 50, title: "序号", align: "center", },

          { field: 'companyDesc', title: '所属公司', align: "center", },
          { field: 'total', title: '路段总长(km)', align: "center", },
          { field: 'zxMileage', title: '主线路段里程(km)', align: "center", },
          { field: 'fzxMileage', title: '匝道、连接线里程(km)', align: "center", },
          { field: 'qlMileage', title: '桥梁里程(km)', align: "center", },
          { field: 'sdMileage', title: '隧道里程(km)', align: "center", },
          { field: 'qsRatio', title: '桥隧占比', align: "center", },
          { title: '操作', align: "center", slots: { default: 'operation' }, width: 100 },
        ]
      }
      this.formInline.companyId = null
      this.getData()
    },
    handlePageChange({ currentPage, pageSize }) {
      this.table.page.currentPage = currentPage;
      this.table.page.pageSize = pageSize;
      this.getData();
    },
    async getData() {
      if (this.formInline.companyId && !this.isDept) {
        this.columns = [
          // { type: 'seq', width: 50, title: "序号", align: "center", },
          { field: 'companyDesc', title: '所属公司', align: "center", },
          { title: "单位名称", field: "deptDesc", align: "center", },
          { field: 'total', title: '路段总长(km)', align: "center", },
          { field: 'zxMileage', title: '主线路段里程(km)', align: "center", },
          { field: 'fzxMileage', title: '匝道、连接线里程(km)', align: "center", },
          { field: 'qlMileage', title: '桥梁里程(km)', align: "center", },
          { field: 'sdMileage', title: '隧道里程(km)', align: "center", },
          { field: 'qsRatio', title: '桥隧占比', align: "center", },
          { title: '操作', align: "center", slots: { default: 'operation' }, width: 100 },
        ]
        this.isDept = true
      }
      if (!this.formInline.companyId) {
        this.isDept = false
      }
      this.table.loading = true;
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
      };
      const res = await getRoadMileageReport(param);

      let flag = false
      res.data?.map(t => {
        // 只要有部门 就需要显示单位名称
        if (t.deptId) {
          flag = true
        }
      })

      if (flag) {
        this.columns = [
          { field: 'companyDesc', title: '所属公司', align: "center", },
          { title: "单位名称", field: "deptDesc", align: "center", },
          { field: 'total', title: '路段总长(km)', align: "center", },
          { field: 'zxMileage', title: '主线路段里程(km)', align: "center", },
          { field: 'fzxMileage', title: '匝道、连接线里程(km)', align: "center", },
          { field: 'qlMileage', title: '桥梁里程(km)', align: "center", },
          { field: 'sdMileage', title: '隧道里程(km)', align: "center", },
          { field: 'qsRatio', title: '桥隧占比', align: "center", },
          { title: '操作', align: "center", slots: { default: 'operation' }, width: 100 },
        ]
      } else {
        this.columns = [
          { type: 'seq', width: 50, title: "序号", align: "center", },

          { field: 'companyDesc', title: '所属公司', align: "center", },
          { field: 'total', title: '路段总长(km)', align: "center", },
          { field: 'zxMileage', title: '主线路段里程(km)', align: "center", },
          { field: 'fzxMileage', title: '匝道、连接线里程(km)', align: "center", },
          { field: 'qlMileage', title: '桥梁里程(km)', align: "center", },
          { field: 'sdMileage', title: '隧道里程(km)', align: "center", },
          { field: 'qsRatio', title: '桥隧占比', align: "center", },
          { title: '操作', align: "center", slots: { default: 'operation' }, width: 100 },
        ]
      }

      // console.log(res);
      // this.table.datas = res.rows;
      // this.table.page.total = res.total;
      this.table.datas = res.data;
      this.table.page.total = res.data.length;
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