<template>
  <div class="pjfyj_comp" v-loading="loading">
    <el-form :model="ruleForm" :rules="rules" label-width="120px" ref="ruleForm">

      <section class="section_card">
        <div class="title">
          <span>当事人证件信息</span>
          <!-- <div class="add_table" @click="innersAdd">添加</div> -->
        </div>


        <el-table :data="ruleForm.inners" border stripe>

          <el-table-column label="当事人" align="center" width="140">
            <!-- 自定义内容 -->
            <template slot-scope="scope">
              <el-form-item label-width="0px" :prop="'inners.' + scope.$index + '.dsr.name'">
                <el-input placeholder="请输入" v-model="scope.row.dsr.name">
                </el-input>
              </el-form-item>
            </template>

          </el-table-column>


          <el-table-column label="身份证(驾驶证)照片" align="center">

            <template slot-scope="scope">

              <upload style="float: none;margin-right: 15px;" @returnRes="uploadImg" @returnResDel="removeImg"
                :filesList="scope.row.sfz1" :different="'sfz1'" :Index="scope.$index" :isChange="true"
                :objParams="{ newStyle: true, beforeContent: '身份证(驾驶证)正',atmLimit:1 }"></upload>

              <upload style="float: none" @returnRes="uploadImg" @returnResDel="removeImg" :filesList="scope.row.sfz2"
                :different="'sfz2'" :Index="scope.$index" :isChange="true"
                :objParams="{ newStyle: true, beforeContent: '身份证(驾驶证)反',atmLimit:1 }"></upload>

            </template>

          </el-table-column>

          <el-table-column label="行驶证" align="center">

            <template slot-scope="scope">



              <upload style="float: none;margin-right: 15px;" @returnRes="uploadImg" @returnResDel="removeImg"
                :filesList="scope.row.xsz1" :different="'xsz1'" :Index="scope.$index" :isChange="true"
                :objParams="{ newStyle: true, beforeContent: '上传行驶证主页',atmLimit:1 }"></upload>


              <upload style="float: none" @returnRes="uploadImg" @returnResDel="removeImg" :filesList="scope.row.xsz2"
                :different="'xsz2'" :Index="scope.$index" :isChange="true"
                :objParams="{ newStyle: true, beforeContent: '上传行驶证副业',atmLimit:1 }"></upload>

            </template>

          </el-table-column>

          <el-table-column label="营业执照" align="center">

          <template slot-scope="scope">



            <upload style="float: none;margin-right: 15px;" @returnRes="uploadImg" @returnResDel="removeImg"
              :filesList="scope.row.yyzz1" :different="'yyzz1'" :Index="scope.$index" :isChange="true"
              :objParams="{ newStyle: true, beforeContent: '上传营业执照主页',atmLimit:1 }"></upload>


            <upload style="float: none" @returnRes="uploadImg" @returnResDel="removeImg" :filesList="scope.row.yyzz2"
              :different="'yyzz2'" :Index="scope.$index" :isChange="true"
              :objParams="{ newStyle: true, beforeContent: '上传营业执照副页',atmLimit:1 }"></upload>

          </template>

          </el-table-column>

          <!-- <el-table-column label="驾驶证" align="center" width="350">

            <template slot-scope="scope">

              <upload style="float: none" @returnRes="uploadImg" @returnResDel="removeImg"
                :filesList="scope.row.jszList2" :different="'jszList'" :Index="scope.$index" :isChange="true"
                :objParams="{ newStyle: true }"></upload>

            </template>

          </el-table-column> -->

          <el-table-column label="操作" align="center" width="70">
            <template slot-scope="scope">
              <el-button type="text" size="small" @click="innersDel(scope.$index)">删除</el-button>
            </template>
          </el-table-column>


        </el-table>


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
        sfz1: [],
        sfz2: [],
        xsz1: [],
        xsz2: [],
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

      // 照片集合 需要处理成对象 
      obj.inners.map(t => {
        delete t.sfzList
        delete t.xszList

        t.sfz1 = {
          path: t.sfz1[0]?.path,
          id: t.sfz1[0]?.id,
          url: t.sfz1[0]?.url,
        }
        t.sfz2 = {
          path: t.sfz2[0]?.path,
          id: t.sfz2[0]?.id,
          url: t.sfz2[0]?.url,
        }
        t.xsz1 = {
          path: t.xsz1[0]?.path,
          id: t.xsz1[0]?.id,
          url: t.xsz1[0]?.url,
        }
        t.xsz2 = {
          path: t.xsz2[0]?.path,
          id: t.xsz2[0]?.id,
          url: t.xsz2[0]?.url,
        }
        t.yyzz1 = {
          path: t.yyzz1[0]?.path,
          id: t.yyzz1[0]?.id,
          url: t.yyzz1[0]?.url,
        }
        t.yyzz2 = {
          path: t.yyzz2[0]?.path,
          id: t.yyzz2[0]?.id,
          url: t.yyzz2[0]?.url,
        }

      })

      let zfyj = {
        inners: obj.inners
      }
  console.log(1234655, obj.inners)
      if(!obj.inners[0].sfz1.path&&!obj.inners[0].sfz2.path&!obj.inners[0].xsz1.path&&!obj.inners[0].xsz2.path&&!obj.inners[0].yyzz1.path&&!obj.inners[0].yyzz2.path){
        this.$message.warning('照片必须至少上传一张！');
            this.loading = false
        return;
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
        sfz1: [],
        sfz2: [],
        xsz1: [],
        xsz2: [],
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
      // img.different: 身份证照片-sfzList 行驶证-xszList 驾驶证-jszList
      // img.different: 身份证照片(人像面)-sfz1 身份证照片(国徽面)-sfz2 行驶证(正面)-xsz1  行驶证(反面)-xsz2 
      let obj = {
        path: img.fileUrl,
        id: img.id,
        url: this.imgUrl + img.fileUrl,
        status: 1,
      }
      // 用来发请求传的值
      this.ruleForm.inners[img.Index][img.different].push(obj)


    },

    removeImg(img) {
      img.id = img.id || (img.response && img.response.data.id)

      this.ruleForm.inners[img.Index][img.different] = this.ruleForm.inners[img.Index][img.different].filter(t => t.id != img.id)
      // console.log(this.ruleForm);

    },

    async getData() {
      this.loading = true
      await docDetails({
        businessId: this.$route.query.id,
        docCode: "new_zfyj",
      }).then((res) => {

        let newObj = {
          inners: []
        }

        this.ruleForm = res.data.zfyj || newObj;

        if (this.ruleForm.inners && this.ruleForm.inners.length > 0) {
          // 处理数据
          this.ruleForm.inners.map(t => {
            t.dsr = t.dsr || {}
            // t.xszList = t.xszList || []
            // t.jszList = t.jszList || []
            // t.sfzList = t.sfzList || []
            t.sfz1 = t.sfz1 && t.sfz1.path ? this.processingImg([{ ...t.sfz1 }]) : []
            t.sfz2 = t.sfz2 && t.sfz2.path ? this.processingImg([{ ...t.sfz2 }]) : []
            t.xsz1 = t.xsz1 && t.xsz1.path ? this.processingImg([{ ...t.xsz1 }]) : []
            t.xsz2 = t.xsz2 && t.xsz2.path ? this.processingImg([{ ...t.xsz2 }]) : []
            t.yyzz1 = t.yyzz1 && t.yyzz1.path ? this.processingImg([{ ...t.yyzz1 }]) : []
            t.yyzz2 = t.yyzz2 && t.yyzz2.path ? this.processingImg([{ ...t.yyzz2 }]) : []
            // 处理图片(用来显示上传图片)
            // t.xszList2 = this.processingImg(t.xszList)
            // t.jszList2 = this.processingImg(t.jszList)
            // t.sfzList2 = this.processingImg(t.sfzList)
          })




        } else {
          let obj = {
            dsr: {},
            sfz1: [],
            sfz2: [],
            xsz1: [],
            xsz2: [],
          }
          this.ruleForm.inners.push(obj)
        }


        // 如果当事人名为空 那就用基础数据里面的
        if (!this.ruleForm.inners[0].dsr) {
          // this.ruleForm.inners[0].dsr = res.data.baseData


          res.data.baseData?.dsrList?.map((t,i) => {
            this.ruleForm.inners[i] = {
              dsr: JSON.parse(JSON.stringify(t)),
              sfz1: [],
              sfz2: [],
              xsz1: [],
              xsz2: [],
            }
            
          })
        }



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
}
</style>