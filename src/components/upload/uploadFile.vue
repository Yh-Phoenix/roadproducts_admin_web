<template>
  <div class="uploadStyle" v-if="loading">
    <!-- hideList 是否显示已上传文件列表 -->
    <el-upload :drag="atmParams.drag" :ref="objKey || ''" :class="{ 'new_style_class': atmParams.newStyleClass }"
      class="upload-demo" :show-file-list="!atmParams || !atmParams.hideList" :action="actionUrl"
      :headers="headersToken" name="file" multiple enctype="multipart/form-data" :disabled="isEdit"
      :file-list="fileList" :limit="atmLimit" :data="atmData" :accept="atmAccepts" :before-upload="beforeUpload"
      :on-preview="imagePreview" :on-remove="removeImage" :on-success="isSuccess" :on-exceed="handleExceed"
      :on-progress="handleProgress">
      <slot v-if="atmParams && atmParams.replaceBtn"></slot>
      <el-button v-else size="small" type="primary">点击上传</el-button>
    </el-upload>
    <!-- 图片 -->
    <el-dialog width="30%" title="设置" center :modal="false" :close-on-click-modal="false" :close-on-press-escape="false"
      :visible.sync="isShowBtn" append-to-body>
      <span slot="footer" class="dialog-footer">
        <el-button @click="isShowBtn = false">取 消</el-button>
        <el-button @click="download" type="primary">下载</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { getToken } from "@/utils/auth";
import { number } from 'echarts';
import moment from "moment";
export default {
  name: "upload",
  data() {
    return {
      uploadDate:null,
      isEdit: false,
      isShowBtn: false,
      actionUrl: process.env.VUE_APP_BASE_API + "/roadProducts/attach/upload",
      headersToken: {
        Authorization: 'Bearer ' + getToken(),
      },
      atmData: {
        // 附件上传额外参数
        // jobTypeCode: "",
        // objectId: "",
        // rId: this.objParams && this.objParams.rId
      },
      atmParams: {},
      atmLimit: 2,
      atmAccepts: ".bmp,.gif,.jpg,.jpeg,png,.doc,.docx,.xls,.xlsx,.ppt,.rar,.zip,.gz,.bz2,.mp4,.avi,.rmvb,.pdf",
      objKey: "",
      fileList: [],
      imgList: [], // 组装后的图片顺序
      selectId: '',
      loading: false,
      companyId1: null,
      successObj: null
    };
  },
  props: {
    //< 2024.04.11 涉路施工材料上传页面新增参数
    // replaceBtn:替换默认的上传按钮 通过插槽
    // hideList:是否显示已上传列表
    // newStyleClass:改变已上传列表的样式
    // atmAcceptsList:限制上传的类型(数组)
    // />
    // showProgress:返回上传文件中的进度
    objParams: {
      type: Object,
    },
    filesList: {
      type: Array,
    },
    keyId: {
      type: String,
    },
    companyId: {
      type: Number,
    },
    ParamsAtmLimit: {
      type: number
    },
    Index: {
      // type: Number
      type: [Number, String]
    },
    attachName:{
      typeo:String
    },
    dataUpdate:{
      type:Boolean,
      default:false
    },
    dataUpdateDate:{
      type:String,
      default:''
    }
  },
  // 监听父组件是否传参进来
  watch: {
    companyId: {
      handler(newVal, oldVal) {
        this.companyId1 = newVal;
      },
    },
    dataUpdateDate:{
   handler(newVal, oldVal) {
        this.uploadDate = newVal;
         this.actionUrl =  process.env.VUE_APP_BASE_API + `/statistics/businessIncome/importBusinessIncome/${this.uploadDate}`
      },
    },
    objParams: {
      handler(newVal, oldVal) {
        if (newVal) {
          this.atmParams = newVal
          this.atmData = {}
          if (newVal.rId) {
            this.atmData = { rId: newVal.rId }
          }
        }
      },
      deep: true,
      immediate: true
    },
    filesList: {
      handler(newVal, oldVal) {
        this.fileList = newVal;
      },
      deep: true,
      immediate: true
    },
    keyId: {
      handler(newName, oldName) {
        this.objKey = newName;
      },
      immediate: true,
    },
    ParamsAtmLimit: {
      handler(n, o) {
        this.atmLimit = n;
      },
      immediate: true,
    },
  },
  // 组件加载时调用该钩子,只执行一次
  mounted() {
    this.renderFileList();

    this.$nextTick(() => {
      this.loading = true
    })
    // 如果是数据上传修改url
    if(this.dataUpdate){
      this.actionUrl =  process.env.VUE_APP_BASE_API + `/statistics/businessIncome/importBusinessIncome/${this.uploadDate}`
    }
  },
  methods: {

    // 上传的进度
    handleProgress(event, file, fileList) {
      if (!this.atmParams || !this.atmParams.showProgress) {
        return
      }

      this.$emit("returnProgress", event.percent,file);
    },

    download() {
      let v = this.fileList.filter(e => e.id == this.selectId)[0];
      this.downloadGet(`/roadProducts/attach/download/${v.response.data.id}`, v.response.data.fileName)

      // let eleLink = document.createElement("a");
      // eleLink.download = v.response.data.fileName;
      // eleLink.style.display = "none";
      // eleLink.href = process.env.VUE_APP_BASE_API + v.response.data.fileUrl;
      // document.body.appendChild(eleLink);
      // eleLink.click();
      // document.body.removeChild(eleLink);
      this.isShowBtn = false;
    },
    handleExceed(files, fileList) {
      this.$message.warning(
        `当前限制上传 ${this.atmLimit} 个文件，请删除后在上传！`
      );
    },
    // 上传文件前对类型和大小进行过滤
    beforeUpload(file) {
      
      // 获取上传文件的类型
      let fileType = file.name.replace(/.+\./, "");
      //   let fileSize = file.size / 1024 / 1024 < this.atmParams.atmSize;
      //   // es6方法判断当前文件类型是否为禁止上传的文件类型
      //   if (!this.atmAccepts.includes(fileType)) {
      //     Vue.prototype.$message({
      //       type: "warning",
      //       message: "请上传后缀为 " + this.atmAccepts + " 类型的文件",
      //     });
      //     return false;
      //   }
      //   if (!fileSize) {
      //     Vue.prototype.$message({
      //       type: "warning",
      //       message: "上传文件不可超过 " + this.atmParams.atmSize + " 兆",
      //     });
      //     return false;
      //   }

      this.atmData = {...this.atmData,fileSize:file.size}

      if (this.atmParams.atmAcceptsList && this.atmParams.atmAcceptsList.length > 0) {
        
        if (!this.atmParams.atmAcceptsList.includes(fileType)) {
          this.$message.warning("请上传后缀为 " + this.atmParams.atmAcceptsList.map(t => t).join('、') + " 类型的文件",)
          return false;
        }

      }

      return true

      // if (file.type == 'application/pdf') {
      //   return new Promise((resolve, reject) => {
      //     this.checkPdfContent(file).then(res => {
      //       if (!res) {
      //         reject('检测到潜在恶意内容')
      //       } else {
      //         resolve()
      //       }
      //     })

      // })
      // }
    },
    // 循环检测pdf内容
    async checkPdfContent(file) {
      let bool = true
      try {
        const fileContent = await this.readFile(file);
        // Load the PDF document using pdfjs-dist
        const pdf = await getDocument({ data: fileContent }).promise;
        const numPages = pdf.numPages;
        for (let i = 1; i <= numPages; i++) {
          const page = await pdf.getPage(i);
          const textContent = await page.getTextContent();
          const text = textContent.items.map(item => item.str).join('');
          if (this.containsMaliciousContent(text)) {
            this.$message.error('检测到潜在恶意内容!');
            bool = false
          }
        }
      } catch (error) {
        this.$message.error('处理PDF文件时出错。');
      }
      return bool
    },
    // 读取pdf文件内容
    readFile(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsArrayBuffer(file);
      });
    },
    containsMaliciousContent(text) {
      const maliciousPatterns = /alart|<script|javascript:|data:text\/html/i;
      return maliciousPatterns.test(text);

    },
    // 删除图片后的操作
    removeImage(file, fileList) {
      if (this.objKey)
        this.$emit("returnResDel", {...file,Index: this.Index,attachName:this.attachName}, this.objKey);
      else this.$emit("returnResDel", {...file,Index: this.Index,attachName:this.attachName});
    },
    // 上传成功后操作
    isSuccess(result, file) {
      if (result.code == 500) {
        this.$message.error(result.msg);
        this.fileList = []
        return
      }
      if(this.dataUpdate){
        if(result.code == 200 && result.data!='读取失败，未解析到数据'){
           this.$message.success(result.data);
        }else{
              this.$message.error(result.data);
        }
      }else{
              // console.log(this.$refs[this.keyId]);
      //   this.atmId = result.data;
      //   this.uploadStatus = result.status;
      // 文件大小
      result.data.size = file.size
      // 用来识别上传文件的uid  因为需要判断文件是否上传完毕(没有上传完毕是不会返回id的  所以需要用到el组件提供的uid)
      result.data.uid = file.uid
      if (this.objKey) this.$emit("returnRes", {...result.data, Index: this.Index,attachName:this.attachName}, this.objKey);
      else this.$emit("returnRes", {...result.data, Index: this.Index,attachName:this.attachName});
      } 

    },
    // 图片预览
    imagePreview(file, fileList) {
      // console.log(file)
      this.downloadGet(`/roadProducts/attach/download/${file.id || file.attachId || file.response.data.id}`, file.fileName || file.name)
      // this.selectId = file.id
      // this.isShowBtn = true;
    },
    renderFileList() {
      //   this.fileList.push({
      //     name: res.data.data[i].fileName + "." + res.data.data[i].fileType,
      //     url: this.dialogImageUrl + res.data.data[i].attachmentId,
      //     fileUrl:
      //       "/nwsc/images/" +
      //       res.data.data[i].fileDir +
      //       res.data.data[i].attachmentId +
      //       "." +
      //       res.data.data[i].fileType,
      //   });
      //   this.imgList.push(res.data.data[i].attachmentId);
    },
  },
};
</script>

<style scoped lang="scss">
.uploadStyle {
  display: inline-block;
  float: left;
}

.upload .companyLogo-img {
  display: inline-block !important;
  /*line-height: 148px;*/
  float: left;
}

.new_style_class.upload-demo {
  display: block;

  ::v-deep .el-upload-list {
    display: block;
  }
}
</style>
<style>
.uploadHide .el-upload--picture-card {
  display: none;
}

.companyLogo-img .el-upload-list--picture-card .el-upload-list__item-actions {
  color: #ffffff !important;
}

.companyLogo-img .el-icon-zoom-in {
  color: #ffffff !important;
}

.companyLogo-img .el-icon-delete {
  color: #ffffff !important;
}
</style>
