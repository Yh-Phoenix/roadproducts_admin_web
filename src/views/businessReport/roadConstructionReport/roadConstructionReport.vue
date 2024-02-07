<!-- 涉路施工报表 -->
<template>
  <div class="app-container">
    <div class="params">
      <el-form :inline="true" style="width: 100%;" ref="ruleForm" :model="formInline">

        <el-row>
          <el-col :span="5">
            <el-form-item label="所属公司" prop="companyId">
              <el-select v-model="formInline.companyId" clearable placeholder="请选择">
                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                  :value="item.deptId"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="5">
            <el-form-item label="项目类型" prop="type">
              <el-select v-model="formInline.type" clearable placeholder="请选择">
                <el-option v-for="item in roadList" :key="item.dictValue" :label="item.dictLabel"
                  :value="item.dictValue"></el-option>
              </el-select>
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
      <vxe-grid highlight-hover-row stripe resizable auto-resize max-height="730" @page-change="handlePageChange"
        :pager-config="table.page" :loading="table.loading" :columns="columns" :data="table.datas">
      </vxe-grid>
    </div>
  </div>
</template>

<script>
import moment from 'moment'
import { getlistSLSGReport } from '@/api/businessReport/index.js'
import { getDeptList, getDictList } from "@/api/common.js";
import ParamsCard from '@/components/ParamsCard';

export default {
  components: { ParamsCard },
  data() {
    return {
      formInline: {
        type: '',
        companyId: "",
        resource: 1,
        timeType: 'MONTH',
        date: []
      },
      depList: [],
      roadList: [],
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
        // {
        //   title: "编号",
        //   field: "index",
        //   align: "center",
        // },
        {
          title: "公司名称",
          field: "companyName",
          align: "center",
        },
        {
          title: "项目名称",
          field: "projectName",
          align: "center",
        },
        {
          title: "项目类型",
          field: "type",
          align: "center",
        },
        {
          title: "涉路施工初步审核表",
          field: "shb",
          align: "center",
        },
        {
          title: "施工方案",
          field: "sgfa",
          align: "center",
        },
        {
          title: "应急预案",
          field: "yjya",
          align: "center",
        },
        {
          title: "安评报告",
          field: "apbg",
          align: "center",
        },
        {
          title: "赔补偿协议",
          field: "pbcxy",
          align: "center",
        },
        {
          title: "专家咨询意见",
          field: "zxyj",
          align: "center",
        },
        {
          title: "涉路施工协调服务费(万元)",
          field: "servicesAmount",
          align: "center",
        },
        {
          title: "路产赔补偿费(万元)",
          field: "compAmount",
          align: "center",
        },
        {
          title: "公路资源站（利）用补偿费(万元)",
          field: "occupyCompAmount",
          align: "center",
        },
        {
          title: "通行费损失补偿(万元)",
          field: "lossCompAmount",
          align: "center",
        },
        {
          title: "办理时间",
          field: "createdAt",
          align: "center",
        },
        {
          title: "行政许可决定书",
          field: "license",
          align: "center",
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
    this.getCdList()
    this.getDptData();
    this.getData()
  },
  methods: {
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
      this.download('/roadProducts/businessReport/exportSLSGReport', {
        ...param
      }, `涉路施工报表_${new Date().getTime()}.xlsx`)
      this.table.loading = false;
    },
    async getCdList() {
      const res1 = await getDictList({ dictType: 'road_construct_type' })
      this.roadList = res1.rows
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
      const res = await getlistSLSGReport(param);
      res.rows.forEach(e => {
        e.servicesAmount = e.servicesAmount ? (e.servicesAmount / 10000).toFixed(2) : 0
        e.compAmount = e.compAmount ? (e.compAmount / 10000).toFixed(2) : 0
        e.occupyCompAmount = e.occupyCompAmount ? (e.occupyCompAmount / 10000).toFixed(2) : 0
        e.lossCompAmount = e.lossCompAmount ? (e.lossCompAmount / 10000).toFixed(2) : 0
      })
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