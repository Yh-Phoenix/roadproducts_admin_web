<template>
  <div class="form" style="padding: 15px;">
    <el-button size="small" type="primary" style="margin-bottom: 16px" @click="$router.go(-1)">返回</el-button>
    <el-button style="float: right;margin-right: 35px;" size="small" type="warning" @click="downloadZip"
      v-if="detailInfo.isRecover == 0 && detailInfo.isEscape == 0">下载封皮、首页、目录</el-button>
    <div class="title">文书填报预览：</div>
    <el-form :model="ruleForm1" label-width="140px" ref="ruleForm1" class="demo-ruleForm">

      <el-tabs v-if=" false && !loading" v-model="activeIndex" tab-position="left" style="padding:10px">
        <el-tab-pane v-if="detailInfo.isEscape == 0" name='new_kyjl'>
          <div slot="label" class="div">
            <p class="p">1</p>
            <p class="label-text">高速公路路产赔（补）偿事件现场勘查记录</p> <i class="el-icon-caret-right"></i>
          </div>
          <div class="box">
            <el-row>
              <el-col :span="6">
                <div class="second-title"><span>高速公路路产赔（补）偿事件现场勘查记录</span></div>
              </el-col>
              <el-col :span="6">
                <el-button style="margin-left: 10px" size="small" type="warning" icon="el-icon-download"
                  @click="downloadFn('new_kyjl', '高速公路路产赔（补）偿事件现场勘查记录')">下载文书</el-button>

              </el-col>


              <el-col :span="12" style="display: flex;justify-content: end;">
                <el-button v-print="print" style="margin-left: 10px" size="small" type="warning" icon="el-icon-printer"
                  @click="printTitle = '高速公路路产赔（补）偿事件现场勘查记录'">打印文书</el-button>
              </el-col>
            </el-row>


            <div id="print">
              <kybgCom :data="{ ...ruleForm1.kyjl, baseData: ruleForm1.baseData }"></kybgCom>
            </div>

          </div>
        </el-tab-pane>
        <el-tab-pane v-if="detailInfo.isEscape == 0" name='new_tzs'>
          <div slot="label" class="div">
            <p class="p">2</p>
            <p class="label-text">高速公路路产赔（补）偿通知书</p><i class="el-icon-caret-right"></i>
          </div>
          <div class="box">

            <el-row>
              <el-col :span="6">
                <div class="second-title"><span>高速公路路产赔（补）偿通知书</span></div>
              </el-col>
              <el-col :span="4">
                <el-button style="margin-left: 10px" size="small" type="warning" icon="el-icon-download"
                  @click="downloadFn('new_tzs', '高速公路路产赔（补）偿通知书')">下载文书</el-button>
              </el-col>
            </el-row>

            <div class="doc-com">
              <tzsCom :data="{ ...ruleForm1.tzs, baseData: ruleForm1.baseData }"></tzsCom>
            </div>


          </div>
        </el-tab-pane>
        <el-tab-pane v-if="detailInfo.isEscape == 0" name='new_zfyj'>
          <div slot="label" class="div">
            <p class="p" style="display: inline-block;">3</p>
            <p class="label-text" :title="'赔偿义务人身份证及车辆证件照片'">赔偿义务人身份证及车辆证件照片</p><i class="el-icon-caret-right"></i>
          </div>
          <div class="box">


            <el-row>
              <el-col :span="6">
                <div class="second-title"><span>赔偿义务人身份证及车辆证件照片</span></div>
              </el-col>
              <el-col :span="4">
                <el-button style="margin-left: 10px" size="small" type="warning" icon="el-icon-download"
                  @click="downloadFn('new_zfyj', '赔偿义务人身份证及车辆证件照片')">下载文书</el-button>
              </el-col>
            </el-row>

            <div class="doc-com">
              <zfyjCom :data="ruleForm1.zfyj"></zfyjCom>
            </div>

            <!-- <div v-for="(item, index) in ruleForm1.zfyj.inners" :key="index * Date.now()">
              <el-form-item label="当事人姓名" prop="">
                <el-input class="w_w" v-model="item.dsr.name" disabled></el-input>
              </el-form-item>
              <div style="margin-bottom: 20px;margin-left: 17px;display: flex">
                <span class="spanName">车辆行驶证复印件</span>
                <div v-for="(item1, index1) in item.xszList" style="margin-right: 10px" :key="index1">
                  <el-image style="width: 100px; height: 100px" :src="imgPath + item1.path"
                    :preview-src-list="[imgPath + item1.path]">
                  </el-image>
                </div>
              </div>
              <div style="margin-bottom: 20px;margin-left: 17px;display: flex">
                <span class="spanName">车辆驾驶证复印件</span>
                <div v-for="(item1, index1) in item.jszList" style="margin-right: 10px" :key="index1">
                  <el-image style="width: 100px; height: 100px" :src="imgPath + item1.path"
                    :preview-src-list="[imgPath + item1.path]">
                  </el-image>
                </div>
              </div>

              <div style="margin-bottom: 20px;margin-left: 44px;display: flex">
                <span class="spanName">身份证复印件</span>
                <div v-for="(item1, index1) in item.sfzList" style="margin-right: 10px" :key="index1">
                  <el-image style="width: 100px; height: 100px" :src="imgPath + item1.path"
                    :preview-src-list="[imgPath + item1.path]">
                  </el-image>
                </div>
              </div>
            </div> -->
          </div>
        </el-tab-pane>
        <el-tab-pane v-if="detailInfo.isEscape == 1" name='new_tyjl'>
          <div slot="label" class="div">
            <p class="p">1</p>
            <p class="label-text">高速公路路产损坏逃逸事件调查记录</p><i class="el-icon-caret-right"></i>
          </div>
          <div class="box">

            <el-row>
              <el-col :span="6">
                <div class="second-title"><span>高速公路路产损坏逃逸事件调查记录</span></div>
              </el-col>
              <el-col :span="4">
                <el-button style="margin-left: 10px" size="small" type="warning" icon="el-icon-download"
                  @click="downloadFn('new_tyjl', '高速公路路产损坏逃逸事件调查记录')">下载文书</el-button>
              </el-col>
            </el-row>

            <div class="doc-com">
              <tyjlCom :data="{ ...ruleForm1.tyjl, baseData: ruleForm1.baseData }"></tyjlCom>
            </div>

          </div>

        </el-tab-pane>

        <el-tab-pane name='new_xczp'>
          <div slot="label" class="div">
            <p class="p">{{ detailInfo.isEscape == 1 ? '2' : '4' }}</p>
            <p class="label-text">高速公路事件现场照片</p><i class="el-icon-caret-right"></i>
          </div>
          <div class="box">


            <el-row>
              <el-col :span="6">
                <div class="second-title"><span>高速公路事件现场照片</span></div>
              </el-col>
              <el-col :span="4">
                <el-button style="margin-left: 10px" size="small" type="warning" icon="el-icon-download"
                  @click="downloadFn('new_xczp', '高速公路事件现场照片')">下载文书</el-button>
              </el-col>
            </el-row>

            <div class="doc-com">
              <zpCom :data="{ ...ruleForm1.xczp, baseData: ruleForm1.baseData }"></zpCom>
            </div>


          </div>
        </el-tab-pane>



        <el-tab-pane name='new_hftzd'>
          <div slot="label" class="div">
            <p class="p">{{ detailInfo.isEscape == 1 ? '3' : '5' }}</p>
            <p class="label-text">高速公路路产恢复通知单</p><i class="el-icon-caret-right"></i>
          </div>
          <div class="box">

            <el-row>
              <el-col :span="6">
                <div class="second-title"><span>高速公路路产恢复通知单</span></div>
              </el-col>
              <el-col :span="4">
                <el-button style="margin-left: 10px" size="small" type="warning" icon="el-icon-download"
                  @click="downloadFn('new_hftzd', '高速公路路产恢复通知单')">下载文书</el-button>
              </el-col>
            </el-row>

            <div class="doc-com">
              <hftzdCom :data="{ ...ruleForm1.hftzd, baseData: ruleForm1.baseData }"></hftzdCom>
            </div>

          </div>

        </el-tab-pane>

        <el-tab-pane
          v-if="(detailInfo.isEscape == 0 && detailInfo.acceptanceStatus != 0) || (detailInfo.isEscape == 1 && detailInfo.completeStatus == 2)"
          name='new_hfysd'>
          <div slot="label" class="div">
            <p class="p">6</p>
            <p class="label-text">高速公路路产恢复验收单</p><i class="el-icon-caret-right"></i>
          </div>
          <div class="box">

            <el-row>
              <el-col :span="6">
                <div class="second-title"><span>高速公路路产恢复验收单</span></div>
              </el-col>
              <el-col :span="4">
                <el-button style="margin-left: 10px" size="small" type="warning" icon="el-icon-download"
                  @click="downloadFn('new_hfysd', '高速公路路产恢复验收单')">下载文书</el-button>
              </el-col>
            </el-row>

            <div class="doc-com">
              <hfysdCom :data="{ ...ruleForm1.hfysd, baseData: ruleForm1.baseData }"></hfysdCom>
            </div>

          </div>

        </el-tab-pane>

        <el-tab-pane v-if="detailInfo.isEscape == 0 && detailInfo.isRecover == 1" name='new_hfsqs'>
          <div slot="label" class="div">
            <p class="p">{{ detailInfo.acceptanceStatus != 0 ? '7' : '6' }}</p>
            <p class="label-text">自行恢复高速公路路产申请书</p><i class="el-icon-caret-right"></i>
          </div>
          <div class="box">

            <el-row>
              <el-col :span="6">
                <div class="second-title"><span>自行恢复高速公路路产申请书</span></div>
              </el-col>
              <el-col :span="4">
                <el-button style="margin-left: 10px" size="small" type="warning" icon="el-icon-download"
                  @click="downloadFn('new_hfsqs', '自行恢复高速公路路产申请书')">下载文书</el-button>
              </el-col>
            </el-row>

            <div class="doc-com">
              <hfsqsCom :data="{ ...ruleForm1.hfsqs, baseData: ruleForm1.baseData }"></hfsqsCom>
            </div>

          </div>

        </el-tab-pane>
        <el-tab-pane v-if="detailInfo.isEscape == 0" name='new_pcxy'>
          <div slot="label" class="div">
            <p class="p">{{ detailInfo.isRecover == 1 ? '7' : '7' }}</p>
            <p class="label-text">高速公路路产赔（补）偿协议</p><i class="el-icon-caret-right"></i>
          </div>
          <div class="box">

            <el-row>
              <el-col :span="6">
                <div class="second-title"><span>高速公路路产赔（补）偿协议</span></div>
              </el-col>
              <el-col :span="4">
                <el-button style="margin-left: 10px" size="small" type="warning" icon="el-icon-download"
                  @click="downloadFn('new_pcxy', '高速公路路产赔（补）偿协议')">下载文书</el-button>
              </el-col>
            </el-row>

            <div class="doc-com">
              <pcxyCom :data="{ ...ruleForm1.pcxy, baseData: ruleForm1.baseData }"></pcxyCom>
            </div>

          </div>

        </el-tab-pane>
        <el-tab-pane name='new_pjfyj'>
          <div slot="label" class="div">
            <p class="p">8</p>
            <p class="label-text">高速公路路产赔（补）偿缴费票据复印件</p><i class="el-icon-caret-right"></i>
          </div>
          <div class="box">


            <el-row>
              <el-col :span="6">
                <div class="second-title"><span>高速公路路产赔（补）偿缴费票据复印件</span></div>
              </el-col>
              <el-col :span="4">
                <el-button style="margin-left: 10px" size="small" type="warning" icon="el-icon-download"
                  @click="downloadFn('new_pjfyj', '高速公路路产赔（补）偿缴费票据复印件')">下载文书</el-button>
              </el-col>
            </el-row>

            <div class="doc-com">
              <pjfyjCom :data="ruleForm1.pjfyj"></pjfyjCom>
            </div>


          </div>
        </el-tab-pane>
      </el-tabs>

      <el-tabs v-if="!loading" v-model="activeIndex" tab-position="left" style="padding:10px">
        <!-- v-if="detailInfo.isEscape == 0" -->
        <el-tab-pane  :name='t.code' v-for="(t,index) in docList" :key="t.code">
          <div slot="label" class="div">
            <p class="p">{{index+1}}</p>
            <p class="label-text">{{ t.label }}</p> <i class="el-icon-caret-right"></i>
          </div>
          <div class="box">
            <el-row>
              <el-col :span="6">
                <div class="second-title"><span>{{ t.label }}</span></div>
              </el-col>
              <el-col :span="6">
                <el-button style="margin-left: 10px" size="small" type="warning" icon="el-icon-download"
                  @click="downloadFn(t.code,t.label)">下载文书</el-button>

              </el-col>


              <el-col :span="12" style="display: flex;justify-content: end;">
                <el-button v-print="print" style="margin-left: 10px" size="small" type="warning" icon="el-icon-printer"
                  @click="printTitle = t.label">打印文书</el-button>
              </el-col>
            </el-row>


            <div id="print">
              <!-- 去掉前面的new_ -->
              <component :is="t.comp" :data="{ ...ruleForm1[t.code.replace('new_','')], baseData: ruleForm1.baseData }"></component>
            </div>

          </div>
        </el-tab-pane>
      </el-tabs>



    </el-form>

  </div>
</template>

<script>
import { getAllDocData } from '@/api/roadProducts/tReportClaimInfo'
import moment from 'moment/moment'
import axios from 'axios'
import { getToken } from '@/utils/auth'
import { getDetails } from "@/api/compensation/anaysis";
import kybgCom from './components/newDocumentsList/kybgCom.vue'
import kcpmtCom from './components/newDocumentsList/kcpmtCom.vue'
import sjspbCom from './components/newDocumentsList/sjspbCom.vue'
import tzsCom from './components/newDocumentsList/tzsCom.vue'
import zfyjCom from './components/newDocumentsList/zfyjCom.vue'
import hzCom from './components/newDocumentsList/hzCom.vue'
import jabgCom from './components/newDocumentsList/jabgCom.vue'
import tzsCgCom from './components/newDocumentsList/tzsCgCom.vue'
import zpCom from './components/newDocumentsList/zpCom.vue'
import pjfyjCom from './components/newDocumentsList/pjfyjCom.vue'
import pcxyCom from './components/newDocumentsList/pcxyCom.vue'
import hftzdCom from './components/newDocumentsList/hftzdCom.vue'
import hfysdCom from './components/newDocumentsList/hfysdCom.vue'
import hfsqsCom from './components/newDocumentsList/hfsqsCom.vue'
import tyjlCom from './components/newDocumentsList/tyjlCom.vue'
import sqjgCom from './components/newDocumentsList/sqjgCom.vue'
import gzsCom from './components/newDocumentsList/gzsCom.vue'


export default {
  components: { pcxyCom, pjfyjCom, zpCom, kybgCom, kcpmtCom, sjspbCom, tzsCom, zfyjCom, hzCom, jabgCom, tzsCgCom, hftzdCom, hfysdCom, hfsqsCom, tyjlCom,sqjgCom,gzsCom},
  data() {
    return {
      detailInfo: {},
      // 打印的标题
      printTitle: '',
      // 打印的id
      currentId: '',
      print: {
        id: 'print',
        popTitle: this.printTitle || '', // 打印配置页上方标题
        extraHead: "", //最上方的头部文字，附加在head标签上的额外标签,使用逗号分隔
        preview: "", // 是否启动预览模式，默认是false（开启预览模式，可以先预览后打印）
        previewTitle: "", // 打印预览的标题（开启预览模式后出现）,
        previewPrintBtnLabel: "", // 打印预览的标题的下方按钮文本，点击可进入打印（开启预览模式后出现）
        zIndex: "", // 预览的窗口的z-index，默认是 20002（此值要高一些，这涉及到预览模式是否显示在最上面）
        previewBeforeOpenCallback() { }, //预览窗口打开之前的callback（开启预览模式调用）
        previewOpenCallback() { }, // 预览窗口打开之后的callback（开启预览模式调用）
        beforeOpenCallback() { }, // 开启打印前的回调事件
        openCallback() { }, // 调用打印之后的回调事件
        closeCallback() { }, //关闭打印的回调事件（无法确定点击的是确认还是取消）
        url: "",
        standard: "",
        extraCss: "",
        clickMounted(vue) {
          vue.print.popTitle = vue.printTitle; // 动态设置页眉
          // console.log(vue.currentId);

          // vue.print.id = vue.currentId;
        },
      },
      loading: true,
      imgPath: '',
      // tab切换的绑定值
      activeIndex: 'new_kyjl',
      ruleForm1: {
        businessId: this.$route.query.id,
        status: '',
        handler: '',
        claimType: '',
        date: moment(new Date()).format('YYYY-MM-DD'),
        time: moment(new Date()).format('YYYY-MM-DD HH:mm'),
        claimAmount: 0,
        receivedAmount: '',
        unreceivedAmount: '',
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
          xczp: [],
          pjfyj: [],
          hz: [],
          jabg: [],
          qd: []
        },
        // 公路赔偿事件立案审核表
        sjspb: {
          caseDesc: '',
          caseNumber: '',
          caseSource: '',
          saDate: '',
          inners: [{
            dsr: {
              name: '',
              gender: '',
              age: '',
              idNumber: '',
              address: '',
              phone: ''
            },
            dlr: {
              name: '',
              address: '',
              phone: ''
            },
            frmc: '',
            fddbr: '',
            dz: '',
            lxdh: '',
            record: ''
          }]
        },
        // 公路配补偿事件现场勘验报告
        kyjl: {
          caseDesc: '',
          count: '',
          faAddress: '',
          faTime: '',
          baUnit: '',
          baPerson: '',
          baTime: '',
          ddTime: '',
          bhPersonList: [
            {
              name: '',
              address: '',
              occupation: ''
            }
          ],
          changeRecord: '',
          record: '',
          kyPersonList: [
            {
              name: '',
              occupation: '',
              divideWork: ''
            }
          ],
          kyStartTime: '',
          kyEndTime: '',
          jzPersonList: [
            {
              name: '',
              gender: '',
              age: '',
              occupation: ''
            }
          ],
          dsrList: [{
            carPlate: '',
            carModel: '',
            name: '',
            gender: '',
            age: '',
            address: '',
            occupation: '',
            lossesInfoList: [{
              name: '',
              unitPrice: '',
              count: '',
              subtotal: ''
            }]
          }],
          remake: ''
        },
        // 现场勘察平面图
        kcpmt: {
          kcpmt: {
            id: null,
            path: null
          },
          record: '',
          unit: '',
          kcr: '',
          bkcr: '',
          date: '',
          location: '',
          car: '',
          dsr: ''
        },
        // 公路赔（补）偿事件勘验检查笔录
        kyjcbl: {
          caseNumber: '',
          caseDesc: '',
          kyStartTime: '',
          kyEndTime: '',
          weather: '',
          address: '',
          kcrList: [
            {
              name: '',
              occupation: ''
            }
          ],
          dsrList: [
            {
              name: '',
              occupation: ''
            }
          ],
          jlr: {
            name: '',
            occupation: ''
          },
          byrqName: '',
          byqrOccupation: '',
          record: ''
        },
        // 事情经过
        sqjg: {
          inners: [
            {
              record: '',
              ext1: '',
              ext2: ''
            }
          ]
        },
        //   公路赔偿事件询问笔录
        xwbl: {
          caseNumber: '',
          date: '',
          dd: '',
          xwr: '',
          jlr: '',
          inners: [{
            relation: '',
            yb: '',
            person: {
              name: '',
              gender: '',
              age: '',
              address: '',
              phone: '',
              occupation: ''
            }
          }]
        },
        //   公路赔偿事件调查报告
        dcbg: {
          caseNumber: '',
          caseDesc: '',
          inners: [{
            record: '',
            remark: '',
            dbr: '',
            dsr: {
              name: '',
              address: '',
              occupation: '',
              carModel: '',
              carPlate: '',
              carAddress: ''
            }
          }],
          dcrList: [{
            name: '',
            idNumber: ''
          }]

        },
        // 公路赔偿通知书
        tzs: {
          caseNumber: '',
          address: '',
          date: '',
          ext1: '',
          zxr: '',
          remake: '',
          inners: [{
            record: '',
            dsr: {
              name: '',
              address: '',
              dlr: {
                name: ''
              },
              carModel: '',
              carPlate: '',
              occupation: '',
              carAddress: ''
            }
          }
          ]
        },
        //  公路赔（补）偿票据复印件
        pjfyj: {
          inners: [
            {
              carPlate: '',
              images: []
            }
          ]
        },
        // 行驶证、驾驶证及身份证复印件
        zfyj: {
          inners: [
            {
              dsr: {
                name: ''
              },
              xszList: [],
              jszList: [],
              sfzList: []
            }
          ]

        },
        //   公路赔偿事件结案报告
        jabg: {
          caseNumber: '',
          caseDesc: '',
          pcjd: '',
          zxqk: '',
          cbrList: [
            {
              name: '',
              idNumber: ''
            }
          ]
        },
        //公路赔偿事件管理文书送达回证
        hz: {
          caseNumber: '',
          caseDesc: '',
          sdUnit: '',
          sdAddress: '',
          inners: [
            {
              wsmc: '',
              sdr: '',
              sdrq: '',
              ssdr: '',
              remake: ''
            }
          ]
        },
        //   照片
        xczp: {
          date: '',
          zh: '',
          syr: '',
          inners: [
            {
              ch: '',
              images: []
            }
          ]
        },
        // 高速公路路产赔偿协议
        pcxy: {
          caseNumber: '',
          companyDesc: '',
          dd: '',
          zd: '',
          tzsNumber: '',
          roadDirection: '',
          handlingUnit: '',
          pcbh: '',
          inners: [{
            car: '',
            record: '',
            lossRecord: '',
            amount: '',
            chineseAmount: ''
          }]
        }
      },
    }
  },

  mounted() {
    this.imgPath = process.env.VUE_APP_BASE_API
    this.getData()

    this.activeIndex = this.$route.query.code || this.activeIndex

      console.log(this.$route.query.docList);
      
  },

  computed: {
    docList(){
      return this.$route.query.docList
    }
  },

  methods: {
    async getData() {
      getAllDocData(this.$route.query.id).then(
        res => {
          this.ruleForm1 = res.data


          for (const key in this.ruleForm1) {
            if (!this.ruleForm1[key]) {
              this.ruleForm1[key] = {}
            }
          }
          // console.log(this.ruleForm1);

          // 数据处理
          if (!this.ruleForm1.kyjl.bhPersonList) {
            this.ruleForm1.kyjl.bhPersonList = [
              {
                name: '',
                address: '',
                occupation: ''
              }]
          }
          if (!this.ruleForm1.kyjl.kyPersonList) {
            this.ruleForm1.kyjl.kyPersonList = [
              {
                name: '',
                occupation: '',
                divideWork: ''
              }
            ]
          }
          if (!this.ruleForm1.kyjl.jzPersonList) {
            this.ruleForm1.kyjl.jzPersonList = [
              {
                name: '',
                gender: '',
                age: '',
                occupation: ''
              }
            ]
          }
          if (!this.ruleForm1.kyjl.dsrList) {
            this.ruleForm1.kyjl.dsrList = [{
              carPlate: '',
              carModel: '',
              name: '',
              gender: '',
              age: '',
              address: '',
              occupation: '',
              lossesInfoList: [{
                name: '',
                unitPrice: '',
                count: '',
                subtotal: ''
              }]
            }]
          }
          // 平面图数据处理
          // if (!this.ruleForm1.kcpmt.kcpmt) {
          //   this.ruleForm1.kcpmt.kcpmt = {
          //     id: '',
          //     path: ''
          //   }
          // }
          // 公路赔偿事件勘察验查笔录数据处理
          // if (!this.ruleForm1.kyjcbl.kcrList || this.ruleForm1.kyjcbl.kcrList.length == 0) {
          //   this.ruleForm1.kyjcbl.kcrList = [
          //     {
          //       name: '',
          //       occupation: ''
          //     }
          //   ]
          // }
          // if (!this.ruleForm1.kyjcbl.dsrList || this.ruleForm1.kyjcbl.dsrList.length == 0) {
          //   this.ruleForm1.kyjcbl.dsrList = [
          //     {
          //       name: '',
          //       occupation: ''
          //     }
          //   ]
          // }
          // if (!this.ruleForm1.kyjcbl.jlr) {
          //   this.ruleForm1.kyjcbl.jlr = {
          //     name: '',
          //     occupation: ''
          //   }
          // }
          // 行驶证、驾驶证及身份证复印件数据处理
          if (!this.ruleForm1.zfyj.inners || this.ruleForm1.zfyj.inners.length == 0) {
            this.ruleForm1.zfyj.inners = [
              {
                dsr: {
                  name: ''
                },
                xszList: [],
                jszList: [],
                sfzList: []
              }
            ]
          }
          if (!this.ruleForm1.zfyj.inners[0].xszList) this.ruleForm1.zfyj.inners[0].xszList = []
          if (!this.ruleForm1.zfyj.inners[0].jszList) this.ruleForm1.zfyj.inners[0].jszList = []
          if (!this.ruleForm1.zfyj.inners[0].sfzList) this.ruleForm1.zfyj.inners[0].sfzList = []
          this.ruleForm1.zfyj.inners.map((item) => {
            if (!item.dsr)
              item.dsr = {
                name: ''
              }
          })
          // 照片数据处理
          if (!this.ruleForm1.xczp.inners || this.ruleForm1.xczp.inners.length == 0) {
            this.ruleForm1.xczp.inners = [
              {
                ch: '',
                images: []
              }
            ]
          }
          if (!this.ruleForm1.xczp.inners[0].images) {
            this.ruleForm1.xczp.inners[0].images = []
          }
          //公路赔偿事件询问笔录数据处理
          // if (!this.ruleForm1.xwbl.inners || this.ruleForm1.xwbl.inners?.length == 0) {
          //   this.ruleForm1.xwbl.inners = [{
          //     relation: '',
          //     yb: '',
          //     person: {
          //       name: '',
          //       gender: '',
          //       age: '',
          //       address: '',
          //       phone: '',
          //       occupation: ''
          //     }
          //   }]
          // }
          // if (!this.ruleForm1.xwbl.inners[0].person || this.ruleForm1.xwbl.inners[0].person == {}) {
          //   this.ruleForm1.xwbl.inners[0].person = {
          //     name: '',
          //     gender: '',
          //     age: '',
          //     address: '',
          //     phone: '',
          //     occupation: ''
          //   }
          // }
          // 公路赔偿事件调查报告数据处理
          // if (!this.ruleForm1.dcbg.inners || this.ruleForm1.dcbg.inners.length == 0) {
          //   this.ruleForm1.dcbg.inners = [{
          //     record: '',
          //     remark: '',
          //     dbr: '',
          //     dsr: {
          //       name: '',
          //       address: '',
          //       occupation: '',
          //       carModel: '',
          //       carPlate: '',
          //       carAddress: ''
          //     }
          //   }]
          // }
          // if (!this.ruleForm1.dcbg.dcrList || this.ruleForm1.dcbg.dcrList.length == 0) {
          //   this.ruleForm1.dcbg.dcrList = [{
          //     name: '',
          //     idNumber: ''
          //   }]
          // }
          // if (!this.ruleForm1.dcbg.inners[0].dsr || this.ruleForm1.dcbg.inners[0].dsr == {}) {
          //   this.ruleForm1.dcbg.inners[0].dsr = {
          //     name: '',
          //     address: '',
          //     occupation: '',
          //     carModel: '',
          //     carPlate: '',
          //     carAddress: ''
          //   }
          // }
          // 公路赔偿通知书数据处理
          if (!this.ruleForm1.tzs) this.ruleForm1.tzs = {
            caseNumber: '',
            address: '',
            date: '',
            ext1: '',
            zxr: '',
            remake: '',
            inners: [{
              record: '',
              dsr: {
                name: '',
                address: '',
                dlr: {
                  name: ''
                },
                carModel: '',
                carPlate: '',
                occupation: '',
                carAddress: ''
              }
            }
            ]
          }
          if (!this.ruleForm1.tzs.inners || this.ruleForm1.tzs.inners.length == 0) {
            this.ruleForm1.tzs.inners = [{
              record: '',
              dsr: {
                name: '',
                address: '',
                dlr: {
                  name: ''
                },
                carModel: '',
                carPlate: '',
                occupation: '',
                carAddress: ''
              }
            }
            ]
          }
          this.ruleForm1.tzs.inners = this.ruleForm1.tzs.inners.map((item) => {
            if (!item.dsr || item.dsr == {}) {
              item.dsr = {
                name: '',
                address: '',
                dlr: {
                  name: ''
                },
                carModel: '',
                carPlate: '',
                occupation: '',
                carAddress: ''
              }
            }
            if (!item.dsr.dlr || item.dsr.dlr == {}) {
              item.dsr.dlr = {
                name: ''
              }
            }
            return item
          })
          // // 公路赔偿事件管理文书送达回证数据处理
          // if (!this.ruleForm1.hz.inners || this.ruleForm1.hz.inners.length == 0) {
          //   this.ruleForm1.hz.inners = [
          //     {
          //       wsmc: '',
          //       sdr: '',
          //       sdrq: '',
          //       ssdr: '',
          //       remake: ''
          //     }
          //   ]
          // }
          // // 公路赔偿事件结案报告数据处理
          // if (!this.ruleForm1.jabg.cbrList || this.ruleForm1.jabg.cbrList.length == 0) {
          //   this.ruleForm1.jabg.cbrList = [
          //     {
          //       name: '',
          //       idNumber: ''
          //     }
          //   ]
          // }
          // 高速公路路产赔偿协议数据处理
          if (!this.ruleForm1.pcxy.inners || this.ruleForm1.pcxy.inners.length == 0) {
            this.ruleForm1.pcxy.inners = [{
              car: '',
              record: '',
              lossRecord: '',
              amount: '',
              chineseAmount: ''
            }]
          }
          // 公路赔（补）偿票据复印件数据处理
          if (!this.ruleForm1.pjfyj.inners || this.ruleForm1.pjfyj.inners.length == 0) {
            this.ruleForm1.pjfyj.inners = [
              {
                carPlate: '',
                images: []
              }
            ]
          }


          if (!this.ruleForm1.pjfyj.inners[0].images) this.ruleForm1.pjfyj.inners[0].images = []
          this.loading = false
        }
      )
      const res = await getDetails(this.$route.query.id)
      this.detailInfo = res.data
    },

    // 下载 封面、首页、目录
    downloadZip() {
      this.download(`roadProducts/roadDoc/downloadZip/${this.$route.query.id}`, {}, `封面、首页、目录.zip`)
    },
    downloadFn(item, name) {
      // console.log(item, name);
      axios({
        method: 'get',
        headers: { Authorization: 'Bearer ' + getToken() },
        url: process.env.VUE_APP_BASE_API + `/roadProducts/roadDoc/downloadDoc/${this.$route.query.id}/${item}`,
      }).then(
        res => {
          console.log(res);
          let arr = []
          if (res.headers['download-filename']) {
            arr = res.headers['download-filename'].split('.')[1]

          } else if (res.headers['content-disposition']) {
            arr = res.headers['content-disposition'].split('.')[1]

          } else {
            return
          }
          // let arr = res.headers['download-filename'].split('.')[1] 
          this.downloadGet(res.request.responseURL, name + '.' + arr)
        }
      )
    }

  }
}
</script>
<style lang="scss" scoped>
@media print {
  #print {
    width: 210mm;
    /* A4 纸张宽度 */
    height: 299mm;
    /* A4 纸张高度 */
    margin: 0 auto;
    transform: scale(1) translateX(7%);

    flex-wrap: wrap;

    .no-print {
      display: none;
    }

    @page {
      size: auto A4 landscape;
      /* auto is the initial value */
      margin: 3mm;
      /* this affects the margin in the printer settings */
    }
  }
}

.form {
  margin-top: 19px;
  background: #FFFFFF;
  box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
  border-radius: 4px;

  ::v-deep .is-active {
    background-image: linear-gradient(to right, #FDEAE3, #FFFFFF);
    color: #FF2A00;

    .div {
      .p {
        background: #FF2A00;
        color: #FFFFFF;
      }

      i {
        visibility: visible;
      }
    }
  }

  ::v-deep .el-tabs__nav-wrap {
    background-color: #F8F8F9;
    width: 375px;
  }

  ::v-deep .el-tabs__active-bar {
    display: none;
  }

  ::v-deep .el-tabs__item {
    height: 62px;
  }

  .div {
    position: relative;
    display: flex;
    justify-content: flex-start;
    text-align: center;
    align-items: center;
    line-height: 62px;

    .label-text {
      max-width: 98%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .p {
      margin: 0;
      width: 22px;
      height: 22px;
      background: #E2E2E2;
      border-radius: 50%;
      color: #333333;
      line-height: 22px;
      margin-right: 22px;
    }

    i {
      visibility: hidden;
      margin-left: 8px;
    }
  }

  .box {
    padding: 0 29px;
    z-index: 1;
  }
}

.title {
  font-size: 14px;
  font-weight: bold;
  margin-bottom: 20px;
  min-width: 108px;
  max-width: 150px;
  height: 32px;
  background: #FDEAE3;
  border-radius: 4px;
  border-bottom-right-radius: 30px;
  text-align: center;
  line-height: 32px;
  padding-right: 20px;
  position: relative;

  &::before {
    display: block;
    content: '';
    width: 3px;
    height: 14px;
    background: #FF7800;
    border-radius: 1px;
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
  }
}

.second-title {
  max-width: 275px;
  height: 35px;
  background: linear-gradient(-90deg, #FFC82C, #FF6638);
  border-radius: 0 20px 0 20px;
  text-align: center;
  line-height: 35px;
  margin-bottom: 23px;

  span {
    font-size: 14px;
    font-family: Microsoft YaHei;
    font-weight: 400;
    color: #FFFFFF;
    line-height: 18px;
  }
}

.third-title {
  height: 14px;
  font-size: 14px;
  font-family: Microsoft YaHei;
  font-weight: 400;
  color: #0083FE;
  display: flex;
  margin: 20px 0;
  align-items: center;

  //justify-content: center;
  p {
    margin-right: 8px;
    width: 17px;
    height: 17px;
    border: 1px solid #0084FF;
    border-radius: 50%;
  }
}

.spanName {
  text-align: right;
  vertical-align: middle;
  float: left;
  font-size: 14px;
  color: #606266;
  line-height: 40px;
  padding: 0 12px 0 0;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  font-weight: 700;
}

::v-deep .el-input {
  width: 280px !important;
}

::v-deep .el-textarea {
  width: 280px !important;
}

::v-deep .el-input .el-input__inner {
  width: 100%;
}

.change-label-calss ::v-deep .el-form-item__label {
  line-height: 20px;
}
</style>
