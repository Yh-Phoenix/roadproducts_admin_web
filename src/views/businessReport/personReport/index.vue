<!-- 清障救援报表 -->
<template>
    <div class="app-container">
      <div class="params">
        <el-form :inline="true" ref="ruleForm" :model="formInline">
          <el-form-item label="公司类型" prop="companyId">
            <el-select v-model="formInline.companyId" clearable placeholder="请选择" @change="value=>depTypeChange(value,'type')">
              <el-option v-for="item in depType" :key="item.deptId" :label="item.deptName" :value="item.deptId"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="公司名称" prop="companyId">
            <el-select v-model="formInline.companyId" clearable placeholder="请选择" @change="value=>depTypeChange(value,'other')">
              <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName" :value="item.deptId"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="所属部门" prop="companyId">
            <el-select v-model="formInline.companyId" clearable placeholder="请选择">
              <el-option v-for="item in departList" :key="item.deptId" :label="item.deptName" :value="item.deptId"></el-option>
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
        <vxe-grid border :span-method="colspanMethod"  resizable auto-resize max-height="600" @page-change="handlePageChange"
           :loading="table.loading" :columns="columns" :data="table.datas">
        </vxe-grid>
      </div>
    </div>
  </template>
  
  <script>
  import moment from 'moment'
  import { getlistQZJYReport } from '@/api/businessReport/index.js'
  import { getDeptList } from "@/api/common.js";
  export default {
    data() {
      return {
        formInline: {
          companyId: "",
          resource: 1,
          timeType: 'MONTH',
          date: []
        },
        depType:[],
        depList: [],
        departList:[],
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
            title: "公司名称",
            field: "companyDesc",
            align: "center",
          },
          {
            title: "总数量",
            field: "orgDesc",
            align: "center",
          },
          {
            title: "清障人员数量",
            field: "orgDesc",
            align: "center",
          },
          {
            title: "巡查人员数量",
            field: "qzsl",
            align: "center",
          },
          {
            title: "性别分布",
            align: "center",
            children: [
              { field: 'nickname', title: '男',align: "center", },
              { field: 'age', title: '女',align: "center", },
              { field: 'age', title: '未知',align: "center", },
            ]
          },
          {
            title: "年龄阶段分布",
            align: "center",
            children: [
              { field: 'nickname', title: '25-35',align: "center", },
              { field: 'nickname', title: '36-45',align: "center", },
              { field: 'nickname', title: '45-55',align: "center", },
              { field: 'nickname', title: '55以上',align: "center", },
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
      async depTypeChange(value,name){
        if(name == 'type'){
          if(typeof(value) == 'number'){
          const res = await getDeptList({ parentId: value, status: 0 });
          this.depList = res.data;
        }else{
          this.depList = []
          this.departList = []
        }
        }else{
          if(typeof(value) == 'number'){
          const res = await getDeptList({ parentId: value, status: 0 });
          this.departList = res.data;
        }else{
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
        const res = await getDeptList({ parentId: 100, status: 0 });
        this.depType = res.data;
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