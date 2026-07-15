<template>
  <div class="app-container">
    <!-- <div class="params">
            <el-row>
                <el-form :inline="true" ref="ruleForm" :model="formInline">

                    <el-form-item label="" prop="companyId">
                        <el-select v-model="formInline.companyId" clearable placeholder="请选择运营公司"
                            @change="companyChange">
                            <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                :value="item.deptId"></el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item label="" prop="deptId">
                        <el-cascader clearable placeholder="请选择部门名称" v-model="formInline.deptId" popper-class="cascader"
                            ref="cascader" :key="cascaderKey" :options="DWList"
                            :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                            expand-trigger="hover"></el-cascader>
                    </el-form-item>
                    <el-form-item label="查询时间" prop="timeType">
                        <el-radio v-model="formInline.timeType" label="MONTH">本月</el-radio>
                        <el-radio v-model="formInline.timeType" label="YEAR">本年</el-radio>
                        <el-radio v-model="formInline.timeType" label="CUSTOM">自定义</el-radio>

                        <el-date-picker :disabled="formInline.timeType != 'CUSTOM'" value-format="yyyy-MM-dd HH:mm:ss"
                            format="yyyy-MM-dd HH:mm:ss" style="width: 150px;margin-right: 8px;"
                            v-model="formInline.beginTime" type="datetime" placeholder="开始日期">
                        </el-date-picker>
                        <el-date-picker :disabled="formInline.timeType != 'CUSTOM'" value-format="yyyy-MM-dd HH:mm:ss"
                            format="yyyy-MM-dd HH:mm:ss" style="width: 150px;margin-right: 8px;"
                            v-model="formInline.endTime" type="datetime" placeholder="结束日期">
                        </el-date-picker>
                    </el-form-item>

                    <el-form-item label="" prop="">
                        <el-button type="primary" @click="getData">查询</el-button>
                        <el-button @click="resetForm('ruleForm')">重置</el-button>
                    </el-form-item>
                </el-form>
            </el-row>
        </div> -->

    <!-- <el-row>
            <div style="float: right;margin: 0 0 10px;">
                <el-button @click="handleExport">导出</el-button>
            </div>
        </el-row> -->
    <!-- <vxe-grid ref="table" highlight-hover-row stripe border max-height="700" @page-change="handlePageChange" @cell-click="handleCellClick"
            :pager-config="table.page" :loading="table.loading" :columns="columns" :data="table.datas"
            class="mytable-scrollbar">
            <template #handle="{ row }">
                <el-button @click="openDialog(row)" type="primary" size="small">修改时间</el-button>
                <el-button @click="openNoNormal(row)" type="primary" size="small">确认无异常</el-button>
          </template>
        </vxe-grid> -->
    <el-row style="margin: 0 20px 20px 0; text-align: left">
      <el-button type="primary" @click="addInvoice()" icon="el-icon-plus" size="mini">新增</el-button>
    </el-row>
    <vxe-grid ref="table" highlight-hover-row stripe border max-height="700" :loading="table.loading" :columns="columns" :data="table.datas">

      <template #operation="{ row }">
        <el-button type="text" @click="handleInvoice(row.id)">编辑</el-button>
        <el-button type="text" @click="removeInvoice(row)">删除</el-button>
      </template>
    </vxe-grid>
    <PatrolPushForm ref="patrolPushForm" @refreshDataList="getData"></PatrolPushForm>
  </div>
</template>

<script>
const PatrolPushForm = () => import("./PatrolPushForm");

// import PatrolPushForm from './PatrolPushForm'
import { listDailyInspection, deleteDailyInspection } from '@/api/floodSeason/index'
export default {

  data() {
    return {
      formInline: {
        timeType: 'MONTH'
      },
      ids:"",
      dialogVisible: false,//修改时间弹窗
      cascaderKey: 0,
      DWList: [],
      depList: [],
      // 表格配置
      table: {
        loading: true,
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
        { type: 'seq', width: 50, title: "序号", align: "center", fixed: "left", },

        {
          title: "中队名称",
          field: "pushOrgNames",
          align: "center",
        },

        {
          title: "开始时间",
          field: "beginTime",
          align: "center",
        },
        {
          title: "结束时间",
          field: "endTime",
          align: "center",
        },

        {
          title: "操作",
          align: "center",
          slots: { default: 'operation' },
        },
      ],
      form: {
        id: null,
        inWorkTime: null,
        endWorkTime: null
      }
    };
  },
  components: {
    PatrolPushForm
  },
  mounted() {
    this.getData()
  },

  methods: {

    // 打开修改时间弹窗
    openDialog(e) {
      this.form.id = e.id,
        this.form.inWorkTime = e.beginTime,
        this.form.endWorkTime = e.endTime,
        this.dialogVisible = true
    },

    handlePageChange({ currentPage, pageSize }) {
      this.table.page.currentPage = currentPage
      this.table.page.pageSize = pageSize
      this.getData()
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
      this.formInline.beginTime = undefined
      this.formInline.endTime = undefined
      this.getData()
    },


    async getData() {

      this.table.loading = true
      let res = await listDailyInspection({ pageNum: this.table.page.currentPage, pageSize: this.table.page.pageSize })
      this.table.datas = res.rows
      this.table.page.total = res.total
      this.table.loading = false
    },

    handleCellClick(data) {
      if (data.columnIndex == 3) {
        this.$router.push(`/clearanceRescue/clearanceDetails?id=${data.row.id}&type=info`)



      }
    },
    addInvoice() {
      console.log(this.$refs.patrolPushForm)
      this.$refs.patrolPushForm.init('add', '')
    },
    handleInvoice(id) {
      this.$refs.patrolPushForm.init('edit', id)
    },

    async removeInvoice(row) {
      const operIds = row.id || this.ids;
      this.$modal
        .confirm('是否确认删除编号为"' + operIds + '"的数据项？')
        .then(function () {
          return deleteDailyInspection(operIds);
        })
        .then(() => {
          this.getData();
          this.$modal.msgSuccess("删除成功");
        })
        .catch(() => { });

    },
  },
};
</script>


<style lang="scss" scoped>
.app-container {
  background-color: #fff;
  min-height: 100vh;
  box-sizing: border-box;
}
</style>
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