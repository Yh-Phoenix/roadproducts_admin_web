<template>
  <div class="params">
    <el-form label-width="0" :inline="true" :model="formInline" ref="formInline">
      <el-row>
        <el-col :span="22">
          <el-row>
            <el-col :span="3">
              <el-form-item label-width="0" label="" prop="companyType" v-if="isPower">
                <el-select
                  @change="selectOrgType"
                  v-model="formInline.companyType"
                  clearable
                  placeholder="请选择公司类型"
                >
                  <el-option
                    v-for="item in companyTypeList"
                    :key="item.deptId"
                    :label="item.deptName"
                    :value="item.deptId"
                  ></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="3">
              <el-form-item label-width="0" label="" prop="companyId">
                <el-select
                  @change="companyChange"
                  v-model="formInline.companyId"
                  clearable
                  placeholder="请选择所属公司"
                >
                  <el-option
                    v-for="item in depList"
                    :key="item.deptId"
                    :label="item.deptName"
                    :value="item.deptId"
                  ></el-option>
                </el-select>
              </el-form-item>
            </el-col>

            <el-col :span="3">
              <el-form-item label-width="0" label="" prop="deptId">
                <el-cascader
                  clearable
                  placeholder="请选择部门名称"
                  v-model="formInline.deptId"
                  popper-class="cascader"
                  ref="cascader"
                  :key="cascaderKey"
                  :options="DWList"
                  :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                  expand-trigger="hover"
                ></el-cascader>
              </el-form-item>
            </el-col>

            <el-col :span="5">
              <el-form-item class="timeType_radio" label-width="100px"  label="统计时间" prop="timeType">
                <div class="searchDiv">
                  <div v-for="(item, index) in searchList" :key="index">
                    <span
                      @click="checkValuehandle(item)"
                      :class="item.value == checkValue ? 'cheValue' : ''"
                      >{{ item.label }}</span
                    >
                  </div>
                </div>
              </el-form-item>
            </el-col>
            <el-col :span="9">
              <el-form-item>
                <!-- 自定义时间的开始和结束日期 -->
                <el-date-picker
                  v-if="checkValue == 'CUSTOM'"
                  style="width: 150px; margin-right: 8px"
                  v-model="startTime"
                  type="datetime"
                  placeholder="开始日期"
                  value-format="yyyy-MM-dd HH:mm:ss"
                ></el-date-picker>
                <el-date-picker
                  v-if="checkValue == 'CUSTOM'"
                  style="width: 150px; margin-right: 8px"
                  v-model="endTime"
                  type="datetime"
                  placeholder="结束日期"
                  value-format="yyyy-MM-dd HH:mm:ss"
                ></el-date-picker>

                <!-- 月份选择 -->
                <el-select
                  v-if="checkValue == 'MONTH'"
                  v-model="formInline.month"
                  clearable
                  placeholder="请选择"
                >
                  <el-option
                    clearable
                    v-for="item in monthOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  >
                  </el-option>
                </el-select>

                <!-- 季度选择 -->
                <el-select
                  v-if="checkValue == 'QUARTER'"
                  style="width: 130px; margin-right: 8px"
                  v-model="formInline.quarter"
                  placeholder="选择季度"
                >
                  <el-option
                    v-for="item in quuarterOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>

                <el-radio-group v-if="checkValue == 'YEAR'" v-model="yearRadio">
                  <el-radio :label="'1'">前半年</el-radio>
                  <el-radio :label="'2'">后半年</el-radio>
                  <el-radio :label="'3'">其他</el-radio>
                </el-radio-group>

                <!-- 年份选择 -->
                <el-date-picker
                  v-if="checkValue == 'YEAR'"
                  :disabled="yearRadio == '3' ? false : true"
                  style="width: 130px; margin-left: 16px"
                  v-model="formInline.year"
                  type="year"
                  value-format="yyyy"
                  placeholder="选择年"
                ></el-date-picker>
              </el-form-item>
            </el-col>

            <el-col v-if="hasDelayRescue" :span="8">
              <el-form-item
                :label-width="!hasDelayRescue ? '0' : '90px'"
                label="延后救援"
                prop="isDelayedRescue"
              >
                <el-radio v-model="formInline.isDelayedRescue" label="1">是</el-radio>
                <el-radio v-model="formInline.isDelayedRescue" label="0">否</el-radio>
              </el-form-item>
            </el-col>
          </el-row>
        </el-col>

        <el-col :span="2">
          <el-button size="small" type="primary" @click="getData">查询</el-button>
          <el-button size="small" @click="resetForm('formInline')">重置</el-button>
          <slot></slot>
        </el-col>
      </el-row>
    </el-form>
    <el-tabs
      @tab-click="getData"
      v-model="formInline.clearanceType"
      v-if="isShowClearanceType && !isDetail"
    >
      <el-tab-pane label="全部" name="0"></el-tab-pane>
      <el-tab-pane label="事故" name="1"></el-tab-pane>
      <el-tab-pane label="故障" name="2"></el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import moment from "moment";
import { getDeptList, getDeptListByUser, getDepartmentTree } from "@/api/common.js";
export default {
  props: {
    handerQuery: {
      type: Function,
    },
    isShowClearanceType: {
      type: Boolean,
      default: true,
    },
    // 是否显示延后救援
    hasDelayRescue: {
      type: Boolean,
      default: false,
    },
    // 是否是质效服务详情
    isDetail: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    const currentYear = moment().format("YYYY");
    const currentMonth = moment().format("MM");
    const currentQuarter = Math.ceil(moment().month() / 3);
    return {
      depList: [],
      DWList: [],
      cascaderKey: 0,
      //公司类型数据
      companyTypeList: [],
      formInline: {
        isDelayedRescue: undefined,
        timeType: "MONTH",
        companyType: undefined,
        companyId: undefined,
        deptId: undefined,
        beginTime: undefined,
        endTime: undefined,
        clearanceType: "0",
        year: currentYear,
        month: null,
        quarter: currentQuarter.toString(),
      },
      startTime: "",
      endTime: "",
      radio: "MONTH",
      searchList: [
        { label: "月", value: "MONTH" },
        { label: "季", value: "QUARTER" },
        { label: "年", value: "YEAR" },
        { label: "自定义", value: "CUSTOM" },
      ],
      checkValue: "MONTH",
      monthOptions: Array.from(
        {
          length: 12,
        },
        (_, i) => ({
          label: `${i + 1}月`,
          value: `${i + 1}`.padStart(2, "0"), // 确保月份是两位数
        })
      ),
      quuarterOptions: Array.from(
        {
          length: 4,
        },
        (_, i) => ({
          label: `第${i + 1}季度`,
          value: `${i + 1}`,
        })
      ),
      quarter: "", // 季度
      month: "", // 月份
      yearRadio: "1", // 年
      yearOptions: [],
      isPower: false,
    };
  },

  mounted() {
    this.getDptData();
    // 判断是否是中队账号
    let flag = [0, 1, 2].indexOf(this.$store.getters.userInfo.dept.type);
    if (flag != -1) {
      this.isPower = true;
      return;
    }
    getDeptListByUser().then((res) => {
      this.depList = res.data;
    });
  },

  methods: {
    getSpan() {
      switch (this.checkValue) {
        case "MONTH":
          return 10;
        case "QUARTER":
          return 10;
        case "YEAR":
          return 13;
        case "YEAR":
          return 10;
      }
    },
    checkValuehandle(item) {
      this.checkValue = item.value;
      this.radio = item.value;
      this.formInline.statDateStr = null;
    },
    changeRadio(e) {
      this.formInline.statDateStr = null;
    },
    // 重置筛选条件
    resetForm(formName) {
      this.$nextTick(() => {
        this.checkValue = "MONTH";
        this.$refs[formName].resetFields();
        this.formInline.beginTime = "";
        this.formInline.endTime = "";
        this.formInline.statDateStr = null;
        this.formInline.clearanceType = "0";
        this.getData();
      });
    },
    // 公司类型选择方法
    async selectOrgType(v) {
      this.formInline.companyId = null;
      const { data } = await getDeptList({ ancestors: v, status: 0, type: 1 });
      this.depList = data;
    },

    // 获取公司类型列表
    async getDptData() {
      const res = await getDeptList({ parentId: 100, status: 0 });
      this.companyTypeList = res.data;
    },

    // 公司选择
    async companyChange(e) {
      if (!e) {
        this.formInline.companyId = undefined;
        this.formInline.companyName = undefined;
        this.formInline.deptId = undefined;
        this.DWList = [];
        return;
      }
      this.formInline.companyName = this.depList.find((i) => i.deptId == e).deptName;
      const res1 = await getDepartmentTree({ ancestors: e, isFilter: true });
      this.cascaderKey++;
      this.DWList = res1.data;
    },

    getData() {
      console.log(this.formInline);

      let params = { ...this.formInline };
      this.$delete(params, "year");
      this.$delete(params, "month");
      this.$delete(params, "quarter");
      if (this.checkValue == "MONTH") {
        // 月
        params.statDateStr = this.formInline.month
          ? `${this.formInline.year}-${this.formInline.month}`
          : "";
      } else if (this.checkValue == "QUARTER") {
        // 季度
        const quarter = parseInt(this.formInline.quarter);
        const month = (quarter - 1) * 3 + 1; // 季度对应的起始月份
        params.statDateStr = `${this.formInline.year}-${month
          .toString()
          .padStart(2, "0")}-01`;
      } else if (this.checkValue == "YEAR") {
        // 年
        if (this.yearRadio == "1" || this.yearRadio == "2") {
          // 上半年  下半年
          params.halfYear = this.yearRadio;
        } else if (this.yearRadio == "3") {
          params.statDateStr = this.formInline.year;
        }
      } else if (this.checkValue == "CUSTOM") {
        // 自定义
        params.startTime = this.startTime;
        params.endTime = this.endTime;
      }
      params.timeType = this.checkValue;

      params.clearanceType = params.clearanceType == 0 ? undefined : params.clearanceType;
      params.companyType =
        params.companyType == 102 ? 2 : params.companyType == 101 ? 1 : undefined;
      !this.hasDelayRescue && delete params.isDelayedRescue;
      console.log("paramas", params);
      this.handerQuery(params);
    },
  },
};
</script>

<style>
.cascader .el-cascader-panel .el-radio {
  width: 100%;
  height: 100%;
  z-index: 10;
  position: absolute;
  top: 10px;
  right: 10px;
}

.cascader .el-cascader-panel .el-radio__input {
  visibility: hidden;
}

.cascader .el-cascader-panel .el-cascader-node__postfix {
  top: 10px;
}
</style>

<style lang="scss" scoped>
.timeType_radio ::v-deep .el-radio {
  margin-right: 15px;
}

.params {
  padding: 15px 15px 0;
  background-color: #fff;
}
.searchDiv {
  display: flex;
  gap: 6px;
  background: #f5f7fa;
  padding: 3px;
  border-radius: 4px;

  span {
    padding: 6px 10px;
    cursor: pointer;
    border-radius: 4px;
    transition: all 0.3s ease;
    font-size: 13px;

    &:hover {
      background: #e6f1ff;
      color: #008aff;
    }
  }

  .cheValue {
    background: #008aff;
    color: white;
    box-shadow: 0 2px 4px rgba(0, 138, 255, 0.2);

    &:hover {
      background: #0077e6;
      color: white;
    }
  }
}
</style>
