<template>
  <div class="pjfyj_comp" v-loading="loading">
    <el-form :model="ruleForm" :rules="rules" label-width="120px" ref="ruleForm">

      <section class="section_card">
        <div class="title">
          <span>事故信息</span>
        </div>
        <el-form ref="form" :model="ruleForm" label-width="80px" :rules="rules">
          <el-row>
            <el-col :span="8">
              <el-form-item label="时间" prop="time">
                <el-input v-model="ruleForm.time" placeholder="时间" disabled style="width: 300px;"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="10">
              <el-form-item label="桩号" prop="accidentLocation" v-if="ruleForm.accidentLocationType==1">
                <el-input v-model="ruleForm.accidentLocation" placeholder="桩号" disabled
                  style="width: 500px;"></el-input>
              </el-form-item>
                   <el-form-item label="位置描述" prop="accidentLocation" v-if="ruleForm.accidentLocationType!=1">
                <el-input v-model="ruleForm.accidentLocation" placeholder="位置描述" disabled
                  style="width: 500px;"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="8" v-if="!escape">
              <el-form-item label="车牌号码" prop="carPlates">
                <el-input v-model="ruleForm.carPlates" placeholder="车牌号" style="width: 300px;"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="10">
              <el-form-item label="承办人" prop="reporter">
                <el-input v-model="ruleForm.reporter" placeholder="承办人" style="width: 300px;"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <div class="title">
          <span>照片资料</span>
        </div>
        <div class="img_container">
          <div v-if="!escape">
            <div class='img_title'>1、事故现场车辆左/右前45°全景照片</div>
            <upload style="float: none" @returnRes="uploadImg" @returnResDel="removeImg" :filesList="ruleForm.images1"
              :different="'images1'" :isChange="true" :objParams="{ newStyle: true }"></upload>
            <div class='img'>请上传到达照片，至少上传一张</div>
          </div>
          <div v-if="!escape">
            <div class='img_title'>2、事故现场车辆左/右后45°全景照片</div>
            <upload style="float: none" @returnRes="uploadImg" @returnResDel="removeImg" :filesList="ruleForm.images2"
              :different="'images2'" :isChange="true" :objParams="{ newStyle: true }"></upload>
            <div class='img'>请上传到达照片，至少上传一张</div>
          </div>

          <div class='img_title' v-if="escape">1、事故现场公路路产损坏全景照片</div>
          <div class='img_title' v-else>3、事故现场公路路产损坏全景照片</div>
          <upload style="float: none" @returnRes="uploadImg" @returnResDel="removeImg" :filesList="ruleForm.images3"
            :different="'images3'" :isChange="true" :objParams="{ newStyle: true }"></upload>
          <div class='img'>请上传到达照片，至少上传一张</div>

          <div class='img_title' v-if="escape">2、公路路产损坏特写照片（测量照片）</div>
          <div class='img_title' v-else>4、公路路产损坏特写照片（测量照片）</div>
          <upload style="float: none" @returnRes="uploadImg" @returnResDel="removeImg" :filesList="ruleForm.images4"
            :different="'images4'" :isChange="true" :objParams="{ newStyle: true }"></upload>
          <div class='img'>请上传到达照片，至少上传三张</div>
        </div>

      </section>

      <section style="display: flex; justify-content: center; padding: 25px 0">
        <el-button @click="$emit('close')">关闭</el-button>
        <el-button type="primary" @click="submitForm('ruleForm')">确定</el-button>
      </section>
    </el-form>


  </div>
</template>

<script>
import upload from "@/components/upload/upload";
import { docDetails, saveDoc } from "@/api/compensation/fileUpload.js";

export default {
  components: { upload },
  props: {
    close: {
      type: Function,
      require: true
    },
    show: {
      type: Boolean
    },
    isEscape: {
      type: String
    }
  },

  watch: {

    isEscape: {
      handler(newVal, oldVal) {
        console.log(newVal);
        if (newVal == 1) {
          this.escape = true
        }
      },
      deep: true,
      immediate: true,  //刷新加载 立马触发一次handler
    },

    show: {
      handler(newVal, oldVal) {
        if (!newVal) {
          // 如果关闭弹窗就重置绑定表单数据
          this.ruleForm = {}
          return
        }

        !this.loading && this.getData()
      },
      deep: true,
    },
  },


  data() {
    return {
      fileObjList: [],
      fileList: [],
      ruleForm: {
      },
      rules: {
        time: [{ required: true, message: '请选择时间', trigger: 'blur' }],
        accidentLocation: [{ required: true, message: '请选择桩号', trigger: 'blur' }],
        carPlates: [{ required: true, message: '请输入车牌号', trigger: 'blur' }],
        reporter: [{ required: true, message: '请输入记录人', trigger: 'blur' }],
      },
      loading: true,
      imgUrl: process.env.VUE_APP_BASE_API,
      // 是否逃逸
      escape: false,
    };
  },

  mounted() {
    this.getData()
  },

  methods: {

    // 提交方法
    submitForm() {
      this.$refs['form'].validate((valid) => {
        if (valid) {
          this.loading = true
          let xczp = { ...this.ruleForm }
          saveDoc({ xczp }, { businessId: this.$route.query.id, docCode: "new_xczp", }).then(res => {
            if (res.code == 200) {
              this.loading = false
              this.$message.success('保存成功')
              this.$emit('close')
            }
          })
        } else {
          return false;
        }
      });
    },
    uploadImg(img) {
      let obj = {
        path: img.fileUrl,
        id: img.id,
        url: this.imgUrl + img.fileUrl
      }
      // 用来发请求传的值
      this.ruleForm[img.different].push(obj)

    },
    removeImg(img) {
      img.id = img.id

      this.ruleForm[img.different] = this.ruleForm[img.different].filter(t => t.id != img.id)
    },

    async getData() {
      this.loading = true
      await docDetails({
        businessId: this.$route.query.id,
        docCode: "new_xczp",
      }).then((res) => {
        this.ruleForm = res.data.xczp
        if (!this.ruleForm.images1) this.ruleForm.images1 = []
        if (!this.ruleForm.images2) this.ruleForm.images2 = []
        if (!this.ruleForm.images3) this.ruleForm.images3 = []
        if (!this.ruleForm.images4) this.ruleForm.images4 = []
        this.ruleForm.images1.forEach((item) => {
          item.url = this.imgUrl + item.path
        })
        this.ruleForm.images2.forEach((item) => {
          item.url = this.imgUrl + item.path
        })
        this.ruleForm.images3.forEach((item) => {
          item.url = this.imgUrl + item.path
        })
        this.ruleForm.images4.forEach((item) => {
          item.url = this.imgUrl + item.path
        })
        this.ruleForm.time = res.data.baseData.accidentTime
        // this.ruleForm.accidentLocation = res.data.baseData.accidentLocation

            if (this.ruleForm.baseData.accidentLocationType != 1) {

          this.ruleForm.baseData.accidentLocation = this.ruleForm.baseData.accidentLocation.replace("方向K" + this.ruleForm.baseData.stakeK + '+' + this.ruleForm.baseData.stakeM + 'm', '')
        }

        this.ruleForm.reporter = this.ruleForm.reporter || res.data.baseData?.clrList?.map(t => t.name).join(',')

        this.loading = false

        // console.log(this.ruleForm);
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.pjfyj_comp {
  .section_card {
    .title {
      font-weight: bold;
      color: #000;
      margin-bottom: 10px;
      font-weight: 800;
      position: relative;
      display: flex;
      justify-content: space-between;
      align-items: center;


      &::after {
        content: "";
        display: inline-block;
        position: absolute;
        left: -8px;
        top: 50%;
        transform: translateY(-50%);
        width: 3px;
        height: 41%;
        background: #2f7ef5;
        border-radius: 25px 25px 25px 25px;
      }


      .add_table {
        width: 60px;
        height: 100%;
        font-family: Source Han Sans, Source Han Sans;
        font-weight: 400;
        font-size: 14px;
        color: #2f7ef5;
        line-height: 2;
        text-align: center;
        font-style: normal;
        text-transform: none;
        border-radius: 2px 2px 2px 2px;
        border: 1px solid #2f7ef5;
        cursor: pointer;
      }

    }

    .img_title {
      font-family: Source Han Sans, Source Han Sans;
      font-weight: 400;
      font-size: 14px;
      color: #333333;
      line-height: 22px;
      text-align: left;
      font-style: normal;
      text-transform: none;
      padding: 10px 0;
    }

    .img {

      font-family: Source Han Sans, Source Han Sans;
      font-weight: 400;
      font-size: 14px;
      color: #D01D1D;
      line-height: 22px;
      text-align: left;
      font-style: normal;
      text-transform: none;
    }
  }
}
</style>