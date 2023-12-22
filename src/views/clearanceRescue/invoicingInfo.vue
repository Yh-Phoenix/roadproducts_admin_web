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

        <el-form-item label="清障车号" prop="vehicleNum">
          <el-input v-model="formInline.vehicleNum" placeholder="请输入清障车号" clearable />
        </el-form-item>

        <el-form-item label="被清障车牌号" prop="bRescueLicensePlate">
          <el-input v-model="formInline.bRescueLicensePlate" placeholder="请输入被清障车号" clearable />
        </el-form-item>


        <el-form-item label="清障人员" prop="person">
          <el-input v-model="formInline.person" placeholder="请输入清障人员" clearable />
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
      <!-- <template #option="{ row }">
          <el-button type="text" v-if="row.status == 0" @click="handleDetail(row)">开去发票</el-button>
          <el-button type="text" v-else @click="handleDetail(row)">详情</el-button>
          </template> -->

        <template #option="{ row }">
          <el-row>
            <el-col :span="8">
              <el-button style="padding: 7px 5px;" type="primary" size="mini" icon="el-icon-plus"
                @click="handleDetail(row, 'add')">新增</el-button>
            </el-col>
            <el-col :span="8">
              <el-button style="padding: 7px 5px;" type="success" size="mini" icon="el-icon-edit"
                @click="handleDetail(row, 'edit')">编辑</el-button>
            </el-col>
            <el-col :span="8">
              <el-button style="padding: 7px 5px;" type="warning" size="mini" icon="el-icon-delete"
                @click="handleDel(row)">删除</el-button>
            </el-col>
          </el-row>
        </template>

        <template #bankNameId="{ row }">
          <span>{{ row.bankNameId && yhList.filter(e => e.dictValue == row.bankNameId)[0] && yhList.filter(e =>
            e.dictValue == row.bankNameId)[0].dictLabel }}</span>
        </template>

      <!-- <template #status="{ row }">
          <span>{{ row.status && stateList.filter(e => e.dictValue == row.status)[0] && stateList.filter(e => e.dictValue
            ==
            row.status)[0].dictLabel }}</span>
          </template> -->

        <template #status="{ row }">
          <span>{{ row.status == 1 ? '已开票' : '未开票' }}</span>
        </template>
      </vxe-grid>
    </div>

    <el-dialog v-if="form" :title="edit ? '编辑发票' : '新增发票'" width="550px" :visible.sync="dialogFormVisible">

      <el-form style="box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);padding: 20px 15px; margin-top: 15px;" :model="form[i]"
        label-width="120px" v-for="(f, i) in form" :key="i">

        <el-form-item label="被清障车牌号" prop="bRescueLicensePlate" :rules="rules.bRescueLicensePlate">
          <!-- <el-input placeholder="请输入车牌号" v-model="f.brescueLicensePlate"></el-input> -->
          <el-select v-model="f.bRescueLicensePlate" placeholder="请选择车牌号">
            <el-option v-for="item in options" :key="item.value" :label="item.value" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>

        <el-form-item label="发票号" prop="invoiceNum" :rules="rules.invoiceNum">
          <el-input v-model="f.invoiceNum" placeholder="请输入发票号"></el-input>
        </el-form-item>
        <el-form-item label="开票时间" prop="invoiceTime" :rules="rules.invoiceTime">
          <el-date-picker v-model="f.invoiceTime" type="datetime" placeholder="请选择开票时间" value-format="yyyy-MM-dd HH:mm" />
        </el-form-item>
        <el-form-item label="发票金额" prop="invoiceAmount" :rules="rules.invoiceAmount">
          <el-input v-model="f.invoiceAmount" placeholder="请输入金额"></el-input>
        </el-form-item>

        <el-form-item label="状态" prop="status">
          <el-radio :disabled="f.disabledRadio" v-model="f.status" label="0">未开票</el-radio>
          <el-radio :disabled="f.disabledRadio" v-model="f.status" label="1">已开票</el-radio>
        </el-form-item>

        <el-form-item label="发票照片" prop="invoicePic" :rules="rules.invoicePic">
          <upload v-model="f.invoicePic" :filesList="filesList[i]" @returnRes="_returnRes($event, i)"
            @returnResDel="_returnResDel($event, i)" />
        </el-form-item>


        <el-form-item label="备注：" prop="remark">
          <el-input v-model="f.remark" type="textarea" placeholder="请输入" />
        </el-form-item>


      </el-form>


      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSave">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getInvoiceList, editInvoice, changeInvoice, invoiceInfo, getInfo } from '@/api/clearanceRescue/index.js'
import { getDictList } from '@/api/common.js'
import upload from "@/components/upload/upload";

export default {
  components: { upload },
  data() {
    return {
      options: [],
      edit: false,
      dialogFormVisible: false,
      stateList: [],
      yhList: [],
      filesList: [[], []],
      imgsList: [[]],
      formInline: {
        companyId: '',
        status: ''
      },
      // 发票的数据
      form: [{
        status: "0",
        bRescueLicensePlate: '',
        invoiceNum: '',
        invoiceTime: '',
        invoiceAmount: '',
        remark: '',
        // 单选框是否禁用
        disabledRadio: false,


      }],

      // 发送修改接口时传的值
      param: [],

      rules: {
        bRescueLicensePlate: [{ required: true, message: "请输入车牌号", trigger: "blur" }],
        invoiceNum: [{ required: true, message: "请输入发票号", trigger: "blur" }],
        invoiceTime: [{ required: true, message: "请选择开票时间", trigger: "blur" }],
        invoiceAmount: [{ required: true, message: "请输入金额", trigger: "blur" }],
        status: [{ required: true, message: "请选择状态", trigger: "blur" }],
      },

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



      // (09-08)改标题
      columns2: [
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
      columns: [
        { type: "seq", title: "序号", align: "center",width:'100' },
        {
          title: "业务编号",
          field: "businessId",
          align: "center",
          width:'180'
        },
        {
          title: "清障车号",
          field: "vehicleNum",
          align: "center"
        },
        {
          title: "清障司机",
          field: "driver",
          align: "center"
        },
        {
          title: "清障派发时间",
          field: "dispatchTime",
          align: "center"
        },
        {
          title: "清障人员",
          field: "person",
          align: "center"
        },
        {
          title: "清障到达位置",
          field: "arrivalPosition",
          align: "center"
        },
        {
          title: "被清障车牌号",
          field: "bRescueLicensePlate",
          align: "center"
        },

        // {
        //   title: "发票金额",
        //   field: "invoiceAmount",
        //   align: "center"
        // },
        // {
        //   title: "发票号",
        //   field: "invoiceNum",
        //   align: "center"
        // },
        // {
        //   title: "开票时间",
        //   field: "invoiceTime",
        //   align: "center"
        // },
        {
          title: "发票开取状态",
          field: "status",
          slots: { default: 'status' },
          align: "center",
          width:'120'
        },
        {
          title: "操作",
          slots: { default: 'option' },
          align: "center",
          width:'200'
        }
      ],

    }
  },
  mounted() {
    this.getData()
    this.getcdList()
  },
  methods: {
    _returnRes(row, i) {
      const obj = {
        name: row.fileName,
        attachId: row.id,
        fileUrl: row.fileUrl,
      };
      this.imgsList[i] = this.imgsList[i] ? this.imgsList[i] : []
      this.imgsList[i].push(obj);
    },
    _returnResDel(items, i) {
      this.imgsList[i] = this.imgsList[i].filter(t => t.attachId != items.id)
    },

    async getcdList() {
      const res = await getDictList({ dictType: 'qzjy_invoice_status' })
      const res2 = await getDictList({ dictType: 'qzjy_invoice_bank_name' })
      this.stateList = res.rows
      this.yhList = res2.rows
    },

    // 删除发票
    handleDel(data) {
      this.$confirm(`是否确认删除发票号为 ${data.invoiceNum || ''} 的数据项?`, '系统提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        changeInvoice(data.id, 'remove').then(res => {
          if (res.code == 200) {
            this.getData()
          }
        })
      })
    },

    // 发票窗口
    async handleDetail(data, type) {
      this.options = []
      const res = await getInfo(data.rId)
      res.data.rescueVehicleList.map((item) => {
        this.options.push({ value: item.rescuedWreckerNumber })
      })
      // 判断是编辑按钮进来还是新增按钮进来的
      this.edit = type == 'edit'


      this.filesList = [
      ]
      this.imgsList = [
      ]

      // 把窗口上一次的内容清空 状态设置成默认 
      this.form = [
        {
          status: "0",
          bRescueLicensePlate: '',
          invoiceNum: '',
          invoiceTime: '',
          invoiceAmount: '',
          remark: '',
          disabledRadio: false
        }
      ]

      // 编辑按钮 和新增按钮都需要拿详情  直接拿传过来的id
      this.getInvoiceInfo(data.id)

      this.dialogFormVisible = true
    },

    async getInvoiceInfo(id) {
      let { data } = await invoiceInfo(id)
      // 如果是新增按钮就不需要修改子项内容
      if (this.edit) {
        // 拿子项里面的值修改
        this.form = data.childList || this.form

        this.form.map((f, i) => {

          f.status = f.status == 0 || f.status == 1 ? String(f.status) : ''
          f.disabledRadio = f.status == 1 ? true : false

          // 图片数据设置
          if (f.picList) {
            this.imgsList[i] = this.imgsList[i] ? this.imgsList[i] : []
            this.imgsList[i] = f.picList
            f.picList.map((t, j) => {

              let obj = {
                response: {
                  data: {},
                },
              }
              // let row = {}

              obj.name = t.fileName;
              obj.fileName = t.fileName;
              obj.id = t.id;
              obj.fileUrl = t.fileUrl;
              obj.url = process.env.VUE_APP_BASE_API + (t.fileUrl);

              obj.response.data.name = t.fileName;
              obj.response.data.fileName = t.fileName;
              obj.response.data.id = t.id;
              obj.response.data.fileUrl = t.fileUrl;
              obj.response.data.url = process.env.VUE_APP_BASE_API + (t.fileUrl);


              // this.imgsList[i] = this.imgsList[i] ? this.imgsList[i] : []
              // this.imgsList[i].push(row);



              this.imgsList[i][j].name = t.fileName;
              this.imgsList[i][j].attachId = t.id;
              this.imgsList[i][j].fileUrl = t.fileUrl;


              this.filesList[i] = this.filesList[i] ? this.filesList[i] : []
              this.filesList[i].push(obj);
            })




          } else {
            this.filesList[i] = []
            this.imgsList[i] = []
          }

        })

      }
      //这个是需要传的值  等修改完成之后将 form 赋给 param.childList
      this.param = data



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
      // 处理图片和图片id
      this.form.map((f, i) => {

        if (this.imgsList[i]) {
          f.invoicePic = this.imgsList[i].map(t => t.attachId).join(',')
          // 由于传id后端不处理了 所以也得传图片列表
          f.picList = this.imgsList[i].map(t => {
            t.fileName = t.name
            t.id = t.attachId
            t.fileUrl = t.fileUrl
            return t
          })

        }


      })


      // 传值得传全部 不能只传列表 
      console.log(this.param);
      // 判断是修改还是新增
      if (this.edit) {
        this.param.childList = this.form

        // res = await editInvoice(this.param)
      } else {
        this.param.childList = this.param.childList || []
        this.param.childList.push(this.form[0])

        // res = await changeInvoice(this.param, 'add')
      }

      let res = await editInvoice(this.param)
      if (res.code == 200) {
        this.$message.success('操作成功！')
        this.dialogFormVisible = false
        this.getData()
      }
    }
  }
}
</script>

<style lang="scss" scoped>
::v-deep .el-dialog__body .el-form-item .el-form-item__content .el-input {
  max-width: 70%;
  box-sizing: border-box;


}
</style>