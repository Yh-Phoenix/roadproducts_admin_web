<template>
  <div class="monthly_report">
    <el-form :inline="true" ref="ruleForm" :model="formInline">
      <el-form-item label="单位" prop="companyId">
        <el-select v-model="formInline.companyId" clearable placeholder="请选择单位名称">
          <el-option v-for="item in depList" :key="item.companyId" :label="item.companyName" :value="item.companyId"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item label="年月" prop="year">
        <el-date-picker v-model="yearMonth" type="month" value-format="yyyy-MM" placeholder="请选择" :picker-options="yearPickerOptions"
          @change="handleYearMonthChange">
        </el-date-picker>
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="handleQuery">查询</el-button>
      </el-form-item>

    </el-form>

    <div style="width: 100%;">
      <vxe-table highlight-hover-row border stripe :auto-resize="false" max-height="700" :loading="table.loading" :data="table.datas">

        <vxe-table-column title="序号" type="seq" width="60" align="center"></vxe-table-column>
        <vxe-table-column field="type" title="类型" align="center" minWidth="100px" />
        <vxe-table-column field="companyName" title="单位名称" align="center" minWidth="200px" />
        <vxe-table-column field="officeName" title="部门名称" align="center" minWidth="200px" />
        <vxe-table-column field="roadName" title="路段编号" align="center" minWidth="200px" />
        <vxe-table-column field="startTime" title="巡查开始时间" align="center" minWidth="180px" />
        <vxe-table-column field="endTime" title="巡查结束时间" align="center" minWidth="180px" />
        <vxe-table-column field="startStake" title="起点桩号" align="center" minWidth="100px" />
        <vxe-table-column field="endStake" title="止点桩号" align="center" minWidth="100px" />
        <vxe-table-column field="directionType" title="方向" align="center" minWidth="100px" />
        <vxe-table-column field="fzMan" title="负责人" align="center" minWidth="100px" />
        <vxe-table-column field="recordMan" title="记录人" align="center" minWidth="100px" />
        <vxe-table-column field="plateNo" title="车牌号" align="center" minWidth="100px" />

        <vxe-table-column minWidth="120" title="操作" align="center" fixed="right">
          <template v-slot="{ row }">
            <span @click="handleDetail(row)" class="click-sapn">查看</span>
          </template>
        </vxe-table-column>
      </vxe-table>
      <vxe-pager :loading="table.loading" align="left" :current-page="table.page.currentPage" :page-size="table.page.pageSize" :total="table.page.total"
        :layouts="table.page.layouts" @page-change="handlePageChange">
      </vxe-pager>
    </div>

    <!-- 巡查详情弹窗 -->
    <PatrolDetailDialog :visible.sync="detailVisible" :data="detailData" />

  </div>
</template>
<script>
import { getCompanyListByUser } from "@/api/common.js";
import { listTable } from "@/api/trajectory/trajectory.js";

import moment from 'moment'
import pdf from 'vue-pdf'
import screenfull from 'screenfull'
import { mapMutations } from 'vuex'
import PatrolDetailDialog from '@/components/PatrolDetailDialog.vue'
export default {
  dicts: ["business_report_monthly"],
  components: { pdf, PatrolDetailDialog },
  data() {
    const that = this
    return {
      // 获取日期选择 只能选择当前日期之前的年份数据
      yearPickerOptions: {
        disabledDate(date) {
          const currentDate = new Date(); // 获取当前日期
          return date.getTime() > currentDate.getTime(); // 返回是否禁用该日期
        }
      },
      // 查询条件
      formInline: {

        "current": "1",
        "size": "10",
        "companyId": "",
        "year": "",
        "month": ""

      },
      month: null,
      // 年月选择器值（YYYY-MM），选择后拆分为 year / month
      yearMonth: null,
      // 表格配置
      table: {
        loading: false,
        page: {
          currentPage: 1,
          pageSize: 10,
          total: 0,
          align: "center",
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
      depList: [],
      columns: [
        { type: 'seq', width: 100, title: "序号", align: "center", },
        { slots: { default: "dateStr" }, title: "日期", align: "center", width: 250 },
        { slots: { default: "fileName" }, title: "标题", align: "center" },
        {
          title: "操作",
          slots: { default: "option" },
          align: "center",
          width: 250
        },
      ],
      year: moment(new Date().getTime() - (30 * 24 * 60 * 60 * 1000)).format('yyyy'),
      monthList: [
        {
          month: '第一季度',
          id: '01'
        },
        {
          month: '第二季度',
          id: '04'
        },
        {
          month: '第三季度',
          id: '07'
        },
        {
          month: '第四季度',
          id: '10'
        },
      ],
      perviewFile: false,
      print: {
        id: 'print-hz'
      },
      pdfscale: 1,
      pageNum: 1,
      pageTotalNum: 1,
      pageRotate: 0,
      fileName: '',
      fileUrl: '',
      fileId: '',
      loadingFile: false,
      // 巡查详情弹窗
      detailVisible: false,
      detailData: {},
    }
  },
  mounted() {
    // 仅当存在默认年月时才回填选择器，否则保持为空（显示占位符）
    if (this.formInline.year && this.formInline.month) {
      this.yearMonth = this.formInline.year + '-' + String(this.formInline.month).padStart(2, '0')
    }
    this.getData()
    this.getDptData()
  },
  methods: {
    ...mapMutations(['setIsperviewFile', 'setIsfileName', 'setIsfileUrl', 'setIsShow']),
    closeDialog() {
      this.perviewFile = false
    },
    lessenDialog() {
      this.setIsfileName(this.fileName)
      this.setIsfileUrl(this.fileUrl)
      this.setIsShow(true)
      this.closeDialog()

    },
    async getDptData() {
      const res = await getCompanyListByUser({});
      this.depList = res.rows;
    },
    async getData() {
      this.table.loading = true
      let parmas = { ...this.formInline }
      // 分页参数由 vxe-pager 驱动
      parmas.current = this.table.page.currentPage
      parmas.size = this.table.page.pageSize
      await listTable({ ...parmas }).then(res => {
        // 兼容分页（rows）与普通列表（data）两种返回结构，防空
        const list = res.rows || res.data || []
        list.forEach((item) => {
          const quarterObj = this.monthList.find(i => i.id == this.formInline.month)
          item.quarter = quarterObj ? quarterObj.month : ''
        })
        this.table.datas = list
        this.table.page.total = res.total || list.length
      })
      this.table.loading = false
    },
    // 翻页 / 改变每页条数
    handlePageChange({ currentPage, pageSize }) {
      this.table.page.currentPage = currentPage
      this.table.page.pageSize = pageSize
      this.getData()
    },
    // 点击查询：重置到第一页再查询
    handleQuery() {
      this.table.page.currentPage = 1
      this.getData()
    },
    // 年月选择后拆分为 year / month
    handleYearMonthChange(val) {
      if (!val) {
        this.formInline.year = null
        this.formInline.month = null
        return
      }
      const [year, month] = val.split('-')
      this.formInline.year = year
      this.formInline.month = month
    },
    // 操作预览
    handleDetail(row) {
      this.detailData = row || {}
      this.detailVisible = true
    },
    beforeClose() {
      screenfull.exit()
    },


    // 打印
    pdfPrintAll() {
      this.$nextTick(() => {
        this.$refs.pdf[0].print()
      })
    },
  },
}
</script>
<style scoped lang="scss">
.monthly_report {
  padding: 30px;

  .click-sapn {
    color: #3783f5;
    cursor: pointer;
  }

  .audit_box {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;

    .audit {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background-color: green;
      color: #fff;
      text-align: center;
      line-height: 20px;
      cursor: pointer;
    }
  }

  .vxe-table--render-default .vxe-cell {
    text-align: center !important;
  }
}

.pdfViewer .page {
  background-color: red !important;
  /* 设置背景颜色 */
}

::v-deep #toolbarViewer {
  background-color: red;
}
.dialog-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;

  .title-text {
    color: #000;
    font-weight: 700;
    font-size: 16px;
  }

  .title_icon {
    width: 5%;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
</style>