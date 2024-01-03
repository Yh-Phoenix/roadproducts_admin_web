<!-- 赔补偿查询 -->
<template>
  <div class="app-container">
    <div class="params">
      <el-form :inline="true" ref="ruleForm" :model="formInline">
        <el-form-item label="单位名称" prop="companyDesc">
          <el-select @change="companyChange" clearable v-model="formInline.companyId" placeholder="请选择单位名称">
            <el-option v-for="item in deplist" :key="item.deptId" :label="item.deptName" :value="item.deptId">
            </el-option>
          </el-select>
        </el-form-item>

        <el-form-item label="部门名称" prop="companyDesc">
          <el-cascader v-model="formInline.orgId" clearable popper-class="cascader" ref="cascader" :key="cascaderKey"
            :options="DWList" @change="handleChange" :props="{ value: 'id', checkStrictly: true, emitPath: false }"
            expand-trigger="hover"></el-cascader>
        </el-form-item>

        <el-form-item label="事件类型" prop="accidentType">
          <el-select v-model="formInline.accidentType" clearable placeholder="请选择">
            <el-option v-for="item in accidentTypeList" :key="item.dictValue" :label="item.dictLabel"
              :value="item.dictValue"></el-option>
          </el-select>
        </el-form-item>

        <el-form-item label="事件时间" prop="date">
          <el-date-picker value-format="yyyy-MM-dd" v-model="formInline.date" type="daterange" range-separator="至"
            start-placeholder="开始日期" end-placeholder="结束日期">
          </el-date-picker>
        </el-form-item>



        <el-form-item label="工单是否回退" prop="optReturn">
          <el-select v-model="formInline.optReturn" clearable placeholder="请选择">
            <el-option v-for="item in optReturnList" :key="item.value" :label="item.label"
              :value="item.value"></el-option>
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
          <el-button v-hasPermi="['system:workOrderReturn:workOrderReturn']" @click="handleFallback(row)"
            type="warning">回退 </el-button>


        </template>
      </vxe-grid>
    </div>
  </div>
</template>

<script>
import { getReportClaimQueryList, exporttReportClaimInfo, getclaimQueryList } from '@/api/compensation/anaysis.js'
import { getDeptListByUser, workOrderFallback, getDictList, getDepartmentTree } from '@/api/common.js'
export default {
  name: 'CompensationQuery',
  data() {
    return {

      // 部门列表
      DWList: [],

      cascaderKey: 0,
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
        orgId: null,
        optReturn: null,
        accidentType: null,
        date: null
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
          title: "事件类型",
          field: "dictLabel",
          align: "center"
        },
        {
          title: "事件时间",
          field: "accidentTime",
          align: "center"
        },
        {
          title: "填报人（上报人）",
          field: "reporter",
          align: "center"
        },
        {
          title: "业务状态",
          field: "businessStatus",
          align: "center"
        },
        {
          title: "操作",
          slots: { default: 'option' },
          align: "center"
        }
      ],

      accidentTypeList: []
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
    // 公司选择
    async companyChange(e) {
      if (!e) {
        this.formInline.companyId = undefined
        this.formInline.orgId = undefined
        this.DWList = []
        return
      }
      const res1 = await getDepartmentTree({ ancestors: e, isFilter: true })
      this.cascaderKey++
      this.DWList = res1.data;
    },

    // 部门级联选择器
    handleChange(id) {
      if (!id) {
        this.formInline.orgId = undefined
      }
      if (this.$refs.cascader) {
        this.$refs.cascader.dropDownVisible = false
      }
    },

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
            workOrderFallback({ businessId: data.businessId, returnReason: value, businessType: 'LP', rId: data.id }).then((res) => {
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
    async resetForm(formName) {
      // this.formInline.companyId = null
      await this.$refs[formName].resetFields()
      this.formInline = {
        companyId: null,
        orgId: null,
        optReturn: null,
        accidentType: null,
        date: null
      }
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

      if (param.date && param.date[0] && param.date[1]) {
        param.beginTime = param.date[0] + ' 00:00'
        param.endTime = param.date[1] + ' 00:00'
      }
      delete param.date
      // const res = await getReportClaimQueryList(param)
      const res = await getclaimQueryList(param)
      this.table.datas = res.rows
      this.table.page.total = res.total

      // 处理事件类型
      const res2 = await getDictList({ dictType: "accident_type" });
      this.accidentTypeList = res2.rows;
      // console.log(this.accidentTypeList);

      this.table.datas.map(t => {
        res2.rows.map(item => {
          if (t.accidentType == item.dictValue) {
            t.dictLabel = item.dictLabel
          }
        })

      })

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
<style>
.cascader .el-cascader-panel .el-radio {
  width: 100%;
  height: 100%;
  z-index: 10;
  position: absolute;
  top: 10px;
  right: 10px;
}

.cascader .el-cascader-panel .el-radio__input {
  visibility: hidden;
}

.cascader .el-cascader-panel .el-cascader-node__postfix {
  top: 10px;
}
</style>
