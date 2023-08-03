<!-- 开票信息管理 -->
<template>
  <div class="app-container">
    <div class="params">
      <el-form :inline="true" ref="ruleForm" :model="formInline">
        <!-- <el-form-item label="客户名称" prop="customName">
          <el-input v-model="formInline.customName" placeholder="请输入" clearable />
        </el-form-item> -->
        <el-form-item label="发票状态" prop="status">
          <el-select v-model="formInline.status" clearable placeholder="请选择">
            <el-option v-for="item in stateList" :key="item.dictValue" :label="item.dictLabel"
              :value="item.dictValue"></el-option>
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
          <el-button type="text" v-if="row.status == 0" @click="handleDetail(row)">开去发票</el-button>
          <el-button type="text" v-else @click="handleDetail(row)">详情</el-button>
        </template>
        <template #bankNameId="{ row }">
          <span>{{ row.bankNameId && yhList.filter(e => e.dictValue == row.bankNameId)[0] && yhList.filter(e =>
            e.dictValue
            == row.bankNameId)[0].dictLabel }}</span>
        </template>
        <template #status="{ row }">
          <span>{{ row.status && stateList.filter(e => e.dictValue == row.status)[0] && stateList.filter(e => e.dictValue
            ==
            row.status)[0].dictLabel }}</span>
        </template>
      </vxe-grid>
    </div>
    <el-dialog :title="!edit ? '发票详情' : '开取发票'" width="500px" :visible.sync="dialogFormVisible">
      <el-form label-width="140px">
        <el-form-item label="发票号">
          <span>{{ form.invoiceNum }}</span>
        </el-form-item>
        <el-form-item label="车牌号">
          <span>{{ form.vehicleNum }}</span>
        </el-form-item>
        <!-- <el-form-item label="单位地址">
          <span>{{ form.customerAddress }}</span>
        </el-form-item>
        <el-form-item label="开户银行">
          <span>{{ form.customerAddress }}</span>
        </el-form-item>
        <el-form-item label="银行账号">
          <span>{{ form.bankNumber }}</span>
        </el-form-item> -->
        <el-form-item label="开票时间">
          <span>{{ form.invoiceTime }}</span>
        </el-form-item> 
        <el-form-item label="发票金额">
          <span>{{ form.invoiceAmount }}</span>
        </el-form-item>
        <el-form-item v-if="!edit" label="状态">
          <span>{{ form.status && stateList.filter(e => e.dictValue == form.status)[0] && stateList.filter(e =>
            e.dictValue
            ==
            form.status)[0].dictLabel }}</span>
        </el-form-item>
        <el-form-item v-else label="状态">
          <el-select v-model="form.status" placeholder="请选择活动区域" clearable>
            <el-option v-for="item in stateList" :key="item.dictValue" :label="item.dictLabel"
              :value="item.dictValue"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="发票图片">
          <img :src="form.invoicePic" style="width: 200px;height:140px;" alt="">
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSave" v-if="edit">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getInvoiceList, editInvoice } from '@/api/clearanceRescue/index.js'
import { getDictList } from '@/api/common.js'
export default {
  data() {
    return {
      edit: false,
      dialogFormVisible: false,
      stateList: [],
      yhList: [],
      formInline: {
        companyId: '',
        status: ''
      },
      form: {},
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
          title: "发票号",
          field: "invoiceNum",
          align: "center"
        },
        {
          title: "车牌号",
          field: "vehicleNum",
          align: "center"
        },
        // {
        //   title: "开户银行",
        //   field: "bankNameId",
        //   slots: { default: 'bankNameId' },
        //   align: "center"
        // },
        // {
        //   title: "银行账户",
        //   field: "bankNumber",
        //   align: "center"
        // },
        {
          title: "发票金额",
          field: "invoiceAmount",
          align: "center"
        },
        {
          title: "开票时间",
          field: "invoiceTime",
          align: "center"
        },
        {
          title: "发票开取状态",
          field: "status",
          slots: { default: 'status' },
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
    this.getData()
    this.getcdList()
  },
  methods: {
    async getcdList() {
      const res = await getDictList({ dictType: 'qzjy_invoice_status' })
      const res2 = await getDictList({ dictType: 'qzjy_invoice_bank_name' })
      this.stateList = res.rows
      this.yhList = res2.rows
    },
    handleDetail(data) {
      this.form = { ...data }
      if (data.status == 0) {
        this.edit = true
      }
      this.dialogFormVisible = true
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
      const res = await getInvoiceList(param)
      this.table.datas = res.rows
      this.table.page.total = res.total
      this.table.loading = false
    },
    async handleSave() {
      const res = await editInvoice(this.form)
      if (res.code == 200) {
        this.$message.success('操作成功！')
        this.dialogFormVisible = false
        this.getData()
      }
    }
  }
}
</script>

<style></style>