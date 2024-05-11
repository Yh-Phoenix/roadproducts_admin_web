<!--  清障审核列表 -->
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
      <el-row v-show="table.datas.length > 0" style="padding-bottom: 15px;">
        <el-col :span="2">
          <el-button :type="isDel ? 'primary' : ''" @click="changeTabDelState">编辑</el-button>
        </el-col>
      </el-row>

      <vxe-grid ref="table" @checkbox-change="checkboxChange" @checkbox-all="selectAllCheckboxChange" highlight-hover-row
        stripe resizable auto-resize max-height="600" @page-change="handlePageChange" :pager-config="table.page"
        :loading="table.loading" :columns="columns" :data="table.datas">
       
        <template #rescuedWreckerNumber="{ row }">
          {{ row.rescueVehicleList ? row.rescueVehicleList.map(t => t.rescuedWreckerNumber).join('') : '' }}
        </template>

        <template #option="{ row }">
          <el-button type="text" @click="handleDetail(row, 'info')">详情</el-button>
          <el-button v-if="row.status == 5" type="text" @click="handleDetail(row, 'edit')">审核</el-button>
        </template>
      </vxe-grid>

      <el-row style="padding-top: 15px;" v-show="isDel">
      <div class="btn-group" style="display: flex; justify-content: center;">
        <el-button type="primary" @click="delTabData">删除</el-button>
        <el-button @click="changeTabDelState">取消</el-button>
      </div>
    </el-row>

    </div>

  


  </div>
</template>

<script>
import { getClearanceRescueSHList, delClearanceRescueList } from '@/api/clearanceRescue/index.js'
import { getDeptList, getDictList,getDeptListByUser } from '@/api/common.js'
export default {
  data() {
    return {
      formInline: {
        companyId: '',
        wreckerNumber: ''
      },
      depList: [],
      stateList: [],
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
          slots: { default: 'rescuedWreckerNumber' },
          // field: "rescuedWreckerNumber",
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

      // 删除按钮样式切换
      isDel: false,
      // 选中的表格数据
      checkedRows: ''

    }
  },
  mounted() {
    this.getDptData()
    this.getData()
    this.getstateList()
  },
  methods: {

    // 《表单编辑事件
    // 当前选择
    checkboxChange() {
      this.checkedRows = this.$refs.table.getCheckboxRecords()
      console.log(this.checkedRows)
    },
    // 全选
    selectAllCheckboxChange(checked) {
      this.checkedRows = checked.records
      console.log(this.checkedRows)
    },
    // 改变编辑状态
    changeTabDelState() {
      this.isDel = !this.isDel
      // 清除上一次选中的复选框
      this.$refs.table.clearCheckboxRow()
      this.$set(this.columns, 0, { type: 'checkbox', width: 50, visible: this.isDel })
    },

    // 删除选中的工单
    delTabData() {


      this.$confirm(`是否确认删除?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(res => {
        let ids = this.checkedRows.map(t => t.id).join(',')


        delClearanceRescueList(ids).then(res => {
          this.$message({
            message: '删除成功',
            type: 'success'
          });
          this.getData()
          this.changeTabDelState()
        })

      })

    },
    // /表单编辑事件》


    async getstateList() {
      const res = await getDictList({ dictType: 'qzjy_status' })
      this.stateList = res.rows
    },
    async getDptData() {
      const res = await getDeptListByUser()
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
      this.table.datas.map(d=>{
        d.nodeList.map(t=>{
        if (t.optNotDrive==1&t.rStatus==1) {
          d.qzfwf = 0
        }
      })
      })
   
    }
  }
}
</script>

<style></style>