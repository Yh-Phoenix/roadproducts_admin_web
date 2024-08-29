<template>
  <div class="uploadStyle">

    <!-- uploadHide:是否隐藏上传按钮 -->
    <el-upload
      :class="{ uploadHide: atmParams && atmParams.atmLimit && (atmParams.atmLimit == fileList.length || atmLimit == fileList.length), 'new_style': atmParams.newStyle }"
      :action="actionUrl" :headers="headersToken" name="file" enctype="multipart/form-data" :list-type="listType"
      class="companyLogo-img" :disabled="isEdit" :file-list="fileList" :limit="atmParams.atmLimit || atmLimit"
      :data="atmData" :accept="atmAccepts" :before-upload="beforeUpload" :on-preview="imagePreview"
      :on-remove="removeImage" :on-success="isSuccess" :on-exceed="handleExceed">

      <i v-if="listType === 'picture-card' && !atmParams.newStyle" class="el-icon-plus"></i>

      <svg v-if="atmParams.newStyle" t="1710902093709" class="icon" viewBox="0 0 1024 1024" version="1.1"
        xmlns="http://www.w3.org/2000/svg" p-id="3780" width="25" height="25">
        <path d="M672 576a160 160 0 1 1-320 0 160 160 0 0 1 320 0z m-64 0a96 96 0 1 0-192 0 96 96 0 0 0 192 0z"
          fill="#2F7EF5" p-id="3781"></path>
        <path
          d="M663.04 192h-302.08l-32 96H128v576h768V288h-200.96l-32-96z m-288 160l32-96h209.92l32 96H832v448H192V352h183.04z"
          fill="#2F7EF5" p-id="3782"></path>
      </svg>



      <!-- 中间文字 -->
      <div class="content_text"> {{ atmParams.beforeContent || '上传照片' }}</div>

      <div v-if="atmParams.describe" slot="tip" class="el-upload__tip">{{ atmParams.describe }}</div>

    </el-upload>

    <el-dialog :visible.sync="imgDialogVisible" size="full" :modal="false" title="查看大图片">
      <img width="100%" :src="assemblePreviewImageUrl" alt="" />
    </el-dialog>
  </div>
</template>

<script type="text/ecmascript-6">
import { getToken } from "@/utils/auth";
import { getDocument } from 'pdfjs-dist';
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.entry' //别注释 注释报错
export default {
  name: "upload",
  data() {
    return {
      isEdit: false,
      isuploadHide: false, // 图片上传按钮显示状态
      imgDialogVisible: false, // 图片预览弹出框禁用
      actionUrl: process.env.VUE_APP_BASE_API + "/roadProducts/attach/upload/",
      headersToken: {
        Authorization: 'Bearer ' + getToken(),
      },
      assemblePreviewImageUrl: "", // 组装预览图片请求
      atmData: {
        // 附件上传额外参数
        // jobTypeCode: "",
        // objectId: "",
        type: this.objParams.type || ''
      },
      atmParams: this.objParams,
      atmLimit: 999,
      atmAccepts: "",
      describe: "",
      fileList: [],
      listType: "picture-card",
      imgList: [], // 组装后的图片顺序
    };
  },
  props: {
    objParams: {
      type: Object,
      default: () => {
        return {
          describe: null
          // atmLimit: 999
        }
      }

    },
    filesList: {
      type: Array
    },
    isChange: {
      type: Boolean,
      default: false
    },
    different: {
      type: [Number, String]
    },
    Index: {
      type: Number
    },
    subscript: {
      type: Number,
      default: 0
    }
  },
  // 监听父组件是否传参进来
  watch: {
    objParams: function (newVal, oldVal) {
      this.atmParams = newVal;
      this.atmLimit = newVal.atmLimit;
    },
    filesList: {
      handler(newVal, oldVal) {
        this.fileList = newVal
      },
      deep: true,
      immediate: true
    }

  },
  // 组件加载时调用该钩子,只执行一次
  mounted() {
    // this.renderFileList();

  },
  methods: {

    handleExceed(files, fileList) {
      this.$message.warning(`当前限制选择 ${this.atmParams.atmLimit || this.atmLimit} 个文件，,请删除后操作!`);
    },
    // 上传文件前对类型和大小进行过滤
    beforeUpload(file) {
      // 获取上传文件的类型
      //   let fileType = file.name.replace(/.+\./, "");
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
      if (file.type == 'application/pdf') {
        return new Promise((resolve, reject) => {
          this.checkPdfContent(file).then(res => {
            if (!res) {
              reject('检测到潜在恶意内容')
            } else {
              resolve()
            }
          })

        })
      }
    },
    // 循环检测pdf内容
    async checkPdfContent(file) {
      let bool = true
      try {
        const fileContent = await this.readFile(file);
        console.log(fileContent);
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
      if(!file.response) return
      console.log({
        file,
        fileList
      })
      if (this.isChange) {
        this.$emit("returnResDel", { ...file, different: this.different, subscript: this.subscript, Index: this.Index });
      } else {
        this.$emit("returnResDel", file.response.data);
      }

    },
    // 上传成功后操作
    isSuccess(result) {
      if(result.code == 500){
        this.$message.error(result.msg);
        this.fileList = []
        return
      }
      //   this.atmId = result.data;
      //   this.uploadStatus = result.status;
      if (this.isChange) {
        this.$emit("returnRes", { ...result.data, different: this.different, subscript: this.subscript, Index: this.Index });
      } else {
        this.$emit("returnRes", result.data);
      }
    },
    // 图片预览
    imagePreview(file, fileList) {
      // console.log(file)
      if (file.url) {
        this.assemblePreviewImageUrl = file.url;
      } else {
        this.assemblePreviewImageUrl = "";
      }
      this.imgDialogVisible = true;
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

<style lang="scss" scoped>
// 图片大小
.uploadStyle .new_style ::v-deep .el-upload-list__item {
  width: 100px;
  height: 100px;

}
</style>

<style scoped>
.uploadStyle {
  display: inline-block;
  float: left;
  position: relative;
}

.upload .companyLogo-img {
  display: inline-block !important;
  /*line-height: 148px;*/
  float: left;
}
</style>


<style>
.uploadStyle .new_style .el-upload--picture-card {
  border: 1px dashed #92BBFF;
  background-color: #EFF5FF;
  width: 100px;
  height: 100px;
  position: relative;

}

.uploadStyle .new_style .el-upload--picture-card svg {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -80%);
}



.uploadStyle .el-upload--picture-card .content_text {
  display: inline-block;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -38%);
  width: 100px;
  height: 100px;
  font-size: 12px;
  z-index: 1;
}

/* .uploadStyle .new_style .el-upload--picture-card::after {
  display: block;
  content:'请上传视频';
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, 0%);
} */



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
