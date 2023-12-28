<!-- 赔补偿查询 -->
<template>
  <div class="app-container">
    <div class="params">
      <el-form :inline="true" ref="ruleForm" :model="formInline">
        <el-form-item label="单位名称" prop="companyDesc">
          <!-- <el-input v-model="formInline.companyDesc" clearable placeholder="请选择单位名称"></el-input> -->
          <el-select v-model="formInline.companyId" placeholder="请选择单位名称">
            <el-option v-for="item in deplist" :key="item.deptId" :label="item.deptName" :value="item.deptId">
            </el-option>
          </el-select>
        </el-form-item>

        <el-form-item label="工单是否回退" prop="optReturn">
          <el-select v-model="formInline.optReturn" clearable placeholder="请选择">
            <el-option
              v-for="item in optReturnList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="handleQuery">查询</el-button>
        </el-form-item>
        <el-form-item>
          <el-button @click="resetForm('ruleForm')">重置</el-button>
        </el-form-item>
        <!-- <el-form-item>
          <el-button @click="handleExport()">导出报表</el-button>
        </el-form-item> -->
      </el-form>
    </div>
    <!-- 表格数据 -->
    <div>
      <vxe-grid highlight-hover-row stripe resizable auto-resize max-height="600" @page-change="handlePageChange"
        :pager-config="table.page" :loading="table.loading" :columns="columns" :data="table.datas">
        <template #option="{ row }">
          <el-button type="primary" @click="handleDetail(row)">查看</el-button>
          <el-button v-hasPermi="['system:workOrderReturn:workOrderReturn']"  @click="handleFallback(row)" type="warning">回退 </el-button>


        </template>
      </vxe-grid>
    </div>
  </div>
</template>

<script>
import { getReportClaimQueryList, exporttReportClaimInfo, getclaimQueryList } from '@/api/compensation/anaysis.js'
import { getDeptListByUser, workOrderFallback } from '@/api/common.js'
export default {
  name:'CompensationQuery',
  data() {
    return {

        //工单是否回退筛选条件
        optReturnList: [
        {
          label: "否",
          value: 0,
        },
        {
          label: "是",
          value: 1,
        },
      ],

      formInline: {
        companyId: null,
        optReturn:''
      },
      deplist: [],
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
          title: "业务编号",
          field: "businessId",
          align: "center"
        },
        {
          title: "业务状态",
          field: "businessStatus",
          align: "center"
        },
        {
          title: "单位名称",
          field: "companyDesc",
          align: "center"
        },
        {
          title: "部门名称",
          field: "orgDesc",
          align: "center"
        },
        {
          title: "事件路段",
          field: "accidentRoad",
          align: "center"
        },
        {
          title: "事件时间",
          field: "accidentTime",
          align: "center"
        },
        {
          title: "上报人",
          field: "reporter",
          align: "center"
        },
        {
          title: "操作",
          slots: { default: 'option' },
          align: "center"
        }
      ],

      // 回退权限
      // fallbackAuthority: false
    }
  },
  mounted() {

    // admin或者大队长显示回退按钮
    // this.$store.state.user.roles.map(t => {
    //   if (t == 'admin' || t == 'ddz') {
    //     this.fallbackAuthority = true
    //   }
    // })

    

    this.getData()
    getDeptListByUser().then(
      res => {
        this.deplist = res.data
      }
    )
  },

  methods: {

    // 回退方法
    handleFallback(data) {

      this.$confirm(`此操作将回退${data.businessId}该工单, 是否继续?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.$prompt(`请填写回退原因?`, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            inputValidator: (value) => {
              if (!value) {
                return '回退原因不能为空'
              }
            }
          }).then(({ value }) => {
            workOrderFallback({ businessId: data.businessId, returnReason: value, businessType: 'LP' ,rId:data.id}).then((res) => {
              this.getData()
              this.$message({
                message: '已回退',
                type: 'success'
              });
            })

          }).catch(() => {

          });


        })
        .catch(() => { });


    },

    handleQuery() {
      this.table.page.currentPage = 1
      this.getData()
    },
    handleDetail(data) {
      this.$router.push({
        path: 'compensationDetails',
        query: {
          id: data.businessId
        }
      })
    },
    resetForm(formName) {
      this.formInline.companyId = null
      this.getData()
    },
    handlePageChange({ currentPage, pageSize }) {
      this.table.page.currentPage = currentPage
      this.table.page.pageSize = pageSize
      this.getData()
    },
    async getData() {
      this.table.loading = true
      const param = { ...this.formInline, pageNum: this.table.page.currentPage, pageSize: this.table.page.pageSize }
      // const res = await getReportClaimQueryList(param)
      const res = await getclaimQueryList(param)
      this.table.datas = res.rows
      this.table.page.total = res.total
      this.table.loading = false
    },
    async handleExport() {
      this.download('/roadProducts/tReportClaimInfo/export', {
        ...this.formInline
      }, `集团辖区高速公路路产赔偿情况统计表_${new Date().getTime()}.xlsx`)
    }
  }
}
</script>

<style></style>