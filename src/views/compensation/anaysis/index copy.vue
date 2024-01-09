<!-- 赔补偿分析 -->
<template>
  <div class="app-container">
    <div class="params">
      <el-form :inline="true" :model="formInline">

        <el-col :span="5">
          <el-form-item label="公司类型">
            <el-select @change="changCompanyType" v-model="formInline.companyType" clearable placeholder="请选择公司类型">
              <el-option v-for="item in companyTypeList" :key="item.deptId" :label="item.deptName"
                :value="item.deptId"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="5">
          <el-form-item label="所属公司">
            <el-select v-model="formInline.companyId" clearable placeholder="请选择所属公司">
              <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                :value="item.deptId"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <!-- 筛选组件 -->
        <el-col :span="14">
          <el-form-item label="">
            <ParamsCard @parentQueryFn="getData"></ParamsCard>
          </el-form-item>
        </el-col>

      </el-form>
    </div>

  </div>
</template>

<script>
import moment from "moment";
import tChartOption from "../../echartsComponents/barChartOne";
import pChartOption from "../../echartsComponents/pieChartThree";
import pChartOption2 from "../../echartsComponents/pieChartFive";
import pChartOption3 from "../../echartsComponents/pieChartSix";
import { getClaimTotalInfo } from "@/api//compensation/anaysis.js";
import { getDeptList } from "@/api/common.js";
import * as echarts from 'echarts';
import ParamsCard from '@/components/ParamsCard';

export default {
  components: {
    ParamsCard
  },
  data() {
    return {
      t1Chart: null,
      gly: true,
      claimTimeincomeList: [],
      claimOrgListAmount: [],
      statClaimSummary: {},
      orgCountRankList: [],
      claimOrgList: [],
      claimTimeList: [],
      claimQuantityRankList: [],
      activeName: "",
      // 事件处理时间
      processTimeList: [],
      // 公司类型列表
      companyTypeList: [],
      // 公司列表
      depList: [],
      formInline: {
        companyId: '',
        companyType: "",
        timeType: 'MONTH'
        // year: moment(new Date()).format("YYYY"),
        // month: moment(new Date()).format('MM')
      },

      // 单选框绑定数据
      radio: '1',

      // 各月路赔发生情况做升序处理的数据
      // claimQuantityRankOrder: [],
      // 各月路赔收入情况做升序处理的数据
      // claimQuantityRankSrOrder: [],


    };
  },
  computed: {
    // 当前是按本月查询 还是本年查询
    queryType() {
      let str = this.formInline.timeType == 'MONTH' ? '(本月)' : '(本年)'
      if (this.formInline.timeType == 'CUSTOM') str = ''
      return str
    },



  },
  watch: {
    activeName: {
      handler(value) {
        if (value == 1) {
          const arr = this.claimTimeList.map((e) => {
            return {
              name: e.time + "月",
              value: e.claimCnt,
            };
          });
          // tChartOption.show(arr);
        }
        if (value == 2) {
          const arr = this.claimTimeList.map((e) => {
            return {
              name: e.time + "月",
              value: e.claimAmount,
            };
          });
          // tChartOption.show(arr);
        }
      },
    },
  },
  mounted() {
    this.getDptData();
    this.getData();

    // this.t1Chart = echarts.init(document.getElementById('t1Chart'));
  },
  methods: {

 
    async changCompanyType(e) {
      this.formInline.companyId = ''
      if (!e) {
        return
      }
      let { data } = await getDeptList({ parentId: e, status: 0 })
      this.depList = data
      console.log(data);
    },

    async getDptData() {
      const res = await getDeptList({ parentId: 100, status: 0 });
      this.companyTypeList = res.data;
    },
    async getData(propsObj) {
      const param = { ...this.formInline };
      console.log(propsObj);
      if (propsObj && propsObj.timeType == 'CUSTOM') {
        param.timeType = propsObj.timeType
        param.startTime = propsObj.startTime
        param.endTime = propsObj.endTime
      } else if (propsObj && propsObj.timeType != 'CUSTOM') {
        param.timeType = propsObj.timeType || 'MONTH'
      }

      this.formInline.timeType = propsObj?.timeType || this.formInline.timeType
  
      const res = await getClaimTotalInfo(param);
      console.log(res.data);

    },
  },
};
</script>

<style lang="scss" scoped>
.params {
  background-color: #fff;
  height: 65px;
  padding: 15px;
  box-sizing: border-box;

  .el-radio {
    margin-right: 10px;
  }
}

</style>
