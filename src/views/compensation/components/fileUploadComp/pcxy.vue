<template>
  <div class="pcxy_comp" v-loading="loading">
    <el-form v-if="!loading" :model="ruleForm" :rules="rules" label-width="120px" ref="ruleForm" class="demo-ruleForm">

      <section class="section_card">
        <el-row>
          <el-col :span="8">
            <el-form-item class="w_250" label="赔偿协议编号" prop="baseData.protocolNumber">
              <el-input v-model="ruleForm.protocolNumber" placeholder="请输入内容"></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item class="w_250" label="公司名称" :prop="'baseData.companyName'">
              <el-input disabled v-model="ruleForm.baseData.companyName" placeholder="请输入内容"></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item class="w_250" label="中队名称" :prop="'baseData.deptName'">
              <el-input disabled v-model="ruleForm.baseData.deptName" placeholder="请输入内容"></el-input>
            </el-form-item>
          </el-col>

        </el-row>

        <el-row>
          <el-col :span="16">
            <el-form-item class="w_1" label="路段及方向" :prop="'baseData.accidentLocation'">
              <el-input disabled v-model="ruleForm.baseData.accidentLocation" placeholder="请输入内容"></el-input>
            </el-form-item>
          </el-col>
        </el-row>

      </section>

      <section class="section_card" v-for="(t, index) in ruleForm.ywrPersonList" :key="t.lossesInfoId">
        <div class="title table_title">
          <span>赔偿义务人{{ index + 1 }}</span>
          <!-- <div v-if="index == 0" class="add_table add_table2" @click="ywrPersonListAdd">新增义务人</div>
          <div v-else class="add_table add_table2" @click="ywrPersonListDel(t.lossesInfoId)">删除</div> -->

        </div>

        <el-table :data="[t]" border stripe>
          <el-table-column label="姓名" align="center">
            <!-- 自定义标题 -->
            <template slot-scope="scope" slot="header">
              <span class="star_required">
                {{ scope.column.label }}
              </span>
            </template>

            <!-- 自定义内容 -->
            <template slot-scope="scope">
              <el-form-item label-width="0px" :prop="'ywrPersonList.' + index + '.name'" :rules="[
    {
      required: true,
      message: '姓名不能为空',
      trigger: 'blur',
    },
  ]">
                <el-input placeholder="请输入" v-model="scope.row.name">
                </el-input>
              </el-form-item>
            </template>
          </el-table-column>

          <el-table-column label="车牌号码" align="center">

            <!-- 自定义内容 -->
            <template slot-scope="scope">
              <el-form-item label-width="0px" :prop="'ywrPersonList.' + index + '.carPlate'">
                <el-input placeholder="请输入" v-model="scope.row.carPlate">
                </el-input>
              </el-form-item>
            </template>
          </el-table-column>

          <el-table-column label="车型" align="center">

            <!-- 自定义内容 -->
            <template slot-scope="scope">
              <el-form-item label-width="0px" :prop="'ywrPersonList.' + index + '.carModel'">
                <el-input placeholder="请输入" v-model="scope.row.carModel">
                </el-input>
              </el-form-item>
            </template>
          </el-table-column>

          <el-table-column v-if="false" label="性别" align="center" width="130">
            <!-- 自定义标题 -->
            <template slot-scope="scope" slot="header">
              <span class="star_required">
                {{ scope.column.label }}
              </span>
            </template>

            <!-- 自定义内容 -->
            <template slot-scope="scope">
              <el-form-item label-width="0px" :prop="'ywrPersonList.' + index + '.gender'" :rules="[
    {
      required: true,
      message: '性别不能为空',
      trigger: 'change',
    },
  ]">
                <el-input placeholder="请输入" v-model="scope.row.gender">
                </el-input>
              </el-form-item>
            </template>
          </el-table-column>

          <el-table-column v-if="false" label="年龄" align="center" width="130">
            <!-- 自定义标题 -->
            <template slot-scope="scope" slot="header">
              <span class="star_required">
                {{ scope.column.label }}
              </span>
            </template>

            <!-- 自定义内容 -->
            <template slot-scope="scope">
              <el-form-item label-width="0px" :prop="'ywrPersonList.' + index + '.age'" :rules="[
    {
      required: true,
      message: '年龄不能为空',
      trigger: 'blur',
    },
  ]">
                <el-input placeholder="请输入" v-model="scope.row.age">
                </el-input>
              </el-form-item>
            </template>
          </el-table-column>

          <el-table-column v-if="false" label="单位名称" align="center">
            <!-- 自定义标题 -->
            <template slot-scope="scope" slot="header">
              <span>
                {{ scope.column.label }}
              </span>
            </template>

            <!-- 自定义内容 -->
            <template slot-scope="scope">
              <el-form-item label-width="0px" :prop="'ywrPersonList.' + index + '.deptName'">
                <el-input placeholder="请输入" v-model="scope.row.deptName">
                </el-input>
              </el-form-item>
            </template>
          </el-table-column>

          <el-table-column v-if="false" label="职业" align="center">
            <!-- 自定义标题 -->
            <template slot-scope="scope" slot="header">
              <span>
                {{ scope.column.label }}
              </span>
            </template>

            <!-- 自定义内容 -->
            <template slot-scope="scope">
              <el-form-item label-width="0px" :prop="'ywrPersonList.' + index + '.occupation'">
                <el-input placeholder="请输入" v-model="scope.row.occupation">
                </el-input>
              </el-form-item>
            </template>
          </el-table-column>

        </el-table>

        <div class="title second_title" style=" margin-top: 25px;">
          <div>路产损失清单</div>
          <!-- <div class="add_table " @click="lossesInfoListAdd(index)">添加</div> -->
        </div>

        <el-table :data="t.lossesInfoList" border stripe>
          <el-table-column label="路产名称" align="center">
            <!-- 自定义标题 -->
            <template slot-scope="scope" slot="header">
              <span class="star_required">
                {{ scope.column.label }}
              </span>
            </template>

            <!-- 自定义内容 -->
            <template slot-scope="scope">
              <el-form-item class="w_1" label-width="0px" :prop="'ywrPersonList.' + index + '.lossesInfoList.' + scope.$index + '.name'" :rules="[
    {
      required: true,
      message: '路产名称不能为空',
      trigger: 'change',
    },
  ]">
                <!-- <el-input placeholder="请输入" v-model="scope.row.name">
                </el-input> -->

                <el-select @change="lossesNameChange($event, index, scope.$index)" clearable class="mingcheng" v-model="scope.row.name" placeholder="请选择">
                  <el-option v-for="(item, index) in keywordList" :key="index" :label="item.name" :value="item.name"></el-option>
                </el-select>

              </el-form-item>
            </template>
          </el-table-column>

          <el-table-column label="单价" align="center" width="120">
            <!-- 自定义标题 -->
            <template slot-scope="scope" slot="header">
              <span class="star_required">
                {{ scope.column.label }}
              </span>
            </template>

            <!-- 自定义内容 -->
            <template slot-scope="scope">
              <el-form-item label-width="0px" :prop="'ywrPersonList.' + index + '.lossesInfoList.' + scope.$index + '.unitPrice'" :rules="[
    {
      required: true,
      message: '单价不能为空',
      trigger: 'blur',
    },
  ]">
                <el-input @change="changMoney($event, index, scope.$index)" placeholder="请输入" v-model="scope.row.unitPrice">
                </el-input>
              </el-form-item>
            </template>
          </el-table-column>

          <el-table-column label="数量" align="center" width="120">
            <!-- 自定义标题 -->
            <template slot-scope="scope" slot="header">
              <span class="star_required">
                {{ scope.column.label }}
              </span>
            </template>

            <!-- 自定义内容 -->
            <template slot-scope="scope">
              <el-form-item v-if="compensationMethod == 3" label-width="0px"
                :prop="'ywrPersonList.' + index + '.lossesInfoList.' + scope.$index + '.repairCount'" :rules="[
    {
      required: true,
      message: '数量不能为空',
      trigger: 'blur',
    },
  ]">
                <el-input @change="changMoney($event, index, scope.$index)" placeholder="请输入" v-model="scope.row.repairCount">
                </el-input>
              </el-form-item>

              <el-form-item v-else label-width="0px" :prop="'ywrPersonList.' + index + '.lossesInfoList.' + scope.$index + '.count'" :rules="[
    {
      required: true,
      message: '数量不能为空',
      trigger: 'blur',
    },
  ]">
                <el-input @change="changMoney($event, index, scope.$index)" placeholder="请输入" v-model="scope.row.count">
                </el-input>
              </el-form-item>

            </template>
          </el-table-column>

          <el-table-column label="单位" align="center" width="120">
            <!-- 自定义标题 -->
            <template slot-scope="scope" slot="header">
              <span class="star_required">
                {{ scope.column.label }}
              </span>
            </template>

            <!-- 自定义内容 -->
            <template slot-scope="scope">
              <el-form-item label-width="0px" :prop="'ywrPersonList.' + index + '.lossesInfoList.' + scope.$index + '.unit'" :rules="[
    {
      required: true,
      message: '单位不能为空',
      trigger: 'blur',
    },
  ]">
                <el-input placeholder="请输入" v-model="scope.row.unit">
                </el-input>
              </el-form-item>
            </template>
          </el-table-column>

          <el-table-column label="金额小计" align="center" width="120">
            <!-- 自定义内容 -->
            <template slot-scope="scope">
              <el-form-item label-width="0px" :prop="'ywrPersonList.' + index + '.lossesInfoList.' + scope.$index + '.subtotal'">
                <el-input disabled placeholder="自动计算" v-model="scope.row.subtotal">
                </el-input>
              </el-form-item>
            </template>
          </el-table-column>

          <el-table-column label="备注" align="center" width="170">
            <!-- 自定义内容 -->
            <template slot-scope="scope">
              <el-form-item label-width="0px" :prop="'ywrPersonList.' + index + '.lossesInfoList.' + scope.$index + '.remark'">
                <el-input placeholder="请输入" v-model="scope.row.remark">
                </el-input>
              </el-form-item>
            </template>
          </el-table-column>

          <!-- <el-table-column label="操作" align="center" width="120">
            <template slot-scope="scope">
              <el-button type="text" size="small"
                @click="lossesInfoListDel(index, scope.row.lossesInfoId)">删除</el-button>
            </template>
          </el-table-column> -->

          <template v-slot:append>
            <el-row style="display: flex;background-color: #ededed;">
              <div style="width: 77.2%;height: 100%;display: flex;justify-content: center;align-items: center;padding: 15px 0;border-right: 2px solid #dfe6ec;">
                合计
              </div>
              <div
                style=" flex: 1;height: 100%; display: flex;justify-content: center;align-items: center;padding: 5px 0;margin: 10px;box-sizing: border-box;background-color: #f7f7f7;">

                {{ t.totalAmount || '自动计算' }}
              </div>

            </el-row>
          </template>
        </el-table>

        <el-row style="margin-top: 15px;">
          <el-col :span="24">
            <el-form-item class="w_1" label="事件认定" :prop="'ywrPersonList.' + index + '.eventDesc'" style="width: 100%;">
              <el-input disabled type="textarea" :rows="4" placeholder="请输入" v-model="t.eventDesc">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>

      </section>

      <!-- <section class="section_card" style="margin-top: 15px;">
        <el-row>
          <el-col :span="24">
            <el-form-item class="w_250" label-width="170" label="路产赔偿办理单位经办人" prop="unitOperator">
              <el-input v-model="ruleForm.unitOperator" placeholder="请输入内容"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item class="w_250" label-width="170" label="路产赔偿办理单位负责人" prop="unitLeader">
              <el-input v-model="ruleForm.unitLeader" placeholder="请输入内容"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </section> -->

      <section style="display: flex; justify-content: center; padding: 25px 0">
        <el-button @click="$emit('close')">关闭</el-button>
        <el-button type="primary" @click="submitForm('ruleForm')">确定</el-button>
      </section>
    </el-form>
  </div>
</template>

<script>
import { docDetails, saveDoc } from "@/api/compensation/fileUpload.js";
import { getUserList } from "@/api/common";
import { debounce } from "@/utils/utils.js";
import { getkeywordItem } from "@/api/roadProducts/tReportAccidentInfo";

export default {
  props: {
    deptId: {
      type: [String, Number]
    },
    close: {
      type: Function,
      require: true
    },
    show: {
      type: Boolean
    },
    compensationMethod: {
      type: [String, Number]
    },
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
      loading: true,
      // 现场有无变动 1-有 0-无
      isChange: "1",
      ruleForm: { ywrPersonList: [], cbrPerson: undefined, baseData: { protocolNumber: undefined } },
      rules: {
        address: [{ required: true, message: "请填写", trigger: "blur" }],

        category: [{ required: true, message: "请选择", trigger: "change" }],
        source: [{ required: true, message: "请选择", trigger: "change" }],
        fsTime: [{ required: true, message: "请选择", trigger: "change" }],
        ddTime: [{ required: true, message: "请选择", trigger: "change" }],
        cbrPerson: [{ required: true, message: "请选择", trigger: "change" }],
        kcStartTime: [{ required: true, message: "请选择", trigger: "change" }],
        kcEndTime: [{ required: true, message: "请选择", trigger: "change" }],

        // baseData: {
        //   protocolNumber: [{ required: false, message: "请填写", trigger: "blur" }],
        //   accidentLocation: [{ required: true, message: "请填写", trigger: "blur" }],
        //   companyName: [{ required: true, message: "请填写", trigger: "blur" }],
        //   deptName: [{ required: true, message: "请填写", trigger: "blur" }],

        // },


      },
      // 事件类别集合
      categoryList: [
        {
          label: "损坏公共路产",
          value: "损坏公共路产",
        },
      ],
      // 用户列表
      userInfoList: [],


      keywordList: [],
    };
  },

  mounted() {
    this.$nextTick(() => {
      this.getData();
    });
  },

  methods: {

    // 选择路产名称
    lossesNameChange(v, ywrIndex, ssqdIndex) {
      const obj = this.keywordList.find(t => t.name == v)
      if (!obj) {
        return
      }
      // 单价
      this.ruleForm.ywrPersonList[ywrIndex].lossesInfoList[ssqdIndex].unitPrice = obj.unitPrice
      // 数量
      this.ruleForm.ywrPersonList[ywrIndex].lossesInfoList[ssqdIndex].repairCount = 1
      this.ruleForm.ywrPersonList[ywrIndex].lossesInfoList[ssqdIndex].count = 1
      this.ruleForm.ywrPersonList[ywrIndex].lossesInfoList[ssqdIndex].unit = obj.unit
      // 小计
      this.ruleForm.ywrPersonList[ywrIndex].lossesInfoList[ssqdIndex].subtotal = obj.subtotal

      this.changMoney(v, ywrIndex, ssqdIndex);

      // console.log(this.ruleForm.ywrPersonList[ywrIndex].lossesInfoList[ssqdIndex]);
    },

    // 计算价格
    changMoney(v, ywrIndex, ssqdIndex) {

      let currentObj = this.ruleForm.ywrPersonList[ywrIndex].lossesInfoList[ssqdIndex]

      let count = currentObj.count
      if (this.compensationMethod == 3) {
        count = currentObj.repairCount
      }


      currentObj.subtotal = Number(count) * Number(currentObj.unitPrice)

      let num = 0
      this.ruleForm.ywrPersonList[ywrIndex].lossesInfoList.map(t => {
        num += Number(t.subtotal || 0)
      })

      this.$set(this.ruleForm.ywrPersonList[ywrIndex], 'totalAmount', num)


    },


    // 路产损失清单添加
    lossesInfoListAdd(index) {
      let obj = {
        name: undefined,
        unitPrice: undefined,
        count: undefined,
        repairCount: undefined,
        unit: undefined,
        subtotal: undefined,
        remark: undefined,
        lossesInfoId: Date.now() * (Math.random() * 100)
      }

      this.ruleForm.ywrPersonList[index].lossesInfoList.push(obj)
    },

    // 路产损失清单删除
    lossesInfoListDel(index, id) {
      this.ruleForm.ywrPersonList[index].lossesInfoList = this.ruleForm.ywrPersonList[index].lossesInfoList.filter(t => t.lossesInfoId != id)
      this.ruleForm.ywrPersonList[index].totalAmount = 0
      this.ruleForm.ywrPersonList[index].lossesInfoList.map(t => {
        this.ruleForm.ywrPersonList[index].totalAmount += Number(t.subtotal || 0)
      })
    },

    remotekeywordItemList(keyname) {
      // 加个防抖
      debounce(this.getkeywordItemList(keyname), 500);
    },

    //根据关键字查询 损失清单列表
    async getkeywordItemList(keyname) {
      const res = await getkeywordItem(keyname);
      this.keywordList = res.data;
    },




    // 义务人添加
    ywrPersonListAdd() {

      this.ruleForm.ywrPersonList = this.ruleForm.ywrPersonList || [];

      let id = Date.now()
      let obj = {
        name: '',
        gender: '',
        age: '',
        deptName: '',
        occupation: '',
        lossesInfoId: String(id),
        lossesInfoList: [
          {
            name: '',
            unitPrice: '',
            count: '',
            repairCount: '',
            unit: '',
            subtotal: '',
            remark: '',
            lossesInfoId: String(id)
          }
        ]
      }


      this.ruleForm.ywrPersonList.push(obj)

      // let arr = this.ruleForm.ywrPersonList.slice();
      // arr.push(obj);


      // this.$set(this.ruleForm, 'ywrPersonList', arr)


      console.log(this.ruleForm);
    },
    // 义务人删除
    ywrPersonListDel(id) {
      this.ruleForm.ywrPersonList = this.ruleForm.ywrPersonList.filter(t => t.lossesInfoId != id);
      // console.log(this.ruleForm.ywrPersonList);
    },



    // 提交方法
    submitForm(formName) {
      console.log(this.ruleForm);
      this.$refs[formName].validate(async (valid) => {
        if (valid) {
          let params = JSON.parse(JSON.stringify(this.ruleForm));



          let baseData = JSON.parse(JSON.stringify(params.baseData))
          baseData.dsrList = params.ywrPersonList

          params.ywrPersonList.map((t, i) => {
            params.inners[i] = { dsr: {} }

            params.inners[i].dsr = t


          })

          // 处理承办人
          delete params.cbrPerson;
          delete params.ywrPersonList
          delete params.baseData





          saveDoc({ pcxy: params, baseData }, { businessId: this.$route.query.id, docCode: "new_pcxy", }).then(res => {
            if (res.code == 200) {
              this.loading = false
              this.$message.success('保存成功')
              this.$emit('close')
            }
          })

        }
      });
    },

    async userList() {
      let data = await getUserList({ deptId: this.deptId });
      this.userInfoList = data.rows;

    },

    async getData() {
      this.loading = true
      await docDetails({
        businessId: this.$route.query.id,
        docCode: "new_pcxy",
      }).then((res) => {
        res.data.cbrPerson = []

        this.ruleForm = res.data.pcxy || this.ruleForm;
        // 避免其他文书改了编号  导致编号对不上  所以直接用公共的
        this.ruleForm.protocolNumber = res.data.baseData?.protocolNumber || this.ruleForm.protocolNumber
        // 公共信息拿出来 方便用
        this.ruleForm.baseData = { ...res.data.baseData }

        // console.log(this.ruleForm)


        this.ruleForm.ywrPersonList = []

        if (this.ruleForm.inners && this.ruleForm.inners.length > 0) {

          //因为该页面是复制kybg的 所以需要处理数据结构
          this.ruleForm.inners.map(t => {
            if (this.ruleForm.baseData.accidentLocationType != 1) {
              t.dsr.eventDesc = t.dsr.eventDesc.replace("方向K" + this.ruleForm.baseData.stakeK + '+' + this.ruleForm.baseData.stakeM + 'm', '')

            } else {
              t.dsr.eventDesc = t.eventDesc
            }

            this.ruleForm.ywrPersonList.push({ ...t.dsr, eventDesc: t.dsr.eventDesc ? t.dsr.eventDesc : t.ssrd })
          })
        }
        // console.log(this.ruleForm.ywrPersonList);


        if (this.ruleForm.baseData && this.ruleForm.baseData.lossesInfoList) {
          this.keywordList = this.ruleForm.baseData.lossesInfoList
        }
        if (this.ruleForm.baseData.accidentLocationType != 1) {

          this.ruleForm.baseData.accidentLocation = this.ruleForm.baseData.accidentLocation.replace("方向K" + this.ruleForm.baseData.stakeK + '+' + this.ruleForm.baseData.stakeM + 'm', '')
        }

        // 如果没有义务人
        if (!this.ruleForm.ywrPersonList || this.ruleForm.ywrPersonList.length == 0) {

          let id = Math.floor(Date.now() * (Math.random() * 100))

          let ywrPersonObj = {
            name: '',
            gender: '',
            age: '',
            deptName: '',
            occupation: '',
            lossesInfoId: String(id),
            lossesInfoList: [
              {
                name: '',
                unitPrice: '',
                count: '',
                repairCount: '',
                unit: '',
                subtotal: '',
                remark: '',
                lossesInfoId: String(id)
              }
            ]
          }

          this.ruleForm.ywrPersonList = [ywrPersonObj]

          // 如果没有当事人 就拿基础数据里面的
          this.ruleForm.baseData?.dsrList?.map((t, i) => {
            t.lossesInfoId = String(id)
            t.lossesInfoList?.map(item => {
              item.lossesInfoId = Math.floor(Date.now() * (Math.random() * 100))
            })
            this.ruleForm.ywrPersonList[i] = t
          })
          // console.log(this.ruleForm.ywrPersonList);
        }

        this.ruleForm.ywrPersonList.map((t, i) => {
          // 在外面给一个路产损失id 路产损失集合也给一个 用来关联
          t.lossesInfoId = (t.name || '') + Date.now() + i
          if (t.lossesInfoList && t.lossesInfoList.length > 0) {
            t.lossesInfoList.map((item, index) => {
              item.lossesInfoId = t.lossesInfoId + (item.name || '') + index
            })
          }


        })

        // console.log(this.ruleForm.ywrPersonList);


        // if (this.ruleForm.baseData && this.ruleForm.baseData.dsrList) {
        //   // 把事情认定搬出来
        //   this.ruleForm.baseData?.dsrList.map(t => {

        //     this.ruleForm.ywrPersonList.map(item => {
        //       if (t.name == item.name || t.id == item.id) {
        //         item.eventDesc = t.eventDesc
        //       }
        //     })

        //   })
        // }

        // console.log(this.ruleForm);

        // 经办人没有就用基础数据的承办人(处理人)


        this.ruleForm.unitOperator = this.ruleForm.unitOperator || this.ruleForm.baseData?.clrList?.map(t => t.name).join(',')

        this.loading = false


      });
    },
  },
};
</script>

<style lang="scss" scoped>
$width: 250px;

.w_250 ::v-deep .el-input {
  width: $width;
}

.w_1 ::v-deep .el-input {
  width: 94.5%;
}

.w_1 ::v-deep .el-select {
  width: 94.5%;
}

// .kyjl_comp ::v-deep .el-form-item__content {
//   margin-left: 86px !important;
// }

.section_card {
  .title {
    font-weight: bold;
    color: #000;
    margin: 10px 0;
    font-weight: 800;
    position: relative;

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

      &.add_table2 {
        border-color: #000;
        color: #000;
        width: 80px;
      }
    }

    // 标题在中间
    &.second_title {
      display: flex;
      justify-content: center;
      align-items: center;

      .add_table {
        position: absolute;
        right: 0;
        height: initial;
      }

      &::after {
        width: 0;
        height: 0;
      }
    }

    &.table_title {
      display: flex;
      justify-content: space-between;
      align-items: center;

      &::after {
        height: 41%;
      }
    }

    &::after {
      content: "";
      display: inline-block;
      position: absolute;
      left: -8px;
      top: 50%;
      transform: translateY(-50%);
      width: 3px;
      height: 65%;
      background: #2f7ef5;
      border-radius: 25px 25px 25px 25px;
    }
  }

  ::v-deep.star_required {
    &::before {
      content: " *";
      display: inline-block;
      color: red;
    }
  }
}
</style>