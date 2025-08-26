<!-- 清障服务列表 -->
<template>
  <div class="app-container">
    <div class="params">
      <el-form :inline="true" ref="ruleForm" :model="formInline">
        <el-form-item label="清障车牌号" prop="wreckerNumber">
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
      <vxe-grid highlight-hover-row stripe auto-resize max-height="600" @page-change="handlePageChange" :pager-config="table.page"
                :loading="table.loading" :columns="columns" :data="table.datas">

        <template #rescuedWreckerNumber="{ row }">
          {{ row.rescueVehicleList ? row.rescueVehicleList.map(t => t.rescuedWreckerNumber).join('') : '' }}
        </template>
        <template #statusName="{ row }">
         <div v-if="row.statusName =='已结束'">
          作业结束
         </div>
         <div v-else>
          {{ row.statusName }}
         </div>
        </template>

        <!-- <template #totalCost="{ row }">
          {{ row.rescueCostList ? row.rescueCostList.map(t => t.totalCost).join(',') : '' }}
        </template> -->

        <template #option="{ row }">
          <!-- <el-button type="text" @click="handleDetail(row)">详情</el-button>
          <el-button @click="toEdit(row)" v-if="row.status <= 5" type="text">修改</el-button>
          <el-button @click="toDel(row)" v-if="row.status == 0" type="text">取消</el-button> -->

          <div class="btn-group">
            <el-button style="width: 61px; padding: 7px;" type="primary" @click="toDel(row)">取消</el-button>
            <el-button style="width: 61px; padding: 7px;" type="primary" @click="handleDetail(row)">详情</el-button>
            <el-button icon="el-icon-edit" style="width: 61px; padding: 7px;" @click="toEdit(row)" type="success">
              修改</el-button>
            <!-- <el-button icon="el-icon-delete" style="width: 61px; padding: 7px;" @click="toDel(row)" type="warning">
              删除</el-button> -->
          </div>

        </template>
      </vxe-grid>
    </div>
  </div>
</template>

<script>
import {
  getClearanceRescueList,
  delClearanceRescueList,
  cancelClearanceRescueList,
  getClearanceRescueQuery,
} from '@/api/clearanceRescue/index.js'
import { getDeptList, getDictList, getDeptListByUser } from '@/api/common.js'
import { getInfo } from '@/api/login.js'
import { mapState } from 'vuex'
export default {
  name: "ClearanceList",
  data() {
    return {
      formInline: {
        companyId: '',
        wreckerNumber: '',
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
          layouts: [
            'Sizes',
            'PrevJump',
            'PrevPage',
            'Number',
            'NextPage',
            'NextJump',
            'FullJump',
            'Total',
          ],
          perfect: true,
        },
        datas: [],
      },
      columns: [
        {
          title: '公司名称',
          field: 'company',
          align: 'center',
        },
        {
          title: '清障车号',
          field: 'wreckerNumber',
          align: 'center',
        },
        {
          title: '司机',
          field: 'driver',
          align: 'center',
        },
        {
          title: '清障人员',
          field: 'personnel',
          align: 'center',
        },
        {
          title: '清障路段',
          field: 'section',
          align: 'center',
        },
        {
          title: '被清理车辆',
          slots: { default: 'rescuedWreckerNumber' },
          // field: "rescuedWreckerNumber",
          align: 'center',
        },
        {
          title: '清障出车时间',
          field: 'departureDate',
          align: 'center',
        },
        {
          title: '清障服务费',
          // slots: { default: 'totalCost' },
          field: 'qzfwf',
          align: 'center',
        },
        {
          title: '状态',
          // field: 'statusName',
          slots: { default: 'statusName' },
          align: 'center',
        },
        {
          title: '操作',
          slots: { default: 'option' },
          align: 'center',
          width: '200px',
        },
      ],
    }
  },

  computed: {
    ...mapState({
      userInfo: (state) => state.user.userInfo,
    }),

    // 判断是否是中队长或者admin  如果是就显示取消按钮
    roleKey() {
      let flag = false
      this.userInfo.roles.map((t) => {
        if (t.roleKey == 'zdz' || t.admin) {
          flag = true
          return
        }
      })

      return flag
    },
  },

  mounted() {
    this.getDptData()
    this.getData()
    this.getstateList()
  },
  methods: {
    async getDptData() {
      const res = await getDeptListByUser()
      this.depList = res.data
    },
    async getstateList() {
      const res = await getDictList({ dictType: 'qzjy_status' })
      this.stateList = res.rows
    },
    handleDetail(data) {
      this.$router.push({
        path: '/clearanceRescue/clearanceDetails',
        query: {
          id: data.id,
        },
      })
    },
    toDel(row) {
      this.$confirm(`此操作将取消${row.workNumber}该工单, 是否继续?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.$prompt(`请填写取消原因?`, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            inputValidator: (value) => {
              if (!value) {
                return '取消原因不能为空'
              }
            },
          })
            .then(({ value }) => {
              this.setDel(row, value)
            })
            .catch(() => {})
        })
        .catch(() => {})
    },
    async setDel(row, cancelReason) {
      // let res = await delClearanceRescueList(row.id);
      let res = await cancelClearanceRescueList({ id: row.id, cancelReason })
      console.log(res)
      if (res.code == 200) {
        this.$message({
          type: 'success',
          message: '已取消!',
        })
        this.getData()
      }
    },
    toEdit(data) {
      this.$router.push({
        path: '/clearanceRescue/clearanceReport',
        query: {
          id: data.id,
        },
      })
    },
    resetForm(formName) {
      this.$refs[formName].resetFields()
    },
    handlePageChange({ currentPage, pageSize }) {
      this.table.page.currentPage = currentPage
      this.table.page.pageSize = pageSize
      this.getData()
    },
    async getData() {
      this.table.loading = true
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
      }
      const res = await getClearanceRescueList(param)
      this.table.datas = res.rows
      // console.log(res.rows);
      this.table.page.total = res.total
      this.table.loading = false
    },
  },
}
</script>

<style lang="scss" scoped>
.app-container {
  .btn-group {
    display: flex;
    justify-content: space-between;
    flex-wrap: nowrap;
  }
}
</style>
