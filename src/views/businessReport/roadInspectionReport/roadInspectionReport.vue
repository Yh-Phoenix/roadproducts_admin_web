<!-- 路网巡查报表 -->
<template>
  <div class="app-container">
    <div class="params">
      <el-form :inline="true" ref="ruleForm" :model="formInline" style="width: 100%;">

        <el-row>
          <el-col :span="5">
            <el-form-item label="所属公司" prop="companyId">
              <el-select v-model="formInline.companyId" clearable placeholder="请选择" @change="change">
                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                  :value="item.deptId"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label="所属中队" prop="orgId">
              <!-- <el-select v-model="formInline.orgId" clearable placeholder="请选择">
            <el-option v-for="item in orgList" :key="item.deptId" :label="item.deptName" :value="item.deptId"></el-option>
          </el-select> -->
              <el-cascader :key="cascaderKey" :options="orgList" @change="handleChange"
                :props="{ value: 'id' }"></el-cascader>
            </el-form-item>
          </el-col>


          <el-col :span="14">
            <ParamsCard @parentQueryFn="getData"></ParamsCard>
          </el-col>

        </el-row>
        <!-- <el-form-item label="统计时间">
          <el-radio-group v-model="formInline.resource" @change="changeTJSJ">
            <el-radio :label="1">本月</el-radio>
            <el-radio :label="2">本年</el-radio>
            <el-radio :label="3">自定义</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="">
          <el-date-picker :disabled="formInline.resource == 3 ? false : true" v-model="formInline.date" type="daterange"
            range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期">
          </el-date-picker>
        </el-form-item> -->

        <!-- <el-form-item>
          <el-button type="primary" @click="getData">查询</el-button>
        </el-form-item>
        <el-form-item>
          <el-button @click="resetForm('ruleForm')">重置</el-button>
        </el-form-item> -->
      </el-form>
      <el-row>
        <el-button type="primary" @click="exportReport()">导出报表<i class="el-icon-arrow-right"></i></el-button>
      </el-row>
    </div>

    <!-- 表格数据 -->
    <div>
      <vxe-grid border :span-method="colspanMethod" resizable auto-resize max-height="780" @page-change="handlePageChange"
        :loading="table.loading" :columns="columns" :data="table.datas" show-overflow>
      </vxe-grid>
    </div>
  </div>
</template>

<script>
import moment from "moment";
import { getlistLWXCReport } from "@/api/businessReport/index.js";
import { getDeptList } from "@/api/common.js";
import { TreeDept } from "@/api/system/dept";
import ParamsCard from '@/components/ParamsCard';

export default {
  components: { ParamsCard },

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
        {
          title: "巡查公司",
          field: "companyDesc",
          align: "center",
        },
        {
          title: "巡查中队",
          field: "orgDesc",
          align: "center",
        },
        {
          title: "路段名称",
          field: "patrolRoad",
          align: "center",
        },
        {
          title: "巡查任务数",
          field: "xcrws",
          align: "center",
        },
        {
          title: "已完成",
          field: "ywc",
          align: "center",
        },
        {
          title: "巡查完成里程",
          field: "xcwclc",
          align: "center",
        },
        // {
        //   title: "巡查完成路段数",
        //   field: "xcwclds",
        //   align: "center",
        // },
      ],

      currentCompany: "",
      currentOrg: "",

      mergeFields: ["companyDesc", "orgDesc"],
    };
  },
  watch: {
    "formInline.resource": {
      handler(news) {
        if (news != 3) {
          this.formInline.date = [];
        }
      },
    },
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

    // 表格合并咧方法
    colspanMethod({ row, $rowIndex, column, data }) {
      // 合并的的列项 也就是columns里定义的field
      // 现在的需求是合并公司相同项和中队项 所以拿companyDesc和orgDesc
      let fields = ["companyDesc", "orgDesc"];
      let cellValue = row[column.property];

      if (cellValue && fields.includes(column.property)) {
        let prevRow = data[$rowIndex - 1];
        let nextRow = data[$rowIndex + 1];

        // <处理不同公司  但同一中队也合并的bug>
        // 当前行数据
        let current = data[$rowIndex];
        // 上一行公司名
        let p = prevRow?.companyDesc;
        // 当前行公司名
        let c = current?.companyDesc;
        let n = nextRow?.companyDesc;

        let p2 = prevRow?.orgDesc;
        let c2 = current?.orgDesc;
        let n2 = nextRow?.orgDesc;

        if (p != c && p2 == c2 && p && c) {
          return;
        }

        if (n != c && n2 == c2 && n && c) {
          return;
        }
        // </处理不同公司  但同一中队也合并的bug>


        if (prevRow && prevRow[column.property] == cellValue) {
          return { rowspan: 0, colspan: 0 };
        } else {
          let countRowspan = 1;
          while (nextRow && nextRow[column.property] == cellValue) {
            nextRow = data[++countRowspan + $rowIndex];
          }
          if (countRowspan > 1) {
            return { rowspan: countRowspan, colspan: 1 };
          }
        }
      }
    },

    // 通用行合并函数（将相同多列数据合并为一行）
    colspanMethod2({ row, _rowIndex, column, visibleData }) {
      const fields = this.mergeFields;
      if (fields.length == 0) {
        return;
      }
      const cellValue = row[column.property];
      if (
        cellValue != undefined &&
        cellValue != null &&
        fields.includes(column.property)
      ) {
        const prevRow = visibleData[_rowIndex - 1];
        let nextRow = visibleData[_rowIndex + 1];
        //if (prevRow && prevRow[column.property] === cellValue) {
        if (prevRow && this.checkMergeFields(row, prevRow, column.property)) {
          return { rowspan: 0, colspan: 0 };
        } else {
          let countRowspan = 1;
          //while (nextRow && nextRow[column.property] === cellValue) {
          while (
            nextRow &&
            this.checkMergeFields(row, nextRow, column.property)
          ) {
            nextRow = visibleData[++countRowspan + _rowIndex];
          }
          if (countRowspan > 1) {
            return { rowspan: countRowspan, colspan: 1 };
          }
        }
      }
    },
    //循环判断前面的列，如果值不一样的话就不合并
    checkMergeFields(row, nextRow, property) {
      var ret = true;
      for (var i = 0; i < this.mergeFields.length; i++) {
        var field = this.mergeFields[i];
        if (nextRow[field] != row[field]) {
          ret = false;
          break;
        }
        if (field == property) {
          break;
        }
      }

      return ret;
    },

    exportReport() {
      this.table.loading = true;
      // switch (this.formInline.resource) {
      //   case 1:
      //     this.formInline.timeType = "MONTH";
      //     break;
      //   case 2:
      //     this.formInline.timeType = "YEAR";
      //     break;
      //   case 3:
      //     this.formInline.timeType = "CUSTOM";
      //     this.formInline.startTime = this.formInline.date[0]
      //       ? moment(this.formInline.date[0]).format("YYYY-MM-DD") + " 00:00:00"
      //       : "";
      //     this.formInline.endTime = this.formInline.date[1]
      //       ? moment(this.formInline.date[1]).format("YYYY-MM-DD") + " 00:00:00"
      //       : "";
      //     break;
      // }
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
      };
      this.download(
        "/roadProducts/businessReport/exportLWXCReport",
        {
          ...param,
        },
        `路网巡查报表_${new Date().getTime()}.xlsx`
      );
      this.table.loading = false;
    },
    changeTJSJ(value) {
      if (value != 3) {
        this.formInline.date = [];
      }
    },
    change(event) {
      if (!event) {
        this.orgList = [];
        this.formInline.orgId = "";
        this.cascaderKey = 0;
        return false;
      }
      this.getUserListData(event);
    },
    async getUserListData(deptId) {
      const res = await TreeDept(deptId);
      this.cascaderKey++;
      this.orgList = res.data;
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
      this.table.loading = true;

      if (propsObj && propsObj.timeType == 'CUSTOM') {
        this.formInline.timeType = propsObj.timeType
        this.formInline.startTime = propsObj.startTime+' 00:00:00'
        this.formInline.endTime = propsObj.endTime+' 00:00:00'
      } else if (propsObj && propsObj.timeType != 'CUSTOM') {
        this.formInline.timeType = propsObj.timeType || 'MONTH'
      }

      // switch (this.formInline.resource) {
      //   case 1:
      //     this.formInline.timeType = "MONTH";
      //     break;
      //   case 2:
      //     this.formInline.timeType = "YEAR";
      //     break;
      //   case 3:
      //     this.formInline.timeType = "CUSTOM";
      //     this.formInline.startTime = this.formInline.date[0]
      //       ? moment(this.formInline.date[0]).format("YYYY-MM-DD") + " 00:00:00"
      //       : "";
      //     this.formInline.endTime = this.formInline.date[1]
      //       ? moment(this.formInline.date[1]).format("YYYY-MM-DD") + " 00:00:00"
      //       : "";
      //     break;
      // }
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
      };
      const res = await getlistLWXCReport(param);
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