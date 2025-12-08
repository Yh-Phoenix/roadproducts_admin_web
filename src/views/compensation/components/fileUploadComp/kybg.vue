<template>
  <div class="kyjl_comp" v-loading="loading">
    <el-form v-if="!loading" :model="ruleForm" :rules="rules" label-width="120px" ref="ruleForm" class="demo-ruleForm">
      <section class="section_card">
        <div class="title">事件信息</div>
        <el-row>
          <el-col :span="8">
            <el-form-item label="事件类别" prop="category">
              <el-select class="w_250" v-model="ruleForm.category" placeholder="请选择">
                <el-option v-for="(item, index) in categoryList" :key="index" :label="item.label" :value="item.value"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="事件来源" prop="source">
              <el-radio v-model="ruleForm.source" label="信息监控中心">信息监控中心</el-radio>
              <el-radio v-model="ruleForm.source" label="巡查">巡查</el-radio>
              <el-radio v-model="ruleForm.source" label="其他">其他</el-radio>
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item class="w_250" label="初次或补充勘查" prop="count">
              <!-- <el-input v-model="ruleForm.count" placeholder="请输入内容"></el-input> -->

              <el-select class="w_250" v-model="ruleForm.count" placeholder="请选择">
                <el-option v-for="(item, index) in countList" :key="index" :label="item.label" :value="item.label"></el-option>
              </el-select>

            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="8">
            <el-form-item class="w_250" label="事件时间" prop="fsTime">
              <el-date-picker disabled @input="$forceUpdate()" clearable v-model="ruleForm.fsTime" type="datetime" format="yyyy-MM-dd HH:mm"
                value-format="yyyy-MM-dd HH:mm" placeholder="选择日期时间">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="16">
            <el-form-item class="w_1" label="事件地点" prop="address">
              <el-input disabled @input="$forceUpdate()" v-model="ruleForm.address" placeholder="请输入内容"></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="8" v-if="!loading">
            <el-form-item label="承办人" prop="cbrPerson">
              <el-select ref="cbrPerson" @change="cbrPersonChange" class="w_250" multiple v-model="ruleForm.cbrPerson" placeholder="请选择">
                <el-option v-for="(item, index) in userInfoList" :key="index" :label="item.nickName" :value="item.nickName"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="16">
            <el-form-item class="w_1" label="事件描述" prop="eventDesc">
              <el-input v-model="ruleForm.eventDesc" placeholder="请输入内容"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </section>

      <section class="section_card">
        <div class="title">现场信息</div>

        <el-row>
          <el-col :span="8">
            <el-form-item class="w_250" label="到达现场时间" prop="ddTime">
              <el-date-picker clearable v-model="ruleForm.ddTime" type="datetime" value-format="yyyy-MM-dd HH:mm" placeholder="选择日期时间">
              </el-date-picker>
            </el-form-item>
          </el-col>

          <el-col :span="16">
            <el-row>
              <el-col :span="11">
                <el-form-item label="现场勘察时间" prop="kcStartTime" class="w_250">
                  <el-date-picker clearable v-model="ruleForm.kcStartTime" type="datetime" value-format="yyyy-MM-dd HH:mm" placeholder="选择日期时间">
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="1">
                <span style="line-height: 36px">至</span>
              </el-col>
              <el-col :span="11">
                <el-form-item class="w_250" label-width="0px" label="" prop="kcEndTime">
                  <el-date-picker clearable v-model="ruleForm.kcEndTime" type="datetime" value-format="yyyy-MM-dd HH:mm" placeholder="选择日期时间">
                  </el-date-picker>
                </el-form-item>
              </el-col>
            </el-row>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="8">
            <el-form-item label="现场有无变动" prop="">
              <el-radio v-model="isChange" label="1">有</el-radio>
              <el-radio v-model="isChange" label="0">无</el-radio>
            </el-form-item>
          </el-col>

          <el-col :span="16" v-if="isChange == 1">
            <el-form-item class="w_1" label="变动记录" prop="changeRecord">
              <el-input v-model="ruleForm.changeRecord" placeholder="请输入内容"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </section>

      <section class="section_card" v-for="(t, index) in ruleForm.ywrPersonList" :key="t.lossesInfoId">
        <div class="title table_title">
          <span>赔偿义务人{{ index + 1 }}</span>
          <!-- <div v-if="index == 0" class="add_table " style="width: 80px;" @click="ywrPersonListAdd">新增义务人</div>
          <div v-else class="add_table " @click="ywrPersonListDel(t.lossesInfoId)">删除</div> -->

        </div>

        <el-table :data="[t]" border stripe>
          <el-table-column label="姓名" align="center" width="130">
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

          <el-table-column label="性别" align="center" width="130">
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
                <!-- <el-input placeholder="请输入" v-model="scope.row.gender">
                </el-input> -->
                <el-select style="width: 100px;" v-model="scope.row.gender" placeholder="请选择">
                  <el-option v-for="(item, index) in gender" :key="index" :label="item.label" :value="item.label"></el-option>
                </el-select>
              </el-form-item>
            </template>
          </el-table-column>

          <el-table-column label="年龄" align="center" width="130">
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

          <el-table-column width="180" label="车牌号码" align="center">
            <!-- 自定义标题 -->
            <template slot-scope="scope" slot="header">
              <span class="star_required">
                {{ scope.column.label }}
              </span>
            </template>
            <!-- 自定义内容 -->
            <template slot-scope="scope">
              <el-form-item label-width="0px" :prop="'ywrPersonList.' + index + '.carPlate'" :rules="[
                {
                  required: true,
                  message: '车牌号码不能为空',
                  trigger: 'blur',
                },
              ]">
                <el-input placeholder="请输入" v-model="scope.row.carPlate">
                </el-input>
              </el-form-item>
            </template>
          </el-table-column>

          <el-table-column width="180" label="车型" align="center">
            <!-- 自定义标题 -->
            <template slot-scope="scope" slot="header">
              <span class="star_required">
                {{ scope.column.label }}
              </span>
            </template>
            <!-- 自定义内容 -->
            <template slot-scope="scope">
              <el-form-item label-width="0px" :prop="'ywrPersonList.' + index + '.carModel'" :rules="[
                {
                  required: true,
                  message: '车型不能为空',
                  trigger: 'blur',
                },
              ]">
                <el-input placeholder="请输入" v-model="scope.row.carModel">
                </el-input>
              </el-form-item>
            </template>
          </el-table-column>

          <el-table-column label="所在单位及职业" align="center">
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
          <div class="add_table " @click="lossesInfoListAdd(index)">添加</div>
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

          <el-table-column label="操作" align="center" width="120">
            <template slot-scope="scope">
              <el-button type="text" size="small" @click="lossesInfoListDel(index, scope.row.lossesInfoId)">删除</el-button>
            </template>
          </el-table-column>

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

      </section>

      <section class="section_card" style="margin-top: 15px;">

        <div class="title table_title">
          <div>见证人</div>
          <div class="add_table" @click="jzrPersonListAdd">添加</div>
        </div>

        <el-table :data="ruleForm.jzrPersonList" border stripe>
          <el-table-column label="姓名" align="center" width="130">

            <!-- 自定义内容 -->
            <template slot-scope="scope">
              <el-form-item label-width="0px" :prop="'jzrPersonList.' + scope.$index + '.name'" :rules="[
                {
                  required: false,
                  message: '姓名不能为空',
                  trigger: 'blur',
                },
              ]">
                <el-input placeholder="请输入" v-model="scope.row.name">
                </el-input>
              </el-form-item>
            </template>
          </el-table-column>

          <el-table-column label="性别" align="center" width="130">

            <!-- 自定义内容 -->
            <template slot-scope="scope">
              <el-form-item label-width="0px" :prop="'jzrPersonList.' + scope.$index + '.gender'" :rules="[
                {
                  required: false,
                  message: '性别不能为空',
                  trigger: 'change',
                },
              ]">
                <!-- <el-input placeholder="请输入" v-model="scope.row.gender">
                </el-input> -->
                <el-select style="width: 100px;" v-model="scope.row.gender" placeholder="请选择">
                  <el-option v-for="(item, index) in gender" :key="index" :label="item.label" :value="item.label"></el-option>
                </el-select>
              </el-form-item>
            </template>
          </el-table-column>

          <el-table-column label="年龄" align="center" width="130">

            <!-- 自定义内容 -->
            <template slot-scope="scope">
              <el-form-item label-width="0px" :prop="'jzrPersonList.' + scope.$index + '.age'" :rules="[
                {
                  required: false,
                  message: '年龄不能为空',
                  trigger: 'blur',
                },
              ]">
                <el-input placeholder="请输入" v-model="scope.row.age">
                </el-input>
              </el-form-item>
            </template>
          </el-table-column>

          <el-table-column label="单位名称" align="center">
            <!-- 自定义标题 -->
            <template slot-scope="scope" slot="header">
              <span>
                {{ scope.column.label }}
              </span>
            </template>

            <!-- 自定义内容 -->
            <template slot-scope="scope">
              <el-form-item label-width="0px" :prop="'jzrPersonList.' + scope.$index + '.deptName'">
                <el-input placeholder="请输入" v-model="scope.row.deptName">
                </el-input>
              </el-form-item>
            </template>
          </el-table-column>

          <el-table-column label="职业" align="center">
            <!-- 自定义标题 -->
            <template slot-scope="scope" slot="header">
              <span>
                {{ scope.column.label }}
              </span>
            </template>

            <!-- 自定义内容 -->
            <template slot-scope="scope">
              <el-form-item label-width="0px" :prop="'jzrPersonList.' + scope.$index + '.occupation'">
                <el-input placeholder="请输入" v-model="scope.row.occupation">
                </el-input>
              </el-form-item>
            </template>
          </el-table-column>

          <el-table-column label="操作" align="center" width="120">
            <template slot-scope="scope">
              <el-button type="text" size="small" @click="jzrPersonListDel(scope.row.jzrId)">删除</el-button>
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
import { docDetails, saveDoc } from "@/api/compensation/fileUpload.js";
import { getUserList } from "@/api/common";
import { debounce } from "@/utils/utils.js";
import { getkeywordItem } from "@/api/roadProducts/tReportAccidentInfo";
import moment from "moment";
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
      countList: [
        { label: '初次' },
        { label: '补充' },
      ],
      gender: [
        {
          label: '男',
        },
        {
          label: '女',
        },
      ],
      loading: true,
      // 现场有无变动 1-有 0-无
      isChange: "1",
      ruleForm: { address: undefined },
      rules: {
        address: [{ required: true, message: "请填写", trigger: "blur" }],

        category: [{ required: true, message: "请选择", trigger: "change" }],
        source: [{ required: true, message: "请选择", trigger: "change" }],
        fsTime: [{ required: true, message: "请选择", trigger: "change" }],
        ddTime: [{ required: true, message: "请选择", trigger: "change" }],
        cbrPerson: [{ required: true, message: "请选择", trigger: "change" }],
        kcStartTime: [{ required: true, message: "请选择", trigger: "change" }],
        kcEndTime: [{ required: true, message: "请选择", trigger: "change" }],
      },
      // 事件类别集合
      categoryList: [
        {
          label: "损坏公路路产",
          value: "损坏公路路产",
        },
      ],
      // 用户列表
      userInfoList: [],


      keywordList: [],
    };
  },

  created() {
  },

  mounted() {
    this.$nextTick(async () => {
      await this.userList();
      await this.getData();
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
        unit: undefined,
        subtotal: undefined,
        remark: undefined,
        repairCount: undefined,
        lossesInfoId: Date.now() * (Math.random() * 100)
      }

      this.ruleForm.ywrPersonList[index].lossesInfoList = this.ruleForm.ywrPersonList[index].lossesInfoList || []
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


    // 见证人添加
    jzrPersonListAdd() {
      this.ruleForm.jzrPersonList = this.ruleForm.jzrPersonList || new Array();

      let obj = {
        name: undefined,
        gender: undefined,
        age: undefined,
        deptName: undefined,
        occupation: undefined,
        jzrId: Date.now() * (Math.random() * 10) * (this.ruleForm.ywrPersonList.length + 1),
      }
      this.ruleForm.jzrPersonList.push(obj);

    },

    // 见证人删除
    jzrPersonListDel(id) {
      this.ruleForm.jzrPersonList = this.ruleForm.jzrPersonList.filter(t => t.jzrId != id);
    },

    // 义务人添加
    ywrPersonListAdd() {
      this.ruleForm.ywrPersonList = this.ruleForm.ywrPersonList || new Array();

      let obj = {
        name: undefined,
        gender: undefined,
        age: undefined,
        deptName: undefined,
        occupation: undefined,
        carPlate: undefined,
        carModel: undefined,
        lossesInfoId: Date.now() * (Math.random() * 10) * (this.ruleForm.ywrPersonList.length + 1),
        lossesInfoList: [
          {
            name: undefined,
            unitPrice: undefined,
            count: undefined,
            repairCount: undefined,
            unit: undefined,
            subtotal: undefined,
            remark: undefined,
            lossesInfoId: Date.now() * (Math.random() * 100)
          }
        ]

      };
      this.ruleForm.ywrPersonList.push(obj);
    },
    // 义务人删除
    ywrPersonListDel(id) {
      this.ruleForm.ywrPersonList = this.ruleForm.ywrPersonList.filter(t => t.lossesInfoId != id);
      // console.log(this.ruleForm.ywrPersonList);
    },

    // 承办人选择器
    cbrPersonChange(e) {

      // this.ruleForm.cbrPerson = e
      // this.$set(this.ruleForm,'cbrPerson',e)
      let arr = [];
      e.map((t) => {
        // 从用户列表找到对应的用户
        let findObj = this.userInfoList.find((item) => t == item.nickName);

        if (findObj) {
          let newObj = {
            id: findObj.userId,
            name: findObj.nickName,
            gender: findObj.sex == 0 ? "男" : findObj.sex == 1 ? "女" : "",
            // age:findObj.age,
            // idNumber:findObj.idNumber,
            // occupation:findObj.occupation,
            phone: findObj.phonenumber,
            deptName: findObj.dept.deptName,
          };


          arr.push(newObj);

          // console.log(this.ruleForm.cbrPerson);
        }
      });
      // 添加到承办人列表
      this.ruleForm.cbrPersonList = arr;
      // this.$forceUpdate()
    },

    // 提交方法
    submitForm(formName) {
      this.$refs[formName].validate(async (valid) => {
        if (valid) {
          let params = JSON.parse(JSON.stringify(this.ruleForm));

          let baseData = JSON.parse(JSON.stringify(params.baseData))
          baseData.accidentLocation = params.address
          baseData.accidentTime = params.fsTime
          baseData.eventDesc = params.eventDesc

          // params.cbrPersonList = [];
          // params.cbrPerson.map((t) => {
          //   // 从用户列表找到对应的用户
          //   let findObj = this.userInfoList.find((item) => t == item.nickName);

          //   if (findObj) {
          //     let newObj = {
          //       id: findObj.userId,
          //       name: findObj.nickName,
          //       gender: findObj.sex == 0 ? "男" : findObj.sex == 1 ? "女" : "",
          //       // age:findObj.age,
          //       // idNumber:findObj.idNumber,
          //       // occupation:findObj.occupation,
          //       phone: findObj.phonenumber,
          //       deptName: findObj.dept.deptName,
          //     };

          //     // 添加到承办人列表
          //     params.cbrPersonList.push(newObj);

          //     // console.log(this.ruleForm.cbrPerson);
          //   }
          // });


          // params.cbrPersonList = params.cbrPerson.split(',')

          // 处理承办人
          delete params.cbrPerson;

          delete params.baseData



          saveDoc({ kyjl: params, baseData }, { businessId: this.$route.query.id, docCode: "new_kyjl", }).then(res => {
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
        docCode: "new_kyjl",
      }).then((res) => {
        res.data.kyjl.cbrPerson = []

        this.ruleForm = res.data.kyjl ? JSON.parse(JSON.stringify(res.data.kyjl)) : this.ruleForm;
        this.ruleForm.baseData = res.data.baseData
        this.ruleForm.category = '损坏公路路产'
        // console.log(this.ruleForm);


        if (res.data.baseData && res.data.baseData.lossesInfoList) {
          this.keywordList = res.data.baseData.lossesInfoList
        }



        // 有变动记录 就改变单选框当前值
        this.isChange = this.ruleForm.changeRecord ? "1" : "0";

        // 事件时间
        this.ruleForm.fsTime = (res.data.baseData && res.data.baseData.accidentTime) || ''
        // 事件地点
        if (res.data.baseData && res.data.baseData.accidentLocation && this.ruleForm.baseData.accidentLocationType != 1) {
          this.ruleForm.address = res.data.baseData.accidentLocation.replace("方向K" + res.data.baseData.stakeK + '+' + res.data.baseData.stakeM + 'm', '')
          //  this.ruleForm.eventDesc =res.data.baseData.eventDesc.replace("方向K" + res.data.baseData.stakeK + '+' + res.data.baseData.stakeM + 'm', '')
          this.ruleForm.eventDesc = (res.data.baseData && res.data.baseData.eventDesc) || this.ruleForm.eventDesc
        } else {
          this.ruleForm.address = (res.data.baseData && res.data.baseData.accidentLocation) || '';
          // 事件描述
          this.ruleForm.eventDesc = (res.data.baseData && res.data.baseData.eventDesc) || this.ruleForm.eventDesc
        }





        // 承办人
        if (this.ruleForm.cbrPersonList && this.ruleForm.cbrPersonList.length > 0) {
          this.ruleForm.cbrPerson = this.ruleForm.cbrPersonList.map(t => t.name)
          // console.log(this.ruleForm.cbrPerson ,'@@');
          this.cbrPersonChange(this.ruleForm.cbrPerson)
        } else {
          this.ruleForm.cbrPerson = res.data.baseData?.clrList?.map(t => t.name)
          // console.log(this.ruleForm.cbrPerson);

          this.cbrPersonChange(this.ruleForm.cbrPerson)

        }



        // 如果没有义务人
        if (!this.ruleForm.ywrPersonList) {


          let ywrPersonObj = {
            name: undefined,
            gender: undefined,
            age: undefined,
            deptName: undefined,
            carPlate: undefined,
            carModel: undefined,
            occupation: undefined,
            lossesInfoList: [
              {
                name: undefined,
                unitPrice: undefined,
                count: undefined,
                repairCount: undefined,
                unit: undefined,
                subtotal: undefined,
                remark: undefined,
                lossesInfoId: Date.now()
              }
            ]
          }
          // 如果没有义务人 就拿基础数据里面的义务人(创建工单填报的)
          this.ruleForm.ywrPersonList = res.data.baseData && res.data.baseData.dsrList && res.data.baseData.dsrList.length > 0 ? res.data.baseData.dsrList : [ywrPersonObj]

          // this.ruleForm.ywrPersonList = [ywrPersonObj]

        }

        this.ruleForm.ywrPersonList.map((t, i) => {
          // 在外面给一个路产损失id 路产损失集合也给一个 用来关联
          t.lossesInfoId = (t.name || '') + Date.now() + i
          t.lossesInfoList?.map((item, index) => {
            item.lossesInfoId = t.lossesInfoId + (item.name || '') + index
          })

        })

        // 如果有见证人集合 就加个id
        if (this.ruleForm.jzrPersonList && this.ruleForm.jzrPersonList.length > 0) {
          this.ruleForm.jzrPersonList.map(t => {
            t.jzrId = Date.now() * (Math.random() * 10) * (this.ruleForm.ywrPersonList.length + 1)
          })
        }

        // console.log(this.ruleForm.ywrPersonList);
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