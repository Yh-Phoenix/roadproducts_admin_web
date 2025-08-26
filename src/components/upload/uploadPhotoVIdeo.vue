<!-- 通常用于绑定节点(传rid) -->
<template>
  <div class="uploadStyle new_upload" v-loading="loading">

    <el-upload :class="{ uploadHide: isuploadHide, 'new_style': atmParams.newStyle }" :action="actionUrl"
      :headers="headersToken" :name="atmParams.fileType" enctype="multipart/form-data" :list-type="listType"
      class="companyLogo-img" :disabled="isEdit" :file-list="fileList" :limit="atmLimit" :data="atmData"
      :accept="atmAccepts" :before-upload="beforeUpload" :before-remove="removeFn" :on-preview="imagePreview"
      :on-remove="removeImage" :on-success="isSuccess" :on-exceed="handleExceed" :on-error="errorFun">

      <template v-if="objParams.type == 2" #file="{ file }">
        <div class="video_item">
          <video :src="file.url" controls style="width:100%;height:100%;">
            <source :src="file.url" type="video/mp4" />
            <source :src="file.url" type="video/mov" />
            <source :src="file.url" type="video/avi" />
          </video>
          <div class="del_btn" @click="removeFile(file)">
            x
          </div>
        </div>
      </template>

      <i v-if="listType === 'picture-card' && !atmParams.newStyle" class="el-icon-plus"></i>

      <svg v-if="atmParams.newStyle && objParams.type == 1" t="1710902093709" class="icon" viewBox="0 0 1024 1024"
        version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="3780" width="25" height="25">
        <path d="M672 576a160 160 0 1 1-320 0 160 160 0 0 1 320 0z m-64 0a96 96 0 1 0-192 0 96 96 0 0 0 192 0z"
          fill="#2F7EF5" p-id="3781"></path>
        <path
          d="M663.04 192h-302.08l-32 96H128v576h768V288h-200.96l-32-96z m-288 160l32-96h209.92l32 96H832v448H192V352h183.04z"
          fill="#2F7EF5" p-id="3782"></path>
      </svg>

      <svg v-if="atmParams.newStyle && objParams.type == 2" t="1711093696860" class="icon" viewBox="0 0 1024 1024"
        version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5553" width="25" height="25">
        <path
          d="M849.5 962l-675 0c-66.284 0-112.5-46.216-112.5-112.5l0-675c0-66.284 46.216-112.5 112.5-112.5l675 0c66.284 0 112.5 46.216 112.5 112.5l0 675c0 66.284-46.216 112.5-112.5 112.5zM99.5 212l0 75 150 0-72.858-182.135c-46.619 13.532-77.142 53.522-77.142 107.135zM249.5 99.5l75.001 187.5 112.481 0-74.982-187.5-112.5 0zM436.982 99.5l75.018 187.5 112.5 0-75-187.5-112.519 0zM624.5 99.5l75 187.5 112.5 0-75-187.5-112.5 0zM924.5 212c0-66.284-46.216-112.5-112.5-112.5l75.001 187.5 37.499 0 0-75zM924.5 324.5l-824.999 0 0 487.5c0 66.284 46.216 112.5 112.5 112.5l600 0c66.284 0 112.5-46.216 112.5-112.5l0-487.5zM362 437l337.5 187.5-337.5 187.5 0-374.999z"
          fill="#2F7EF5" p-id="5554"></path>
      </svg>

      <!-- 中间文字 -->
      <div class="content_text"> {{ atmParams.beforeContent || '' }}</div>

      <div :style="{ color: atmParams.describeColor }" v-if="atmParams.describe" slot="tip" class="el-upload__tip">{{
      atmParams.describe }}</div>

    </el-upload>

    <el-dialog :visible.sync="imgDialogVisible" size="full" :modal="false" title="查看大图片">
      <img width="100%" :src="assemblePreviewImageUrl" alt="" />
    </el-dialog>
  </div>
</template>

<script type="text/ecmascript-6">
import { getToken } from "@/utils/auth";
import { reqRoadAreaFacilitiesRemove } from "@/api/propertyInfo"
import { attachRemove } from "./uploadApi"
export default {
  name: "upload",
  computed: {
    uploadData() {
      return {
        body: JSON.stringify({
          type: this.objParams.type,
          rId: this.objParams.rId,
          modelName: this.objParams.modelName,
          remark: this.objParams.remark
        })
      }
    }
  },
  data() {
    return {
           loading:false,
      isEdit: false,
      isuploadHide: false, // 图片上传按钮显示状态
      imgDialogVisible: false, // 图片预览弹出框禁用
      actionUrl: process.env.VUE_APP_BASE_API + "/roadProducts/standardization/upload",
      headersToken: {
        Authorization: 'Bearer ' + getToken(),
      },
      assemblePreviewImageUrl: "", // 组装预览图片请求
      atmData: {
        // 附件上传额外参数
        // jobTypeCode: "",
        // objectId: "",
        type: this.objParams.type || null,
        rId: this.objParams.rId || null,
        modelName: this.objParams.modelName || null,
        remark: this.objParams.remark || null
      },
      atmParams: this.objParams,
      atmLimit: 999,
      // atmAccepts: "",
      describe: "",
      fileList: [],
      listType: "picture-card",
      imgList: [], // 组装后的图片顺序
    };
  },
  props: {
    // type：1-照片 2-视频；fileType:默认 file-单文件上传 files-多文件上传 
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
      type: Number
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
      this.atmParams.fileType = newVal.fileType || 'files'
      this.actionUrl = newVal.fileType == 'file' ? process.env.VUE_APP_BASE_API + '/roadProducts/attach/upload' : this.actionUrl
    },
    filesList: {
      handler(newVal, oldVal) {
        this.fileList = newVal
      },
      deep: true,
      immediate: true
    }

  },

  computed: {
    // 限制只传图片或者视频
    atmAccepts() {
      if (!this.atmData || !this.atmData.type) {
        return ''
      }

      if (this.atmData.type == 1) {
        return 'image/*'
      }

      if (this.atmData.type == 2) {
        return 'video/*'
      }

    }
  },

  // 组件加载时调用该钩子,只执行一次
  mounted() {
    this.renderFileList();

  },
  methods: {
  errorFun(){
    this.loading = false
    },
    removeFn(file) {
      // 删除图片
      this.removeFile(file)
    },

    handleExceed(files, fileList) {
      this.$message.warning(`当前限制选择 ${this.atmLimit} 个文件，,请删除后操作!`);
    },
    // 上传文件前对类型和大小进行过滤
    beforeUpload(file) {
      this.loading = true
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
      // console.log({
      //   file,
      //   fileList
      // })
      this.fileList = fileList
      if (this.isChange) {
        this.$emit("returnResDel", { ...file, different: this.different, subscript: this.subscript, Index: this.Index });
      } else {
        this.$emit("returnResDel", { ...file, type: this.atmParams.type });
      }


    },
    // 上传成功后操作
    isSuccess(result) {
        this.loading = false
      // 多文件上传 返回的是数组   单文件上传返回的是对象
      result.data = this.atmParams.fileType == 'files' ? result.data[0] : result.data
      //   this.atmId = result.data;
      //   this.uploadStatus = result.status;
      if (this.isChange) {
        this.$emit("returnRes", { ...result.data, different: this.different, subscript: this.subscript, Index: this.Index });
      } else {
        this.$emit("returnRes", { ...result.data, type: this.objParams.type, url: result.data.fileUrl });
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

    removeFile(file) {
      if (file.response) {
        file = { ...file, ...file.response.data }
      }

      // 单文件删除
      if (this.atmParams.fileType == 'file') {
        attachRemove(file.id).then(res => {
          if (res.code == 200) {
            this.fileList = this.fileList.filter(t => t.id != file.id)
            this.removeImage(file, this.fileList)
          }
        })
        return
      }

      // 多文件删除
      reqRoadAreaFacilitiesRemove(file.id).then(res => {
        if (res.code == 200) {
          this.fileList = this.fileList.filter(t => t.id != file.id)
          this.removeImage(file, this.fileList)

        }
      })
    }
  },
};
</script>

<style lang="scss" scoped>
// 图片大小
.uploadStyle .new_style ::v-deep .el-upload-list__item {
  width: 150px;
  height: 150px;

}

// 视频大小
.video_item {
  width: 150px;
  height: 150px;
  position: relative;

  .del_btn {
    position: absolute;
    right: 0;
    top: 0;
    padding: 0 8px;
    font-size: 12px;
    border-radius: 50%;
    background-color: rgba(0, 0, 0, 0.6);
    color: #fff;
    cursor: pointer;
    z-index: 1;
  }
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
  width: 150px;
  height: 150px;
  position: relative;

}

.uploadStyle .new_style .el-upload--picture-card svg {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -80%);
}



.uploadStyle.new_upload .el-upload--picture-card .content_text {
  display: inline-block;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -38%);
  width: 60px;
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
