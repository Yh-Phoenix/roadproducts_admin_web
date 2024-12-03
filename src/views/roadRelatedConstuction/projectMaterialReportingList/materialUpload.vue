<!-- 材料上传详情 -->
<template>
  <div class="app-container">
    <div class="com_details">
      <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="182px" class="demo-ruleForm">

        <div class="header">
          <div style="color: #ffae00;">
            <p>!</p>
            注意：全部材料必须上传，费用全部必填，否则审核可能不通过。
          </div>
        </div>

        <div class="base_details" style="padding-bottom: 20px;">
          <div class="title">基础信息</div>
          <div class="container">

            <div class="top_item">
              <div class="type_btn">
                {{ detailInfo.typeDesc }}
              </div>
              <div style="margin: 0 10px;font-weight: bold;">
                项目编号：{{ detailInfo.businessId }}
              </div>
              <el-tag :color="statusColorArr[detailInfo.status]" style="border: none;border-radius: 999px;"
                effect="dark">{{
        detailInfo.statusDesc
      }}</el-tag>
            </div>

            <el-row style="padding: 15px 0;border-bottom: 1px solid #ccc;">
              <el-col :span="4">
                单位名称：{{ detailInfo.companyName }}
              </el-col>
              <el-col :span="1">
                |
              </el-col>
              <el-col :span="4">
                监管中队：{{ detailInfo.regulatoryDeptName }}
              </el-col>
            </el-row>

            <el-row style="margin-top: 10px;">
              项目名称：{{ detailInfo.projectName }}
            </el-row>

            <el-row style="margin-top: 10px;">
              <el-col :span="8">
                建设单位：{{ detailInfo.buildOrgName }}
              </el-col>
              <el-col :span="8">
                施工单位：{{ detailInfo.constructOrgName }}
              </el-col>
              <el-col :span="8">
                施工日期单位：{{ detailInfo.constructStartTime }} ~ {{ detailInfo.constructEndTime }}
              </el-col>
            </el-row>

            <el-row style="margin-top: 10px;">
              施工地点：{{ detailInfo.place }}
            </el-row>


          </div>


        </div>



        <!-- 待完善(评审阶段才填报) -->
        <div class="money" v-if="ruleForm.status == 1 && ruleForm.phaseType == 2">
          <div class="title">费用明细(万元)</div>
          <div class="money-container">
            <el-col :span="5" style="margin-right: 25px;">
              <el-form-item label="涉路施工协调服务费" prop="servicesAmount">
                <el-input placeholder="请输入" class="el_input_text" v-model="ruleForm.servicesAmount"></el-input>
              </el-form-item>
            </el-col>

            <el-col :span="5" style="margin-right: 25px;">
              <el-form-item label="路产补偿费" prop="compAmount">
                <el-input placeholder="请输入" class="el_input_text" v-model="ruleForm.compAmount"></el-input>
              </el-form-item>
            </el-col>

            <el-col :span="5" style="margin-right: 25px;">

              <el-form-item label="公路资源占(利)用补偿费" prop="occupyCompAmount">
                <el-input placeholder="请输入" class="el_input_text" v-model="ruleForm.occupyCompAmount"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="5" style="margin-right: 25px;">

              <el-form-item label="通行费损失补偿" prop="lossCompAmount">
                <el-input placeholder="请输入" class="el_input_text" v-model="ruleForm.lossCompAmount"></el-input>
              </el-form-item>
            </el-col>
          </div>

        </div>

        <div class="base">
          <div class="title">材料上传</div>
          <div class="tab_list">
            <div :class="{ 'active_tab': currentStatus >= t.phaseType }" class="tab" v-for="t in tabList" :key="t.id">
              {{ t.label }}
            </div>
          </div>


          <!-- 待完善(立项阶段才填报) -->
          <el-row style="padding: 15px 25px;">
            <vxe-grid stripe border resizable auto-resize max-height="730" :columns="columns" :data="currentDoc">
              <!-- <template #operation="{ row }">
                <div
                  style="text-align: center; height: 30px;display: flex;justify-content: center;align-items: center;">
                  <upload :ref="`${row.key}_ref`" :keyId="row.key" :objParams="{ replaceBtn: true, hideList: true }"
                    :atmLimit="999" :filesList="fileKey.doc[row.key]" @returnRes="_returnRes"
                    @returnResDel="_returnResDel">
                    <el-button type="text">上传</el-button>
                  </upload>
                </div>

              </template> -->

              <template #materialName="{ row }">
                <i v-if="ruleForm.doc[row.key].fileLoading" class="el-icon-loading"></i>
                <p style="display: flex;align-items: center;justify-content: center;"
                  v-for="(item, index) in ruleForm.doc[row.key]" :key="item.attachId">
                  <span style="color: #2F7EF5;" v-if="ruleForm.doc[row.key].length > 1">{{ index + 1 }}.</span>
                  <span style="color: #2F7EF5;cursor: pointer;" @click="documentPreview(item)"> {{ item.name }}</span>
                  
                  
                  <svg @click="downloadFn(item)" style="margin: 0 3px 0 20px;cursor: pointer;" t="1712814249787"
                    class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="1857"
                    width="20" height="20">
                    <path
                      d="M800.287827 554.675195l0 182.162702L231.285229 736.837897 231.285229 554.675195l-45.028983 0 0 197.513492c0 15.760144 13.713372 29.678193 29.268839 29.678193l602.569658 0c15.555467 0 27.222067-13.918049 27.222067-29.678193L845.31681 554.675195 800.287827 554.675195z"
                      p-id="1858" fill="#888"></path>
                    <path
                      d="M498.593644 692.11593c4.40056 4.40056 10.131521 6.54967 15.964821 6.54967 5.321607 0 10.643214-1.944433 14.941435-5.730961 1.330402-0.818709 2.456126-1.842095 3.581851-2.967819l144.706776-144.706776c8.801119-8.801119 8.801119-23.026184 0-31.827304-8.801119-8.801119-23.537877-8.801119-32.338997 0L536.254247 622.11633 536.254247 283.477913c0-12.485309-10.029182-22.514491-22.514491-22.514491s-22.514491 10.029182-22.514491 22.514491l0 338.638417L385.10014 515.479512c-8.801119-8.801119-22.821507-8.801119-31.622626 0-8.801119 8.801119-8.698781 23.026184 0.102339 31.827304L498.593644 692.11593z"
                      p-id="1859" fill="#888"></path>
                  </svg>

                  <svg @click="_returnResDel(item, row.key)" style="cursor: pointer;" t="1712814361650" class="icon"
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

              <template #operation="{ row }">
                <div
                  style="text-align: center; height: 30px;display: flex;justify-content: center;align-items: center;">
                  <upload :ref="`${row.key}_ref`" :keyId="row.key"
                    :objParams="{ replaceBtn: true, hideList: true, rId: `${$route.query.id}_${row.key}`, atmAcceptsList: ['pdf', 'PDF', 'jpg', 'JPG', 'jpeg', 'JPEG', 'png', 'PNG'] }"
                    :atmLimit="999" :filesList="fileKey.doc[row.key]" @returnRes="_returnRes"
                    @returnResDel="_returnResDel">
                    <el-button type="text" @click="filesUp(row.key)">上传</el-button>
                  </upload>
                </div>

              </template>

            </vxe-grid>

            <el-dialog v-loading="loadingFile" :title="fileName" :visible.sync="documentManageDialog" width="50vw">
              <div style="text-align: center;margin-bottom: 10px;">
                <el-button type="primary" @click="downloadFn({ id: relationId, fileName })">
                  下载
                </el-button>
                <el-button type="primary" v-if="documentFileUrl.split('.')[1] == 'pdf'" @click="pdfPrintAll">
                  打印
                </el-button>
                <el-button type="primary" v-else v-print="print">
                  打印
                </el-button>
                <el-button type="primary" icon="el-icon-arrow-left" size="mini" @click="prePage"
                  v-if="documentFileUrl.split('.')[1] == 'pdf'">上一页</el-button>
                <el-button type="primary" size="mini" @click="nextPage"
                  v-if="documentFileUrl.split('.')[1] == 'pdf'">下一页<i
                    class="el-icon-arrow-right el-icon--right"></i></el-button>
                <el-button type="primary" @click.stop="clock" class="mr10"
                  v-if="documentFileUrl.split('.')[1] == 'pdf'">
                  顺时针</el-button>
                <el-button type="primary" @click.stop="counterClock" class="mr10"
                  v-if="documentFileUrl.split('.')[1] == 'pdf'">
                  逆时针</el-button>
                <el-button type="primary" @click="zoomIn" v-if="documentFileUrl.split('.')[1] == 'pdf'">放大</el-button>
                <el-button type="primary" @click="zoomOut" v-if="documentFileUrl.split('.')[1] == 'pdf'">缩小</el-button>
                <div style="margin-top: 10px; color: #409EFF" v-if="documentFileUrl.split('.')[1] == 'pdf'">{{ pageNum
                  }} / {{ pageTotalNum }}
                </div>
              </div>
              <div :style="{ height: '70vh', overflow: 'auto' }" @scroll="handleBottomScroll"
                ref="scrollBootmContainer">
                <vue-office-docx id="print-hz" ref="wordContent"
                  v-if="['docx', 'doc'].includes(documentFileUrl.split('.')[1])" :src="documentFileUrl"
                  style="height: auto;" />
                <vue-office-excel id="print-hz" v-if="documentFileUrl.split('.')[1] == 'xlsx'" :src="documentFileUrl"
                  style="height: 100%;" />
                <pdf ref="pdf" id="print-hz" v-if="documentFileUrl.split('.')[1] == 'pdf'" :page="pageNum"
                  @num-pages="pageTotalNum = $event" :rotate="pageRotate" :src="documentFileUrl"
                  :style="{ transform: `scale(${pdfscale})` }">
                </pdf>
                <div v-if="['jpg', 'jpeg', 'png'].includes(documentFileUrl.split('.')[1])"
                  style="display: flex;justify-content: center;align-items: center;">
                  <el-image style="width: 200px; height: 200px;" :src="documentFileUrl"
                    :preview-src-list="[documentFileUrl]">
                  </el-image>
                </div>
              </div>
            </el-dialog>
          </el-row>


        </div>

        <!-- 待完善(立项阶段才填报) -->
        <div class="doc" v-if="[0, 1].includes(Number(ruleForm.status)) && ruleForm.phaseType == 1">
          <div class="title">其他附属文件上传</div>

          <div class="doc-container">
            <el-form-item label="附属文件上传" prop="name">
              <upload
                :objParams="{ replaceBtn: true, newStyleClass: true, rId: `${$route.query.id}_lx_qt`, atmAcceptsList: ['pdf', 'PDF', 'jpg', 'JPG', 'jpeg', 'JPEG', 'png', 'PNG'] }"
                :atmLimit="999" :filesList="ruleForm.attachList" @returnRes="_returnRes" @returnResDel="_returnResDel">
                <div class="attach_btn">
                  上传附件
                </div>
              </upload>
            </el-form-item>
          </div>
        </div>

        <!-- 评审阶段的其他附属文件上传 -->
        <div class="doc" v-if="[1].includes(Number(ruleForm.status)) && ruleForm.phaseType == 2">
          <div class="title">其他附属文件上传</div>

          <div class="doc-container">
            <el-form-item label="附属文件上传" prop="name">
              <upload
                :objParams="{ replaceBtn: true, newStyleClass: true, rId: `${$route.query.id}_ps_qt`, atmAcceptsList: ['pdf', 'PDF', 'jpg', 'JPG', 'jpeg', 'JPEG', 'png', 'PNG'] }"
                :atmLimit="999" :filesList="ruleForm.attachList" @returnRes="_returnRes" @returnResDel="_returnResDel">
                <div class="attach_btn">
                  上传附件
                </div>
              </upload>
            </el-form-item>
          </div>
        </div>


        <div class="btn">
          <el-button @click="goBack('ruleForm')">返回</el-button>
          <el-button type="primary" @click="submitForm('ruleForm', 0)">保存</el-button>
          <el-button v-if="isShowAuditingBtn" type="primary" @click="submitForm('ruleForm', 3)">提交审核</el-button>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script>
import {
  materialSubmit,
  getRoadInfo,
} from "@/api/roadRelatedConstuction/index.js";
const upload = () => import("@/components/upload/uploadFile");
//引入VueOfficeDocx组件
import VueOfficeDocx from '@vue-office/docx'
//引入相关样式
import '@vue-office/docx/lib/index.css'
//引入VueOfficeExcel组件
import VueOfficeExcel from '@vue-office/excel'
//引入相关样式
import '@vue-office/excel/lib/index.css'
import VueOfficePdf from '@vue-office/pdf'
import pdf from 'vue-pdf'
export default {
  components: { upload, VueOfficeDocx, VueOfficeExcel, VueOfficePdf, pdf },
  watch: {
    ruleForm: {
      handler(newVal, o) {
        if (newVal.status == 1 || newVal.status == 4) {
          // 先显示
          this.isShowAuditingBtn = true
          let keyArr = this.currentDoc
          //材料上传判断 
          keyArr.map(t => {
            if (!newVal.doc[t.key] || newVal.doc[t.key].length <= 0) {
              this.isShowAuditingBtn = false

            }
          })

        }

        // console.log(this.isShowAuditingBtn);

      },
      immediate: true,
      deep: true
    },



  },
  computed: {
    currentDoc() {
      // phaseType 1-立项阶段  2-评审阶段
      let arr = this.table.datas
      if (this.ruleForm.phaseType == 1 || this.ruleForm.status == 0) {
        arr = this.table.datas.filter(t => !t.isReview)
        return arr
      }
      if (this.ruleForm.phaseType == 2) {
        arr = this.table.datas.filter(t => t.isReview)
        return arr
      }
      console.log(arr);
      return arr
    }
  },
  data() {
    return {
      tabList: [
        {
          label: '立项阶段',
          id: 1,
          phaseType: 1,
        },
        {
          label: '评审阶段',
          id: 2,
          phaseType: 2,
        },
        {
          label: '许可上传阶段',
          id: 3,
          phaseType: 3,
        },
      ],
      currentStatus: 1,
      statusColorArr: ['#ee2626', '#1890ff', '#ffc656', '#ffc656', '#1890ff', '#ffc656', '#ffc656', '#33b388', '#ffc656', '#ffc656', '#33b388'],
      // 是否显示审核按钮
      isShowAuditingBtn: true,
      fileKey: {
        doc: {
          yjh: [],
          lxwj: [],
          sjwj: [],
          sgtfa: [],
          sgfa: [],
          yjfa: [],
          apbg: [],
          kybg: [],
          bwtr: [],
          wth: [],
          yyzz: [],
          swdjz: [],
          dmz: [],
          zzzs: [],

          sgtfa_yj: [],
          sgfa_yj: [],
          dwzg_yj: [],
          shb: [],
          xksx: [],
          cns: [],
          pbcxy: [],
          // qt: [],
        },
      },
      ruleForm: {
        servicesAmount: "",
        compAmount: "",
        occupyCompAmount: "",
        lossCompAmount: "",
        businessId: this.$route.query.id,
        status: "",
        phaseType: 1,
        doc: {
          yjh: [],
          lxwj: [],
          sjwj: [],
          sgtfa: [],
          sgfa: [],
          yjfa: [],
          apbg: [],
          kybg: [],
          bwtr: [],
          wth: [],
          yyzz: [],
          swdjz: [],
          dmz: [],
          zzzs: [],

          sgtfa_yj: [],
          sgfa_yj: [],
          dwzg_yj: [],
          shb: [],
          xksx: [],
          cns: [],
          pbcxy: [],
          // qt: [],
        },
        attachList: [],
      },
      rules: {
        servicesAmount: [
          { required: true, message: "请输入", trigger: "blur" },
        ],
        compAmount: [{ required: true, message: "请输入", trigger: "blur" }],
        occupyCompAmount: [
          { required: true, message: "请输入", trigger: "blur" },
        ],
        lossCompAmount: [
          { required: true, message: "请输入", trigger: "blur" },
        ],
      },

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
        datas: [
          // 立项阶段的材料
          {
            label: '征求意见函',
            key: 'yjh'
          },

          {
            label: '立项批复文件',
            key: 'lxwj'
          },
          {
            label: '设计批复文件',
            key: 'sjwj'
          },
          {
            label: '施工图设计或技术方案',
            key: 'sgtfa'
          },
          {
            label: '组织施工方案',
            key: 'sgfa'
          },
          {
            label: '应急方案',
            key: 'yjfa'
          },

          {
            label: '安全技术评价报告',
            key: 'apbg'
          },
          {
            label: '现场勘验报告',
            key: 'kybg'
          },
          {
            label: '被委托人身份证明',
            key: 'bwtr'
          },
          {
            label: '建设单位委托书或委托函',
            key: 'wth'
          },
          {
            label: '建设单位营业执照',
            key: 'yyzz'
          },
          {
            label: '建设单位税务登记证',
            key: 'swdjz'
          },
          {
            label: '建设单位组织机构代码证',
            key: 'dmz'
          },
          {
            label: '施工单位资质证书',
            key: 'zzzs'
          },

          // 评审阶段的材料
          {
            label: '施工图设计或技术方案专家意见',
            key: 'sgtfa_yj',
            isReview: true,
          },
          {
            label: '组织施工方案专家意见',
            key: 'sgfa_yj',
            isReview: true,
          },
          {
            label: '建设单位整改回复意见',
            key: 'dwzg_yj',
            isReview: true,

          },
          {
            label: '初步审核表',
            key: 'shb',
            isReview: true,

          },
          {
            label: '许可事项申请表',
            key: 'xksx',
            isReview: true,

          },
          {
            label: '安全承诺书',
            key: 'cns',
            isReview: true,

          },
          {
            label: '涉路施工路产赔（补）偿协议',
            key: 'pbcxy',
            isReview: true,

          },
        ],

      },

      columns: [
        { type: 'seq', width: 150, title: "材料编号", align: "center" },
        {
          title: "材料类型",
          field: "label",
          align: "center",
          width: 300,
        },
        {
          title: "材料名称",
          slots: { default: 'materialName' },
          align: "center",
        },

        {
          title: "操作",
          slots: { default: 'operation' },
          align: "center",
          width: 160,
        },
      ],

      // 文档预览窗口
      documentManageDialog: false,
      documentFileUrl: '',
      print: {
        id: 'print-hz'
      },
      pdfscale: 1,
      pageNum: 1,
      pageTotalNum: 1,
      pageRotate: 0,
      relationId: '',
      fileName: '',
      detailInfo: {},
      loadingFile: false,

    };
  },
  mounted() {
    if (this.$route.query.id) this.getEditData();
  },
  methods: {

    filesUp(key){
      this.$set(this.ruleForm.doc[key],'fileLoading',true)
    },

    getNumPages(url) {
      const scrollContainer = this.$refs.scrollContainer;
      scrollContainer && scrollContainer.scrollTo(0, 50)
      this.loadingFile = true
      let loadingTask = pdf.createLoadingTask(url);
      loadingTask.promise
        .then((pdf) => {
          this.pageTotalNum = pdf.numPages;
          // setTimeout(() => {
          //     this.loadingFile = false
          // }, 1000)

          const pagePromises = [];
          for (let i = 1; i <= this.pageTotalNum; i++) {
            pagePromises.push(pdf.getPage(i));
          }

          return Promise.all(pagePromises);

        })
        .then(() => {

          this.loadingFile = false; // 所有页面加载完成，更新状态
          console.log(`PDF加载完成，总页数: ${this.pageTotalNum}`);
        })
        .catch((err) => {
          // this.loadingFile = false;
          console.error("pdf 加载失败", err);
        });
    },
    // 下方滚动翻页
    handleBottomScroll(e) {
      if (this.documentFileUrl.split('.')[1] != 'pdf') return
      const scrollContainer = this.$refs.scrollBootmContainer;
      if (e.target.scrollTop === 0 && this.pageNum > 1) {
        this.pageNum = this.pageNum - 1
        scrollContainer.scrollTo(0, 50);
      }
      if (this.pageNum >= this.pageTotalNum) return
      const bottomOfContainer = Math.abs(e.target.scrollHeight - e.target.scrollTop - e.target.clientHeight) <= 1
      if (bottomOfContainer) {
        this.pageNum = this.pageNum + 1
        scrollContainer.scrollTo(0, 50);
      }
    },

    // 打印
    pdfPrintAll() {
      if (this.documentFileUrl.split('.')[1] == 'pdf') {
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

    // 文档在线预览
    documentPreview(data) {
      let flag = ['jpg', 'jpeg', 'png', 'pdf', 'xlsx', 'xls', 'doc', 'docx'].includes(data.fileUrl.split('.')[1].toLowerCase())
      this.pageNum = 1
      // 除去以上几种文件格式 其他的点击就下载
      if (!flag) {
        this.downloadGet(
          `/roadProducts/attach/download/${data.id || data.attachId}`,
          (data.fileName || data.name).split('.')[0] + '.' + (data.fileName || data.name).split('.')[1],

        );
        return
      }
      this.fileName = data.fileName || data.name
      this.relationId = data.id || data.attachId
      this.pdfscale = 1
      this.documentFileUrl = process.env.VUE_APP_BASE_API + data.fileUrl
      let isPdf = this.documentFileUrl.split('.')[1] == 'pdf' ? true : false
      if (isPdf) this.getNumPages(this.documentFileUrl)
      this.documentManageDialog = true
    },

    // 点击下载icon 下载文件
    downloadFn(file) {
      // console.log(this.$refs[`${row.key}_ref`].$refs[row.key]);
      this.downloadGet(`/roadProducts/attach/download/${file.id || file.attachId}`, file.fileName || file.name)

    },

    async getEditData() {
      const res = await getRoadInfo(this.$route.query.id);
      // 只做数据展示
      this.detailInfo = res.data
      this.ruleForm.compAmount = res.data.compAmount;
      this.ruleForm.lossCompAmount = res.data.lossCompAmount;
      this.ruleForm.occupyCompAmount = res.data.occupyCompAmount;
      this.ruleForm.servicesAmount = res.data.servicesAmount;
      this.ruleForm.status = res.data.status;
      this.ruleForm.phaseType = res.data.phaseType;
      this.currentStatus = res.data.phaseType

      // 立项阶段
      if (res.data.phaseType == 1) {
        res.data.attachList = res.data.lxAttachList || res.data.attachList
      } else if (res.data.phaseType == 2) {
        // 评审阶段
        res.data.attachList = res.data.psAttachList || res.data.attachList
      }

      if (res.data?.attachList?.length > 0) {
        res.data.attachList.map((t) => {
          const obj = {
            attachId: t.id,
            name: t.fileName,
            fileUrl: t.fileUrl,
            ...t
          };

          this.ruleForm.attachList.push(obj);
        });
      }
      const doc = res.data.doc;
      for (let key in doc) {
        if (doc[key] && doc[key].length >= 1) this.setFiles(doc[key], key);
      }

      // console.log(this.fileKey);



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
        obj.createTime = ig[i].createTime;

        obj.response.data.fileUrl = ig[i].fileUrl;
        obj.response.data.url = process.env.VUE_APP_BASE_API + ig[i].fileUrl;
        obj.response.data.name = ig[i].fileName;
        obj.response.data.fileName = ig[i].fileName;
        obj.response.data.id = ig[i].id;

        row.name = ig[i].fileName;
        row.attachId = ig[i].id;
        row.fileUrl = ig[i].fileUrl;
        row.id = ig[i].id;
        row.rid = ig[i].rid;
        row.fileName = ig[i].fileName;
        row.createTime = ig[i].createTime;
        row.remark = ig[i].remark;

        this.ruleForm.doc[key].push(row);
        ls.push(obj);
      }
      this.fileKey.doc[key] = ls;
    },
    submitForm(formName, type) {
      // type 0-保存 3-审核
      this.$refs[formName].validate(async (valid) => {
        if (valid) {

          // 只有审核时才需要改变状态  保存只需要传原来的状态
          // if (type == 3) {
          //   let currentStatus = type
          //   // 立项阶段状态
          //   if (this.ruleForm.status == 1) {
          //     currentStatus = 3
          //   } else if (this.ruleForm.status == 4) {
          //     // 评审阶段状态
          //     currentStatus = 6
          //   }
          //   this.ruleForm.status = currentStatus;
          // }

          let param = JSON.parse(JSON.stringify(this.ruleForm))
          param.status = 0

          if (type == 3) {
            param.status = 1
          }

          // 立项阶段
          if (param.phaseType == 1) {
            param.lxAttachList = param.attachList
          } else if (param.phaseType == 2) {
            // 评审阶段
            param.psAttachList = param.attachList
          }

          delete param.attachList


          const res = await materialSubmit(param);
          if (res.code == 200) {
            this.$message.success("提交成功！");
            this.$router.go(-1);
          }
        } else {
          return false;
        }
      });
    },
    goBack(formName) {
      this.$refs[formName].resetFields();
      this.$router.go(-1);
    },
    _returnRes(row, key) {

      const obj = {
        name: row.fileName,
        attachId: row.id,
        fileUrl: row.fileUrl,
        fileName: row.fileName,
        id: row.id,
        createTime: row.createTime,
        rid: row.rid
      };
      if (!key) {
        this.ruleForm.attachList.push(obj);
        return;
      }
      this.ruleForm.doc[key].fileLoading = true

      // console.log(key);
      // console.log(obj);
      // console.log(this.ruleForm.doc);
      this.ruleForm.doc[key] = this.ruleForm.doc[key] || []
      const list = this.ruleForm.doc[key].concat([obj]);
      this.$nextTick(() => {
        this.$set(this.ruleForm.doc, key, list);
      });
    },
    _returnResDel(items, key) {
      const obj = {
        name: items.fileName || items.name || (items.response && items.response.data && items.response.data.fileName),
        attachId: items.id || items.attachId || (items.response && items.response.data && items.response.data.id),
      };

      if (!key) {
        this.ruleForm.attachList = this.ruleForm.attachList.filter(t => t.attachId != obj.attachId);

        // const ls = this.ruleForm.attachList;
        // for (let i = 0; i < ls.length; i++) {
        //   if (ls[i].attachId == obj.attachId) {
        //     this.ruleForm.attachList.splice(i, 1);
        //     break;
        //   }
        // }
        return;
      }
      const ls = this.ruleForm.doc[key];
      this.ruleForm.doc[key] = this.ruleForm.doc[key].filter(t => (t.attachId != obj.attachId));

      // for (let i = 0; i < ls.length; i++) {
      //   if (ls[i].attachId == obj.attachId) {
      //     this.ruleForm.doc[key].splice(i, 1);
      //     break;
      //   }
      // }
    },


    // 下方滚动翻页
    handleBottomScroll(e) {
      if (this.documentFileUrl.split('.')[1] != 'pdf') return
      const scrollContainer = this.$refs.scrollBootmContainer;
      if (e.target.scrollTop === 0 && this.pageNum > 1) {
        this.pageNum = this.pageNum - 1
        scrollContainer.scrollTo(0, 50);
      }
      if (this.pageNum >= this.pageTotalNum) return
      const bottomOfContainer = Math.abs(e.target.scrollHeight - e.target.scrollTop - e.target.clientHeight) <= 1
      if (bottomOfContainer) {
        this.pageNum = this.pageNum + 1
        scrollContainer.scrollTo(0, 50);
      }
    },

    // 打印
    pdfPrintAll() {
      if (this.documentFileUrl.split('.')[1] == 'pdf') {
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

    // 文档在线预览
    documentPreview(data) {
      let flag = ['jpg', 'jpeg', 'png', 'pdf', 'xlsx', 'xls', 'doc', 'docx'].includes(data.fileUrl.split('.')[1].toLowerCase())
      this.pageNum = 1
      // 除去以上几种文件格式 其他的点击就下载
      if (!flag) {
        this.downloadGet(
          `/roadProducts/attach/download/${data.id || data.attachId}`,
          (data.fileName || data.name).split('.')[0] + '.' + (data.fileName || data.name).split('.')[1],

        );
        return
      }
      this.fileName = data.fileName || data.name
      this.relationId = data.id || data.attachId
      this.pdfscale = 1
      this.documentFileUrl = process.env.VUE_APP_BASE_API + data.fileUrl
      this.documentManageDialog = true
    },
  },
};
</script>

<style lang="scss" scoped>
::v-deep .upload-demo {
  display: flex;
  justify-content: space-between;
  align-items: center;

  .el-upload-list {
    display: flex;
    align-items: center;

    li {
      margin-top: 0;
    }
  }
}

.base_details {
  background: #FFFFFF;
  box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  margin: 25px 0;

  table {
    tr {
      td {
        text-align: center;
        padding: 3px 8px;
      }
    }
  }


  .container,
  .content {
    margin-left: 47px;
  }

  .container {
    .top_item {
      display: flex;
      align-items: center;

      .type_btn {
        padding: 2px 10px;
        background-color: #101010;
        color: #d0d187;
        font-weight: bold;
      }
    }
  }

  .span-container {
    display: flex;
    margin-bottom: 30px;
    align-items: center;

    .left {
      width: 80px;
      color: #333;
      flex-shrink: 0;
    }

    .left-title {
      width: 120px;
    }

    .left-title1 {
      width: 155px;
    }
  }

}


.header {
  height: 49px;
  background: #ffffff;
  box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  margin-bottom: 20px;

  div {
    display: flex;
    margin-left: 16px;
    font-size: 14px;
    font-family: Microsoft YaHei;
    font-weight: 400;
    color: #666666;

    p {
      margin: 0;
      width: 22px;
      height: 22px;
      background: #ffae00;
      color: #fefeff;
      border-radius: 50%;
      line-height: 22px;
      text-align: center;
      font-size: 12px;
      font-family: Arial;
      font-weight: 400;
      margin-right: 6px;
    }
  }
}

.base {
  background: #ffffff;
  box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
}

.bg-div {
  margin-left: 18px;
  margin-bottom: 12px;
  //width: 803px;
  height: 62px;
  background: #f8f8f9;
  display: flex;
  flex: 1;
  justify-content: flex-start;
  align-items: center;

  div {
    display: flex;
    text-align: center;
    //justify-content: center;
    align-items: center;
    width: 300px;

    p {
      margin: 0;
      width: 22px;
      height: 22px;
      background: #bcd8fe;
      border-radius: 50%;
      font-size: 12px;
      font-family: Arial;
      font-weight: 400;
      color: #0084ff;
      line-height: 22px;
      margin: 0 11px 0 20px;
    }
  }
}

.bg {
  margin-right: 16px;
}

.line-container {
  display: flex;
}


.el_input_text {
  position: relative;

  &::after {
    position: absolute;
    right: 7px;
    top: 0;
    content: '万元';
    z-index: 1;
  }


}

.money {
  margin: 21px 0;
  background: #ffffff;
  box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
  border-radius: 4px;

  .money-container {
    padding-left: 25px;
    display: flex;


    ::v-deep .el-form-item__content {
      margin-left: 0 !important;
    }

    ::v-deep .el-form-item__label {
      text-align: left;
    }

    ::v-deep .el-input {
      width: 70%;
    }
  }
}

.doc {
  background: #ffffff;
  box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  margin-top: 22px;

  .attach_btn {
    width: 88px;
    height: 32px;
    line-height: 2;
    color: #2F7EF5;
    border-radius: 2px 2px 2px 2px;
    border: 1px solid #2F7EF5;
  }

  .doc-container {
    padding: 15px;
  }
}

.tab_list {
  width: 50%;
  margin: 0 auto 10px;
  display: flex;
  align-items: center;
  justify-content: space-around;

  .tab {
    border-radius: 999px;
    width: 135px;
    text-align: center;
    padding: 4px 0;
    border: 1px solid #ccc;
    color: #ccc;
    position: relative;
    cursor: pointer;

    &::before {
      display: inline-block;
      content: '';
      width: 95%;
      height: 2px;
      background-color: #ccc;
      position: absolute;
      right: 0;
      top: 50%;
      transform: translate(-111%, -50%);
    }

    &:first-child {
      &::before {
        width: 0px;
      }
    }




    &.active_tab {
      color: #2a82f0;
      border-color: #2a82f0;

      &::before {
        background-color: #2a82f0;
      }
    }


  }
}

.title {
  font-size: 14px;
  font-weight: bold;
  margin-bottom: 20px;
  min-width: 108px;
  max-width: 150px;
  height: 32px;
  background: #e1f1ff;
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
    background: #349dff;
    border-radius: 1px;
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
  }


}

.btn {
  margin-top: 40px;
  text-align: center;
}
</style>
