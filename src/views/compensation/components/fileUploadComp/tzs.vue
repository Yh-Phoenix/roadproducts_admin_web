<template>
  <div class="tzs_comp" v-loading="loading">
    <el-form v-if="!loading" :model="ruleForm" :rules="rules" label-width="120px" ref="ruleForm">
      <section class="section_card">
        <el-row>
          <el-col :span="8">
            <el-form-item label="编号" prop="caseNumber">
              <el-input v-model="ruleForm.caseNumber" placeholder="请输入内容"></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item class="w_250" label="事件日期" prop="time">
              <el-date-picker disabled @input="$forceUpdate()" clearable v-model="ruleForm.time" type="datetime" value-format="yyyy-MM-dd HH:mm"
                placeholder="选择日期时间">
              </el-date-picker>
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="事件地点" prop="address">
              <el-input disabled v-model="ruleForm.address" placeholder="请输入内容"></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <div v-for="(item, index) in ruleForm.inners" :key="item.dsr.id + index">
          <div class="title second_title">
            <span>当事人</span>
            <!-- <div v-if="index == 0" class="add_table" @click="dsrAdd">添加</div>
            <div v-else class="add_table" @click="dsrDel(item.dsr.id)">删除</div> -->
          </div>

          <div class="card" style="padding-right: 15px;">
            <el-row>
              <el-col :span="8">
                <el-form-item label="姓名" :prop="'inners.' + index + '.dsr.name'" :rules="[
    {
      required: true,
      message: '姓名不能为空',
      trigger: 'blur',
    },
  ]">
                  <el-input v-model="item.dsr.name" placeholder="请输入内容"></el-input>
                </el-form-item>
              </el-col>

              <el-col :span="8">
                <el-form-item label="电话" :prop="'inners.' + index + '.dsr.phone'" :rules="[
    {
      required: true,
      message: '电话不能为空',
      trigger: 'blur',
    },
  ]">
                  <el-input v-model="item.dsr.phone" placeholder="请输入内容"></el-input>
                </el-form-item>
              </el-col>

              <el-col :span="8">
                <el-form-item label="身份证号" :prop="'inners.' + index + '.dsr.idNumber'" :rules="[
    {
      required: true,
      message: '姓名不能为空',
      trigger: 'blur',
    },
  ]">
                  <el-input v-model="item.dsr.idNumber" placeholder="请输入内容"></el-input>
                </el-form-item>
              </el-col>

            </el-row>
            <el-row>
              <el-col :span="8">
                <el-form-item label="住址" :prop="'inners.' + index + '.dsr.address'" :rules="[
    {
      required: false,
      message: '姓名不能为空',
      trigger: 'blur',
    },
  ]">
                  <el-input v-model="item.dsr.address" placeholder="请输入内容"></el-input>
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
                  <el-input v-model="item.dsr.carPlate" placeholder="请输入内容"></el-input>
                </el-form-item>
              </el-col>

              <el-col :span="8">
                <el-form-item label="车辆品牌" :prop="'inners.' + index + '.dsr.carBrand'" :rules="[
    {
      required: true,
      message: '姓名不能为空',
      trigger: 'blur',
    },
  ]">
                  <el-input v-model="item.dsr.carBrand" placeholder="请输入内容"></el-input>
                </el-form-item>
              </el-col>

            </el-row>

            <el-row>
              <el-col :span="8">
                <el-form-item label="车型" :prop="'inners.' + index + '.dsr.carModel'" :rules="[
    {
      required: false,
      message: '姓名不能为空',
      trigger: 'blur',
    },
  ]">
                  <el-input v-model="item.dsr.carModel" placeholder="请输入内容"></el-input>
                </el-form-item>
              </el-col>
            </el-row>

            <el-row>
              <el-col :span="24">
                <el-form-item class="w_1" label="事件认定" :prop="'inners.' + index + '.dsr.eventDesc'" style="width: 100%;">
                  <el-input disabled :rows="4" type="textarea" placeholder="请输入" v-model="item.dsr.eventDesc">
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </div>

        </div>

        <el-row>
          <el-col :span="8">
            <el-form-item label-width="120px" label="缴费单位地址" prop="payFeeAddress">
              <!-- <el-input v-model="ruleForm.payFeeAddress" placeholder="请输入内容"></el-input> -->
              <el-select v-model="ruleForm.payFeeAddress" placeholder="请选择">
                <el-option v-for="item in lawEnforcementAgencyList" :key="item.label" :label="item.label" :value="item.label">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item class="w_250" label="签收日期" prop="ysTime">
              <el-date-picker @input="$forceUpdate()" clearable v-model="ruleForm.ysTime" type="date" value-format="yyyy-MM-dd" placeholder="选择日期时间">
              </el-date-picker>
            </el-form-item>
          </el-col>

        </el-row>

        <p style="display: flex;align-items: center;">
          <span>法律法规依据：违法了《中国人民共和国公路法》第</span>
          <el-form-item style="width: 60px;height: 20px;margin: 0px 8px 20px;" label-width="0" label="">
            <el-input oninput="value=value.replace(/[^0-9]/g,'')" v-model="ruleForm.flfg1"></el-input>
          </el-form-item>
          <span>条，《公路安全保护条例》第</span>
          <el-form-item style="width: 60px;height: 20px;margin: 0px 8px 20px;" label-width="0" label="" prop="">
            <el-input oninput="value=value.replace(/[^0-9]/g,'')" v-model="ruleForm.flfg2"></el-input>
          </el-form-item>
          <span>条</span>
        </p>

        <p style="display: flex;align-items: center;">
          <span>路产赔偿决定：根据《中国人民共和国公路法》第</span>
          <el-form-item style="width: 60px;height: 20px;margin: 0px 8px 20px;" label-width="0" label="">
            <el-input oninput="value=value.replace(/[^0-9]/g,'')" v-model="ruleForm.lcpc1"></el-input>
          </el-form-item>
          <span>条、第</span>
          <el-form-item style="width: 60px;height: 20px;margin: 0px 8px 20px;" label-width="0" label="">
            <el-input oninput="value=value.replace(/[^0-9]/g,'')" v-model="ruleForm.lcpc2"></el-input>
          </el-form-item>
          <span>款，《公路安全保护条例》第</span>
          <el-form-item style="width: 60px;height: 20px;margin: 0px 8px 20px;" label-width="0" label="" prop="">
            <el-input oninput="value=value.replace(/[^0-9]/g,'')" v-model="ruleForm.lcpc3"></el-input>
          </el-form-item>
          <span>条、第</span>
          <el-form-item style="width: 60px;height: 20px;margin: 0px 8px 20px;" label-width="0" label="">
            <el-input oninput="value=value.replace(/[^0-9]/g,'')" v-model="ruleForm.lcpc4"></el-input>
          </el-form-item>
          <span>款的规定</span>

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
              // item.dsr.eventDesc = t.eventDesc
           
              if (this.ruleForm.baseData.accidentLocationType != 1) {
                item.dsr.eventDesc = item.dsr.eventDesc.replace("方向K" + this.ruleForm.baseData.stakeK + '+' + this.ruleForm.baseData.stakeM + 'm', '')
              } else {
                item.dsr.eventDesc = t.eventDesc
              }

              item.dsr.lossesInfoList = t.lossesInfoList
              item.dsr.lossesRecord = t.lossesRecord
            }
          })

        })


        // 时间地点用公共数据
        this.ruleForm.time = this.ruleForm.baseData.accidentTime
        this.ruleForm.address = this.ruleForm.baseData.accidentLocation

  if (res.data.baseData && res.data.baseData.accidentLocation && this.ruleForm.baseData.accidentLocationType != 1) {
          this.ruleForm.address = res.data.baseData.accidentLocation.replace("方向K" + res.data.baseData.stakeK + '+' + res.data.baseData.stakeM + 'm', '')
    
        } else {
          this.ruleForm.address = (res.data.baseData && res.data.baseData.accidentLocation) || '';
        }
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
    border: 1px solid #e4e4e4;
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