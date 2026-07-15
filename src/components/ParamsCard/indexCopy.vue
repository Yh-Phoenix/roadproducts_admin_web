<template>
  <div class="params-card">
    <el-form
      :inline="true"
      :model="formInline"
      style="display: flex; align-items: center"
    >
      <el-row style="width: 100%">
        <!-- 统计时间标签 -->
        <el-col :span="7">
          <el-form-item label="统计时间">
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

        <!-- 日期选择部分 -->
        <el-col :span="15">
          <el-form-item>
            <!-- 自定义时间的开始和结束日期 -->
            <el-date-picker
              v-if="checkValue == 'CUSTOM'"
              style="width: 150px; margin-right: 8px"
              v-model="startTime"
              :type="timeType==1?'date':'datetime'"
              placeholder="开始日期"
              :value-format="timeType==1?'yyyy-MM-dd':'yyyy-MM-dd HH:mm:ss'"
            ></el-date-picker>
            <el-date-picker
              v-if="checkValue == 'CUSTOM'"
              style="width: 150px; margin-right: 8px"
              v-model="endTime"
              :type="timeType==1?'date':'datetime'"
              placeholder="结束日期"
            :value-format="timeType==1?'yyyy-MM-dd':'yyyy-MM-dd HH:mm:ss'"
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

        <!-- 查询按钮 -->
        <el-col :span="1">
          <el-form-item>
            <el-button type="primary" @click="queryFn">查询</el-button>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script>
import moment from "moment";
export default {
  data() {
    const currentYear = moment().format("YYYY");
    const currentMonth = moment().format("MM");
    const currentQuarter = Math.ceil(moment().month() / 3);
    return {
      formInline: {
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
      month: "", // 月份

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

      yearRadio: "1", // 年
      yearOptions: [],
    };
  },
  props: ["Datetimerange",'timeType'],
  methods: {
    checkValuehandle(item) {
      this.checkValue = item.value;
      this.radio = item.value;
      this.formInline.statDateStr = null;
    },
    changeRadio(e) {
      this.formInline.statDateStr = null;
    },

    queryFn() {
      let params = {
        timeType: this.checkValue,
      };

      console.log("radio", this.checkValue);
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
        if(this.timeType==1){
 params.startTime = this.startTime+' 00:00:00';
        params.endTime = this.endTime+' 23:59:59';
        }else{
 params.startTime = this.startTime;
        params.endTime = this.endTime;
        }
       
      }
      console.log("params", params);
      this.$emit("parentQueryFn", params);
    },
    // changeTJSJ(){
    //     console.log(this.radio);
    // }
  },
  mounted() {},
};
</script>

<style lang="scss" scoped>
.my-radio {
  width: 100%;
  height: 100%;
}

.params-card ::v-deep .el-form-item {
  margin-bottom: 0;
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
