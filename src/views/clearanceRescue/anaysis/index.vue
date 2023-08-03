<!-- 清障救援分析 -->
<template>
  <div class="app-container">

    <div class="params">
      <el-form :inline="true" :model="formInline">

        <el-row>
          <el-col :span="5">
            <el-form-item label="所属公司" prop="companyId">
              <el-select v-model="formInline.companyId" clearable placeholder="请选择运营公司">
                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                  :value="item.deptId"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="4">
            <el-form-item label="统计时间">
              <el-radio v-model="radio" label="1" style="margin-bottom: 5px;">按年</el-radio>
              <el-radio v-model="radio" label="2">按月</el-radio>
            </el-form-item>
          </el-col>

          <el-col :span="4" v-if="radio == 1">
            <el-form-item label="年">
              <el-date-picker v-model="formInline.date" type="year" placeholder="选择年">
              </el-date-picker>
            </el-form-item>
          </el-col>

          <el-col :span="4" v-else>
            <el-form-item label="月">
              <el-date-picker v-model="formInline.month" value-format="MM" type="month" placeholder="选择月">
              </el-date-picker>
            </el-form-item>
          </el-col>

          <el-form-item>
            <el-button type="primary" @click="onSubmit">查询</el-button>
          </el-form-item>

        </el-row>
      </el-form>
    </div>

    <div class="item-card-list">

      <ItemCard :list="t" v-for="(t, i) in itemCardData" :key="i + Date.now()"> </ItemCard>

    </div>

    <div class="chart-card-list">

      <ChartCard :title="'各公司清障救援工单占比统计'">

        <div ref="pbcChart-gd" style="width: 70%; height: 235px; margin: 0 auto;"></div>

      </ChartCard>

      <ChartCard :title="'各公司清障救援工单数（次）统计'">
        <div ref="tChart-gd" style="height: 314px; width: 100%"></div>
        <!-- <div ref="pbcChart" style="width: 70%; height: 235px; margin: 0 auto;"></div> -->

      </ChartCard>


      <ChartCard :title="'各公司清障救援作业里程（km）统计'">
        <div ref="tChart" style="height: 314px; width: 100%"></div>
        <!-- <div ref="pbcChart" style="width: 70%; height: 235px; margin: 0 auto;"></div> -->

      </ChartCard>



      <ChartCard :title="'各公司清障救援收入占比统计'">
        <div ref="pbcChart" style="width: 70%; height: 235px; margin: 0 auto;"></div>

      </ChartCard>


      <ChartCard :title="'各公司清障救援收入（万元）统计'">

        <div ref="tChart-sr" style="width: 70%; height: 235px; margin: 0 auto;"></div>

      </ChartCard>

      <!-- <ChartCard :title="'被清车辆类型统计'">


      </ChartCard>


      <ChartCard :title="'清障救援工单数量趋势'">


      </ChartCard>


      <ChartCard :title="'清障救援收入（万元）趋势'">


      </ChartCard> -->

      <ChartCard :title="'清障救援类型占比'">

        <div ref="sChart" style="width: 70%; height: 235px; margin: 0 auto;"></div>

      </ChartCard>




    </div>




  </div>
</template>

<script>
import moment from 'moment'
import tChartOption from "../../echartsComponents/barChartOne";
import pChartOption from "../../echartsComponents/pieChartThree";
import czllChartOption from "../../echartsComponents/pieChartFour";
import { getDeptList } from "@/api/common.js";
import { reqGetCount } from '@/api/clearanceRescue/index.js'
import ItemCard from '@/components/ClearanceRescue/ItemCard.vue'
import ChartCard from '@/components/ChartCard'

export default {
  data() {
    return {
      // 作业里程总计
      totalMileage: 0,
      // 作业里程总计环比上个月
      hbMileage: 0,
      activeName: 0,
      // 清障救援次数
      rescueNum: 0,
      // 清障救援次数环比上个月
      hbRescueNum: 0,
      // 清障救援总金额
      totalAmount: 0,
      // 清障救援总金额环比上个月
      hbTotalAmount: 0,
      formInline: {
        companyId: "",
        date: moment(new Date()).format('YYYY'),
        month: moment(new Date()).format('MM')
      },
      // 单选框绑定数据
      radio: '1',
      depList: [],
      companyGsGdRatioList: [],
      sortList: [],
      companyMileagelist: [] //月排行
    };
  },

  computed: {
    // 传给itemCArd的数据
    itemCardData() {
      let data = [
        {
          title: '清障救援数（次）',
          num: this.rescueNum,
          hbNum: this.hbRescueNum,
          lineColor: '#C7DBF0',
          color: '#4097EE'
        },
        {
          title: '清障救援总金额（元）',
          num: this.totalAmount,
          hbNum: this.hbTotalAmount,
          lineColor: '#E7D5BA',
          color: '#CD9439'
        },
        {
          title: '作业里程总计',
          num: this.totalMileage,
          hbNum: this.hbMileage,
          lineColor: '#DCBDEE',
          color: '#B17ECE'

        },
        {
          title: '10分钟出发率',
          num: '83%',
          hbNum: '-1.1%',
          lineColor: '#DCBDEE',
          color: '#57C81F'

        },
        {
          title: '30~40分钟到达率',
          num: '98%',
          hbNum: '+2.6%',
          lineColor: '#D4CDF8',
          color: '#8167F1'

        },
        {
          title: '2小时完成作业率',
          num: '99%',
          hbNum: '+1.5%',
          lineColor: '#C7EBF2',
          color: '#21C7E5'

        },
      ]
      return data;
    },

  },

  components: {
    ItemCard,
    ChartCard
  },
  mounted() {
    this.getDptData();
    this.getData();

  },

  methods: {
    setTabs(e) {
      console.log(this.activeName);
      this.getData();
    },
    async getDptData() {
      const res = await getDeptList({ parentId: 100, status: 0 });
      this.depList = res.data;
    },
    onSubmit() {
      this.getData();
    },

    // 用来设置echart数据
    setChartData(arr, val, name) {
      let newArr = []
      for (let i = 0; i < arr.length; i++) {
        let obj = {};
        obj.value = parseFloat(arr[i][val] * 1);
        obj.name = arr[i][name];
        newArr.push(obj);
      };
      return newArr
    },
    // changeTJSJ(value) {
    //   if (value == 1) {
    //     this.formInline.time = moment(new Date()).format('YYYY-MM-DD');
    //     this.formInline.date = '';
    //   }
    //   if (value == 2) {
    //     this.formInline.date = moment(new Date()).format('YYYY');
    //     this.formInline.time = '';
    //   }
    // },
    async getData() {
      let obj = {};
      obj.companyId = this.formInline.companyId;
      obj.year = this.radio=='1'?this.formInline.date:this.formInline.month;
      obj.yearMonth = this.formInline.time;
      obj.orgType = this.activeName == 1 ? 2 : this.activeName == 2 ? 1 : null;
      const res = await reqGetCount(obj)
      console.log(res.data);
      this.rescueNum = res.data.rescueNum;
      this.hbRescueNum = res.data.hbRescueNum;
      this.hbTotalAmount = res.data.hbTotalAmount;
      this.totalAmount = res.data.totalAmount;
      this.totalMileage = res.data.totalMileage
      this.hbMileage = res.data.hbMileage
      // 公司工单比例
      this.companyGsGdRatioList = res.data.companyGsGdRatioList || [];
      // 里程统计
      this.companyMileagelist = res.data.companyMileageList || []


      // 公司收入
      let ls1 = res.data.companyGsSrRatioList || [], ls1s = [];
      // 清障类型占比
      let ls2 = res.data.qzLxRatioList || [], ls2s = [];
      // 
      let ls3 = res.data.orgTypeRatioList || [], ls3s = [];

      let ls4 = res.data.inComeList || [], ls4s = [];

      // 里程统计
      let ls5 = res.data.companyMileageList || [], ls5s = [];
      // 各公司清障救援工单占比统计
      let ls6 = res.data.companyGsGdRatioList || [], ls6s = [];

      // for (let i = 0; i < ls4.length; i++) {
      //   let obj = {};
      //   obj.value = parseFloat(ls4[i].totalAmount);
      //   obj.name = ls4[i].date;
      //   ls4s.push(obj);
      // };

      // for (let i = 0; i < ls1.length; i++) {
      //   let obj = {};
      //   obj.value = parseFloat(ls1[i].totalAmount);
      //   obj.name = ls1[i].company;
      //   ls1s.push(obj);
      // };
      // for (let i = 0; i < ls2.length; i++) {
      //   let obj = {};
      //   obj.value = parseFloat(ls2[i].rescueNum);
      //   obj.name = ls2[i].sglxValue;
      //   ls2s.push(obj);
      // };
      // for (let i = 0; i < ls3.length; i++) {
      //   let obj = {};
      //   obj.value = parseFloat(ls3[i].totalAmount);
      //   obj.name = ls3[i].orgTypeValue;
      //   ls3s.push(obj);
      // };


      ls1s = this.setChartData(ls1, 'totalAmount', 'company')
      ls2s = this.setChartData(ls2, 'rescueNum', 'sglxValue')
      ls3s = this.setChartData(ls3, 'totalAmount', 'orgTypeValue')
      ls4s = this.setChartData(ls4, 'totalAmount', 'date')
      ls5s = this.setChartData(ls5, 'totalMileage', 'company')
      ls6s = this.setChartData(ls6, 'companyRatio', 'company')
      let ls7s = this.setChartData(ls6, 'totalCount', 'company')



      // 各公司清障救援收入占比统计
      czllChartOption.init(this.$refs["pbcChart"]);
      czllChartOption.show(ls1s, '', res.data.totalCompanyAmount);

      // 各公司清障救援收入（万元）统计
      tChartOption.init(this.$refs["tChart-sr"]);
      tChartOption.show(ls1s);


      //  清障救援类型占比
      pChartOption.init(this.$refs["sChart"]);
      pChartOption.show(ls2s);

      // pChartOption.init(this.$refs["pChart"]);
      // pChartOption.show(ls3s);
      // tChartOption.init(this.$refs["tChart"]);
      // tChartOption.show(ls4s);

      // 里程统计
      tChartOption.init(this.$refs["tChart"]);
      tChartOption.show(ls5s);

      // 各公司清障救援工单占比统计
      pChartOption.init(this.$refs["pbcChart-gd"]);
      pChartOption.show(ls6s);

      // 各公司清障救援工单数
      tChartOption.init(this.$refs["tChart-gd"]);
      tChartOption.show(ls7s);
    },
  },
};
</script>

<style lang="scss" scoped>
.params {
  background-color: #fff;
  padding: 20px 15px 0;

  .el-radio {
    margin-right: 10px;
  }
}

.app-container {
  background-color: #f0f2f5;
  min-height: 100vh;

  .item-card-list,
  .chart-card-list {
    display: flex;
    flex-wrap: nowrap;
    justify-content: space-between;
    margin-top: 20px;
  }

  .chart-card-list {
    flex-wrap: wrap;
    // .card {
    //   width: 32%;
    //   background-color: #fff;
    //   margin-bottom: 25px;

    //   .title {
    //     padding: 15px;
    //     position: relative;
    //     &::before {
    //       display: block;
    //       content: '';
    //       width: 3px;
    //       height: 30%;
    //       position: absolute;
    //       left: 0;
    //       top: 50%;
    //       transform: translateY(-50%);
    //       background-color: #0087ff;
    //     }
    //   }
    // }
  }

}
</style>