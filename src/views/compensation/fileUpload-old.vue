<!-- 赔补偿文件上传 -->
<template>
  <div class="app-container">
    <div class="com_details">
      <el-form :model="ruleForm" label-width="210px" :rules="rules"  ref="ruleForm" class="demo-ruleForm">
        <div class="title">
          基础数据
          <el-popover placement="right" width="400" trigger="click">
            <div>
              <el-table ref="multipleTable" :data="tableData" tooltip-effect="dark" style="width: 100%"
                @selection-change="handleSelectionChange">
                <el-table-column type="selection" width="55"> </el-table-column>
                <el-table-column prop="name" label="名称" align="center">
                </el-table-column>
              </el-table>
              <el-row style="text-align: center; margin-top: 20px">
                <el-button type="primary">下载</el-button>
              </el-row>
            </div>
            <el-button style="margin-left: 500px" type="primary" icon="el-icon-plus" slot="reference">模板批量下载</el-button>
          </el-popover>
          <el-button style="margin-left: 20px" type="primary">整体导出</el-button>
        </div>
        <el-divider></el-divider>
        <el-form-item label="处理人" prop="handler" style="padding-left: 20px">
          <!-- <el-input class="w_w" v-model="ruleForm.handler" disabled></el-input> -->
          <el-select class="w_w" v-model="ruleForm.handler" disabled placeholder="请选择">
            <el-option v-for="(item, index) in handlerList" :key="index" :label="item.nickName"
              :value="item.userId"></el-option>
          </el-select>
        </el-form-item>



        <div class="title">文件上传</div>
        <el-divider></el-divider>
        <el-row>
          <el-col :span="12">
            <el-form-item label="公路赔偿事件审批表">
              <upload-file :keyId="fileKey[0]" :filesList="fileKey.doc[fileKey[0]]" @returnRes="_returnRes"
                @returnResDel="_returnResDel">
              </upload-file>
              <!-- <el-button size="small" type="primary" style="margin-left: 10px" v-if="ruleForm.doc[fileKey[0]].length > 0"
                @click="handleOnlineEdit(ruleForm.doc[fileKey[0]])">在线编辑</el-button> -->
              <el-button style="margin-left: 10px" size="small" type="primary"
                @click="handleDownload(fileKey[0])">模板下载</el-button>
              <el-button style="margin-left: 10px" size="small" type="primary" v-if="ruleForm.doc[fileKey[0]].length < 2"
                @click="handleEdit(fileKey[0])">在线编辑</el-button>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="公路赔偿事件现场勘察报告">
              <upload-file :keyId="fileKey[1]" :filesList="fileKey.doc[fileKey[1]]" @returnRes="_returnRes"
                @returnResDel="_returnResDel">
              </upload-file>
              <!-- <el-button size="small" type="primary" style="margin-left: 10px" v-if="ruleForm.doc[fileKey[1]].length > 0"
                @click="handleOnlineEdit(ruleForm.doc[fileKey[1]])">在线编辑</el-button> -->
              <el-button style="margin-left: 10px" size="small" type="primary"
                @click="handleDownload(fileKey[1])">模板下载</el-button>
              <el-button style="margin-left: 10px" size="small" type="primary"
                @click="handleEdit(fileKey[1], ruleForm.doc[fileKey[1]])">在线编辑</el-button>

            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="现场勘察平面图">
<!--              <upload-file :keyId="fileKey[2]" :filesList="fileKey.doc[fileKey[2]]" @returnRes="_returnRes"-->
<!--                @returnResDel="_returnResDel">-->
<!--              </upload-file>-->
              <!-- <el-button size="small" type="primary" style="margin-left: 10px" v-if="ruleForm.doc[fileKey[2]].length > 0"
                @click="handleOnlineEdit(ruleForm.doc[fileKey[2]])">在线编辑</el-button> -->
<!--              <el-button style="margin-left: 10px" size="small" type="primary"-->
<!--                @click="handleDownload(fileKey[2])">模板下载</el-button>-->
<!--              <el-button style="margin-left: 10px" size="small" type="primary"-->
<!--                @click="handleEdit(fileKey[2], ruleForm.doc[fileKey[2]])">在线编辑</el-button>-->
              <el-button style="margin-left: 10px" size="small" type="primary"
                         @click="turnOnline">在线编辑</el-button>
            </el-form-item>
<!--            <img :src="path+pmtUrl" class="pmt" v-if="pmtUrl"/>-->
            <div class="pmt" v-if="ruleForm.doc.kcpmt[0]">
              <el-image
                style="width: 100px; height: 100px"
                :src="ruleForm.doc.kcpmt == [] ? '':path+ ruleForm.doc.kcpmt[0].ext1"
                :preview-src-list="[path+ruleForm.doc.kcpmt[0].ext1]">
              </el-image>
              <div class="deleteImg">
                <el-button type="danger" icon="el-icon-close" @click="deletePmt" size="mini" circle></el-button>
              </div>
            </div>
          </el-col>
          <el-col :span="12">
            <el-form-item label="公路赔偿事件勘察验查笔录">
              <upload-file :keyId="fileKey[3]" :filesList="fileKey.doc[fileKey[3]]" @returnRes="_returnRes"
                @returnResDel="_returnResDel">
              </upload-file>
              <!-- <el-button size="small" type="primary" style="margin-left: 10px" v-if="ruleForm.doc[fileKey[3]].length > 0"
                @click="handleOnlineEdit(ruleForm.doc[fileKey[3]])">在线编辑</el-button> -->
              <el-button style="margin-left: 10px" size="small" type="primary"
                @click="handleDownload(fileKey[3])">模板下载</el-button>
              <el-button style="margin-left: 10px" size="small" type="primary"
                @click="handleEdit(fileKey[3])">在线编辑</el-button>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="事情经过">
              <upload-file :keyId="fileKey[4]" :filesList="fileKey.doc[fileKey[4]]" @returnRes="_returnRes"
                @returnResDel="_returnResDel">
              </upload-file>
              <!-- <el-button size="small" type="primary" style="margin-left: 10px" v-if="ruleForm.doc[fileKey[4]].length > 0"
                @click="handleOnlineEdit(ruleForm.doc[fileKey[4]])">在线编辑</el-button> -->
              <el-button style="margin-left: 10px" size="small" type="primary"
                @click="handleDownload(fileKey[4])">模板下载</el-button>
              <el-button style="margin-left: 10px" size="small" type="primary"
                @click="handleEdit(fileKey[4])">在线编辑</el-button>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="公路赔偿事件询问笔录">
              <upload-file :keyId="fileKey[5]" :filesList="fileKey.doc[fileKey[5]]" @returnRes="_returnRes"
                @returnResDel="_returnResDel">
              </upload-file>
              <!-- <el-button size="small" type="primary" style="margin-left: 10px" v-if="ruleForm.doc[fileKey[5]].length > 0"
                @click="handleOnlineEdit(ruleForm.doc[fileKey[5]])">在线编辑</el-button> -->
              <el-button style="margin-left: 10px" size="small" type="primary"
                @click="handleDownload(fileKey[5])">模板下载</el-button>
              <el-button style="margin-left: 10px" size="small" type="primary"
                @click="handleEdit(fileKey[5])">在线编辑</el-button>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="公路赔偿事件调查报告">
              <upload-file :keyId="fileKey[6]" :filesList="fileKey.doc[fileKey[6]]" @returnRes="_returnRes"
                @returnResDel="_returnResDel">
              </upload-file>
              <!-- <el-button size="small" type="primary" style="margin-left: 10px" v-if="ruleForm.doc[fileKey[6]].length > 0"
                @click="handleOnlineEdit(ruleForm.doc[fileKey[6]])">在线编辑</el-button> -->
              <el-button style="margin-left: 10px" size="small" type="primary"
                @click="handleDownload(fileKey[6])">模板下载</el-button>
              <el-button style="margin-left: 10px" size="small" type="primary"
                @click="handleEdit(fileKey[6])">在线编辑</el-button>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="公路赔偿通知书">
              <upload-file :keyId="fileKey[7]" :filesList="fileKey.doc[fileKey[7]]" @returnRes="_returnRes"
                @returnResDel="_returnResDel">
              </upload-file>
              <!-- <el-button size="small" type="primary" style="margin-left: 10px" v-if="ruleForm.doc[fileKey[7]].length > 0"
                @click="handleOnlineEdit(ruleForm.doc[fileKey[7]])">在线编辑</el-button> -->
              <el-button style="margin-left: 10px" size="small" type="primary"
                @click="handleDownload(fileKey[7])">模板下载</el-button>
              <el-button style="margin-left: 10px" size="small" type="primary"
                @click="handleEdit(fileKey[7])">在线编辑</el-button>
            </el-form-item>
          </el-col>

        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="驾驶证行车证复印件">
              <upload-file :keyId="fileKey[12]" :filesList="fileKey.doc[fileKey[8]]" @returnRes="_returnRes"
                @returnResDel="_returnResDel">
              </upload-file>
              <!-- <el-button size="small" type="primary" style="margin-left: 10px" v-if="ruleForm.doc[fileKey[8]].length > 0"
                @click="handleOnlineEdit(ruleForm.doc[fileKey[12]])">在线编辑</el-button> -->
              <el-button style="margin-left: 10px" size="small" type="primary"
                @click="handleDownload(fileKey[8])">模板下载</el-button>
              <el-button style="margin-left: 10px" size="small" type="primary"
                @click="handleEdit(fileKey[8])">在线编辑</el-button>
            </el-form-item></el-col>
          <el-col :span="12">
            <el-form-item label="照片">
              <upload-file :keyId="fileKey[9]" :filesList="fileKey.doc[fileKey[9]]" @returnRes="_returnRes"
                @returnResDel="_returnResDel">
              </upload-file>
              <!-- <el-button size="small" type="primary" style="margin-left: 10px" v-if="ruleForm.doc[fileKey[9]].length > 0"
                @click="handleOnlineEdit(ruleForm.doc[fileKey[9]])">在线编辑</el-button> -->
              <el-button style="margin-left: 10px" size="small" type="primary"
                @click="handleDownload(fileKey[9])">模板下载</el-button>
             <el-button style="margin-left: 10px" size="small" type="primary"
              @click="handleEdit(fileKey[9])">在线编辑</el-button>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="票据复印件">
              <upload-file :keyId="fileKey[10]" :filesList="fileKey.doc[fileKey[10]]" @returnRes="_returnRes"
                @returnResDel="_returnResDel">
              </upload-file>
              <el-button style="margin-left: 10px" size="small" type="primary"
                @click="handleDownload(fileKey[10])">模板下载</el-button>
              <el-button style="margin-left: 10px" size="small" type="primary"
                @click="handleEdit(fileKey[10])">在线编辑</el-button>
            </el-form-item></el-col>
          <el-col :span="12">
            <el-form-item label="公路赔偿事件管理文书送达回证">
              <upload-file :keyId="fileKey[11]" :filesList="fileKey.doc[fileKey[11]]" @returnRes="_returnRes"
                @returnResDel="_returnResDel">
              </upload-file>
<!--               <el-button size="small" type="primary" style="margin-left: 10px" v-if="ruleForm.doc[fileKey[11]].length > 0"-->
<!--                @click="handleOnlineEdit(ruleForm.doc[fileKey[11]])">在线编辑</el-button>-->
              <el-button style="margin-left: 10px" size="small" type="primary"
                @click="handleDownload(fileKey[11])">模板下载</el-button>
              <el-button style="margin-left: 10px" size="small" type="primary"
                @click="handleEdit(fileKey[11])">在线编辑</el-button>
            </el-form-item></el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="公路赔偿事件结案报告">
              <upload-file :keyId="fileKey[12]" :filesList="fileKey.doc[fileKey[12]]" @returnRes="_returnRes"
                @returnResDel="_returnResDel">
              </upload-file>
              <!-- <el-button size="small" type="primary" style="margin-left: 10px" v-if="ruleForm.doc[fileKey[12]].length > 0"
                @click="handleOnlineEdit(ruleForm.doc[fileKey[12]])">在线编辑</el-button> -->
              <el-button style="margin-left: 10px" size="small" type="primary"
                @click="handleDownload(fileKey[12])">模板下载</el-button>
              <el-button style="margin-left: 10px" size="small" type="primary"
                @click="handleEdit(fileKey[12])">在线编辑</el-button>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="高速公路路产赔偿协议">
              <upload-file :keyId="fileKey[12]" :filesList="fileKey.doc[fileKey[12]]" @returnRes="_returnRes"
                           @returnResDel="_returnResDel">
              </upload-file>
              <!-- <el-button size="small" type="primary" style="margin-left: 10px" v-if="ruleForm.doc[fileKey[12]].length > 0"
                @click="handleOnlineEdit(ruleForm.doc[fileKey[12]])">在线编辑</el-button> -->
              <el-button style="margin-left: 10px" size="small" type="primary"
                         @click="handleDownload(fileKey[12])">模板下载</el-button>
                            <el-button style="margin-left: 10px" size="small" type="primary"
                              @click="handleEdit(fileKey[12])">在线编辑</el-button>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="导出清单">
              <el-button size="small" type="primary" @click="handleDC">导出清单</el-button>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="24">
            <el-form-item label="路产损失清单" style="width:100%">
              <el-table :data="ruleForm.lossesInfoList" style="width: 1200px">
                <el-table-column prop="name" align="center" label="名字">
                </el-table-column>
                <el-table-column prop="count" align="center" label="数量">
                  <template slot-scope="scope">
                   {{ scope.row.count }}{{ scope.row.unit }}
                  </template>
                </el-table-column>
                <el-table-column prop="unitPrice" align="center" label="单价">
                </el-table-column>
                <el-table-column prop="subtotal" align="center" label="总价格">
                </el-table-column>
              </el-table>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <div class="title" style="margin-top:40px">赔补偿记录</div>
          <el-divider></el-divider>
          <el-form-item label="赔补偿类型" prop="claimType">
            <el-select class="w_w" v-model="ruleForm.claimType" placeholder="请选择">
              <el-option v-for="(item, index) in claimTypeList" :key="index" :label="item.label"
                :value="item.value"></el-option>
            </el-select>
          </el-form-item>

          <el-form-item label="处理日期" prop="date">
            <el-date-picker class="w_w" v-model="ruleForm.date" type="date" placeholder="选择日期时间"
              value-format="yyyy-MM-dd">
            </el-date-picker>
          </el-form-item>
          <br />
          <el-form-item label="应收金额" prop="claimAmount">
            <el-input class="w_w" v-model="ruleForm.claimAmount" disabled></el-input>
          </el-form-item>
          <el-form-item label="实收金额" prop="receivedAmount">
            <el-input class="w_w" v-model="ruleForm.receivedAmount" @input="changgeMoney"></el-input>
          </el-form-item>
          <el-form-item label="未收金额" prop="unreceivedAmount">
            <el-input class="w_w" v-model="ruleForm.unreceivedAmount" disabled></el-input>
          </el-form-item>
        </el-row>
        <el-divider></el-divider>
        <div class="btn">
          <el-button @click="goBack('ruleForm')">返回</el-button>
          <el-button type="primary" @click="submitForm('ruleForm', 0)">保存</el-button>
          <el-button type="primary" @click="submitForm('ruleForm', 3)">提交审核</el-button>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script>
import {
  reqDocHandler,
  detailTReportClaimInfo,
  getlistTemplates,
  getonlyOfficeCopy
} from "@/api/roadProducts/tReportAccidentInfo";
import { editOnlyOffice } from '@/api/compensation/anaysis.js'
import { getUserList } from "@/api/common.js";
import upload from "@/components/upload/upload";
import uploadFile from "@/components/upload/uploadFile";
import moment from "moment";
export default {
  components: { upload, uploadFile },
  data() {
    return {
      // 对话框
      edit: false,
      isShowUp: false,
      fileKey: {
        0: "sjspb",
        1: "kcbg",
        2: "kcpmt",
        3: "kcycbl",
        4: "sqjg",
        5: "xwbl",
        6: "dcbg",
        7: "tzs",
        8: "fyj",
        9: "zp",
        10: "pjfyj",
        11: "hz",
        12: "jabg",
        13: "qd",
        doc: {
          sjspb: [],
          kcbg: [],
          kcpmt: [],
          kcycbl: [],
          sqjg: [],
          xwbl: [],
          dcbg: [],
          tzs: [],
          fyj: [],
          zp: [],
          pjfyj: [],
          hz: [],
          jabg: [],
          qd: [],
        }
      },
      // 平面图对象
      pmtObj:null,
      // 平面图路径
      pmtUrl:'',
      path: '',
      // 具体编辑
      editNum:0,
      ruleForm: {
        businessId: this.$route.query.id,
        status: "",
        handler: "",
        claimType: "",
        date: moment(new Date()).format("YYYY-MM-DD"),
        time: moment(new Date()).format("YYYY-MM-DD HH:mm"),
        claimAmount: 0,
        receivedAmount: "",
        unreceivedAmount: "",
        doc: {
          sjspb: [],
          kcbg: [],
          kcpmt: [],
          kcycbl: [],
          sqjg: [],
          xwbl: [],
          dcbg: [],
          tzs: [],
          fyj: [],
          zp: [],
          pjfyj: [],
          hz: [],
          jabg: [],
          qd: [],
        },
      },
      rules: {},
      filesList: [],
      tableData: [],
      multipleSelection: [],
      handlerList: [],
      fileList: [],
      claimTypeList: [
        { value: 1, label: "重大" },
        { value: 2, label: "一般" },
        { value: 3, label: "简易" },
      ],
    }
  },
  created() {
    this.pmtObj = JSON.parse(localStorage.getItem('pmtUrl'))
    this.getHandleUser()
    this.path = process.env.VUE_APP_BASE_API
    if(this.pmtObj){
      this.pmtUrl = JSON.parse(localStorage.getItem('pmtUrl')).url
      this.ruleForm.doc.kcpmt.push({
        ext1:this.pmtUrl,
        attachId:JSON.parse(localStorage.getItem('pmtUrl')).id
      })
    }
  },
  mounted() {
    this.getFileList()
    this.edit = this.$route.query.type ? true : false;
    if (this.$route.query.id) this.getEditData();
  },
  methods: {
    // 计算价格
    changgeMoney() {
      let count = 0
      this.ruleForm.lossesInfoList.forEach(e => {
        if (e.count && e.unitPrice) {
          this.$set(e, 'subtotal', e.count * e.unitPrice)
          count += e.subtotal
        }
      })
      this.$set(this.ruleForm, 'claimAmount', count)
      if (this.ruleForm.receivedAmount > this.ruleForm.claimAmount) {
        this.ruleForm.receivedAmount = this.ruleForm.claimAmount
      }
      this.ruleForm.unreceivedAmount = this.ruleForm.claimAmount - this.ruleForm.receivedAmount
    },
    async handleDownload(code) {
      const id = this.fileList.filter(e => e.name == code)[0]?.data
      const res = await getonlyOfficeCopy(id)
      let fileName = res.data.fileName.slice(0, res.data.fileName.length - 5) + '_电子版.docx'
      this.downloadGet(`/roadProducts/attach/download/${res.data.id}`, fileName)
    },
    async handleDC() {
      this.downloadGet(`/roadProducts/tReportClaimInfo/exportLossesInfo/${this.$route.query.id}`, `路产损失清单_${new Date().getTime()}.xlsx`)
    },
    async handleEdit(code, file) {
      if (file?.length > 0) {
        this.handleOnlineEdit(file)
        return false
      }
      const id = this.fileList.filter(e => e.name == code)[0]?.data
      console.log(this.fileList)
      console.log(id)
      const res = await getonlyOfficeCopy(id)
      let fileName = res.data.fileName.slice(0, res.data.fileName.length - 5) + '_电子版.docx'
      const obj = {
        name: fileName,
        attachId: res.data.id,
        ext1: 0
      };
      const list = this.ruleForm.doc[code].concat([obj])
      this.$nextTick(() => {
        this.$set(this.ruleForm.doc, code, list)
      })
      let obj2 = [
        {
          fileName: fileName,
          fileUrl: res.data.fileUrl,
          id: res.data.id,
          name: fileName,
          status: 'success',
          uid: res.data.uid,
          url: process.env.VUE_APP_BASE_API + res.data.fileUrl,
          ext1: 0
        }
      ]
      this.fileKey.doc[code] = obj2;
      const res2 = await editOnlyOffice(res.data.id)
      window.localStorage.removeItem('callbackHTML')
      window.localStorage.setItem('callbackHTML', res2)
      // 读取本地保存的html数据，使用新窗口打开
      var newWin = window.open('', '_blank')
      newWin.document.write(localStorage.getItem('callbackHTML'))
      // 关闭输出流
      newWin.document.close()
    },
    async getFileList() {
      const res = await getlistTemplates('pbc')
      this.fileList = res.data
      this.fileList.push({
        data:'3ba8b8f0-49fd-4668-809b-00163e013c4a',
        name:'zp'
      })
    },
    async handleOnlineEdit(data) {
      const res = await editOnlyOffice(data[0].attachId)
      // 必须要存进localstorage，否则会报错，显示不完全
      window.localStorage.removeItem('callbackHTML')
      window.localStorage.setItem('callbackHTML', res)
      // 读取本地保存的html数据，使用新窗口打开
      var newWin = window.open('', '_blank')
      newWin.document.write(localStorage.getItem('callbackHTML'))
      // 关闭输出流
      newWin.document.close()
    },
    async getHandleUser() {
      const user = this.$store.getters.userInfo;
      const res = await getUserList({ deptId: user.dept.deptId,pageNum:1 })
      this.handlerList = res.rows
    },
    _returnRes(row, key) {
      const obj = {
        name: row.fileName,
        attachId: row.id,
        ext1: 1
      };
      // this.ruleForm.doc[key].push(obj);
      const list = this.ruleForm.doc[key].concat([obj])
      this.$nextTick(() => {
        this.$set(this.ruleForm.doc, key, list)
      })
    },
    _returnResDel(items, key) {
      const obj = {
        name: items.fileName,
        attachId: items.id,
        ext1: 1
      };
      const ls = this.ruleForm.doc[key];
      for (let i = 0; i < ls.length; i++) {
        if (ls[i].attachId == obj.attachId) {
          this.ruleForm.doc[key].splice(i, 1);
          break;
        }
      }
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    setFiles(ig, key) {
      let ls = [];
      for (let i = 0; i < ig.length; i++) {
        let obj = {
            response: {
              data: {},
            },
          },
          row = {};
        obj.name = ig[i].fileName;
        obj.fileName = ig[i].fileName;
        obj.id = ig[i].id;
        obj.fileUrl = ig[i].fileUrl;
        obj.url = process.env.VUE_APP_BASE_API + ig[i].fileUrl;
        obj.ext1 = 1;
        obj.response.data.fileUrl = ig[i].fileUrl;
        obj.response.data.url = process.env.VUE_APP_BASE_API + ig[i].fileUrl;
        obj.response.data.name = ig[i].fileName;
        obj.response.data.fileName = ig[i].fileName;
        obj.response.data.id = ig[i].id;
        row.ext1 =ig[i].ext1;
        row.name = ig[i].fileName;
        row.attachId = ig[i].id;
        this.ruleForm.doc[key].push(row);
        ls.push(obj);
      }
      this.fileKey.doc[key] = ls;
    },
    async getEditData() {
      const res = await detailTReportClaimInfo(this.$route.query.id);
      const doc = res.data.doc;
      // this.ruleForm = {...this.ruleForm,...res.data}
      console.log(res.data)
      this.ruleForm.handler = Number(res.data.handler)
      this.ruleForm.claimType = res.data.claimType
      this.ruleForm.receivedAmount = res.data.receivedAmount
      this.ruleForm.lossesInfoList = res.data.lossesInfoList
      for (let key in doc) {
        if (doc[key].length >= 1) this.setFiles(doc[key], key);
      }
      this.changgeMoney()
    },
    submitForm(formName, v) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.setUp(v);
        } else {
          return false;
        }
      });
    },
    setUp(status) {
      if (this.isShowUp) return;
      this.isShowUp = true;
      this.ruleForm.status = status;
      reqDocHandler(this.ruleForm)
        .then((res) => {
          let { code } = res;
          if (code == 200) {
            this.isShowUp = false;
            this.$message({
              message: "提交成功!",
              type: "success",
            });
            setTimeout(() => {
              this.$router.push({
                path: "/compensationManagement/list",
                query: {},
              });
            }, 500);
          }
        })
        .catch((err) => {
          this.isShowUp = false;
        });
    },
    // 平面图在线编辑函数
    turnOnline(){
      this.$router.push({path:`/compensationManagement/planView?id=${this.$route.query.id}`})
    },
    // 删除平面图
    deletePmt(){
      localStorage.removeItem('pmtUrl')
      // this.pmtUrl = localStorage.getItem('pmtUrl')
      this.ruleForm.doc.kcpmt = []
    },
    goBack(formName) {
      this.$refs[formName].resetFields();
      this.$router.go(-1)
    },
  },
  beforeDestroy() {
    localStorage.removeItem('pmtUrl')
  }
}
</script>

<style lang="scss" scoped>
.title {
  font-size: 17px;
  font-weight: bold;
}
.title-second {
  font-size: 14px;
  font-weight: bold;
}

.btn {
  margin-top: 40px;
  text-align: center;
}
::v-deep  .el-input{
  width: 300px;
}
::v-deep  .el-input .el-input__inner{
  width:100%;
}
::v-deep .el-form-item__label{
  width: 150px;
}
//上传文件样式
::v-deep .avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}
.avatar-uploader .el-upload:hover {
  border-color: #409EFF;
}
.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  line-height: 178px;
  text-align: center;
}
.avatar {
  width: 178px;
  height: 178px;
  display: block;
}

.pmt{
  position: relative;
  width: 100px;
  height: 100px;
  margin-left: 150px;
  border:1px solid #ccc;
  border-radius:2px;
  margin-bottom: 10px;
  object-fit: cover;
  .deleteImg{
    position: absolute;
    top:0;
    right:0
  }
}
</style>
