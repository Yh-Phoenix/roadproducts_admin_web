<!-- 验收中 -->
<template>
  <div class="completion_view" v-loading="loading">
    <!-- <div class="push_notifications_btn" v-if="ruleForm.compensationMethod == 1 || (ruleForm.compensationMethod == 3 && ruleForm.compensationMethodChild == 1)">
      <el-button type="primary" size="small" v-if="ruleForm.isMaintainSystem == 1">已推送</el-button>
      <el-button type="primary" size="small" @click="pushWorkOrder" v-else>推送</el-button>

    </div> -->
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

    <el-row v-if="ruleForm.compensationMethod == 3" style="display: flex;justify-content: center;">
      <el-col :span="6">
        <el-tabs class="compensation_method_tabs" v-model="ruleForm.compensationMethodChild" @tab-click="handleClick">
          <el-tab-pane :disabled="![0, 3].includes(Number(ruleForm.acceptanceStatus)) && ruleForm.isEscape != 1"
            label="缴费" name="1"></el-tab-pane>
          <el-tab-pane :disabled="![0, 3].includes(Number(ruleForm.acceptanceStatus1)) && ruleForm.isEscape != 1"
            label="自行恢复" name="2"></el-tab-pane>
        </el-tabs>
      </el-col>
    </el-row>


    <div class="card" v-if="ruleForm.compensationMethod == 3">
      <div class="title">路产损失清单</div>
      <div style="padding: 0 25px 25px">
        <vxe-grid v-if="!loading" border highlight-hover-row stripe resizable auto-resize :columns="lossesColumns"
          :data="lossesInfoData" showFooter :footerMethod="footerMethod">

        </vxe-grid>
      </div>
    </div>
    <div class="card" v-else>
      <div class="title">路产损失清单</div>
      <div style="padding: 0 25px 25px">
        <vxe-grid v-if="!loading" border highlight-hover-row stripe resizable auto-resize :columns="columns"
          :data="ruleForm.lossesInfoList" showFooter :footerMethod="footerMethod">
        </vxe-grid>
      </div>
    </div>

    <!-- 无需验收 -->
    <div class="card" style="padding-bottom: 10px;">
      <div class="title">是否验收</div>
      <el-row style="margin: 0 35px 15px;">
        <el-col :span="6">
          是否需要验收：
          <el-select v-model="ruleForm.isAcceptance" placeholder="请选择">
            <el-option v-for="item in isAcceptList" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-col>

      </el-row>
      <el-row style="margin: 0 35px 15px;" v-if="ruleForm.isAcceptance == 0">
        <upload style="float: none;margin-right: 15px;" @returnRes="uploadImg" @returnResDel="removeImg"
          :filesList="notAttachsList" :objParams="{ newStyle: true, beforeContent: '无需验收材料', atmLimit: 3 }"></upload>

      </el-row>
    </div>

    <div class="card" v-if="ruleForm.isAcceptance != 0">
      <div class="title">文书填报</div>

      <el-row style="padding: 0 25px 25px;">
        <vxe-grid v-if="!loading" border highlight-hover-row stripe resizable auto-resize :columns="columns2"
          :data="currentDocList">
          <template #label="{ row }">
            {{ row.label }}<span
              v-if="row.label1 && (ruleForm.compensationMethod == 1 || (ruleForm.compensationMethod == 3 && ruleForm.compensationMethodChild == 1))"
              style="color: red;">{{ row.label1 || '' }}</span>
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
              <el-col :span="6">
                <upload-file v-if="!loading" :keyId="row.code" :filesList="ruleForm.doc[row.code]"
                  @returnRes="_returnRes" @returnResDel="_returnResDel"
                  :objParams="{ replaceBtn: true, hideList: true, atmAcceptsList: ['pdf', 'PDF', 'jpg', 'JPG', 'jpeg', 'JPEG', 'png', 'PNG'] }">
                  <span style="color: #087cd4;">上传附件</span>
                </upload-file>
              </el-col>

              <el-col :span="6">
                <span style="color: #087cd4;cursor: pointer;" @click="openDialog(row)">在线编辑</span>
              </el-col>

              <el-col :span="6">
                <span @click="downloadDoc(row.code, row.label)" style="color: #087cd4;cursor: pointer;">文书下载</span>
              </el-col>
              <el-col :span="6"
                v-if="ruleForm.compensationMethod == 1 || (ruleForm.compensationMethod == 3 && ruleForm.compensationMethodChild == 1)">
                <!-- 通知单 -->
                <span @click="pushWorkOrder(row.code)" style="color: #087cd4;cursor: pointer;"
                  v-if="row.code == 'new_hftzd_list' && !ruleForm.isMaintainSystem">推送</span>
                <span style="color: #999999;cursor: pointer;"
                  v-if="row.code == 'new_hftzd_list' && ruleForm.isMaintainSystem">已推送</span>
                <!-- 验收单 -->
                <span @click="pushWorkOrder(row.code)" :style="{color:ruleForm.constructionStatus ==2 ?'#087cd4':'#999999'} " class="pointor"
                  v-if="row.code == 'new_hfysd_list' && !ruleForm.isMaintainSystemAcceptance">推送</span>
                <span style="color: #999999;cursor: pointer;"
                  v-if="row.code == 'new_hfysd_list' && ruleForm.isMaintainSystemAcceptance">已推送</span>
              </el-col>
            </el-row>





          </template>

        </vxe-grid>
      </el-row>
    </div>
    <!-- 养护推送 -->
    <div class="card" style="padding-bottom: 10px;"
      v-if="ruleForm.compensationMethod == 1 || (ruleForm.compensationMethod == 3 && ruleForm.compensationMethodChild == 1)">
      <div class="title">养护推送</div>
      <el-row style="margin: 0 35px 15px;">
        <el-col :span="6">
          施工状态： {{ !ruleForm.constructionStatus ? '未开始' : ruleForm.constructionStatus == 1 ? '施工开始' : '施工结束' }}
        </el-col>
        <el-col :span="6" v-if="ruleForm.constructionStartTime">
          养护确认时间： {{ ruleForm.constructionStartTime }}
        </el-col>
        <el-col :span="6" v-if="ruleForm.constructionEndTime">
          施工完成时间： {{ ruleForm.constructionEndTime }}
        </el-col>

      </el-row>
    </div>



    <!-- <div class="card" style="padding-bottom: 10px;" v-if="((ruleForm.compensationMethod == 1 || (ruleForm.compensationMethod == 3 && ruleForm.compensationMethodChild == 1)) && ruleForm.constructionStatus == 2) || (ruleForm.compensationMethod == 2 || (ruleForm.compensationMethod == 3 && ruleForm.compensationMethodChild == 2))"> -->
    <div class="card" style="padding-bottom: 10px;"
      v-if="((ruleForm.compensationMethod == 1 || (ruleForm.compensationMethod == 3 && ruleForm.compensationMethodChild == 1)) || (ruleForm.compensationMethod == 2 || (ruleForm.compensationMethod == 3 && ruleForm.compensationMethodChild == 2))) && ruleForm.isAcceptance != 0">
      <div class="title">验收结果</div>
      <el-form :model="ruleForm" label-width="200px" ref="ruleForm">
        <el-row>
          <el-form-item :label="ruleForm.isRecover == 1 ? '自行恢复是否合格' : '是否合格'" prop="">
            <el-radio @input="$forceUpdate()" v-model="ruleForm.isQualified" label="1">是</el-radio>
            <el-radio @input="$forceUpdate()" v-model="ruleForm.isQualified" label="0">否</el-radio>
          </el-form-item>
        </el-row>
        <el-row v-if="ruleForm.isRecover == 1 && ruleForm.isQualified == 0">
          <el-form-item label="是否有整改能力" prop="">
            <el-radio @input="$forceUpdate()" v-model="ruleForm.isRectifyAbility" label="1">是</el-radio>
            <el-radio @input="$forceUpdate()" v-model="ruleForm.isRectifyAbility" label="0">否</el-radio>
          </el-form-item>

        </el-row>

        <el-row v-if="ruleForm.isRecover == 1">
          <div style="color: #dd2138;font-size: 14px;text-align: center;font-weight: bold;">
            注：当验收不合格，如果有继续整改意愿或整改能力，选择“是”继续自行恢复；选择“否”重启缴费流程，由相关养护部门代为修复。
          </div>
        </el-row>
      </el-form>
    </div>

    <div style="display: flex;justify-content: center;margin: 25px 00;">
      <el-button @click="$router.go(-1)">返回</el-button>
      <el-button type="primary" @click="submitFn('0')">保存</el-button>
      <!-- <el-button v-if="ruleForm.isQualified == 1 && isCover" type="primary" @click="submitFn('1')">提交审核</el-button> -->
      <el-button v-if="ruleForm.isQualified == 1 && ruleForm.isAcceptance != 0 " type="primary"
        @click="submitFn('1')">提交审核</el-button>
      <!-- 自行恢复-不合格-无能力整改 才能转缴费流程 -->
      <el-button v-if="ruleForm.isRecover == 1 && ruleForm.isRectifyAbility == 0" type="primary"
        @click="submitFn('1')">转缴费流程</el-button>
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
      <component :show="dialogVisible" v-if="dialogVisible" @close="closeDialog" :deptId="currentCompanyId"
        :is="isComp">
      </component>
    </el-dialog>

  </div>
</template>

<script>
import { detailTReportClaimInfo, getConserveList, pushNotice, pushYsdNotice } from "@/api/roadProducts/tReportAccidentInfo";
import UploadFile from "@/components/upload/uploadFile";
import upload from "@/components/upload/upload";
import { getAllDocData } from "@/api/roadProducts/tReportClaimInfo";
import { getToken } from "@/utils/auth";
import axios from "axios";
import { downloadGet } from "@/utils/request";
import { submitDoc } from '@/api/compensation/fileUpload';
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


const newHfysdList = () => import("../components/fileUploadComp/hfysd.vue");
const newHfysd1 = () => import("../components/fileUploadComp/hfysd1.vue");
const newHftzdList = () => import("../components/fileUploadComp/hftzd.vue");
const newHftzd1 = () => import("../components/fileUploadComp/hftzd1.vue");



export default {
  components: { newHftzdList, newHftzd1, newHfysdList, newHfysd1, VueOfficeDocx, VueOfficeExcel, pdf, UploadFile, upload },
  data() {
    return {
      notAttachsList: [],//无需验收证明材料
      imgUrl: process.env.VUE_APP_BASE_API,
      conserveList: [],// 养护站区列表数据
      isCover: false,
      lossesInfoData: [],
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
          new_hftzd_list: [],
          new_hfsqs: [],
          new_hfzz: [],
          new_hfysd_list: [],
        },

        isQualified: '0',
        isRectifyAbility: '0',
      },
      isAcceptList: [
        {
          label: '是',
          value: 1
        },
        {
          label: '否',
          value: 0
        },
      ],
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
      lossesColumns: [
        { type: "seq", title: "序号", align: "center", width: 60 },
        {
          title: "名字",
          field: "name",
          align: "center",
        },
        {
          title: "单位",
          field: "unit",
          align: "center",
        },
        {
          title: "单价",
          field: "unitPrice",
          align: "center",
        },
        {
          title: "数量",
          field: "recoveryCount",
          align: "center",
        },
        {
          title: "位置",
          field: "no",
          align: "center",
        },
        {
          title: "总价(元)",
          field: "subtotal",
          align: "center",
        },
      ],
      footerData: [["", "合计", "", "", "", "", ""]],

      // 文书列表
      documentList: [
        {
          code: "new_hftzd_list",
          label: "高速公路恢复通知单",
          label1:'(务必在线编辑)',
          state: 0,
          // 是否缴费
          isRecover: true,
          // 是否是自行恢复
          isRecovery: true,
          // 是否逃逸
          isEscape: true,
          compensationMethodChild: 1,
        },
        {
          code: "new_hftzd1",
          label: "高速公路恢复通知单",
          state: 0,
          // 是否缴费
          isRecover: true,
          // 是否是自行恢复
          isRecovery: true,
          // 是否逃逸
          isEscape: true,
          // 缴费及自行恢复-自行恢复
          compensationMethodChild: 2
        },
        {
          code: "new_hfysd_list",
          label: "高速公路路产恢复验收单",
          label1: "(请上传照片格式附件)",
          state: 0,
          fileList: [],
          // 缴费及自行恢复-缴费
          compensationMethodChild: 1,
        },
        {
          code: "new_hfysd1",
          label: "高速公路路产恢复验收单",
          state: 0,
          fileList: [],
          // 缴费及自行恢复-自行恢复
          compensationMethodChild: 2,
        },
      ],
      // 当前文书数据
      currentDocList: [],

      columns2: [
        { type: "seq", title: "序号", align: "center", width: 60 },
        {
          title: "文书标题",
          // field: "label",
          slots: { default: "label" },
          align: "center",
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
          width: 350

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
  },


  methods: {
    uploadImg(img) {
      let obj = {
        path: img.fileUrl,
        id: img.id,
        url: this.imgUrl + img.fileUrl,
        status: 1,
      }
      // 用来发请求传的值
      this.notAttachsList.push(obj)


    },

    removeImg(img) {
      img.id = img.id || (img.response && img.response.data.id)

      this.notAttachsList = this.notAttachsList.filter(t => t.id != img.id)
      // console.log(this.ruleForm);

    },
    setDocList() {
      let arr = this.documentList


      if (this.ruleForm.isRecover == 0 || this.ruleForm.isRecover == 1) {
        // if(this.ruleForm.compensationMethod == 1 && this.ruleForm.constructionStatus!= 2){
        //   arr = this.documentList.filter(t => t.code != 'new_hfysd' && t.compensationMethodChild != 2)
        // }else{
        arr = this.documentList.filter(t => t.compensationMethodChild != 2 && t.code !='new_hfysd_list')
        // }
      }
      // // 缴费的施工未完成过滤恢复验收单

      if (this.ruleForm.compensationMethod == 3) {

        // 缴费及自行恢复-缴费
        if (this.ruleForm.compensationMethodChild == 1) {
          // 缴费的施工未完成过滤恢复验收单
          // if(this.ruleForm.constructionStatus!= 2){
          //   arr = this.documentList.filter(t => t.code != 'new_hfysd' && t.compensationMethodChild != 2)
          // }else{
          arr = this.documentList.filter(t => t.compensationMethodChild != 2)
          // }

        }

        // 缴费及自行恢复-自行恢复
        if (this.ruleForm.compensationMethodChild == 2) {
          arr = this.documentList.filter(t => t.compensationMethodChild != 1)

        }
      }

      this.currentDocList = arr
    },

    setLossesInfoData() {
      let arr = []
      arr = this.ruleForm.isRecover == 0 ? this.ruleForm.paymentLosses : this.ruleForm.isRecover == 1 ? this.ruleForm.selfRecoverLosses : []
      this.lossesInfoData = JSON.parse(JSON.stringify(arr))
      // this.$set(this,'lossesInfoData',JSON.parse(JSON.stringify(arr)))

      let lossesDataList = this.ruleForm.compensationMethod != 3 ? this.ruleForm.lossesInfoList : this.lossesInfoData
      //   处理清单总计
      let num = 0;
      lossesDataList?.map((t) => {
        num += Number(t.subtotal);
      });
      this.footerData[0][6] = num + '元';

    },

    // 导航栏改变
    handleClick(tab, e) {
      this.ruleForm.compensationMethodChild = tab.name
      let currentiIsRecover = '0'
      // 缴费及自行恢复-缴费
      if (tab.name == 1) {
        currentiIsRecover = '0'
      } else if (tab.name == 2) {
        // 缴费及自行恢复-自行恢复
        currentiIsRecover = '1'
      }

      this.$set(this.ruleForm, 'isRecover', currentiIsRecover)
      // 判断是否还未施工完成
      // if((this.ruleForm.compensationMethod ==2 || (this.ruleForm.compensationMethod ==3 && this.ruleForm.compensationMethodChild ==2)) || (this.ruleForm.compensationMethod ==1 || (this.ruleForm.compensationMethod ==3 && this.ruleForm.compensationMethodChild ==1)) && this.ruleForm.constructionStatus == 2 ){
      // this.isCover = true
      // }else{
      //   this.isCover = false
      // }
      this.setDocList()
      this.setLossesInfoData()
    },

    // 验证提交
    verifySub() {
      let flag = true
      this.currentDocList.map(t => {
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
      if (status == 0 && this.ruleForm.isAcceptance == 0 && this.notAttachsList.length == 0) {
        this.$message.warning('请上传无需验收材料')
        return
      }
      this.loading = true
      let parmas = JSON.parse(JSON.stringify(this.ruleForm))
      parmas = {
        id: this.ruleForm.id,
        // 1-路赔办结、2-路赔缴费、3-路赔验收
        type: 3,
        doc: this.ruleForm.doc,
        isQualified: this.ruleForm.isQualified,
        isRectifyAbility: this.ruleForm.isRecover == 1 ? this.ruleForm.isRectifyAbility : undefined,
        // 如果是逃逸-验收  且是缴费及自行恢复 只改一个状态(因为都放一起填报了)
        compensationMethodChild: this.ruleForm.isEscape == 1 && this.ruleForm.compensationMethod == 3 ? 1 : this.ruleForm.compensationMethodChild,
        compensationMethod: this.ruleForm.compensationMethod,
        status,
        isAcceptance: this.ruleForm.isAcceptance
      }
      // 如果为无需验收需将无需验收材料id传给后端
      if (this.ruleForm.isAcceptance == 0) {
        let arr = this.notAttachsList.map(i => i.id)
        parmas.notAcceptanceAttachs = arr.join(',')
      }

      // // 缴费的推送验收单
      // if((this.ruleForm.compensationMethod == 1 || (this.ruleForm.compensationMethod == 3 && this.ruleForm.compensationMethodChild == 1)) && status == 1){
      //   try {
      //     await pushYsdNotice({id:this.ruleForm.id,recoveryAcceptanceAttach:this.ruleForm.doc.new_hfysd})
      //   } catch (error) {
      //     this.loading = false
      //     return
      //   }
      // }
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
      console.log(code);
      if (code == 'new_hftzd_list') {
        this.isComp = 'new-hftzd-list';
      } else if (code == 'new_hfysd_list') {
        this.isComp = 'new-hfysd-list';
      } else {
        this.isComp = code.replace('_', '-');
      }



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
      // 如果填报了通知单显示验收单
      if(res.data && res.data.hftzdList && (this.ruleForm.isRecover == 0 || this.ruleForm.isRecover == 1)){
          this.currentDocList= this.documentList.filter(t => t.compensationMethodChild != 2 )
      }
      for (let key2 in res.data) {

        if (res.data[key2]) {
          // 处理赔补偿文书状态
          this.documentList.map((t) => {
            if ((t.code.replace('new_', '') == key2) && t.code != 'new_hfysd_list') {
              t.state = 1;
            }
            if (t.code == 'new_hfysd_list' && res.data.hfysdList && res.data.hfysdList[0].squadronLeaderId) {
              t.state = 1;
            }
              if (t.code == 'new_hftzd_list' && res.data.hftzdList ) {
              t.state = 1;
            }
          });
        }
      }
    },
    // 推送养护
    async pushWorkOrder(e) {
      if (e == 'new_hftzd_list') {
        try {
          const res = await pushNotice({ id: this.ruleForm.id })
          this.$message.success('推送成功')
          this.ruleForm.isMaintainSystem = 1
        } catch (error) {
          // this.$message.error('推送失败')
        }
      }
      if (e == 'new_hfysd_list') {
        if(this.ruleForm.constructionStatus !=2) return
        try {
          const res = await pushYsdNotice({ id: this.ruleForm.id })
          this.$message.success('推送成功')
          this.ruleForm.isMaintainSystemAcceptance = 1
        } catch (error) {
          // this.$message.error('推送失败')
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
      this.ruleForm = data;
      // 验收是否合格 默认否
      this.ruleForm.isQualified = this.ruleForm.isQualified || '0'
      // 是否自行恢复
      this.ruleForm.isRecover = this.ruleForm.isRecover || '0'
      this.ruleForm.compensationMethodChild = this.ruleForm.compensationMethodChild || '1'

      if (this.ruleForm.acceptanceStatus == 2) {
        this.ruleForm.compensationMethodChild = '2'
           this.handleClick({name:"2"})

      }

      // // 判断是否还未施工完成
      // if((this.ruleForm.compensationMethod ==2 || (this.ruleForm.compensationMethod ==3 && this.ruleForm.compensationMethodChild ==2)) || (this.ruleForm.compensationMethod ==1 || (this.ruleForm.compensationMethod ==3 && this.ruleForm.compensationMethodChild ==1)) && this.ruleForm.constructionStatus == 2 ){
      //   this.isCover = true
      // }

      // 是否有能力整改 默认是
      this.ruleForm.isRectifyAbility = this.ruleForm.isRectifyAbility || '1'
      this.setLossesInfoData()

      this.setDocList()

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
           // 如果填报了通知单显示验收单
      if(res.data && res.data.hftzdList && (this.ruleForm.isRecover == 0 || this.ruleForm.isRecover == 1)){
          this.currentDocList= this.documentList.filter(t => t.compensationMethodChild != 2 )
      }
      for (let key2 in res.data) {
        if (res.data[key2]) {
          // 处理赔补偿文书状态
          this.documentList.map((t) => {
            if ((t.code.replace('new_', '') == key2) && t.code != 'new_hfysd_list') {
              t.state = 1;
            }
            if (t.code == 'new_hfysd_list' && res.data.hfysdList && res.data.hfysdList[0].squadronLeaderId) {
              t.state = 1;
            }
            if (t.code == 'new_hftzd_list' && res.data.hftzdList ) {
              t.state = 1;
            }
          });
        }
      }

      // 如果未无需验收回显无需验收材料
      if (this.ruleForm.isAcceptance == 0 && this.ruleForm.notAcceptanceAttachsList && this.ruleForm.notAcceptanceAttachsList.length > 0) {
        this.ruleForm.notAcceptanceAttachsList.forEach((i) => { i.url = this.imgUrl + i.fileUrl })
        this.notAttachsList = this.ruleForm.notAcceptanceAttachsList
      }
      // // 查询养护站区
      // const conserveData = await getConserveList({companyId:this.ruleForm.companyId})
      // this.conserveList = conserveData.data


      //   处理清单总计
      // let num = 0;
      // this.ruleForm.lossesInfoList?.map((t) => {
      //   num += Number(t.subtotal);
      // });
      // this.footerData[0][6] = num;

      this.loading = false;
    },

    // 养护站区选择
    changeArea(e) {
      const areaName = this.conserveList.find(i => i.areaId == e).areaName
      submitDoc({
        id: this.ruleForm.id,
        // 1-路赔办结、2-路赔缴费、3-路赔验收
        type: 3,
        status: '0',
        areaId: e,
        areaName
      })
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
    downloadFn() {
      this.downloadGet(`/roadProducts/attach/download/count/${this.fileObj.id}`, this.fileObj.name);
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
.pointor{
  cursor: pointer;
}
.push_notifications_btn {
  position: fixed;
  right: 20px;
  top: 105px;
  z-index: 999;
}

.compensation_method_tabs ::v-deep .el-tabs__nav-scroll {
  display: flex;
  justify-content: center;
}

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

  .card {
    background: #ffffff;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
    border-radius: 4px;
    margin-bottom: 25px;
    padding-bottom: 15px;
    font-size: 14px;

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