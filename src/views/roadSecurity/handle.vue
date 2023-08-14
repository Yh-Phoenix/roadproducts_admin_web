<!-- 路网巡查处理 -->
<template>
  <div class="app-container">
    <div class="params">
      <el-form :inline="true" ref="ruleForm" :model="formInline">
        <el-form-item label="巡查车牌号" prop="patrolNubId">
          <el-select v-model="formInline.patrolNubId" clearable placeholder="请选择">
            <el-option v-for="item in cllist" :key="item.id" :label="item.vehicleNo" :value="item.id"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="所属公司" prop="companyId">
          <el-select v-model="formInline.companyId" clearable placeholder="请选择运营公司">
            <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName" :value="item.deptId"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="formInline.status" clearable placeholder="请选择">
            <el-option v-for="item in statusList" :key="item.type" :label="item.name" :value="item.type"></el-option>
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
        <template #optionPatrolRoad="{ row }">
          {{ renPatrolRoad(row) }}
        </template>
        <template #rwjsTime="{ row }">
          <!-- {{ row.patrolDate }} -->
          {{ row.rwksTime + '~' + row.rwjsTime }}
        </template>
        <template #option="{ row }">
          <el-row>
            <el-col :span="6">
              <el-button type="text" @click="handleDelete(row)">删除</el-button>
            </el-col>

            <el-col :span="6">
              <el-button type="text" @click="handleFallback(row)">退回</el-button>
            </el-col>
            <el-col :span="6">
              <el-button type="text" @click="handleDetail(row, 'info')">详情</el-button>
            </el-col>
            <el-col :span="6">
              <el-button type="text" v-if="row.status == 3" @click="handleDetail(row, 'edit')">审批</el-button>
            </el-col>

          </el-row>
        </template>
      </vxe-grid>
    </div>
  </div>
</template>

<script>
import { reqTReportRoadInfoRemove, getclList, fallback } from '@/api/roadSecurity/index.js'
import { getDeptList, gettVehicleInfo } from '@/api/common.js'
export default {
  data() {
    return {
      cllist: [],
      formInline: {
        companyId: '',
        patrolNubId: '',
        status: ''
      },
      businessTypeList: [],
      depList: [],
      statusList: [
        {
          type: 3,
          name: '待审批'
        },
        {
          type: 4,
          name: '已办结'
        },
        {
          type: 5,
          name: '不通过'
        },
        {
          type: 6,
          name: '终止'
        },
        {
          type: 9,
          name: '忽略'
        },
      ],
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
          field: "companyDesc",
          align: "center"
        },
        {
          title: "工单编号",
          field: "businessId",
          align: "center"
        },
        {
          title: "签发领导",
          field: "signer",
          align: "center"
        },
        {
          title: "巡查路段",
          field: "patrolRoad",
          slots: { default: 'optionPatrolRoad' },
          align: "center"
        },
        // {
        //   title: "巡查班长",
        //   field: "leader",
        //   align: "center"
        // },
        {
          title: "巡查人员",
          field: "patrolUserName",
          align: "center"
        },
        {
          title: "巡查车号",
          field: "patrolNub",
          align: "center"
        },
        // {
        //   title: "巡查司机",
        //   field: "driver",
        //   align: "center"
        // },
        {
          title: "巡查时间",
          field: "rwjsTime",
          slots: { default: 'rwjsTime' },
          align: "center"
        },
        {
          title: "状态",
          field: "statusName",
          align: "center"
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
    this.gettVehicleInfoList()
    this.getDptData()
    this.getData()
  },
  methods: {

    // 删除方法
    handleDelete(data) {
      reqTReportRoadInfoRemove(data.id).then((res) => {
        this.getData()
      })
    },

    // 回退方法
    handleFallback(data) {
      fallback(data.id).then((res) => {
        this.getData()
      })
    },

    renPatrolRoad(row) {
      let arr = row.roadList.map(e => e.roadDesc)
      return arr.join(",");
    },
    async getDptData() {
      const res = await getDeptList({ parentId: 100, status: 0 })
      this.depList = res.data
    },
    handleDetail(data, type) {
      this.$router.push({
        path: 'roadSecurityDetails',
        query: {
          id: data.id,
          type
        }
      })
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },
    async gettVehicleInfoList() {
      const user = this.$store.getters.userInfo;
      const res = await gettVehicleInfo({ orgId: user.deptId })
      this.cllist = res.rows
    },
    handlePageChange({ currentPage, pageSize }) {
      this.table.page.currentPage = currentPage
      this.table.page.pageSize = pageSize
      this.getData()
    },
    async getData() {
      this.table.loading = true
      const param = { ...this.formInline, pageNum: this.table.page.currentPage, pageSize: this.table.page.pageSize }
      const res = await getclList(param)
      this.table.datas = res.rows
      this.table.page.total = res.total
      this.table.loading = false
    }
  }
}
</script>

<style></style>