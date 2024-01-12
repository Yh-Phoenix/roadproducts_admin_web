<!-- 清障服务查询 -->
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

        <el-form-item label="任务状态" prop="status">
          <el-select v-model="status" clearable placeholder="请选择">
            <el-option v-for="item in statusList" :key="item.id" :label="item.label" :value="item.val"></el-option>
          </el-select>
        </el-form-item>

        <el-form-item label="工单是否回退" prop="optReturn">
          <el-select v-model="formInline.optReturn" clearable placeholder="请选择">
            <el-option v-for="item in optReturnList" :key="item.value" :label="item.label"
              :value="item.value"></el-option>
          </el-select>
        </el-form-item>
        <!-- <el-form-item label="">
          <ParamsCard @parentQueryFn="getData"></ParamsCard>
        </el-form-item> -->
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
      <!-- <el-row v-show="table.datas.length > 0" style="padding-bottom: 15px;">
        <el-col :span="2">
          <el-button :type="isDel ? 'primary' : ''" @click="changeTabDelState">编辑</el-button>
        </el-col>
        </el-row> -->

      <vxe-grid ref="table" @checkbox-change="checkboxChange" @checkbox-all="selectAllCheckboxChange" highlight-hover-row
        stripe resizable auto-resize max-height="600" @page-change="handlePageChange" :pager-config="table.page"
        :loading="table.loading" :columns="columns" :data="table.datas">
        <template #rescuedWreckerNumber="{ row }">
          {{
            row.rescueVehicleList
            ? row.rescueVehicleList
              .map((t) => t.rescuedWreckerNumber)
              .join("")
            : ""
          }}
        </template>
        <template #option="{ row }">
          <!-- <el-popover placement="right" trigger="click">
            <el-row > 
              <div style="font-weight: bold;">请选择回放日期</div>
            </el-row>
            <br />
            <el-row>
              <el-date-picker
                v-model="videoDate"
                type="datetimerange"
                range-separator="至"
                start-placeholder="请选择回放开始日期"
                end-placeholder="请选择回放结束日期"
                value-format="timestamp"
              >
              </el-date-picker>
            </el-row>
            <br />
            <el-row style="text-align: center;">
               <el-button @click="toLaneVideoMap(row)" type="primary">确定</el-button>
            </el-row>
            <el-button slot="reference" type="text">查看回放</el-button>
            </el-popover> -->
          <!-- <el-button type="text" @click="toLaneRouteMap(row)">查看轨迹</el-button> -->
          <el-row>
            <el-col :span="row.status == 8 ? 8 : 6">
              <el-button type="text" @click="handleDetail(row)">详情</el-button>
            </el-col>
            <el-col :span="row.status == 8 ? 8 : 6">
              <el-button type="text" @click="handlePrint(row)">打印</el-button>
            </el-col>
            <el-col :span="row.status == 8 ? 8 : 6">
              <el-button type="text" @click="handleInvoicing(row)">开票</el-button>
            </el-col>
            <el-col :span="6" v-if="row.status != 8">
              <el-button type="text" @click="handleFallback(row)">回退</el-button>
            </el-col>
          </el-row>
        </template>

        <template #status="{ row }">
          {{ row.status == 8 ? "已取消" : "已完结" }}
        </template>
        <!-- 清障车信息 -->
        <template #wreckerNumber="{ row }">
          {{ row.wreckerNumber }} - {{ row.driver }}
        </template>
        <!-- 是否收取费用 -->
        <template #free="{ row }">
          {{ row.isChargeFees == 1 ? '是' : row.isChargeFees == 2 ? '否' : '-' }}
        </template>
      </vxe-grid>

      <!-- 发票弹窗 -->
      <el-dialog :title="'新增发票'" width="550px" :visible.sync="dialogFormVisible">

        <el-form ref="form" style="box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);padding: 20px 15px; margin-top: 15px;" :model="form"
          label-width="120px">

          <el-form-item label="被清障车牌号" prop="bRescueLicensePlate" :rules="rules.bRescueLicensePlate">
            <el-select v-model="form.bRescueLicensePlate" placeholder="请选择车牌号">
              <el-option v-for="item in bRescueLicensePlateList" :key="item" :label="item" :value="item">
              </el-option>
            </el-select>
          </el-form-item>

          <el-form-item label="发票号" prop="invoiceNum" :rules="rules.invoiceNum">
            <el-input v-model="form.invoiceNum" placeholder="请输入发票号"></el-input>
          </el-form-item>
          <el-form-item label="开票时间" prop="invoiceTime" :rules="rules.invoiceTime">
            <el-date-picker v-model="form.invoiceTime" type="datetime" placeholder="请选择开票时间"
              value-format="yyyy-MM-dd HH:mm" />
          </el-form-item>
          <el-form-item label="发票金额" prop="invoiceAmount" :rules="rules.invoiceAmount">
            <el-input v-model="form.invoiceAmount" placeholder="请输入金额"></el-input>
          </el-form-item>

          <el-form-item label="状态" prop="status">
            <el-radio :disabled="form.disabledRadio" v-model="form.status" label="0">未开票</el-radio>
            <el-radio :disabled="form.disabledRadio" v-model="form.status" label="1">已开票</el-radio>
          </el-form-item>

          <el-form-item label="发票照片" prop="invoicePic" :rules="rules.invoicePic">
            <upload v-model="form.invoicePic" :filesList="filesList" @returnRes="_returnRes($event)"
              @returnResDel="_returnResDel($event)" />
          </el-form-item>


          <el-form-item label="备注：" prop="remark">
            <el-input v-model="form.remark" type="textarea" placeholder="请输入" />
          </el-form-item>


        </el-form>


        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogFormVisible = false">取 消</el-button>
          <el-button type="primary" @click="handleSave">确 定</el-button>
        </div>
      </el-dialog>


    </div>
    <!--  -->
    <template v-if="isVideoPreview">
      <video-preview :show.sync="isVideoPreview" :videoMap="videoMap"></video-preview>
    </template>

    <el-row style="padding-top: 15px" v-show="isDel">
      <div class="btn-group" style="display: flex; justify-content: center">
        <el-button type="primary" @click="delTabData">删除</el-button>
        <el-button @click="changeTabDelState">取消</el-button>
      </div>
    </el-row>


  </div>
</template>

<script>
import {
  getClearanceRescueQuery,
  delClearanceRescueList,
  addInvoice,
  invoiceInfo
} from "@/api/clearanceRescue/index.js";
import {
  getDeptList,
  getDictList,
  getDeptListByUser,
  workOrderFallback,
} from "@/api/common.js";
const VideoPreview = () => import("@/components/VideoPreview/VideoPreview");
import upload from "@/components/upload/upload";
import ParamsCard from '@/components/ParamsCard';
export default {
  components: { VideoPreview, upload, ParamsCard },
  name: 'Query',
  data() {
    return {

      //<发票操作>
      // 车牌列表
      bRescueLicensePlateList: [],
      // 是否展示窗口
      dialogFormVisible: false,
      // 发票数据
      form: {
        status: "0",
        bRescueLicensePlate: '',
        invoiceNum: '',
        invoiceTime: '',
        invoiceAmount: '',
        remark: '',
        // 单选框是否禁用
        disabledRadio: false,
      },
      imgsList: [],
      filesList: [],
      // 用来存储详情
      param: {},

      rules: {
        bRescueLicensePlate: [{ required: true, message: "请输入车牌号", trigger: "blur" }],
        invoiceNum: [{ required: true, message: "请输入发票号", trigger: "blur" }],
        invoiceTime: [{ required: true, message: "请选择开票时间", trigger: "blur" }],
        invoiceAmount: [{ required: true, message: "请输入金额", trigger: "blur" }],
        status: [{ required: true, message: "请选择状态", trigger: "blur" }],
      },

      //<发票操作/>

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

      // 删除按钮样式切换
      isDel: false,

      isVideoPreview: false,
      videoDate: [],
      videoMap: {},
      formInline: {
        companyId: "",
        wreckerNumber: "",
        optReturn: '',
      },
      // 状态
      status: "",
      //  状态下拉框数据
      statusList: [
        {
          id: 0,
          val: 0,
          label: "已完结",
        },
        {
          id: 1,
          val: 8,
          label: "已取消",
        },
      ],

      depList: [],
      stateList: [],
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
          title: "操作",
          slots: { default: "option" },
          align: "center",
          width: '172'
        },
        // {
        //   title: "业务编号",
        //   field: "workNumber",
        //   align: "center",
        //   width: '180'
        // },
        {
          title: "公司名称",
          field: "company",
          align: "center",
        },
        {
          title: "单位名称",
          field: "orgDesc",
          align: "center",
        },
        {
          title: "清障车信息",
          // field: "wreckerNumber",
          slots: { default: 'wreckerNumber' },
          align: "center",
        },
        // {
        //   title: "司机",
        //   field: "driver",
        //   align: "center",
        // },
        {
          title: "清障人员",
          field: "personnel",
          align: "center",
        },
        {
          title: "清障路段",
          field: "section",
          align: "center",
        },
        {
          title: "被清理车辆",
          slots: { default: "rescuedWreckerNumber" },
          // field: "rescuedWreckerNumber",
          align: "center",
        },
        {
          title: "清障出车时间",
          field: "yksTime",
          align: "center",
        },
        {
          title: "清障服务费",
          field: "qzfwf",
          align: "center",
        },
        {
          title: "清障用时",
          field: "sumConsumeTime",
          align: "center",
        },
        {
          title: "是否空驶",
          field: "optNotDriveName",
          align: "center",
        },
        {
          title: "是否收取费用",
          slots: { default: "free" },
          align: "center",
        },
        {
          title: "状态",
          // field: "statusName",
          slots: { default: "status" },
          align: "center",
        },
      ],

      checkedRows: "",
    };
  },
  mounted() {
    this.getDptData();
    this.getData();
    this.getstateList();
  },
  methods: {

    _returnRes(row) {
      const obj = {
        name: row.fileName,
        attachId: row.id,
        fileUrl: row.fileUrl,
      };
      this.imgsList.push(obj);
    },
    _returnResDel(items) {
      this.imgsList = this.imgsList.filter(t => t.attachId != items.id)
    },

    // 添加发票
    async handleSave() {
      let param = { ...this.form }
      // let { data } = await invoiceInfo(param.id)
      // console.log(data);
      // return


      // 处理图片和图片id
      if (this.imgsList.length > 0) {
        param.invoicePic = this.imgsList.map(t => t.attachId).join(',')
        // 由于传id后端不处理了 所以也得传图片列表
        param.picList = this.imgsList.map(t => {
          t.fileName = t.name
          t.id = t.attachId
          t.fileUrl = t.fileUrl
          return t
        })

      }

      this.param.childList = this.param.childList || []
      this.param.childList.push(param)


      let res = await addInvoice(this.param)
      if (res.code == 200) {
        this.$message.success('操作成功！')
        this.dialogFormVisible = false
        this.resetForm('form')
        this.imgsList = []
        this.filesList = []
        this.getData()
      }
    },

    // 点击开票 打开开票弹窗
    handleInvoicing(data) {
      // 存储开票详情
      this.param = data.clearanceRescueInvoice
      this.dialogFormVisible = true
      this.bRescueLicensePlateList = data?.rescueVehicleList?.map(t => t.rescuedWreckerNumber)
    },

    // 《表单编辑事件
    // 当前选择
    checkboxChange() {
      this.checkedRows = this.$refs.table.getCheckboxRecords();
      console.log(this.checkedRows);
    },
    // 全选
    selectAllCheckboxChange(checked) {
      this.checkedRows = checked.records;
      console.log(this.checkedRows);
    },
    // 改变编辑状态
    changeTabDelState() {
      this.isDel = !this.isDel;
      // 清除上一次选中的复选框
      this.$refs.table.clearCheckboxRow();
      this.$set(this.columns, 0, {
        type: "checkbox",
        width: 50,
        visible: this.isDel,
      });
    },

    // 删除选中的工单
    delTabData() {
      this.$confirm(`是否确认删除?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then((res) => {
        let ids = this.checkedRows.map((t) => t.id).join(",");

        delClearanceRescueList(ids).then((res) => {
          this.$message({
            message: "删除成功",
            type: "success",
          });
          this.getData();
          this.changeTabDelState();
        });
      });
    },
    // /表单编辑事件》

    toLaneVideoMap(row) {
      console.log(this.videoDate);
      if (this.videoDate.length != 2) {
        this.$notify({
          title: "警告",
          message: "请选择回放日期！",
          type: "warning",
        });
        return;
      }
      this.videoMap = {
        vehcli: row.wreckerNumber,
        startTimeStamp: this.videoDate[0] / 1000,
        endTimeStamp: this.videoDate[1] / 1000,
        playTimeStamp: this.videoDate[0] / 1000,
      };
      this.isVideoPreview = true;
    },
    toLaneRouteMap(row) {
      console.log(row);
      this.$router.push({
        path: "/roadSecurity/laneRouteMap",
        query: {
          type: 2,
          id: row.id,
        },
      });
    },
    handlePrint(data, type) {
      this.$router.push({
        path: "print",
        query: {
          id: data.id,
          type,
        },
      });
    },
    async getDptData() {
      const res = await getDeptListByUser();
      this.depList = res.data;
    },
    async getstateList() {
      const res = await getDictList({ dictType: "qzjy_status" });
      this.stateList = res.rows;
    },
    handleDetail(data) {
      this.$router.push({
        path: "/clearanceRescue/clearanceDetails",
        query: {
          id: data.id,
        },
      });
    },
    // 删除方法
    handleDelete(data) {
      delClearanceRescueList([data.id]).then((res) => {
        this.getData();
      });
    },
    // 回退方法
    handleFallback(data) {
      this.$confirm(`此操作将回退${data.workNumber}该工单, 是否继续?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.$prompt(`请填写回退原因?`, "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            inputValidator: (value) => {
              if (!value) {
                return "回退原因不能为空";
              }
            },
          })
            .then(({ value }) => {
              // console.log({ businessId: data.workNumber, returnReason: value ,businessType:'QZ'});
              workOrderFallback({
                businessId: data.workNumber,
                returnReason: value,
                businessType: "QZ",
                rId: data.id
              }).then((res) => {
                this.getData();
                this.$message({
                  message: "已回退",
                  type: "success",
                });
              });
            })
            .catch(() => { });
        })
        .catch(() => { });
    },
    toEdit(data) {
      this.$router.push({
        path: "/clearanceRescue/clearanceReport",
        query: {
          id: data.id,
        },
      });
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },
    handlePageChange({ currentPage, pageSize }) {
      this.table.page.currentPage = currentPage;
      this.table.page.pageSize = pageSize;
      this.getData();
    },
    async getData(propsObj) {
      this.table.loading = true;
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
      };
      if (this.status == 8) {
        param.status = this.status;
      }
      const res = await getClearanceRescueQuery(param);
      res.rows.forEach((item) => {
        item.nodeList.map((item1) => {
          if (item1.rStatus == 1 && item1.optNotDrive) {
            item.optNotDriveName = '是(出发空驶)'
          } else if (item1.rStatus == 2 && item1.optNotDrive) {
            item.optNotDriveName = '是(到达空驶)'
          } else {
            item.optNotDriveName = '否'
          }
        })
      })
      this.table.datas = res.rows;

      this.table.datas.map((d) => {
        d?.nodeList?.map((t) => {
          if ((t.optNotDrive == 1) & (t.rStatus == 1)) {
            d.qzfwf = 0;
          }
        });
      });
      // console.log(this.table.datas);
      this.table.page.total = res.total;
      this.table.loading = false;
    },
  },
};
</script>

<style></style>