<!-- 清障救援报表 -->
<template>
  <div class="app-container" v-loading="table.loading">
    <div class="params">
      <el-form :inline="true" ref="ruleForm" :model="formInline">
        <!-- <el-form-item label="公司名称" prop="companyId">
          <el-select v-model="formInline.companyId" clearable placeholder="请选择">
            <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName" :value="item.deptId"></el-option>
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
        <el-button style="float: right" type="primary" @click="exportReport()">导出报表<i class="el-icon-arrow-right"></i></el-button>
      </el-row>
    </div>
    <!-- 表格数据 -->
    <div>
      <!-- :pager-config="table.page" 分页功能(暂时不要) -->
      <vxe-grid border :span-method="colspanMethod" resizable auto-resize max-height="730" @page-change="handlePageChange"
        :loading="table.loading" :columns="columns" :data="table.datas" class="mytable-scrollbar">
        <template #operation="{ row }">
          <span @click="toDetails(row)" style="color: #3378ee;cursor: pointer;" v-if="row.companyDesc != '总计'">详情</span>
        </template>
      </vxe-grid>
      <!-- <vxe-pager
      background
      :current-page.sync="table.page.currentPage"
      :page-size.sync="table.page.pageSize"
      :total="table.page.total"
      :layouts="['PrevJump', 'PrevPage', 'JumpNumber', 'NextPage', 'NextJump', 'Sizes', 'FullJump', 'Total']">
      @page-change="handlePageChange1"
    </vxe-pager> -->
    </div>
  </div>
</template>
  
<script>
import moment from 'moment'
import { getRoadNumReport } from '@/api/businessReport/index.js'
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
        {
          title: '路段情况', align: "center",
          children: [
            { field: 'zxCount', title: '主线路段(个)', align: "center", },
            { field: 'zdCount', title: '匝道(个)', align: "center", },
            { field: 'ljxCount', title: '连接线(个)', align: "center", },
            { field: 'htCount', title: '互通数(个)', align: "center", },
          ]
        },
        {
          title: '桥梁情况', align: "center",
          children: [
            { field: 'mainBridgeCount', title: '主线桥(座)', align: "center", },
            { field: 'rampBridgeCount', title: '匝道桥(座)', align: "center", },
            { field: 'transferBridgeCount', title: '渡桥(座)', align: "center", },
            { field: 'connectingBridgeCount', title: '连接线桥(座)', align: "center", },
            { field: 'ovuPassCount', title: '跨线天桥(座)', align: "center", },
            { field: 'bridgeTotalCount', title: '桥梁合计(座)', align: "center", },
          ]
        },
        {
          title: '涵洞情况', align: "center",
          children: [
            { field: 'mainLineCulvertCount', title: '主线涵洞(座)', align: "center", },
            { field: 'rampCulvertCount', title: '匝道涵洞(座)', align: "center", },
            { field: 'connectingLineCulvertCount', title: '连接线涵洞(座)', align: "center", },
            { field: 'offLineCulvertCount', title: '线外涵洞(座)', align: "center", },
            { field: 'culvertTotalCount', title: '涵洞合计(座)', align: "center", },
          ]
        },
        {
          title: '隧道情况', align: "center",
          children: [
            { field: 'tunnelCount', title: '隧道(座)', align: "center", },
          ]
        },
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
    }
  },
  mounted() {
    this.getDptData();
    this.getData()
  },
  methods: {

    // 详情按钮点击
    toDetails(data) {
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
      this.download('/roadProducts/businessReport/exportStatRoadAssetCount', {
        ...param
      }, `路产数量报表_${new Date().getTime()}.xlsx`)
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
      // this.$refs[formName].resetFields();
      if (this.formInline.companyId) {
        this.columns = [
          { type: 'seq', width: 50, title: "序号", align: "center", },
          { field: 'companyDesc', title: '所属公司', align: "center", },
          {
            title: '路段情况', align: "center",
            children: [
              { field: 'zxCount', title: '主线路段(个)', align: "center", },
              { field: 'zdCount', title: '匝道(个)', align: "center", },
              { field: 'ljxCount', title: '连接线(个)', align: "center", },
              { field: 'htCount', title: '互通数(个)', align: "center", },
            ]
          },
          {
            title: '桥梁情况', align: "center",
            children: [
              { field: 'mainBridgeCount', title: '主线桥(座)', align: "center", },
              { field: 'rampBridgeCount', title: '匝道桥(座)', align: "center", },
              { field: 'transferBridgeCount', title: '渡桥(座)', align: "center", },
              { field: 'connectingBridgeCount', title: '连接线桥(座)', align: "center", },
              { field: 'ovuPassCount', title: '跨线天桥(座)', align: "center", },
              { field: 'bridgeTotalCount', title: '桥梁合计(座)', align: "center", },
            ]
          },
          {
            title: '涵洞情况', align: "center",
            children: [
              { field: 'mainLineCulvertCount', title: '主线涵洞(座)', align: "center", },
              { field: 'rampCulvertCount', title: '匝道涵洞(座)', align: "center", },
              { field: 'connectingLineCulvertCount', title: '连接线涵洞(座)', align: "center", },
              { field: 'offLineCulvertCount', title: '线外涵洞(座)', align: "center", },
              { field: 'culvertTotalCount', title: '涵洞合计(座)', align: "center", },
            ]
          },
          {
            title: '隧道情况', align: "center",
            children: [
              { field: 'tunnelCount', title: '隧道(座)', align: "center", },
            ]
          },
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
    handlePageChange1() {
      this.getData()
    },
    async getData() {
      if (this.formInline.companyId && !this.isDept) {
        this.columns = [
          { field: 'companyDesc', title: '所属公司', align: "center", },
          { title: "单位名称", field: "deptDesc", align: "center", },
          {
            title: '路段情况', align: "center",
            children: [
              { field: 'zxCount', title: '主线路段(个)', align: "center", },
              { field: 'zdCount', title: '匝道(个)', align: "center", },
              { field: 'ljxCount', title: '连接线(个)', align: "center", },
              { field: 'htCount', title: '互通数(个)', align: "center", },
            ]
          },
          {
            title: '桥梁情况', align: "center",
            children: [
              { field: 'mainBridgeCount', title: '主线桥(座)', align: "center", },
              { field: 'rampBridgeCount', title: '匝道桥(座)', align: "center", },
              { field: 'transferBridgeCount', title: '渡桥(座)', align: "center", },
              { field: 'connectingBridgeCount', title: '连接线桥(座)', align: "center", },
              { field: 'ovuPassCount', title: '跨线天桥(座)', align: "center", },
              { field: 'bridgeTotalCount', title: '桥梁合计(座)', align: "center", },
            ]
          },
          {
            title: '涵洞情况', align: "center",
            children: [
              { field: 'mainLineCulvertCount', title: '主线涵洞(座)', align: "center", },
              { field: 'rampCulvertCount', title: '匝道涵洞(座)', align: "center", },
              { field: 'connectingLineCulvertCount', title: '连接线涵洞(座)', align: "center", },
              { field: 'offLineCulvertCount', title: '线外涵洞(座)', align: "center", },
              { field: 'culvertTotalCount', title: '涵洞合计(座)', align: "center", },
            ]
          },
          {
            title: '隧道情况', align: "center",
            children: [
              { field: 'tunnelCount', title: '隧道(座)', align: "center", },
            ]
          },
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
      const res = await getRoadNumReport(param);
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