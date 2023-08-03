<!--  清障审批列表 -->
<template>
  <div class="app-container">
    <div class="params">
      <el-form :inline="true" ref="ruleForm" :model="formInline">
        <el-form-item label="清障车号" prop="wreckerNumber">
          <el-input v-model="formInline.wreckerNumber" placeholder="请输入" clearable />
        </el-form-item>
        <el-form-item label="所属公司" prop="companyId">
          <el-select v-model="formInline.companyId" clearable placeholder="请选择运营公司">
            <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName" :value="item.deptId"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="getData">查询</el-button>
        </el-form-item>
        <el-form-item>
          <el-button @click="resetForm('ruleForm')">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <!-- 表格数据 -->
    <div>
      <vxe-grid highlight-hover-row stripe resizable auto-resize max-height="600" @page-change="handlePageChange"
        :pager-config="table.page" :loading="table.loading" :columns="columns" :data="table.datas">
        <template #option="{ row }">
          <el-button type="text" @click="handleDetail(row,'info')">详情</el-button>
          <el-button v-if="row.status == 5" type="text" @click="handleDetail(row, 'edit')">审核</el-button>
        </template>
      </vxe-grid>
    </div>
  </div>
</template>

<script>
import {getClearanceRescueSHList} from '@/api/clearanceRescue/index.js'
import { getDeptList ,getDictList} from '@/api/common.js'
export default {
  data() {
    return {
      formInline: {
        companyId: '',
        wreckerNumber: ''
      },
      depList: [],
      stateList:[],
      // 表格配置
      table: {
        loading: false,
        page: {
          total: 0,
          currentPage: 1,
          pageSize: 10,
          align: 'left',
          pageSizes: [10, 20, 50],
          layouts: ['Sizes', 'PrevJump', 'PrevPage', 'Number', 'NextPage', 'NextJump', 'FullJump',
            'Total'],
          perfect: true
        },
        datas: []
      },
      columns: [
        {
          title: "公司名称",
          field: "company",
          align: "center"
        },
        {
          title: "清障车号",
          field: "wreckerNumber",
          align: "center"
        },
        {
          title: "司机",
          field: "driver",
          align: "center"
        },
        {
          title: "清障人员",
          field: "personnel",
          align: "center"
        },
        {
          title: "清障路段",
          field: "section",
          align: "center"
        },
        {
          title: "被清理车辆",
          field: "rescuedWreckerNumber",
          align: "center"
        },
        {
          title: "清障出车时间",
          field: "yksTime",
          align: "center"
        },
        {
          title: "清障服务费",
          field: "qzfwf",
          align: "center"
        },
        {
          title: "状态",
          field: "statusName",
          align: "center",
        },
        {
          title: "操作",
          slots: { default: 'option' },
          align: "center"
        }
      ],
    }
  },
  mounted() {
    this.getDptData()
    this.getData()
    this.getstateList()
  },
  methods: {
    async getstateList(){
      const res = await getDictList({dictType:'qzjy_status'})
      this.stateList = res.rows
    },
    async getDptData() {
      const res = await getDeptList({ parentId: 100, status: 0 })
      this.depList = res.data
    },
    handleDetail(data, type) {
      this.$router.push({
        path: '/clearanceRescue/clearanceDetails',
        query: {
          id: data.id,
          type
        }
      })
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },
    handlePageChange({ currentPage, pageSize }) {
      this.table.page.currentPage = currentPage
      this.table.page.pageSize = pageSize
      this.getData()
    },
    async getData() {
      this.table.loading = true
      const param = { ...this.formInline, pageNum: this.table.page.currentPage, pageSize: this.table.page.pageSize }
      const res = await getClearanceRescueSHList(param)
      this.table.datas = res.rows
      this.table.page.total = res.total
      this.table.loading = false
    }
  }
}
</script>

<style></style>