<template>
  <div class="pjfyj_comp" v-loading="loading">

    <section class="section_card">
      <div class="title">
        <span>当事人证件信息</span>
        <!-- <div class="add_table" @click="innersAdd">添加</div> -->
      </div>

      <el-form :model="ruleForm" :rules="rules" label-width="120px" ref="ruleForm">
        <div class="card" v-for="(item, index) in ruleForm.inners" :key="item.id">

          <div v-if="index != 0" class="del_btn" @click="innersDel(item.id)">
            x
          </div>

          <el-row>
            <el-col :span="8">
              <el-form-item label="当事人姓名" :prop="'inners.' + index + '.dsr.name'" :rules="[
                {
                  required: true,
                  message: '姓名不能为空',
                  trigger: 'blur',
                },
              ]">
                <el-input placeholder="请输入" v-model="item.dsr.name">
                </el-input>
              </el-form-item>
            </el-col>

            <el-col :span="8">
              <el-form-item label="车牌号" :prop="'inners.' + index + '.dsr.carPlate'" :rules="[
                {
                  required: true,
                  message: '车牌号不能为空',
                  trigger: 'blur',
                },
              ]">
                <el-input placeholder="请输入" v-model="item.dsr.carPlate">
                </el-input>
              </el-form-item>
            </el-col>

          </el-row>

          <el-row>
            <el-form-item label="票据复印件" :prop="'inners.' + index + '.dsr.name'" :rules="[
              {
                required: true,
                message: '姓名不能为空',
                trigger: 'blur',
              },
            ]">

              <upload @returnRes="uploadImg" @returnResDel="removeImg" :filesList="item.images2" :Index="index"
                :isChange="true" :objParams="{ newStyle: true }"></upload>
            </el-form-item>
          </el-row>

        </div>

      </el-form>


    </section>

    <section style="display: flex; justify-content: center; padding: 25px 0">
      <el-button @click="$emit('close')">关闭</el-button>
      <el-button type="primary" @click="submitForm('ruleForm')">确定</el-button>
    </section>
  </div>
</template>

<script>
import upload from "@/components/upload/upload";
import { docDetails, saveDoc } from "@/api/compensation/fileUpload.js";

export default {
  components: { upload },
  props: {
    // 关闭弹窗方法
    close: {
      type: Function,
      require: true
    },
    // 是否展示弹窗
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
      ruleForm: {},
      // 新增的模板
      innersObj: {
        dsr: {
          name: undefined,
          carPlate: undefined
        },
        images: [],
        images2: []
      },
      rules: {

      },
      loading: true,
      imgUrl: process.env.VUE_APP_BASE_API,

    };
  },

  mounted() {

    this.getData()
  },

  methods: {

    submitForm(formName) {
      this.$refs[formName].validate(async (valid) => {
        if (valid) {
          this.loading = true
          let obj = JSON.parse(JSON.stringify(this.ruleForm))
          obj.inners.map(t => {
            delete t.images2
          })


          let pjfyj = {
            inners: obj.inners
          }

          saveDoc({ pjfyj }, { businessId: this.$route.query.id, docCode: "new_pjfyj", }).then(res => {
            if (res.code == 200) {
              this.loading = false
              this.$message.success('保存成功')
              this.$emit('close')
            }
          })
        }
      })

    },
    // 删除某个当事人
    innersDel(id) {
      this.ruleForm.inners = this.ruleForm.inners.filter(t => t.id != id)
    },

    // 添加多个当事人
    innersAdd() {
      let obj = {
        dsr: {
          name: undefined,
          carPlate: undefined
        },
        images: [],
        images2: [],
        id: (Math.random() * 10) * this.ruleForm.inners.length

      }
      this.ruleForm.inners.push(obj)
      // console.log(this.ruleForm.inners);
    },


    // 新增图片
    uploadImg(img) {
      let obj = {
        path: img.fileUrl,
        id: img.id,
        src: this.imgUrl + img.fileUrl
      }

      this.ruleForm.inners[img.Index].images.push(obj)

      // console.log(this.ruleForm);

    },

    removeImg(img) {
      img.id = img.id || (img.response && img.response.data.id)

      this.ruleForm.inners[img.Index].images = this.ruleForm.inners[img.Index].images.filter(t => t.id != img.id)
      // console.log(this.ruleForm);

    },


    // 处理图片
    processingImg(data) {
      let arr = JSON.parse(JSON.stringify(data))
      arr.map(t => {
        t.url = this.imgUrl + t.path
      })

      return arr
    },


    async getData() {
      this.loading = true
      await docDetails({
        businessId: this.$route.query.id,
        docCode: "new_pjfyj",
      }).then((res) => {
        let newObj = {
          inners: []
        }

        this.ruleForm = res.data.pjfyj || newObj;

        if (this.ruleForm.inners.length > 0) {
          // 处理数据
          this.ruleForm.inners.map(t => {
            t.dsr = t.dsr || {}
            t.images = t.images || []


            // 处理图片(用来显示上传图片)
            t.images2 = this.processingImg(t.images)

          })

        } else {
          let obj = {
            dsr: {},
            images: [],
            images2: [],

          }
          this.ruleForm.inners.push(obj)

          // 没有当事人数据 就用基础数据的当事人
          res.data.baseData?.dsrList?.map((t,i)=>{
            this.ruleForm.inners[i].dsr = t
          })
        }

        this.ruleForm.inners.map((t, i) => {
          t.id = (Math.random() * 10) * i
        })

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
  }


  .card {
    border-radius: 2px 2px 2px 2px;
    border: 1px solid #E4E4E4;
    padding: 15px 0;
    position: relative;
    margin-bottom: 15px;

    .del_btn {
      position: absolute;
      right: 8px;
      top: 4px;
      cursor: pointer;
      font-size: 18px;
    }
  }

}
</style>