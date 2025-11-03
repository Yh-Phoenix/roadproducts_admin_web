<template>
  <div class="tzs_comp" v-loading="loading">
    <h1 style="text-align: center;">事情经过</h1>
    <el-form v-if="!loading" :model="ruleForm" :rules="rules" label-width="0px" ref="ruleForm">
      <section class="section_card">
        <p style="display: flex;align-items: center;">
          <span style="text-indent: 2rem;">我叫</span>
          <el-form-item label="" style="width: 100px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
            <el-input v-model="dsrList.name" disabled placeholder="请输入内容"></el-input>
          </el-form-item>
          ,性别
          <el-form-item label="" style="width: 80px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
            <el-input v-model="dsrList.gender" placeholder="请输入内容"></el-input>
          </el-form-item>
          ,现年
          <el-form-item label=""  style="width: 80px;height: 20px;margin: 0px 8px 20px;">
            <el-input v-model="dsrList.age" placeholder="请输入内容"></el-input>
          </el-form-item>
          岁，单位及职
        </p>
        <p style="display: flex;align-items: center;">
          务
          <el-form-item label="" style="width: 150px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
            <el-input v-model="dsrList.occupation" placeholder="请输入内容"></el-input>
          </el-form-item>
          ,于本案关系
          <el-form-item label="" style="width: 300px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
            <el-input v-model="ruleForm.caseRelation" placeholder="请输入内容"></el-input>
          </el-form-item>
          ,
        </p>
        <p style="display: flex;align-items: center;">
          家庭住址
          <el-form-item label="" class="w_250" prop="caseNumber">
            <el-input v-model="dsrList.address" placeholder="请输入内容"></el-input>
          </el-form-item>
          ,联系电话
          <el-form-item label="" class="w_250" prop="caseNumber">
            <el-input v-model="dsrList.phone" placeholder="请输入内容"></el-input>
          </el-form-item>
          ,现
        </p>
        <p style="display: flex;align-items: center;margin-right: 440px;">
          就事故经过自述如下：
        </p>
        <p style="display: flex;align-items: center;">
          {{ ruleForm.baseData.accidentTimeStr || '' }}
          分左右，我驾驶
          <el-form-item label="" style="width: 120px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
            <el-input v-model="dsrList.carPlate" placeholder="请输入内容"></el-input>
          </el-form-item>
          ，由
          <el-form-item label="" style="width: 120px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
            <el-input v-model="ruleForm.dir1" placeholder="请输入内容"></el-input>
          </el-form-item>
          向
        </p>
        <p style="display: flex;align-items: center;">
          <el-form-item label="" style="width: 120px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
            <el-input v-model="ruleForm.dir2" placeholder="请输入内容"></el-input>
          </el-form-item>
          方向行驶，途径
          <el-form-item label="" style="width: 200px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
            <el-input v-model="ruleForm.accidentLocation" placeholder="请输入内容"></el-input>
          </el-form-item>
          处，因
          <el-form-item label="" style="width: 150px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
            <el-input v-model="ruleForm.baseData.type" placeholder="请输入内容" disabled></el-input>
          </el-form-item>

        </p>
        <p style="display: flex;align-items: center;">
          发生交通事故，事故发生后，路网工作人员对事故现场进行了勘查，拍照，测量，登记，绘图，
        </p>
        <p style="display: flex;align-items: center;">
          并放我在现场进行了确认，路产等损失共有
        </p>
        <p style="display: flex;align-items: center;">
          <el-form-item label="" style="width: 500px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
            <el-input disabled v-model="ruleForm.baseData.dsrList[0].lossesRecord" placeholder="请输入内容" type="textarea"></el-input>
          </el-form-item>
        </p>
      </section>






      <section style="display: flex; justify-content: center; padding: 25px 0">
        <el-button @click="$emit('close')">关闭</el-button>
        <el-button type="primary" @click="submitForm('ruleForm')">确定</el-button>
      </section>
    </el-form>
  </div>
</template>

<script>
import { docDetails, saveDoc } from "@/api/compensation/fileUpload.js";
import { getDept } from '@/api/system/dept'
export default {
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
      ruleForm: {
        caseRelation: undefined,
        dir1: undefined,
        dir2: undefined,
        accidentLocation: undefined,
        baseData: {}
      },
      dsrList:{},
      loading: true,
      rules: {
        address: [{ required: true, message: "请填写", trigger: "blur" }],
        time: [{ required: true, message: "请选择", trigger: "change" }],

      },
    };
  },

  mounted() {
    this.getData()
  },

  methods: {
    // 提交方法
    submitForm(formName) {
      this.$refs[formName].validate(async (valid) => {
        if (valid) {
          let params = JSON.parse(JSON.stringify(this.ruleForm));
          let baseData = JSON.parse(JSON.stringify(params.baseData))
          baseData.dsrList = [{...this.dsrList}]
          delete params.baseData
          saveDoc({ sqjg: params, baseData }, { businessId: this.$route.query.id, docCode: "new_sqjg", }).then(res => {
            if (res.code == 200) {
              this.loading = false
              this.$message.success('保存成功')
              this.$emit('close')
            }
          })

        }
      });
    },


    async getData() {
      this.loading = true
      await docDetails({
        businessId: this.$route.query.id,
        docCode: "new_sqjg",
      }).then((res) => {

        this.ruleForm = res.data.sqjg
        this.ruleForm.baseData = res.data.baseData
        this.dsrList =   res.data.baseData.dsrList[0] || {}
        this.loading = false



      })
    }

  },
};
</script>

<style lang="scss" scoped>
.tzs_comp {
  text-align: center;

  .section_card {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 600px;
    .w_250 {
      margin-bottom: 0px;
      margin: 0 10px;
    }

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