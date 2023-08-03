<template>
  <div class="uploadStyle">
    <el-upload
      :class="{ uploadHide: isuploadHide }"
      :action="actionUrl"
      :headers="headersToken"
      name="file"
      enctype="multipart/form-data"
      :list-type="listType"
      class="companyLogo-img"
      :disabled="isEdit"
      :file-list="fileList"
      :limit="atmLimit"
      :data="atmData"
      :accept="atmAccepts"
      :before-upload="beforeUpload"
      :on-preview="imagePreview"
      :on-remove="removeImage"
      :on-success="isSuccess"
      :on-exceed="handleExceed"
    >
      <i v-if="listType === 'picture-card'" class="el-icon-plus"></i>
      <div v-if="atmParams.describe"  slot="tip" class="el-upload__tip">{{atmParams.describe}}</div>
    </el-upload>
    <el-dialog
      :visible.sync="imgDialogVisible"
      size="full"
      :modal="false"
      title="查看大图片"
    >
      <img width="100%" :src="assemblePreviewImageUrl" alt="" />
    </el-dialog>
  </div>
</template>

<script type="text/ecmascript-6">
import { getToken } from "@/utils/auth";
export default {
  name: "upload",
  data() {
    return {
      isEdit: false,
      isuploadHide: false, // 图片上传按钮显示状态
      imgDialogVisible: false, // 图片预览弹出框禁用
      actionUrl:process.env.VUE_APP_BASE_API+"/roadProducts/attach/upload/",
      headersToken:{
        Authorization:getToken(),
      },
      assemblePreviewImageUrl: "", // 组装预览图片请求
      atmData: {
        // 附件上传额外参数
        // jobTypeCode: "",
        // objectId: "",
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
      default: ()=>{
        return{
          describe: null
          // atmLimit: 999
        }
      }

    },
    filesList:{
      type: Array
    },
    isChange:{
      type:Boolean,
      default:false
    },
    different:{
      type:Number
    },
    Index:{
      type:Number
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
      handler(newVal,oldVal){
        this.fileList = newVal
      },
      deep:true,
      immediate:true
    }

  },
  // 组件加载时调用该钩子,只执行一次
  mounted() {
    this.renderFileList();
  },
  methods: {
    handleExceed(files, fileList) {
        this.$message.warning(`当前限制选择 ${this.atmLimit} 个文件，,请删除后操作!`);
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
    },
    // 删除图片后的操作
    removeImage(file, fileList) {
      console.log({
        file,
        fileList
      })
      if(this.isChange){
        this.$emit("returnResDel", { ...file,different:this.different, subscript:this.subscript, Index:this.Index});
      }else{
        this.$emit("returnResDel", file.response.data);
      }

    },
    // 上传成功后操作
    isSuccess(result) {
      console.log(result)
      //   this.atmId = result.data;
      //   this.uploadStatus = result.status;
      if(this.isChange){
        this.$emit("returnRes", { ...result.data,different:this.different,subscript:this.subscript, Index:this.Index });
      }else{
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

<style scoped>
.uploadStyle {
  display: inline-block;
  float: left;
}

.upload .companyLogo-img {
  display: inline-block !important;
  /*line-height: 148px;*/
  float: left;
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
