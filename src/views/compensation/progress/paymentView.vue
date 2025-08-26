<!-- 缴费中 -->
<template>
  <div class="completion_view" v-loading="loading">

    <div class="push_notifications_btn" v-if="isHasPermi">
      <el-button type="primary" size="small" v-if="ruleForm.submitEnforcementDept == 1">已推送</el-button>
      <el-button type="primary" size="small" @click="pushWorkOrder" v-else>推送</el-button>

    </div>

    <div class="card">
      <div class="title">处理人信息</div>
      <el-row style="padding: 0 35px;">
        <el-col :span="6">
          单位： {{ ruleForm.companyDesc }}
        </el-col>
        <el-col :span="6">
          部门： {{ ruleForm.orgDesc }}
        </el-col>
        <el-col :span="6">
          处理人： {{ ruleForm.handlerDesc }}
        </el-col>
        <el-col :span="6">
          工单编号： {{ ruleForm.businessId }}
        </el-col>
      </el-row>

    </div>

    <div class="card">
      <div class="title">事件信息</div>
      <el-row style="margin: 0 35px 15px;">
        <el-col :span="6">
          发生时间： {{ ruleForm.accidentTime }}
        </el-col>
        <el-col :span="6">
          路产损坏类型： {{ ruleForm.accidentTypeDesc }}
        </el-col>
        <el-col :span="6">
          事件编号： {{ ruleForm.eventNumber }}
        </el-col>
        <el-col :span="6">
          赔偿方式： {{ ruleForm.compensationMethod == 1 ? '缴费' : ruleForm.compensationMethod ==
            2 ? '自行恢复' : ruleForm.compensationMethod == 3 ? '缴费及自行恢复' : ruleForm.compensationMethod == 4 ? '逃逸' : '' }}
        </el-col>
      </el-row>

      <el-row style="margin: 0 35px 15px;">
        <el-col :span="6">
          路段及方向： {{ ruleForm.accidentRoad }}
        </el-col>
        <el-col :span="6">
          位置类型： {{ ruleForm.accidentLocationTypeDesc }}
        </el-col>
        <el-col :span="6">
          路段方向： {{ ruleForm.accidentDir }}
        </el-col>
        <el-col :span="6">
          桩号： {{ 'K' + ruleForm.accidentLocationKm + '+' + ruleForm.accidentLocationM }}
        </el-col>
      </el-row>

      <el-row style="margin: 0 35px 15px;">
        <el-col :span="18">
          <div :title="ruleForm.accidentDesc">事件描述： {{ ruleForm.accidentDesc }}</div>
        </el-col>
      </el-row>
    </div>

    <div class="card">
      <div class="title">路产损失清单</div>
      <div style="padding: 0 25px 25px">
        <vxe-grid v-if="!loading" border highlight-hover-row stripe resizable auto-resize :columns="columns"
          :data="ruleForm.lossesInfoList" showFooter :footerMethod="footerMethod">
        </vxe-grid>
      </div>
    </div>

    <div class="card">
      <div class="title">缴费信息</div>
      <div v-if="isHasPermi">
        <el-row style="padding: 0 25px 25px;" v-for="t in ruleForm.paymentCodeList">
          <el-col :span="6">
            <div style="display: flex;align-items: center;line-height: 36px;">
              <el-checkbox :disabled="t.status" @change="changePaymentCode(t)" v-model="t.status"
                style="margin-right: 15px"></el-checkbox>
              缴款码：
              {{ t.paymentCode }}
            </div>
          </el-col>
          <el-col :span="6">
            <div style="display: flex;align-items: center;line-height: 36px;">
              缴款金额：
              {{ t.paymentAmount }}
              元
            </div>
          </el-col>
          <el-col :span="24" v-if="t.paymentNoticeList">
            <el-table border :data="t.paymentNoticeList" style="width: 50%">
              <el-table-column prop="fileName" label="路赔缴费单" align="center">
              </el-table-column>
              <el-table-column prop="" label="操作" width="200" align="center">
                <template slot-scope="scope">
                  <el-button type="text" @click="handlePreviewDoc(scope.row)">预览</el-button>
                  <el-button type="text" @click="downloadFn($event, scope.row)">下载</el-button>
                </template>
              </el-table-column>
            </el-table>
          </el-col>
          <el-col :span="24" style="display: flex;align-items: center;margin-top: 20px;">
            <div style="margin-right: 20px;">发票照片</div>
            <upload @returnRes="uploadImg" @returnResDel="removeImg" :filesList="t.invoicePhotoList"
              :Index="t.paymentCode" :isChange="true" :objParams="{ newStyle: true, atmLimit: 1 }"></upload>
          </el-col>
        </el-row>
      </div>
      <el-row style="padding: 0 25px 25px;">
        <el-col :span="6">
          <div style="display: flex;align-items: center;line-height: 36px;">
            应收金额：
            {{ ruleForm.receivableAmount }}
            元
          </div>
        </el-col>
        <el-col :span="6">
          <div style="display: flex;align-items: center;line-height: 36px;">

            实收金额：
            <el-input oninput="value=value.replace(/[^0-9]/g,'')" @input="receivedAmountChange"
              style="width: 30%;margin-right: 8px;" v-model="ruleForm.receivedAmount"></el-input>
            元
          </div>
        </el-col>
        <el-col :span="6">
          <div style="display: flex;align-items: center;line-height: 36px;">

            未收金额：
            {{ ruleForm.unreceivedAmount }}
            元
          </div>
        </el-col>
        <el-col v-if="isHasPermi" :span="6">
          辖区对应执法机构:
          <el-select v-model="currentLawEnforcementAgency" @change="lawEnforcementAgencyChange" clearable
            placeholder="请选择辖区对应执法机构">
            <el-option v-for="(item, index) in lawEnforcementAgencyList" :key="index" :label="item.label"
              :value="item.value"></el-option>
          </el-select>
        </el-col>

      </el-row>
      <el-row style="padding: 0 25px 25px;">
        <el-col :span="6">
          经办人:<el-input style="width: 50%;" v-model="ruleForm.jbr"></el-input>
        </el-col>
      </el-row>
      <el-row style="padding: 0 25px 25px;" v-if="Number(ruleForm.receivableAmount) != Number(ruleForm.receivedAmount)">
        <el-col :span="6" style="display: flex;align-items: center;">
          未缴费原因：
          <el-input type="textarea" style="width: 70%;margin-right: 8px;" v-model="ruleForm.notPayoutReason"></el-input>
        </el-col>
      </el-row>




      <el-row style="padding: 0 25px 25px;" v-if="isHasPermi">
        <el-button type="primary" size="small" @click="moreFn">更多</el-button>
      </el-row>

      <el-dialog class="process_orders_dialog" title="更多" :visible.sync="showMoreDialogVisible" width="50%"
        :close-on-click-modal="false">
        <el-row style="padding: 0 25px 25px;">
          <el-col :span="8">
            <div style="display: flex;align-items: center;line-height: 36px;">

              实收金额：
              {{ ruleForm.receivedAmount }}
            </div>
          </el-col>
          <el-col :span="8">
            <div style="display: flex;align-items: center;line-height: 36px;">

              当事人：
              <el-input oninput="value=value.replace(/[^0-9]/g,'')" style="width: 50%;margin-right: 8px;"
                v-model="ruleForm.partyPaymentAmount"></el-input>
            </div>
          </el-col>
          <el-col :span="8">
            公司及其他：
            <el-input oninput="value=value.replace(/[^0-9]/g,'')" style="width: 50%;margin-right: 8px;"
              v-model="ruleForm.otherPaymentAmount"></el-input>
          </el-col>

        </el-row>
        <span slot="footer" class="dialog-footer" style="display: flex;justify-content: center">
          <el-button size="small" @click="showMoreDialogVisible = false">取 消</el-button>
          <el-button size="small" type="primary" @click="submitMoreAmount">确 定</el-button>
        </span>
      </el-dialog>

    </div>

    <div class="card" v-if="ruleForm.paymentReturnRecord && ruleForm.paymentReturnRecord.length > 0">
      <div class="title">退单说明</div>
      <el-row style="padding: 0 25px 25px;">
        <el-table border :data="ruleForm.paymentReturnRecord">
          <el-table-column prop="processTime" label="处理时间" align="center">
          </el-table-column>
          <el-table-column prop="systemMsg" label="回退说明" align="center">
          </el-table-column>
        </el-table>
      </el-row>
    </div>
    <div class="card" v-if="ruleForm.paymentInvoiceReturnRecord && ruleForm.paymentInvoiceReturnRecord.length > 0">
      <div class="title">缴费发票回退说明</div>
      <el-row style="padding: 0 25px 25px;">
        <el-table border :data="ruleForm.paymentInvoiceReturnRecord">
          <el-table-column prop="processTime" label="处理时间" align="center">
          </el-table-column>
          <el-table-column prop="remark" label="缴款码" align="center">
          </el-table-column>
          <el-table-column prop="systemMsg" label="回退说明" align="center">
          </el-table-column>
        </el-table>
      </el-row>
    </div>
    <div class="card">
      <div class="title">文书填报</div>

      <el-row style="padding: 0 25px 25px;">
        <vxe-grid v-if="!loading" border highlight-hover-row stripe resizable auto-resize :columns="columns2"
          :data="documentList">
          
                    <template #label="{ row }">
                        <div class="doc_label">
                            <span>{{row.label }}<span v-if="row.label1" style="color: red;">{{row.label1|| ''}}</span></span>
                        </div>
                    </template>
          <template #fileList="{ row }">
            <p v-for="p in row.fileList" :key="p.id" style="display: flex;align-items: center;justify-content: center">
              <span style="color: #1890ff; cursor: pointer;margin-right: 5px;" @click="handlePreviewDoc(p)">{{
                p.fileName }}</span>
              <svg @click="_returnResDel(p, row.code)" style="cursor: pointer;" t="1712814361650" class="icon"
                viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="2976" width="20"
                height="20">
                <path
                  d="M803.4 262.1H657.7v-62.4c0-11.6-9.3-20.9-20.9-20.9H387.1c-11.5 0-20.8 9.3-20.8 20.8V262H220.5c-11.5 0-20.8 9.3-20.8 20.8s9.3 20.8 20.8 20.8h20.8v499.7c0 23 18.6 41.6 41.6 41.6h455.4c23 0 41.6-18.6 41.7-41.6V303.8h23.4v0.1c11.5 0 20.9-9.3 20.9-20.9 0-11.5-9.3-20.9-20.9-20.9z m-395.5-41.6h208.2v41.6H407.9v-41.6zM741 345.4v437.2c0 11.5-9.3 20.8-20.8 20.9H303.8c-11.5 0-20.8-9.3-20.9-20.8V303.8H741v41.6z"
                  fill="#888" p-id="2977"></path>
                <path
                  d="M636.9 439.1c11.5 0 20.8 9.3 20.8 20.8v223.8c0 11.5-9.3 20.8-20.8 20.8s-20.8-9.3-20.8-20.8V460c0-11.5 9.3-20.9 20.8-20.9zM512 397.5c11.5 0 20.8 9.3 20.8 20.8v265.4c0 11.5-9.3 20.8-20.8 20.8s-20.8-9.3-20.8-20.8V418.3c-0.1-11.5 9.3-20.8 20.8-20.8zM387.1 439.1c11.5 0 20.8 9.3 20.8 20.8v223.8c0 11.5-9.3 20.8-20.8 20.8s-20.8-9.3-20.8-20.8V460c0-11.5 9.3-20.9 20.8-20.9z"
                  fill="#888" p-id="2978"></path>
              </svg>
            </p>
          </template>

          <template #state="{ row }">
            <i v-if="row.state == 1" class="el-icon-success" style="color: #a2ef4d; font-size: 20px">
            </i>

            <i v-else class="el-icon-error" style="color: #bc3023; font-size: 20px">
            </i>
          </template>

          <template #option="{ row }">
            <el-row>
              <el-col :span="8">
                <upload-file v-if="!loading" :keyId="row.code" :filesList="ruleForm.doc[row.code]"
                  @returnRes="_returnRes" @returnResDel="_returnResDel"
                  :objParams="{ replaceBtn: true, hideList: true, atmAcceptsList: ['pdf', 'PDF', 'jpg', 'JPG', 'jpeg', 'JPEG', 'png', 'PNG'] }">
                  <span style="color: #087cd4;">上传附件</span>
                </upload-file>
              </el-col>

              <el-col :span="8">
                <span style="color: #087cd4;cursor: pointer;" @click="openDialog(row)">在线编辑</span>
              </el-col>

              <el-col :span="8">
                <span @click="downloadDoc(row.code, row.label)" style="color: #087cd4;cursor: pointer;">文书下载</span>
              </el-col>

            </el-row>





          </template>

        </vxe-grid>
      </el-row>
    </div>

    <div style="display: flex;justify-content: center;margin: 25px 00;">
      <el-button @click="$router.go(-1)">返回</el-button>
      <el-button type="primary" @click="submitFn('0')">保存</el-button>
      <el-button type="primary" @click="submitFn('1')">提交</el-button>
    </div>

    <el-dialog :title="fileObj.name" :visible.sync="perviewFile" width="50vw">
      <div style="text-align: center;margin-bottom: 10px;">
        <el-button type="primary" @click="downloadFn">
          下载
        </el-button>
        <el-button type="primary" v-if="fileUrl.split('.')[1] == 'pdf'" @click="pdfPrintAll">
          打印
        </el-button>
        <el-button type="primary" v-else v-print="print">
          打印
        </el-button>
        <el-button type="primary" icon="el-icon-arrow-left" size="mini" @click="prePage"
          v-if="fileUrl.split('.')[1] == 'pdf'">上一页</el-button>
        <el-button type="primary" size="mini" @click="nextPage" v-if="fileUrl.split('.')[1] == 'pdf'">下一页<i
            class="el-icon-arrow-right el-icon--right"></i></el-button>
        <el-button type="primary" @click.stop="clock" class="mr10" v-if="fileUrl.split('.')[1] == 'pdf'">
          顺时针</el-button>
        <el-button type="primary" @click.stop="counterClock" class="mr10" v-if="fileUrl.split('.')[1] == 'pdf'">
          逆时针</el-button>
        <el-button type="primary" @click="zoomIn" v-if="fileUrl.split('.')[1] == 'pdf'">放大</el-button>
        <el-button type="primary" @click="zoomOut" v-if="fileUrl.split('.')[1] == 'pdf'">缩小</el-button>
        <div style="margin-top: 10px; color: #409EFF" v-if="fileUrl.split('.')[1] == 'pdf'">{{ pageNum }} / {{
          pageTotalNum }}
        </div>
      </div>
      <div :style="{ height: '70vh', overflow: 'auto' }" @scroll="handleScroll" ref="scrollContainer">
        <vue-office-docx id="print-hz" ref="wordContent" v-if="['docx', 'doc'].includes(fileUrl.split('.')[1])"
          :src="fileUrl" style="height: auto;" />
        <vue-office-excel id="print-hz" v-if="fileUrl.split('.')[1] == 'xlsx'" :src="fileUrl" style="height: 100%;" />
        <pdf ref="pdf" id="print-hz" v-if="fileUrl.split('.')[1] == 'pdf'" :page="pageNum"
          @num-pages="pageTotalNum = $event" :rotate="pageRotate" :src="fileUrl"
          :style="{ transform: `scale(${pdfscale})` }">
        </pdf>
        <div v-if="['jpg', 'jpeg', 'png'].includes(fileUrl.split('.')[1])"
          style="display: flex;justify-content: center;align-items: center;">
          <el-image style="width: 400px; height: 400px;" :src="fileUrl" :preview-src-list="[fileUrl]">
          </el-image>
        </div>
      </div>
    </el-dialog>

    <el-dialog class="process_orders_dialog" :title="title" :visible.sync="dialogVisible" width="70%"
      :close-on-click-modal="false">
      <component :show="dialogVisible" @close="closeDialog" :deptId="currentCompanyId" :is="isComp"></component>
    </el-dialog>

  </div>
</template>

<script>
import { detailTReportClaimInfo, addTReportClaimInfo } from "@/api/roadProducts/tReportAccidentInfo";
import UploadFile from "@/components/upload/uploadFile";
import { getAllDocData } from "@/api/roadProducts/tReportClaimInfo";
import { getDeptList } from "@/api/system/dept";
import { getToken } from "@/utils/auth";
import axios from "axios";
import { downloadGet } from "@/utils/request";
import { getUserList } from "@/api/common";
import { submitDoc, changePaymentCodeStatus, pushPaymentCompleted } from '@/api/compensation/fileUpload';
import upload from "@/components/upload/upload";
import moment from 'moment';
//引入VueOfficeDocx组件
import VueOfficeDocx from '@vue-office/docx'
//引入相关样式
import '@vue-office/docx/lib/index.css'
//引入VueOfficeExcel组件
import VueOfficeExcel from '@vue-office/excel'
//引入相关样式
import '@vue-office/excel/lib/index.css'
import pdf from 'vue-pdf'
const newPjfyj = () => import("../components/fileUploadComp/pjfyj.vue");
const newPcxy = () => import("../components/fileUploadComp/pcxy.vue");

export default {
  // 如果是通过动态路由跳转过来的 需要检测id是否一致 (点消息弹窗跳进来)
  beforeRouteUpdate(to, from, next) {
    if (to.query.id !== from.query.id) {
      this.getData();
    }
    next();
  },
  components: { newPjfyj, newPcxy,VueOfficeDocx, VueOfficeExcel, pdf, UploadFile, upload },
  data() {
    return {
      // 经办人集合
      handlerList: [],
      isHasPermi: true,
      // 更多按钮弹窗显示
      showMoreDialogVisible: false,
      // 上次缴费
      lastReceivedAmount: 0,
      currentLawEnforcementAgency: '',
      // 执法机构集合
      lawEnforcementAgencyList: [],
      // 在线编辑用来展示的组件
      isComp: '',
      title: "",
      dialogVisible: false,
      currentCompanyId: "",
      loading: false,
      ruleForm: {
        doc: {
          new_kyjl: [],
          new_zfyj: [],
          new_xczp: [],
          new_tzs: [],
          new_pcxy: [],
          new_hftzd: [],
          new_hfsqs: [],
          new_hfzz: [],
        },
      },
      columns: [
        { type: "seq", title: "序号", align: "center", width: 60 },
        {
          title: "名字",
          field: "name",
          align: "center",
        },
        {
          title: "单价",
          field: "unitPrice",
          align: "center",
        },
        {
          title: "数量",
          field: "count",
          align: "center",
        },
        {
          title: "位置",
          field: "no",
          align: "center",
        },
        {
          title: "总价",
          field: "subtotal",
          align: "center",
        },
      ],
      footerData: [["合计", "", "", "", "", ""]],

      // 文书列表
      documentList: [
        {
          code: "new_pjfyj",
          label: "缴费票据复印件",
          state: 0,
          fileList: []
        },
        {
          code: "new_pcxy",
          label: "高速公路路产赔偿协议",
          label1:"(请上传照片格式附件)",
          state: 0,
          fileList: []
                },
      ],


      columns2: [
        { type: "seq", title: "序号", align: "center", width: 60 },
        {
          title: "文书标题",
          // field: "label",
          align: "center",
          slots: { default: "label" },
        },
        {
          title: "附件",
          slots: { default: "fileList" },
          align: "center",
        },
        {
          title: "状态",
          slots: { default: "state" },
          align: "center",
          width: 100
        },

        {
          title: "操作",
          slots: { default: "option" },
          align: "center",
          width: 250

        },
      ],


      // 下载文件对象
      fileObj: {
        id: null,
        name: null
      },
      print: {
        id: 'print-hz'
      },
      fileUrl: '',
      pdfscale: 1,
      pageNum: 1,
      pageTotalNum: 1,
      pageRotate: 0,
      perviewFile: false,
    };
  },

  computed: {
    // 编号
    businessNo() {
      // 去掉工单id的XC  然后再用正则匹配字母可得到 公司缩写
      let abbreviation = this.ruleForm?.businessId?.substring(2).match(/[a-zA-Z]+/g);
      //  时间
      let time = moment(this.ruleForm.createTime).format('YYMMDD')
      // 第几个工单  用时间去切割开  例："XCSTCS102892024061301".split('20240613') 得到 ['XCSTCS10289', '01']
      let num = this.ruleForm?.businessId?.split(moment(this.ruleForm.createTime).format('YYYYMMDD'))[1]
      let No = abbreviation + '-' + this.ruleForm.orgId + '-' + time + num
      return No
    },
  },

  mounted() {
    this.getData();
    let userInfo = this.$store.state.user.userInfo
    // this.getHandleUser()
    let idArr = [10287, 10076, 10077]
    if (userInfo.admin || idArr.includes(userInfo.companyId) || idArr.includes(userInfo.dept.deptId)) {
      this.isHasPermi = true
    }
  },
  methods: {
    // 提交发票照片
    async uploadImg(e) {
      let obj = {}
      // let obj = this.ruleForm.paymentCodeList.find(t => t.paymentCode == e.Index)
      this.ruleForm.paymentCodeList.forEach((item) => {
        if (item.paymentCode == e.Index) {
          item.invoicePhotoList = [{
            id: e.id,
            fileUrl: e.fileUrl,
            url: process.env.VUE_APP_BASE_API + e.fileUrl
          }]
          obj = item
        }
      })
      // console.log(e.Index);
      // obj.invoicePhotoList = [{
      //   id: e.id,
      //   fileUrl: e.fileUrl,
      //   url: process.env.VUE_APP_BASE_API + e.fileUrl
      // }]
      try {
        const res = await changePaymentCodeStatus({ ...obj, status: obj.status ? 1 : 0 }, this.ruleForm.id)
        this.$message.success('上传成功')
      } catch (error) {
        this.ruleForm.paymentCodeList.forEach((item) => {
          if (item.paymentCode == e.Index) {
            item.invoicePhotoList = []
          }
        })
      }
    },
    async removeImg(e) {
      let obj = this.ruleForm.paymentCodeList.find(t => t.paymentCode == e.Index)
      obj.invoicePhotoList = []
      const res = await changePaymentCodeStatus({ ...obj, status: obj.status ? 1 : 0 }, this.ruleForm.id)
      if (res.code == 200) {
        this.$message.success('删除成功')
      } else {
        this.$message.error('删除失败')
      }
    },
    // 提交更多按钮弹窗金额
    submitMoreAmount() {
      try {
        addTReportClaimInfo({
          id: this.ruleForm.id,
          otherPaymentAmount: this.ruleForm.otherPaymentAmount,
          partyPaymentAmount: this.ruleForm.partyPaymentAmount,
        }, 'edit').then(res => {
          if (res.code) {
            this.showMoreDialogVisible = false
            return
          }
          this.$message.error(res.message)
        })
      } catch (error) {
        this.showMoreDialogVisible = false
        this.$message.error(error)
      }

    },

    // 点击更多按钮
    moreFn() {
      this.showMoreDialogVisible = true
    },
    // 改变缴款码状态
    async changePaymentCode(item) {
      try {
        await this.$confirm(`是否提交${item.paymentCode}该缴款码?`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        }).then(res => {
          // 如果推送给执法局接口报错了  就不需要再调我们这边环境的接口
          // pushPaymentCompleted({ gdbh: this.ruleForm.id, jkm: item.paymentCode }).then(response => {
          //   if (response.code != 200) {
          //     return
          //   }


          // let arr = this.ruleForm.paymentCodeList.map(t => {
          //   return { ...t, status: t.status == true ? '1' : '0' }
          // })
          changePaymentCodeStatus({ ...item, status: item.status ? 1 : 0 }, this.ruleForm.id).then(res => {
            if (res.code == 200) {
              this.$message.success('操作成功')
              window.open('http://cztyw.shanxi.gov.cn/publicpay/payindex', '_blank');
            }
          })
          // })

        }).catch(res => {
          // 用户点击取消 恢复状态值
          item.status = !item.status
        })
      } catch (error) {
        console.error('报错信息:', error);
      }
    },

    // 选择执法机构
    lawEnforcementAgencyChange(e) {
      this.ruleForm.jfzd = ''
      this.ruleForm.jfdd = ''
      if (e) {
        this.ruleForm.jfzd = e.split('支队')[0] + '支队'
        this.ruleForm.jfdd = e.split('支队')[1] || ''
      }


      submitDoc({
        id: this.ruleForm.id,
        // 1-路赔办结、2-路赔缴费、3-路赔验收
        type: 2,
        status: '0',
        doc: this.ruleForm.doc,
        claimAmount: this.ruleForm.receivableAmount,
        receivedAmount: this.ruleForm.receivedAmount,
        unreceivedAmount: this.ruleForm.unreceivedAmount,
        notPayoutReason: this.ruleForm.notPayoutReason,
        jfdd: this.ruleForm.jfdd || '',
        jfzd: this.ruleForm.jfzd || '',
      })

    },
    // 获取执法机构
    async getLawEnforcementAgency(orgId) {
      let data = await getDeptList({ ancestors: orgId })
      if (data.rows.length > 0) {
        this.lawEnforcementAgencyList = []
        data.rows[0].lawEnforcementAgency?.split('、').map(t => {
          if (t.split('总队').length > 0 && t.split('总队')[1]) {
            this.lawEnforcementAgencyList.push({
              label: t.split('总队')[1],
              value: t.split('总队')[1]
            })
          } else if (t && !t.split('总队')[1]) {  //如果切不开 就按原值显示
            this.lawEnforcementAgencyList.push({
              label: t,
              value: t
            })
          }
        })
      }

    },

    // 推送工单
    pushWorkOrder() {
      this.$confirm(`此操作将推送工单数据至执法局, 是否继续?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(res=>{
        if (!this.currentLawEnforcementAgency) {
        this.$message.warning('请选择辖区对应执法队')
        return
      }
      if (!this.ruleForm.jbr) {
        this.$message.warning('请填写经办人')
        return
      }
      // 先传差价  用本次实收-上次实收
      // let receivedAmount = Number(this.ruleForm.receivedAmount) - Number(this.lastReceivedAmount)
      // if (receivedAmount <= 0) {
      //   this.$message.warning('本次提交金额不能小于上次')
      //   return
      // }
      this.loading = true
      axios({
        method: "POST",
        headers: { Authorization: "Bearer " + getToken() },
        url: process.env.VUE_APP_BASE_API + `/roadProducts/tReportClaimInfo/pushWorkOrder`,
        data: {
          id: this.ruleForm.id,
          jbr: this.ruleForm.jbr,
          // receivedAmount
        }
      }).then(res => {
        this.loading = false
        res.data.code == 500 && this.$message.error(res.data.msg)
        res.data.code == 200 && this.$message.success('推送成功') 
        if(res.data.code == 200)  this.ruleForm.submitEnforcementDept = 1
      })
      })
    },

    // 验证提交
    verifySub() {
      let flag = true
      // let arr = this.ruleForm.isRecover == '1' ? this.documentList : this.documentList.filter(t => t.type == 0)
      this.documentList.map(t => {
        if (t.state == 0) {
          flag = false
        }
      })

      return flag
    },
    // 提交
    async submitFn(status = undefined) {
      if (status == 1 && !this.verifySub()) {
        this.$message.warning('请将文书填报完毕')
        return
      }
      // if(status == 1 && this.ruleForm.submitEnforcementDept !=1){
      //    this.$message.warning('请推送至执法局')
      //   return
      // }
      this.loading = true
      let parmas = JSON.parse(JSON.stringify(this.ruleForm))
      parmas = {
        id: this.ruleForm.id,
        // 1-路赔办结、2-路赔缴费、3-路赔验收
        type: 2,
        doc: this.ruleForm.doc,
        claimAmount: this.ruleForm.receivableAmount,
        receivedAmount: this.ruleForm.receivedAmount,
        unreceivedAmount: this.ruleForm.unreceivedAmount,
        notPayoutReason: this.ruleForm.notPayoutReason,
        status,
        jbr: this.ruleForm.jbr,
      }
      submitDoc(parmas).then(res => {
        this.loading = false
        if (res.code == 200) {
          this.$message.success('提交成功')
          // this.getData()
          this.$router.go(-1)
        } else {
          this.$message.error('提交失败');
        }
      })

    },
    // 在线编辑函数
    async openDialog({ code, label }) {
      this.title = label;
      this.isComp = code.replace('_', '-');
      this.dialogVisible = true;

    },
    // 关闭在线编辑弹窗
    closeDialog() {
      this.dialogVisible = false
      // 关闭弹窗后需要再次调用文书所填报的数据接口  避免已经填报了 但是状态为 非填
      this.getDocData()
    },
    // 获取文书填报的数据
    async getDocData() {
      // 这个接口请求回来的字段是不带 new_ 的  请求的是在线编辑数据
      let res = await getAllDocData(this.$route.query.id)
      for (let key2 in res.data) {
        if (res.data[key2]) {
          // 处理赔补偿文书状态
          this.documentList.map((t) => {
            if (t.code.replace('new_', '') == key2) {
              t.state = 1;
            }
          });
        }
      }
    },
    _returnRes(row, key) {
      // 在页面中添加
      this.documentList.map(t => {
        if (t.code == key) {
          t.fileList.push(row)
          t.state = 1
        }
      })
      // 在传值中添加
      const list = this.ruleForm.doc[key].concat([row]);
      this.$nextTick(() => {
        this.$set(this.ruleForm.doc, key, list);
      });

    },
    _returnResDel(row, key) {

      this.documentList.map(t => {
        if (t.code == key) {
          t.fileList = t.fileList.filter(item => item.id != row.id)

          // 如果为空 改变状态值
          if (t.fileList.length <= 0) {
            t.state = 0
          }
        }
      })
      this.ruleForm.doc[key] = this.ruleForm.doc[key].filter(item => item.id != row.id)

    },


    receivedAmountChange(e) {
      this.ruleForm.unreceivedAmount = Number(this.ruleForm.receivableAmount) - Number(e) > 0 ? Number(this.ruleForm.receivableAmount) - Number(e) : 0
      // 限制实收金额不能大于应收金额
      this.ruleForm.receivedAmount = Number(this.ruleForm.receivableAmount) - Number(e) > 0 ? Number(e) : Number(this.ruleForm.receivableAmount)
    },

    footerMethod() {
      // 接收二维数组
      return this.footerData;
    },
    //    获取初始化数据
    async getData() {
      this.loading = true;
      let { data } = await detailTReportClaimInfo(this.$route.query.id);
      this.currentCompanyId = data.companyId;
      // 避免doc为null
      data.doc = data.doc || this.ruleForm.doc;
      this.ruleForm = data

      // 实收金额默认为0
      this.ruleForm.receivedAmount = this.ruleForm.receivedAmount || 0
      // 上次实收金额
      this.lastReceivedAmount = this.ruleForm.receivedAmount

      // 缴费信息
      this.ruleForm.paymentCodeList = this.ruleForm.paymentCodeList || []
      if (this.ruleForm.paymentCodeList && this.ruleForm.paymentCodeList.length > 0) {
        this.ruleForm.paymentCodeList.forEach((item) => {
          if (item.invoicePhotoList && item.invoicePhotoList.length > 0) {
            item.invoicePhotoList[0].url = process.env.VUE_APP_BASE_API + item.invoicePhotoList[0].fileUrl
          } else {
            item.invoicePhotoList = []
          }
        })
      }
      // 处理成布尔值  方便选择框选
      this.ruleForm.paymentCodeList?.map(t => {
        t.status = t.status == 1 ? true : false
      })

      // 时间倒序排序 以最新时间为标准
      this.ruleForm.paymentReturnRecord = this.ruleForm.paymentReturnRecord || []
      this.ruleForm.paymentReturnRecord = this.ruleForm.paymentReturnRecord.reverse()

      if (this.ruleForm.jfzd && this.ruleForm.jfdd) {
        this.currentLawEnforcementAgency = this.ruleForm.jfzd + this.ruleForm.jfdd
      }
      if (data.doc) {
        let doc = data.doc

        this.documentList.map(t => {

          // 如果有该文书  就改变状态
          if (doc[t.code] && doc[t.code].length > 0) {
            t.state = 1;
            t.fileList = doc[t.code]
            // 用来发请求的数据
          } else {
            t.fileList = []
          }
        })


      }

      // 这个接口请求回来的字段是不带 new_ 的  请求的是在线编辑数据
      let res = await getAllDocData(this.$route.query.id);
      for (let key2 in res.data) {
        if (res.data[key2]) {
          // 处理赔补偿文书状态
          this.documentList.map((t) => {
            if (t.code.replace("new_", "") == key2) {
              t.state = 1;
            }
          });
        }
      }

      this.getLawEnforcementAgency(this.ruleForm.orgId)

      //   处理清单总计
      let num = 0;
      this.ruleForm.lossesInfoList?.map((t) => {
        num += Number(t.subtotal);
      });
      this.footerData[0][5] = num;
      this.loading = false;
    },

    // 文书下载
    downloadDoc(item, name) {
      axios({
        method: "get",
        headers: { Authorization: "Bearer " + getToken() },
        url:
          process.env.VUE_APP_BASE_API +
          `/roadProducts/roadDoc/downloadDoc/${this.$route.query.id}/${item}`,
      }).then((res) => {
        console.log(res);
        let arr = res.headers["content-disposition"].split(".")[1];
        let arr1 = arr.split(";")[0];
        downloadGet(
          `/roadProducts/roadDoc/downloadDoc/${this.$route.query.id}/${item}`,
          name + "." + arr1
        );

      });
      // }
    },

    // 在线预览
    handlePreviewDoc({ id, fileUrl, fileName }) {
      this.fileObj.id = id
      this.fileObj.name = fileName
      this.fileUrl = process.env.VUE_APP_BASE_API + fileUrl
      this.pdfscale = 1
      this.perviewFile = true
      this.pageNum = 1
    },

    // 附件下载
    downloadFn($event, row = undefined) {
      let file = row || this.fileObj
      this.downloadGet(`/roadProducts/attach/download/count/${file.id}`, file.name || file.fileName);
    },

    // 滚动翻页
    handleScroll(e) {
      if (this.fileUrl.split('.')[1] != 'pdf') return
      if (e.target.scrollTop === 0 && this.pageNum > 1) {
        this.pageNum = this.pageNum - 1
        const scrollContainer = this.$refs.scrollContainer;
        scrollContainer.scrollTo(0, 50);

      }
      if (this.pageNum >= this.pageTotalNum) return
      const bottomOfContainer = Math.abs(e.target.scrollHeight - e.target.scrollTop - e.target.clientHeight) <= 1
      if (bottomOfContainer) {
        this.pageNum = this.pageNum + 1
        const scrollContainer = this.$refs.scrollContainer;
        scrollContainer.scrollTo(0, 50);

      }
    },
    // 打印
    pdfPrintAll() {
      if (this.fileUrl.split('.')[1] == 'pdf') {
        this.$nextTick(() => {
          this.$refs.pdf.print()
        })
      }
    },
    // 放大
    zoomIn() {
      if (this.pdfscale > 1.7) return
      this.pdfscale += 0.1
    },
    // 缩小
    zoomOut() {
      if (this.pdfscale < 0.7) return
      this.pdfscale -= 0.1
    },
    // 页面顺时针翻转90度。
    clock() {
      this.pageRotate += 90
    },
    // 页面逆时针翻转90度。
    counterClock() {
      this.pageRotate -= 90
    },
    // 上一页
    prePage() {
      let page = this.pageNum
      page = page > 1 ? page - 1 : this.pageTotalNum
      this.pageNum = page
    },

    // 下一页
    nextPage() {
      let page = this.pageNum
      page = page < this.pageTotalNum ? page + 1 : 1
      this.pageNum = page
    },

  },
};
</script>

<style lang="scss" scoped>
// 在线编辑弹窗样式
.process_orders_dialog ::v-deep .el-dialog__body {
  padding: 15px 35px;
  border-top: 1px solid #ccc;
  box-sizing: border-box;
}

.process_orders_dialog ::v-deep .el-form-item {
  margin-bottom: 15px;
}

.completion_view {
  padding: 15px;
  background-color: #ecf0f4;
  min-height: 100vh;
  position: relative;

  .push_notifications_btn {
    position: fixed;
    right: 20px;
    top: 105px;
    z-index: 999;
  }

  .card {
    background: #ffffff;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
    border-radius: 4px;
    margin-bottom: 25px;
    font-size: 14px;
    padding-bottom: 15px;

    .title {
      font-size: 14px;
      font-weight: bold;
      margin-bottom: 20px;
      min-width: 88px;
      max-width: 150px;
      height: 32px;
      background: #fdeae3;
      border-radius: 4px;
      border-bottom-right-radius: 30px;
      text-align: center;
      line-height: 32px;
      padding-right: 20px;
      position: relative;

      &::before {
        display: block;
        content: "";
        width: 3px;
        height: 14px;
        background: #ff7800;
        border-radius: 1px;
        position: absolute;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
      }
    }
  }
}
</style>