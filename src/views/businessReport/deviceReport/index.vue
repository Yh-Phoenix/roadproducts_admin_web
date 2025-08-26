<!-- 清障救援报表 -->
<template>
  <div class="app-container" v-loading="table.loading">
    <el-button @click="returnData" v-show="isShow" style="margin: 10px 0;">返回</el-button>
    <div class="params">
      <el-form :inline="true" ref="ruleForm" :model="formInline">

        <!-- <el-form-item label="公司类型" prop="companyId" v-show="!isShow">
          <el-select v-model="companyType" clearable placeholder="请选择" :disabled="isShow"
            @change="value => depTypeChange(value, 'type')">
            <el-option v-for="item in depType" :key="item.deptId" :label="item.deptName" :value="item.deptId"></el-option>
          </el-select>
        </el-form-item>

        <el-form-item label="公司名称" prop="companyId" v-show="!isSecondShow">
          <el-select v-model="formInline.companyId" clearable placeholder="请选择" :disabled="isShow"
            @change="value => depTypeChange(value, 'other')">
            <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName" :value="item.deptId"></el-option>
          </el-select>
        </el-form-item>

        <el-form-item label="所属部门" prop="companyId" v-show="isShow && !isSecondShow">
          <el-select v-model="formInline.deptId" clearable placeholder="请选择">
            <el-option v-for="item in departList" :key="item.deptId" :label="item.deptName"
              :value="item.deptId"></el-option>
          </el-select>
        </el-form-item>

        <el-form-item label="清障路段" prop="companyId" v-show="isSecondShow">
          <el-select v-model="formInline.roadCode" clearable placeholder="请选择">
            <el-option v-for="item in roadList" :key="item.roadCode" :label="item.roadDesc"
              :value="item.roadCode"></el-option>
          </el-select>
        </el-form-item>

        <el-form-item label="设施状态" prop="companyId">
          <el-select v-model="formInline.status" clearable placeholder="请选择">
            <el-option v-for="item in deviceList" :key="item.id" :label="item.label" :value="item.id"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="getData">查询</el-button>
        </el-form-item>
        <el-form-item>
          <el-button @click="resetForm('ruleForm')">重置</el-button>
        </el-form-item> -->
      </el-form>
      <el-row >
        <el-button type="primary" @click="exportReport()">导出报表<i class="el-icon-arrow-right"></i></el-button>
      </el-row>
    </div>
    <!-- 表格数据 -->
    <div>
      <!-- :pager-config="table.page" 分页功能(暂时不要) -->
      <vxe-grid border :cell-style="tableCellStyle" :span-method="colspanMethod" resizable auto-resize max-height="730"
        @page-change="handlePageChange" @cell-click="cellClickEvent" :columns="columns" :data="table.datas">
        <template #operation="{ row }">
          <span @click="toDetails(row)" style="color: #3378ee;cursor: pointer;" v-if="row.companyDesc != '总计'">详情</span>
        </template>
      </vxe-grid>
    </div>
  </div>
</template>
    
<script>
import moment from 'moment'
import { getDeviceReport, getRoadList } from '@/api/businessReport/index.js'
import { getDeptList, getDeptListByOurSelf, getSystemDeptListsByAncest } from "@/api/common.js";
export default {
  data() {
    return {
      isShow: false,
      isSecondShow: false,
      formInline: {
        companyType: null,
        companyId: null,
        deptId: null,
        status: null,
        roadCode: null
      },
      companyType: null,
      depType: [],
      depList: [],
      roadList: [],
      deviceList: [{
        id: 1,
        label: '在用'
      },
      {
        id: 0,
        label: '废弃'
      },
      {
        id: 2,
        label: '停用'
      },
      ],
      departList: [],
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

        {
          title: "所属公司",
          field: "companyDesc",
          align: "center",
        },
        {
          title: "排水设施",
          field: "psFacility",
          align: "center",
        },
        {
          title: "交通安全设施",
          field: "jtFacility",
          align: "center",
        },
        {
          title: "监控设施",
          field: "jkFacility",
          align: "center",
        },
        {
          title: "防护设施",
          align: "center",
          field: "fhFacility",
        },
        {
          title: "公路附属设施",
          align: "center",
          field: "glFacility",
        },
        {
          title: "检测设施",
          align: "center",
          field: "jcFacility",
        },
        {
          title: "其他",
          align: "center",
          field: "qtFacility",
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
          orgId: data.deptId,
          roadDesc:this.isSecondShow?data.roadDesc:undefined,
          roadTypeCode:'附属设施'
        }
      })
    },


    async cellClickEvent(value) {
      // 点击公司名称切换部门表格
      if (value.$columnIndex == 1 && !this.isShow && value.row.companyDesc != '总计' && value.column.field == "companyDesc") {
        this.table.loading = true;
        const res = await getDeptListByOurSelf({ deptId: value.row.companyId, status: 0 });
        this.companyType = res.data[0].parentId
        // if (this.companyType == 10137) {
        //   this.formInline.companyType = 2
        // } else {
        //   this.formInline.companyType = 1
        // }
        this.formInline.companyId = value.row.companyId
        const res1 = await getDeptList({ parentId: this.companyType, status: 0 });
        this.depList = res1.data;
        const res2 = await getSystemDeptListsByAncest({ ancestors: this.formInline.companyId, status: 0 });
        this.departList = res2.data
        this.isShow = true
        // this.columns.splice(1, 0, {
        //   title: "单位名称",
        //   field: "deptDesc",
        //   align: "center",
        // })
        this.columns = [
          {
            title: "所属公司",
            field: "companyDesc",
            align: "center",
          },
          {
            title: "单位名称",
            field: "deptDesc",
            align: "center",
          },
          {
            title: "排水设施",
            field: "psFacility",
            align: "center",
          },
          {
            title: "交通安全设施",
            field: "jtFacility",
            align: "center",
          },
          {
            title: "监控设施",
            field: "jkFacility",
            align: "center",
          },
          {
            title: "防护设施",
            align: "center",
            field: "fhFacility",
          },
          {
            title: "公路附属设施",
            align: "center",
            field: "glFacility",
          },
          {
            title: "检测设施",
            align: "center",
            field: "jcFacility",
          },
          {
            title: "其他",
            align: "center",
            field: "qtFacility",
          },
          { title: '操作', align: "center", slots: { default: 'operation' }, width: 100 },

        ]
        this.getData()
      } else if (value.$columnIndex == 1 && this.isShow && value.column.field == "deptDesc") {

        this.isSecondShow = true
        this.formInline.deptId = value.row.deptId
        await getRoadList({ orgId: this.formInline.deptId }).then(
          res => {
            this.roadList = res.rows
          }
        )
        this.columns = [
          {
            title: "清障路段",
            field: "roadDesc",
            align: "center",
          },
          {
            title: "路段编号",
            field: "roadCode",
            align: "center",
          },
          {
            title: "排水设施",
            field: "psFacility",
            align: "center",
          },
          {
            title: "交通安全设施",
            field: "jtFacility",
            align: "center",
          },
          {
            title: "监控设施",
            field: "jkFacility",
            align: "center",
          },
          {
            title: "防护设施",
            align: "center",
            field: "fhFacility",
          },
          {
            title: "公路附属设施",
            align: "center",
            field: "glFacility",
          },
          {
            title: "检测设施",
            align: "center",
            field: "jcFacility",
          },
          {
            title: "其他",
            align: "center",
            field: "qtFacility",
          },
          { title: '操作', align: "center", slots: { default: 'operation' }, width: 100 },

        ]
        this.getData()
      }

    },
    returnData() {
      this.formInline.deptId = null
      this.table.loading = true
      if (this.isShow && !this.isSecondShow) {
        this.companyType = null
        this.formInline.companyType = null
        this.formInline.companyId = null
        this.columns = [
          { type: 'seq', width: 50, title: "序号", align: "center", },
          {
            title: "所属公司",
            field: "companyDesc",
            align: "center",
          },
          {
            title: "排水设施",
            field: "psFacility",
            align: "center",
          },
          {
            title: "交通安全设施",
            field: "jtFacility",
            align: "center",
          },
          {
            title: "监控设施",
            field: "jkFacility",
            align: "center",
          },
          {
            title: "防护设施",
            align: "center",
            field: "fhFacility",
          },
          {
            title: "公路附属设施",
            align: "center",
            field: "glFacility",
          },
          {
            title: "检测设施",
            align: "center",
            field: "jcFacility",
          },
          {
            title: "其他",
            align: "center",
            field: "qtFacility",
          },
          { title: '操作', align: "center", slots: { default: 'operation' }, width: 100 },

        ]
        this.isShow = false
      }
      if (this.isSecondShow) {
        this.formInline.roadCode = null
        this.columns = [
          {
            title: "所属公司",
            field: "companyDesc",
            align: "center",
          },
          {
            title: "单位名称",
            field: "deptDesc",
            align: "center",
          },
          {
            title: "排水设施",
            field: "psFacility",
            align: "center",
          },
          {
            title: "交通安全设施",
            field: "jtFacility",
            align: "center",
          },
          {
            title: "监控设施",
            field: "jkFacility",
            align: "center",
          },
          {
            title: "防护设施",
            align: "center",
            field: "fhFacility",
          },
          {
            title: "公路附属设施",
            align: "center",
            field: "glFacility",
          },
          {
            title: "检测设施",
            align: "center",
            field: "jcFacility",
          },
          {
            title: "其他",
            align: "center",
            field: "qtFacility",
          },
          { title: '操作', align: "center", slots: { default: 'operation' }, width: 100 },

        ]
        this.isSecondShow = false
      }
      this.getData()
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


    // 列表单元格样式
    tableCellStyle({ row, column, rowIndex, columnIndex }) {
      let rowStyle = {}


      if (columnIndex == 1 && column.field == "companyDesc" && !this.isShow && row.companyDesc != '总计') {
        rowStyle.color = '#1890ff';
        rowStyle.cursor = 'pointer';
      }
      return rowStyle
    },


    async depTypeChange(value, name) {
      if (name == 'type') {
        this.formInline.companyId = null
        this.formInline.deptId = null
        if (typeof (value) == 'number') {
          // if (value == 102) {
          //   this.formInline.companyType = 2
          // } else {
          //   this.formInline.companyType = 1
          // }
          const res = await getDeptList({ parentId: value, status: 0 });
          this.depList = res.data;
          this.departList = []
        } else {
          this.formInline.companyType = null
          this.depList = []
          this.departList = []
        }
      } else {
        this.formInline.deptId = null
        if (typeof (value) == 'number') {
          const res = await getSystemDeptListsByAncest({ ancestors: value, status: 0 });
          this.departList = res.data;
        } else {
          this.formInline.companyId = null
          this.departList = []
        }
      }
    },
    exportReport() {
      this.table.loading = true;
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
        companyType: this.companyType
      };
      this.download('/roadProducts/businessReport/exportStatRoadAccessory', {
        ...param
      }, `附属设施报表_${new Date().getTime()}.xlsx`)
      this.table.loading = false;
    },
    changeTJSJ(value) {
      if (value != 3) {
        this.formInline.date = [];
      }
    },
    async getDptData() {
      const res = await getDeptList({ parentId: 100, status: 0 });
      // console.log(res.data);
      this.depType = res.data;
    },
    resetForm(formName) {
      this.formInline.roadCode = null
      this.formInline.status = null
      this.formInline.deptId = null
      this.isShow = true
      this.isSecondShow = false
      this.returnData()

      // this.$refs[formName].resetFields();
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
        // pageNum: this.table.page.currentPage,
        // pageSize: this.table.page.pageSize,
      };
      const res = await getDeviceReport(param);
      res.data.forEach((item) => {
        if (item.companyDesc == '总计')
          item.roadDesc = '总计'
      })
      // console.log(res);
      // this.table.datas = res.rows;
      // this.table.page.total = res.total;
      this.table.datas = res.data;
      // this.table.page.total = res.data.length;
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