<template>
  <div class="pjfyj_comp" v-loading="loading">
    <el-form :model="ruleForm" :rules="rules" label-width="120px" ref="ruleForm">

      <section class="section_card">
        <div class="title">
          <span>事故信息</span>
        </div>
        <el-form ref="form" :model="ruleForm" label-width="80px">
        <el-row>
          <el-col :span="10">
            <el-form-item label="时间">
              <el-input v-model="ruleForm.time" placeholder="时间" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="10">
            <el-form-item label="桩号">
              <el-input v-model="ruleForm.time" placeholder="桩号" disabled></el-input>
            </el-form-item> 
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="10">
            <el-form-item label="车牌号">
              <el-input v-model="ruleForm.carPlates" placeholder="车牌号"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="10">
            <el-form-item label="记录人">
              <el-input v-model="ruleForm.reporter" placeholder="记录人"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        </el-form>
        <div class="title">
          <span>照片资料</span>
        </div>
        <div class="img_container">
          <div class='img_title'>1、事故现场车辆左/右前45°全景照片</div>
          <upload style="float: none" @returnRes="uploadImg" @returnResDel="removeImg"
                :filesList="ruleForm.images1" :different="'images1'" :isChange="true"
                :objParams="{ newStyle: true }"></upload>
          <div class='img'>请上传到达照片，至少上传一张</div>

          <div class='img_title'>2、事故现场车辆左/右后45°全景照片</div>
          <upload style="float: none" @returnRes="uploadImg" @returnResDel="removeImg"
                :filesList="ruleForm.images2" :different="'images2'" :isChange="true"
                :objParams="{ newStyle: true }"></upload>
          <div class='img'>请上传到达照片，至少上传一张</div>

          <div class='img_title'>3、事故现场公路路产损坏全景照片</div>
          <upload style="float: none" @returnRes="uploadImg" @returnResDel="removeImg"
                :filesList="ruleForm.images3" :different="'images3'"  :isChange="true"
                :objParams="{ newStyle: true }"></upload>
          <div class='img'>请上传到达照片，至少上传一张</div>

          <div class='img_title'>4、公路路产损坏特写照片（测量照片）</div>
          <upload style="float: none" @returnRes="uploadImg" @returnResDel="removeImg"
                :filesList="ruleForm.images4" :different="'images4'" :isChange="true"
                :objParams="{ newStyle: true }"></upload>
          <div class='img'>请上传到达照片，至少上传一张</div>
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
    }
  },

  watch: {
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
      fileList: [],
      ruleForm: {

      },
      rules: {},
      loading: true,
      imgUrl: process.env.VUE_APP_BASE_API,

      innersObj: {
        dsr: {
          name: undefined
        },
        jszList: [],
        jszList2: [],
        sfzList: [],
        sfzList2: [],
        xszList: [],
        xszList2: []
      }
    };
  },

  mounted() {
    this.getData()
  },

  methods: {

    // 提交方法
    submitForm() {

      this.loading = true

      let obj = JSON.parse(JSON.stringify(this.ruleForm))
      obj.inners.map(t => {
        delete t.jszList2
        delete t.sfzList2
        delete t.xszList2
      })

      let zfyj = {
        inners: obj.inners
      }

      saveDoc({ zfyj }, { businessId: this.$route.query.id, docCode: "new_zfyj", }).then(res => {
        if (res.code == 200) {
          this.loading = false
          this.$message.success('保存成功')
          this.$emit('close')
        }
      })

    },


    // 删除某个当事人
    innersDel(index) {
      this.ruleForm.inners = this.ruleForm.inners.filter((t, i) => i != index)
    },

    // 添加多个当事人
    innersAdd() {
      let obj = {
        dsr: {
          name: undefined
        },
        jszList: [],
        jszList2: [],
        sfzList: [],
        sfzList2: [],
        xszList: [],
        xszList2: []
      }
      this.ruleForm.inners.push(obj)
    },

    // 处理图片
    processingImg(data) {
      let arr = JSON.parse(JSON.stringify(data))
      arr.map(t => {
        t.url = this.imgUrl + t.path
      })

      return arr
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
        if(!this.ruleForm.images1) this.ruleForm.images1 = []
        if(!this.ruleForm.images2) this.ruleForm.images2 = []
        if(!this.ruleForm.images3) this.ruleForm.images3 = []
        if(!this.ruleForm.images4) this.ruleForm.images4 = []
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
    .img_title{
      font-family: Source Han Sans, Source Han Sans;
      font-weight: 400;
      font-size: 14px;
      color: #333333;
      line-height: 22px;
      text-align: left;
      font-style: normal;
      text-transform: none;
      padding:10px 0;
    }
    .img{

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