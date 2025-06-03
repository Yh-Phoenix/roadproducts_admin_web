<!-- 法律法规 -->
<template>
  <div class="app-container">
    <div class="params">
      <el-form :inline="true" ref="ruleForm" :model="formInline">
        <el-form-item label="文档标题" prop="fileName">
          <el-input v-model="formInline.fileName" placeholder="请输入" clearable />
        </el-form-item>
        <el-form-item>

          <el-form-item label="分类" prop="attchType">
            <el-select clearable v-model="formInline.attchType" placeholder="请选择">
              <el-option v-show="item.dictValue != 3" v-for="item in typeList" :key="item.dictValue"
                :label="item.dictLabel" :value="item.dictValue">
              </el-option>
            </el-select>
          </el-form-item>

          <el-button type="primary" @click="getData">查询</el-button>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" v-hasPermi="['roadProducts:attchManager:add']"
            @click="dialogVisible = true">新增</el-button>
        </el-form-item>
      </el-form>
    </div>
    <!-- 表格数据 -->
    <div>
      <vxe-grid highlight-hover-row stripe resizable auto-resize max-height="760" border @page-change="handlePageChange"
        :loading="table.loading" :columns="columns" :data="table.datas" :pager-config="table.page">
        <!-- <template #attchType="{ row }">
          <span>{{ typeList.filter(e => e.dictValue == row.attchType).length > 0 ? typeList.filter(e => e.dictValue ==
            row.attchType)[0].dictLabel : '' }}</span>
        </template> -->
        <!-- <template #modelName="{ row }">
          {{ row.model == 'lwxc' ? '路产赔补偿' : row.modelName }}
        </template> -->

        <template #isTop="{ row }" v-if="isTop">
          <el-switch v-model="row.isTop" :active-text="row.isTop == '1' ? '是' : '否'" active-value="1" inactive-value="0"
            @change="topChange($event, row)">
          </el-switch>
        </template>


        <template #option="{ row }">
          <el-row>

            <el-col :span="8">
              <el-button v-if="['docx', 'doc', 'pdf', 'xlsx'].includes(row.fileUrl && row.fileUrl.split('.')[1])"
                type="primary" @click="handlePreview(row)">
                查看
              </el-button>
            </el-col>

            <el-col :span="8">
              <el-button type="primary" @click="handleDownLoad(row)">
                下载
              </el-button>
            </el-col>

            <el-col :span="8">
              <el-button type="primary" @click="handleDel(row.id)"
                v-hasPermi="['roadProducts:attchManager:remove']">删除</el-button>
            </el-col>

          </el-row>

        </template>
        <template #top="{ row }" v-hasPermi="['roadProducts:attchManager:add']">
          <!-- <el-switch
            v-model="row.isTop"
            on-text="是"
            off-text="否">
          </el-switch> -->
        </template>
      </vxe-grid>
    </div>
    <el-dialog title="新增" :visible.sync="dialogVisible" :close-on-click-modal="false" width="30%">
      <div>
        <el-form :model="form" ref="form" label-width="100px" :rules="rules" class="demo-ruleForm">
          <el-form-item label="分类" prop="attchType">
            <el-select v-model="form.attchType" placeholder="请选择">
              <el-option v-show="item.dictValue != 3" v-for="item in typeList" :key="item.dictValue"
                :label="item.dictLabel" :value="item.dictValue">
              </el-option>
            </el-select>
          </el-form-item>
          <!-- <el-form-item label="归属" prop="model" v-if="form.attchType == '2'">
            <el-select v-model="form.model" placeholder="请选择">
              <el-option v-for="item in modelList" :key="item.value" :label="item.label" :value="item.value">
              </el-option>
            </el-select>
          </el-form-item> -->
          <!-- <el-form-item label="模块名" prop="modelName">
            <el-select v-model="form.modelName" placeholder="请选择">
              <el-option v-for="item in attchModelNameList" :key="item.dictValue" :label="item.dictLabel"
                :value="item.dictValue">
              </el-option>
            </el-select>
          </el-form-item> -->
          <el-form-item label="文件" prop="files">
            <upload-file keyId="files" :filesList="form.files" @returnRes="_returnRes" @returnResDel="_returnResDel">
            </upload-file>
          </el-form-item>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="resetForm('form')">取 消</el-button>
        <el-button type="primary" @click="submitForm('form')">确 定</el-button>
      </span>
    </el-dialog>
    <el-dialog :title="fileName" :visible.sync="perviewFile" :width="dialogWidth" :show-close="false" v-dialogDrag
      class="aboutDia">
      <div slot="title" class="dialog-title">
        <div class="title-text">{{ fileName || '' }}</div>
        <div class="title_icon">
          <svg t="1747898183406" class="icon" @click="lessenDialog(false)" style="cursor: pointer;"
            viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="3641" width="24" height="24">
            <path
              d="M319.978667 304.622933V173.085867c-0.085333-23.633067 6.0672-43.204267 29.678933-43.2896h0.196267c23.748267 0.029867 34.082133 19.626667 34.146133 43.392v170.624a41.7536 41.7536 0 0 1-41.9584 41.984H171.003733c-23.739733-0.029867-42.973867-10.752-43.003733-34.5088-0.029867-23.633067 19.089067-29.568 42.7008-29.597867H302.912a17.066667 17.066667 0 0 0 17.066667-17.066667z m0 418.346667a17.066667 17.066667 0 0 0-17.066667-17.066667H170.7008c-23.611733-0.0256-42.730667-5.960533-42.7008-29.5936 0.029867-23.761067 19.264-34.478933 43.003733-34.513066H342.208a41.7536 41.7536 0 0 1 41.792 41.984v170.628266c-0.064 23.765333-10.397867 43.362133-34.146133 43.392h-0.196267c-23.611733-0.085333-29.76-19.6608-29.678933-43.2896v-131.541333z m384.042666-418.346667a17.066667 17.066667 0 0 0 17.066667 17.066667H853.2992c23.611733 0.029867 42.730667 5.9648 42.7008 29.597867-0.029867 23.7568-19.264 34.478933-43.003733 34.5088H681.792a41.7536 41.7536 0 0 1-41.792-41.984v-170.624c0.064-23.765333 10.397867-43.362133 34.146133-43.392h0.196267c23.611733 0.085333 29.76 19.656533 29.678933 43.2896v131.541333z m0 418.346667v131.541333c0.085333 23.6288-6.0672 43.204267-29.678933 43.285334h-0.196267c-23.748267-0.0256-34.082133-19.618133-34.146133-43.387734v-170.624a41.7536 41.7536 0 0 1 41.9584-41.984h171.037867c23.739733 0.029867 42.973867 10.752 43.003733 34.5088 0.029867 23.633067-19.089067 29.568-42.7008 29.597867H721.088a17.066667 17.066667 0 0 0-17.066667 17.066667z"
              fill="#fff" p-id="3642"></path>
          </svg>
          <svg t="1747898210111" @click="closeDialog(false)" style="cursor: pointer;" class="icon"
            viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4634" width="24" height="24">
            <path
              d="M512 977.454545a462.289455 462.289455 0 0 1-329.122909-136.331636C1.442909 659.642182 1.442909 364.311273 182.877091 182.877091 270.754909 94.952727 387.630545 46.545455 512 46.545455s241.198545 48.407273 329.169455 136.331636c181.387636 181.434182 181.387636 476.765091 0 658.245818A462.568727 462.568727 0 0 1 512 977.454545z m0-861.090909a393.029818 393.029818 0 0 0-279.784727 115.898182c-154.205091 154.251636-154.205091 405.271273 0 559.522909A393.309091 393.309091 0 0 0 512 907.636364a393.309091 393.309091 0 0 0 279.784727-115.851637c154.205091-154.251636 154.205091-405.271273 0-559.522909A393.076364 393.076364 0 0 0 512 116.363636z m176.872727 572.509091a34.909091 34.909091 0 0 0 0-49.384727l-304.407272-304.407273A34.909091 34.909091 0 1 0 335.080727 384.465455l304.407273 304.407272a34.816 34.816 0 0 0 49.384727 0z m-304.407272 0l304.407272-304.407272a34.909091 34.909091 0 1 0-49.384727-49.384728l-304.407273 304.407273A34.909091 34.909091 0 1 0 384.465455 688.872727z"
              fill="#fff" p-id="4635"></path>
          </svg>
        </div>
      </div>
      <div v-loading="loadingFile" style="height: 100%;">
        <div v-if="perviewFile" style="text-align: center;margin-bottom: 10px;">
          <el-button type="primary" @click="handleDownLoad({ relationId, fileName })"
            v-if="fileUrl.split('.')[1] != 'pdf'">
            下载
          </el-button>
          <!-- <el-button type="primary" v-if="fileUrl.split('.')[1] == 'pdf'" @click="pdfPrintAll">
            打印
          </el-button> -->
          <el-button type="primary" v-if="fileUrl.split('.')[1] != 'pdf'" v-print="print">
            打印
          </el-button>
          <!-- <el-button type="primary" icon="el-icon-arrow-left" size="mini" @click="prePage"
            v-if="fileUrl.split('.')[1] == 'pdf'">上一页</el-button>
          <el-button type="primary" size="mini" @click="nextPage" v-if="fileUrl.split('.')[1] == 'pdf'">下一页<i
              class="el-icon-arrow-right el-icon--right"></i></el-button> -->
          <!-- <el-button type="primary" @click.stop="clock" class="mr10" v-if="fileUrl.split('.')[1] == 'pdf'">
            顺时针</el-button>
          <el-button type="primary" @click.stop="counterClock" class="mr10" v-if="fileUrl.split('.')[1] == 'pdf'">
            逆时针</el-button>
          <el-button type="primary" @click="zoomIn" v-if="fileUrl.split('.')[1] == 'pdf'">放大</el-button>
          <el-button type="primary" @click="zoomOut" v-if="fileUrl.split('.')[1] == 'pdf'">缩小</el-button> -->
          <!-- <div style="margin-top: 10px; color: #409EFF" v-if="fileUrl.split('.')[1] == 'pdf'">{{ pageNum }} / {{
            pageTotalNum }}
          </div> -->
        </div>
        <div v-if="perviewFile" :style="{ height: '97%', overflow: 'auto' }" 
          ref="scrollContainer">
          <vue-office-docx id="print-hz" ref="wordContent" v-if="['docx', 'doc'].includes(fileUrl.split('.')[1])"
            :src="fileUrl" style="height: auto;" />
          <vue-office-excel id="print-hz" v-if="fileUrl.split('.')[1] == 'xlsx'" :src="fileUrl" style="height: 100%;" />
          <!-- <pdf ref="pdf" id="print-hz" v-if="fileUrl.split('.')[1] == 'pdf'" v-for="(i, index) in pageTotalNum"
            :page="i" :key="i" :rotate="pageRotate" :src="fileUrl" :style="{ transform: `scale(${pdfscale})` }">
          </pdf> -->
          <iframe v-if="fileUrl.split('.')[1] == 'pdf'" :src="fileUrl" style="width: 100%;height: 98%;">
          </iframe>
        </div>
      </div>

    </el-dialog>

  </div>
</template>

<script>
import { editStandardization, getStandardizationList, removeStandardization, addStandardization, downLoadDocument } from '@/api/documentManage/index.js'
import { getDictList } from '@/api/common.js'
import uploadFile from "@/components/upload/uploadFile";
//引入VueOfficeDocx组件
import VueOfficeDocx from '@vue-office/docx'
//引入相关样式
import '@vue-office/docx/lib/index.css'
//引入VueOfficeExcel组件
import VueOfficeExcel from '@vue-office/excel'
//引入相关样式
import '@vue-office/excel/lib/index.css'
import pdf from 'vue-pdf'
import { mapMutations } from 'vuex'

export default {
  components: { uploadFile, VueOfficeDocx, VueOfficeExcel, pdf },
  data() {
    return {
      dialogWidth: '50vw',
      loadingFile: false,
      // 是否显示置顶开关
      isTop: false,
      print: {
        id: 'print-hz'
      },
      pdfscale: 1,
      pageNum: 1,
      pageTotalNum: 1,
      pageRotate: 0,
      perviewFile: false,
      relationId: '',
      fileName: '',
      fileUrl: '',
      form: {
        attchType: '',
        modelName: 'bzwd',
        files: [],
        model: null
      },
      rules: {
        attchType: [
          { required: true, message: '请选择', trigger: 'change' }
        ],
        model: [
          { required: true, message: '请选择', trigger: 'change' }
        ],
        // modelName: [
        //   { required: true, message: '请选择', trigger: 'change' }
        // ],
        files: [
          { type: 'array', required: true, message: '请选择', trigger: 'change' }
        ]
      },
      dialogVisible: false,
      formInline: {
        modelName: 'bzwd',
        fileName: ''
      },
      modelList: [
        {
          label: '路产赔补偿',
          value: 'lwxc'
        },
        {
          label: '清障救援',
          value: 'qzjy'
        },
      ],
      typeList: [],
      attchModelNameList: [],
      // 表格配置
      table: {
        loading: false,
        page: {
          total: 0,
          currentPage: 1,
          pageSize: 10,
          align: 'right',
          pageSizes: [10, 20, 50],
          layouts: ['Sizes', 'PrevJump', 'PrevPage', 'Number', 'NextPage', 'NextJump', 'FullJump',
            'Total'],
          perfect: true
        },
        datas: []
      },
      columns: [
        { type: "seq", title: "序号", align: "center", width: 100 },

        {
          title: "文件名称",
          field: "fileName",
          align: "center"
        },
        {
          title: "发布人",
          field: "createBy",
          align: "center",
          width: 100
        },
        {
          title: "分类",
          field: "attchTypeName",
          align: "center",
          width: 150
        },
        // {
        //   title: "文档标题",
        //   field: "fileName",
        //   align: "left",
        //   headerAlign:"center",
        //   width:500
        // },
        // {
        //   title: "归属业务",
        //   slots: { default: 'modelName' },
        //   align: "center",
        // },
        {
          title: "发布时间",
          field: "createTime",
          align: "center"
        },
        // {
        //   title: "是否置顶",
        //   slots: { default: 'top' },
        //   align: "center"
        // },
        {
          title: "操作",
          slots: { default: 'option' },
          align: "center",
          width: '250'
        }
      ],

      modelNameList: ['lwxc', 'qzjy', 'lcpbc', 'slsg'],
    }
  },
  watch: {
    'form.files': {
      handler(news) {
        if (news.length > 0) {
          this.$refs.form.validateField('files');
        }
      },
      deep: true
    }
  },
  mounted() {
    this.getData()
    this.getTypeList()

    // console.log(this.$store.state.user);
    if (this.$store.state.user.roles.includes('admin') || this.$store.state.user.permissions.includes('add:btn')) {
      this.isTop = true
      this.columns = [
        { type: "seq", title: "序号", align: "center", width: 100 },
        {
          title: "文件名称",
          field: "fileName",
          align: "left",
          headerAlign: "center"
        },
        {
          title: "发布人",
          field: "createBy",
          align: "center",
          width: 100
        },
        {
          title: "分类",
          field: "attchTypeName",
          align: "center",
          width: 150
        },

        {
          title: "发布时间",
          field: "createTime",
          align: "center"
        },

        {
          title: "是否置顶",
          slots: { default: 'isTop' },
          align: "center",
          width: '150'
        },
        {
          title: "操作",
          slots: { default: 'option' },
          align: "center",
          width: '250'
        }
      ]
    }

  },
  methods: {
           ...mapMutations(['setIsperviewFile', 'setIsfileName', 'setIsfileUrl', 'setIsShow']),
        closeDialog() {
                this.perviewFile = false
        },
        lessenDialog() {
                this.setIsfileName(this.fileName)
                this.setIsfileUrl(this.fileUrl)
                this.setIsShow(true)
                this.closeDialog(true)
        },
    // 置顶改变
    topChange(value, e) {
      editStandardization({
        id: e.id,
        isTop: value
      }).then(
        res => {
          if (res.code == 200) {
            this.getData()
            this.$message({
              type: 'success',
              message: '修改成功'
            })
          }

        }
      )
    },

    // 滚动翻页
    handleScroll(e) {
      return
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
    handlePreview(data) {
      this.pdfscale = 1
      this.fileUrl = process.env.VUE_APP_BASE_API + data.fileUrl
      let isPdf = this.fileUrl.split('.')[1] == 'pdf' ? true : false
      // if (isPdf) this.getNumPages(this.fileUrl)
      this.dialogWidth = isPdf ? '100vw' : '50vw'
      this.perviewFile = true
      this.fileName = data.fileName
      this.relationId = data.relationId
      this.pageNum = 1
    },
    submitForm(formName) {
      this.$refs[formName].validate(async (valid) => {
        if (valid) {
          const param = {
            relationId: this.form.files[0].id,
            fileName: this.form.files[0].fileName,
            fileUrl: this.form.files[0].fileUrl,
            attchType: this.form.attchType,
            model: this.form.model,
            modelName: 'bzwd',
          }
          await addStandardization(param)
          this.$message.success('上传成功')
          this.dialogVisible = false
          this.$refs[formName].resetFields()
          this.getData()
        } else {
          return false;
        }
      });
    },
    resetForm(formName) {
      this.dialogVisible = false
      this.$refs[formName].resetFields();
    },
    _returnRes(row) {
      const obj = {
        fileName: row.fileName,
        fileUrl: row.fileUrl,
        id: row.id,
        name: row.fileName,
        status: 'success',
        uid: row.uid,
        url: process.env.VUE_APP_BASE_API + row.fileUrl,
        response: {
          data: {
            fileUrl: row.fileUrl,
            id: row.id,
            name: row.fileName,
            status: 'success',
            uid: row.uid,
            url: process.env.VUE_APP_BASE_API + row.fileUrl,
          }
        }
      }
      this.form.files.push(obj)
    },
    _returnResDel(items) {
      const ls = this.form.files;
      for (let i = 0; i < ls.length; i++) {
        if (ls[i].id == items.id) {
          this.form.files.splice(i, 1);
          break;
        }
      }
    },
    handleDel(id) {
      this.$confirm('此操作将永久删除该文件, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        await removeStandardization(id)
        this.$message({
          type: 'success',
          message: '删除成功!'
        });
        this.getData()
      }).catch(() => {
        // this.$message({
        //   type: 'info',
        //   message: '已取消删除'
        // });
      });
    },

    async handleDownLoad(data) {

      // this.$confirm('是否下载文件?', '提示', {
      //   confirmButtonText: '确定',
      //   cancelButtonText: '取消',
      //   type: 'warning'
      // }).then(async () => {
      // await downLoadDocument({ id })
      await this.downloadGet(`/roadProducts/attach/download/${data.relationId}`, data.fileName)

      // }).catch(() => {
      // this.$message({
      //   type: 'info',
      //   message: '已取消删除'
      // });
      // });
    },

    async getTypeList() {
      const res = await getDictList({ dictType: 'standardization_attch_type' })
      this.typeList = res.rows
      // const res2 = await getDictList({ dictType: 'attch_model_name' })
      // this.attchModelNameList = res2.rows
    },
    handlePageChange({ currentPage, pageSize }) {
      this.table.page.currentPage = currentPage
      this.table.page.pageSize = pageSize
      this.getData()
    },
    async getData() {
      this.table.loading = true
      // const param = { ...this.formInline, pageNum: this.table.page.currentPage, pageSize: this.table.page.pageSize }
      const param = { ...this.formInline, pageNum: this.table.page.currentPage, pageSize: this.table.page.pageSize, attchType: '1,2,4,6' }
      const res = await getStandardizationList(param)
      // this.table.datas = res.rows.filter(t => this.modelNameList.indexOf(t.model) == -1 || t.attchType)
      this.table.datas = res.rows
      this.table.page.total = res.total


      this.table.loading = false
    }
  }
}
</script>

<style scoped lang="scss">
.app-container {
  height: 91vh;
  box-sizing: border-box;
}

::v-deep.uploadStyle {
  width: 100%;

  .el-upload-list__item-name {
    white-space: wrap;
  }
}

::v-deep .el-dialog__header {
  background-color: #46a6ff;

  .el-dialog__title {
    color: #fff !important;
    padding: 10px;
  }

  .el-dialog__headerbtn .el-dialog__close {
    color: #000;
  }
}

::v-deep .el-dialog__body {
  padding-top: 10px !important;
  height: 85vh ;
  box-sizing: border-box;
}


.dialog-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 100%;

    .title-text {
        color: #fff;
        font-weight: 700;
    }

    .title_icon {
        width: 5%;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
}
</style>