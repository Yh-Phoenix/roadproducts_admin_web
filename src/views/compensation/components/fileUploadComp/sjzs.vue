<template>
    <div class="tzs_comp" v-loading="loading">
        <h1 style="text-align: center;">事情经过</h1>
      <el-form v-if="!loading" :model="ruleForm" :rules="rules" label-width="0px" ref="ruleForm">
        <section class="section_card">
            <p style="display: flex;align-items: center;">
             <span style="text-indent: 2rem;">我叫</span>
              <el-form-item label="" style="width: 100px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
                <el-input v-model="ruleForm.caseNumber" placeholder="请输入内容"></el-input>
              </el-form-item>
              ,性别
              <el-form-item label=""  style="width: 80px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
                <el-input v-model="ruleForm.caseNumber" placeholder="请输入内容"></el-input>
              </el-form-item>
              ,现年
              <el-form-item label="" prop="address" style="width: 80px;height: 20px;margin: 0px 8px 20px;">
                <el-input disabled v-model="ruleForm.address" placeholder="请输入内容"></el-input>
              </el-form-item>
              岁，单位及职
            </p>
          <p style="display: flex;align-items: center;">
            务
              <el-form-item label="" style="width: 150px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
                <el-input v-model="ruleForm.caseNumber" placeholder="请输入内容"></el-input>
              </el-form-item>
              ,于本案关系
              <el-form-item label="" style="width: 300px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
                <el-input v-model="ruleForm.caseNumber" placeholder="请输入内容"></el-input>
              </el-form-item>
            ,
        </p>
        <p style="display: flex;align-items: center;">
            家庭住址
              <el-form-item label="" class="w_250" prop="caseNumber">
                <el-input v-model="ruleForm.caseNumber" placeholder="请输入内容"></el-input>
              </el-form-item>
              ,联系电话
              <el-form-item label="" class="w_250" prop="caseNumber">
                <el-input v-model="ruleForm.caseNumber" placeholder="请输入内容"></el-input>
              </el-form-item>
            ,现
        </p>
        <p style="display: flex;align-items: center;margin-right: 440px;">
            就事故经过自述如下：
        </p>
        <p style="display: flex;align-items: center;">
            <el-form-item label=""  style="width: 70px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
                <el-input v-model="ruleForm.caseNumber" placeholder="请输入内容"></el-input>
              </el-form-item>
              年
              <el-form-item label=""  style="width: 70px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
                <el-input v-model="ruleForm.caseNumber" placeholder="请输入内容"></el-input>
              </el-form-item>
              月
              <el-form-item label=""  style="width: 70px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
                <el-input v-model="ruleForm.caseNumber" placeholder="请输入内容"></el-input>
              </el-form-item>
              日
              <el-form-item label=""  style="width: 70px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
                <el-input v-model="ruleForm.caseNumber" placeholder="请输入内容"></el-input>
              </el-form-item>
              时
              <el-form-item label=""  style="width: 70px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
                <el-input v-model="ruleForm.caseNumber" placeholder="请输入内容"></el-input>
              </el-form-item>
              分左右，我驾
       
        </p>
        <p style="display: flex;align-items: center;">
            驶
            <el-form-item label=""  style="width: 120px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
                <el-input v-model="ruleForm.caseNumber" placeholder="请输入内容"></el-input>
              </el-form-item>
            ，由
              <el-form-item label=""  style="width: 120px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
                <el-input v-model="ruleForm.caseNumber" placeholder="请输入内容"></el-input>
              </el-form-item>
              向
              <el-form-item label=""  style="width: 120px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
                <el-input v-model="ruleForm.caseNumber" placeholder="请输入内容"></el-input>
              </el-form-item>
              方向行驶，途径
        </p>
        <p style="display: flex;align-items: center;">
            <el-form-item label=""  style="width: 200px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
                <el-input v-model="ruleForm.caseNumber" placeholder="请输入内容"></el-input>
              </el-form-item>
           处，因
              <el-form-item label=""  style="width: 200px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
                <el-input v-model="ruleForm.caseNumber" placeholder="请输入内容"></el-input>
              </el-form-item>
           发生交通事故，事
        </p>
        <p style="display: flex;align-items: center;">
        故发生后，路网工作人员对事故现场进行了勘查，拍照，测量，登记，绘图，并放我在现场进行了确认，
        </p>
        <p style="display: flex;align-items: center;">
        路产等损失共有 
        <el-form-item label=""  style="width: 500px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
             <el-input v-model="ruleForm.caseNumber" placeholder="请输入内容" type="textarea"></el-input>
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
          time: undefined,
          address: undefined
  
        },
        loading: true,
        rules: {
          address: [{ required: true, message: "请填写", trigger: "blur" }],
          time: [{ required: true, message: "请选择", trigger: "change" }],
  
        },
  
        // 执法机构集合
        lawEnforcementAgencyList: []
      };
    },
  
    mounted() {
      this.getData()
      this.getCurrentDept()
    },
  
    methods: {
  
      // 获取当前登录账号的部门详情 需要拿里面的机构信息
      async getCurrentDept() {
        let { data } = await getDept(this.$store.state.user.userInfo.deptId)
        this.lawEnforcementAgencyList = data.lawEnforcementAgency.split('、').map(t => {
          return { label: t }
        })
  
        // 缴费单位默认第一个
        this.ruleForm.payFeeAddress = this.ruleForm.payFeeAddress || (this.lawEnforcementAgencyList[0] && this.lawEnforcementAgencyList[0].label)
      },
  
      // 当事人添加
      dsrAdd() {
        let dsr = {
          name: undefined,
          address: undefined,
          phone: undefined,
          idNumber: undefined,
          carPlate: undefined,
          carBrand: undefined,
          carModel: undefined,
          eventDesc: undefined,
          id: Date.now() * (Math.random() * 100)
        }
  
  
  
        if (!this.ruleForm.inners || this.ruleForm.inners.length == 0) {
          this.ruleForm.inners = []
        }
  
        this.ruleForm.inners.push({ dsr })
  
      },
  
      // 当事人删除
      dsrDel(id) {
  
        this.ruleForm.inners = this.ruleForm.inners.filter(t => t.dsr.id != id)
      },
  
      // 提交方法
      submitForm(formName) {
        this.$refs[formName].validate(async (valid) => {
          if (valid) {
            let params = JSON.parse(JSON.stringify(this.ruleForm));
            let baseData = JSON.parse(JSON.stringify(params.baseData))
  
            baseData.accidentTime = params.time
            baseData.accidentLocation = params.address
  
  
            baseData.dsrList = []
  
            params.inners.map((t, i) => {
  
              baseData.dsrList.push(t.dsr)
  
            })
  
            delete params.baseData
            delete params.time
            delete params.address
  
  
            saveDoc({ tzs: params, baseData }, { businessId: this.$route.query.id, docCode: "new_tzs", }).then(res => {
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
          docCode: "new_tzs",
        }).then((res) => {
  
          this.ruleForm = res.data.tzs
          // 公共信息拿出来 方便用
          this.ruleForm.baseData = res.data.baseData
          // 避免其他文书改了编号  导致编号对不上  所以直接用公共的
          this.ruleForm.caseNumber = res.data.baseData?.protocolNumber || this.ruleForm.caseNumber
  
          // 把事情认定搬出来
          this.ruleForm.baseData?.dsrList.map(t => {
  
            this.ruleForm.inners.map(item => {
              if (t.name == item.dsr.name || t.id == item.dsr.id) {
                item.dsr.eventDesc = t.eventDesc
                item.dsr.lossesInfoList = t.lossesInfoList
                item.dsr.lossesRecord = t.lossesRecord
              }
            })
  
          })
  
  
          // 时间地点用公共数据
          this.ruleForm.time = this.ruleForm.baseData.accidentTime
          this.ruleForm.address = this.ruleForm.baseData.accidentLocation
  
  
          if (!this.ruleForm.inners || this.ruleForm.inners.length == 0) {
            let dsr = {
              name: undefined,
              address: undefined,
              phone: undefined,
              idNumber: undefined,
              carPlate: undefined,
              carBrand: undefined,
              carModel: undefined,
              eventDesc: undefined,
              id: Date.now() * (Math.random() * 100)
            }
  
            this.ruleForm.inners = []
  
  
            this.ruleForm.inners.push({ dsr })
  
            // 如果没有数据 那就用基础数据里的当事人
            this.ruleForm.baseData?.dsrList?.map((t, i) => {
              this.ruleForm.inners[i].dsr = t
            })
  
  
          }
  
          // 设置默认法律法规条款
          this.ruleForm.flfg1 = this.ruleForm.flfg1 || 52
          this.ruleForm.flfg2 = this.ruleForm.flfg2 || 9
          this.ruleForm.lcpc1 = this.ruleForm.lcpc1 || 85
          this.ruleForm.lcpc2 = this.ruleForm.lcpc2 || 1
          this.ruleForm.lcpc3 = this.ruleForm.lcpc3 || 71
          this.ruleForm.lcpc4 = this.ruleForm.lcpc4 || 1
  
          // 缴费单位默认第一个
          this.ruleForm.payFeeAddress = this.ruleForm.payFeeAddress || (this.lawEnforcementAgencyList[0] && this.lawEnforcementAgencyList[0].label)
  
  
  
          // console.log(this.ruleForm);
  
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
        .w_250{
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