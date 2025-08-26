<!-- 月统计表 -->
<template>
  <div class="container">
    <el-button @click="$router.go(-1)">返回</el-button>
    <h1 style="text-align: center">{{ title || "" }}</h1>
    <div style="margin: 10px 0; font-size: 14px; font-weight: 700">
      单位名称: &nbsp;{{ CompanyName }}
    </div>
    <el-form :inline="true" :model="formInline" class="demo-form-inline">
      <el-form-item label="年份" prop="companyDesc">
        <el-date-picker
          v-model="year"
          type="year"
          value-format="yyyy"
          placeholder="请选择"
          @change="yearChange"
        >
        </el-date-picker>
      </el-form-item>
      <el-form-item label="月份" prop="companyDesc">
        <el-date-picker
          :clearable="false"
          :editable="false"
          v-model="month"
          type="month"
          value-format="yyyy-MM"
          placeholder="请选择"
          :picker-options="pickerOptions"
        >
        </el-date-picker>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="getData">查询</el-button>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="exportData">导出</el-button>
      </el-form-item>
    </el-form>
    <!-- 表格数据 -->

    <!-- <div style="width: 100%;">
            <vxe-grid highlight-hover-row border stripe :auto-resize="true" max-height="600" :loading="table.loading"
                :columns="columns" :data="table.datas" :row-class-name="rowClassName">
            </vxe-grid>
        </div> -->

    <el-table :data="table.datas" style="width: 100%" :header-cell-style="cellStyle">
      <el-table-column prop="date" label="单位名称" align="center"> </el-table-column>
      <el-table-column prop="date" label="调度任务数(项)" align="center"> </el-table-column>
      <el-table-column label="巡查任务数(项)" align="center">
        <el-table-column prop="name" label="" width="120" align="center"></el-table-column>
        <el-table-column label="其中已开始巡查任务数" align="center"></el-table-column>
        <el-table-column prop="province" label="其中未开始巡查任务数" align="center"></el-table-column>
        <el-table-column prop="city" label="巡查率(%)" align="center"></el-table-column>
        <el-table-column prop="address" label="其中已完成巡查任务数" align="center"></el-table-column>
        <el-table-column prop="address" label="其中未完成巡查任务数" align="center"></el-table-column>
        <el-table-column prop="address" label="完成率(%)" align="center"></el-table-column>
      </el-table-column>
      <el-table-column label="巡查任务里程(公里)" align="center">
        <el-table-column prop="name" label="" width="120" align="center"></el-table-column>
        <el-table-column label="其中已完成巡查任务里程" align="center"></el-table-column>
        <el-table-column prop="province" label="其中未完成巡查任务里程" align="center"></el-table-column>
      </el-table-column>
    </el-table>

    <!-- 下面的文字叙述 -->
    <div style="width: 100%">
      <p
        v-for="(item, index) in docNarrative"
        :key="index + new Date()"
        style="font-size: 14px; font-weight: 700"
      >
        {{ item }}
      </p>
    </div>
  </div>
</template>
<script>
import { monthTotalStat } from "@/api/roadSecurity/anaysis.js";
import { getDeptListByUser } from "@/api/common.js";
import moment from "moment";
export default {
  data() {
    let that = this;
    return {
      title: "", //标题
      // 文字叙述
      docNarrative: null,
      // 单位名称
      CompanyName: "",
      // 部门列表
      deplist: [],
      formInline: {
        companyId: null,
        isReport: true,
        timeType: null,
        statDateStr: null,
      },
      year: moment(new Date().getTime() - 30 * 24 * 60 * 60 * 1000).format(
        "yyyy"
      ),
      month: moment(new Date().getTime() - 30 * 24 * 60 * 60 * 1000).format(
        "yyyy-MM"
      ),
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
        { field: "companyName", title: "巡查公司", align: "center" },
        { field: "deptName", title: "巡查中队", align: "center" },
        { field: "roadName", title: "路段名称", align: "center" },

        {
          title: "当月巡查情况",
          align: "center",
          children: [
            { field: "totalCount", title: "巡查任务数", align: "center" },
            { field: "completedCount", title: "已完成任务数", align: "center" },
            {
              field: "notCompletedCount",
              title: "未完成任务数",
              align: "center",
            },
            {
              field: "completedMileage",
              title: "巡查完里程数",
              align: "center",
            },
          ],
        },

        {
          title: "截止至当月巡查情况",
          align: "center",
          children: [
            { field: "sumTotalCount", title: "巡查任务数", align: "center" },
            { field: "sumCompletedCount", title: "已完成", align: "center" },
            {
              field: "sumNotCompletedCount",
              title: "未完成任务数",
              align: "center",
            },
            {
              field: "sumCompletedMileage",
              title: "巡查完里程数",
              align: "center",
            },
          ],
        },
      ],
      // 限制月份选择器
      pickerOptions: {
        disabledDate(time) {
          if (that.year) {
            const currentYear = new Date(that.year).getFullYear();
            const selectedYear = time.getFullYear();
            return selectedYear !== currentYear; // 只能选择当前年份的月份
          }
        },
      },
    };
  },
  mounted() {
    getDeptListByUser().then((res) => {
      this.deplist = res.data;
    });
    const {
      companyId,
      date,
      companyName,
      companyFullName = "",
    } = this.$route.query;
    this.formInline.companyId = Number(companyId);
    this.year = date.split("-")[0];
    this.month = date;
    this.title = `${date.split("-")[0]}年${
      date.split("-")[1]
    }月调度巡查情况分项统计表`;
    this.CompanyName = companyFullName || companyName;
    this.getData();
  },
  methods: {
    cellStyle({row,column,rowIndex,columnIndex}){
        console.log(row,'@');
       if(rowIndex===0 && columnIndex ===2 || rowIndex===0 && columnIndex ===3 ){
          return `border-bottom:none`;
        }else if(rowIndex===1 && (columnIndex ===1|| columnIndex ===2 || columnIndex ===3 || columnIndex ===4 || columnIndex ===5 || columnIndex ===6|| columnIndex ===8 || columnIndex ===9)){
          return 'border-top:1px solid #dfe6ec'
        }
        // else if(rowIndex===1 && columnIndex ===0 ){
        //   return ''
        // }else{
        //   return 'border-top:1px solid #dfe6ec'
        // }
    },
    // 行样式
    rowClassName({ row }) {
      if (row.companyDesc == "[合计]") {
        return "row-green"; // 返回样式类名
      } else {
        return "";
      }
    },
    async getData() {
      this.table.loading = true;
      if (this.month) {
        this.formInline.timeType = "MONTH";
        this.formInline.statDateStr = this.month;
      } else if (this.year) {
        this.formInline.timeType = "YEAR";
        this.formInline.statDateStr = this.year;
      } else {
        this.formInline.timeType = null;
        this.formInline.statDateStr = null;
      }
      const param = { ...this.formInline };
      const res = await monthTotalStat(param);
      this.table.datas = res.data;
      this.table.loading = false;
    },
    // 年份改变
    yearChange() {
      this.month = null;
    },
    // 导出数据
    exportData() {
      this.download(
        "/statistics/xc/monthTotalStatExport",
        {
          ...this.formInline,
        },
        `路网巡查情况统计表.xlsx`
      );
    },
  },
};
</script>
<style scoped lang="scss">
.container {
  padding: 20px;
}

::v-deep .row-green {
  //   background-color: #187;
  color: red;
}
</style>
