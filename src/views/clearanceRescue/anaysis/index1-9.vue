<!-- 清障救援分析 -->
<template>
  <div class="app-container">

    <div class="params">
      <el-form :inline="true" :model="formInline">

        <el-row>

          <el-col :span="5">
            <el-form-item label-width="100px" label="公司类型" prop="orgType" v-if="isPower">
              <el-select @change="selectOrgType" v-model="formInline.orgType" clearable placeholder="选择公司">
                <el-option v-for="item in companyTypeList" :key="item.deptId" :label="item.deptName"
                  :value="item.deptId"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label="所属公司" prop="companyId">
              <el-select v-model="formInline.companyId" clearable placeholder="请选择运营公司">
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

        <!-- <el-col :span="4">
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
              </el-form-item> -->

        </el-row>
      </el-form>
    </div>

    <div class="item-card-list">

      <ItemCard :list="t" v-for="(t, i) in itemCardData" :key="i + Date.now()" :hbNum="t.hbNum ? true : false">
      </ItemCard>

    </div>

    <div class="chart-card-list">

      <ChartCard :title="'各公司清障救援工单占比统计' + queryType">

        <div ref="pbcChart-gd" style="width: 100%; height: 235px; margin: 0 auto;"></div>




      </ChartCard>

      <ChartCard :title="'各公司清障救援工单数（次）统计' + queryType">

        <div class="b_table">
          <div class="t_item header">
            <div class="item">排名</div>
            <div class="item">公司</div>
            <div class="item">次数</div>
          </div>

          <div class="t_item" v-for="(item, index) in companyGsGdRatioList" :key="index">
            <div class="item">
              <div :class="[index + 1 == 1 ? 'one' : index + 1 == 2 ? 'two' : index + 1 == 3 ? 'three' : '']">{{ index + 1
              }}</div>
            </div>
            <div class="item">{{ item.company
            }}</div>
            <div class="item">{{ item.totalCount }}</div>
          </div>
        </div>

        <!-- <div ref="tChart-gd" style="height: 314px; width: 100%"></div> -->
        <!-- <div ref="pbcChart" style="width: 70%; height: 235px; margin: 0 auto;"></div> -->

      </ChartCard>


      <ChartCard :title="'各公司清障救援作业里程（km）统计' + queryType">
        <!-- <div ref="tChart" style="height: 314px; width: 100%"></div> -->
        <!-- <div ref="pbcChart" style="width: 70%; height: 235px; margin: 0 auto;"></div> -->


        <div class="b_table">
          <div class="t_item header">
            <div class="item">排名</div>
            <div class="item">公司</div>
            <div class="item">里程</div>
          </div>

          <div class="t_item" v-for="(item, index) in companyMileagelist" :key="index">
            <div class="item">
              <div :class="[index + 1 == 1 ? 'one' : index + 1 == 2 ? 'two' : index + 1 == 3 ? 'three' : '']">{{ index + 1
              }}</div>
            </div>
            <div class="item">{{ item.company

            }}</div>
            <div class="item">{{ item.totalMileage }}</div>
          </div>
        </div>
      </ChartCard>



      <ChartCard :title="'各公司清障救援收入占比统计' + queryType">
        <div ref="pbcChart" style="width: 100%; height: 235px; margin: 0 auto;"></div>

      </ChartCard>


      <ChartCard :title="'各公司清障救援收入（元）统计' + queryType">

        <!-- <div ref="tChart-sr" style="width: 70%; height: 235px; margin: 0 auto;"></div> -->

        <div class="b_table">
          <div class="t_item header">
            <div class="item">排名</div>
            <div class="item">公司</div>
            <div class="item">金额</div>
          </div>

          <div class="t_item" v-for="(item, index) in companyGsSrRatioList" :key="index">
            <div class="item">
              <div :class="[index + 1 == 1 ? 'one' : index + 1 == 2 ? 'two' : index + 1 == 3 ? 'three' : '']">{{ index + 1
              }}</div>
            </div>
            <div class="item">{{ item.company
            }}</div>
            <div class="item">{{ item.totalAmount }}</div>
          </div>
        </div>
      </ChartCard>

    <!-- <ChartCard :title="'被清车辆类型统计'">


      </ChartCard>


      <ChartCard :title="'清障救援工单数量趋势'">


      </ChartCard>


      <ChartCard :title="'清障救援收入（万元）趋势'">


          </ChartCard> -->

      <ChartCard :title="'清障救援类型占比' + queryType">

        <div ref="sChart" style="width: 100%; height: 235px; margin: 0 auto;"></div>

      </ChartCard>




    </div>




  </div>
</template>

<script>
import moment from 'moment'
import tChartOption from "../../echartsComponents/barChartOne";
import pChartOption from "../../echartsComponents/pieChartThree";
import czllChartOption from "../../echartsComponents/pieChartFour";
import { getDeptList, getDeptListByUser } from "@/api/common.js";
import { reqGetCount } from '@/api/clearanceRescue/index.js'
import ItemCard from '@/components/ClearanceRescue/ItemCard.vue'
import ChartCard from '@/components/ChartCard'
import ParamsCard from '@/components/ParamsCard';

export default {
  data() {
    return {
      isPower: false,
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
      // 10分钟出发率
      departureRate: 0,
      // 30-40分钟到达率
      arrivalRate: 0,
      // 2小时完成作业率
      completionRate: 0,
      formInline: {
        // 公司类型:
        orgType: '',
        // 公司id
        companyId: "",
        date: moment(new Date()).format('YYYY'),
        month: moment(new Date()).format('MM'),
        timeType: 'MONTH'
      },
      // 单选框绑定数据
      radio: '1',
      depList: [],
      //公司类型数据 
      companyTypeList: null,
      companyGsGdRatioList: [],
      sortList: [],
      companyMileagelist: [],//月排行,
      // 各公司清障救援收入（万元）统计
      companyGsSrRatioList: []
    };
  },

  computed: {
    // 传给itemCArd的数据
    itemCardData() {
      let data = [
        {
          title: '清障救援数（次）',
          num: this.rescueNum,
          hbNum: this.hbRescueNum+'%',
          lineColor: '#C7DBF0',
          color: '#4097EE'
        },
        {
          title: '清障救援总金额（元）',
          num: this.totalAmount,
          hbNum: this.hbTotalAmount+'%',
          lineColor: '#E7D5BA',
          color: '#CD9439'
        },
        {
          title: '作业里程总计(km)',
          num: this.totalMileage > 0 ? this.totalMileage : 0,
          hbNum: this.hbMileage?this.hbMileage+'%':'0',
          lineColor: '#DCBDEE',
          color: '#B17ECE'

        },
        {
          title: '10分钟出发率(%)',
          num: this.departureRate,
          // hbNum: '-1.1%',
          lineColor: '#57C81F',
          color: '#57C81F'

        },
        {
          title: '30~40分钟到达率(%)',
          num: this.arrivalRate,
          // hbNum: '+2.6%',
          lineColor: '#8167F1',
          color: '#8167F1'

        },
        {
          title: '2小时完成作业率(%)',
          num: this.completionRate,
          // hbNum: '+1.5%',
          lineColor: '#21C7E5',
          color: '#21C7E5'

        },
      ]
      return data;
    },

    // 当前是按本月查询 还是本年查询
    queryType() {
      let str = this.formInline.timeType == 'MONTH' ? '(本月)' : '(本年)'
      if (this.formInline.timeType == 'CUSTOM') str = ''
      return str
    }

  },

  components: {
    ItemCard,
    ChartCard,
    ParamsCard
  },
  mounted() {
    this.getDptData();
    this.getData();
    this.$store.getters.userInfo.roles.map((item) => {
      if (item.roleKey == 'jtld' || item.admin) {
        this.isPower = true
      }
    })
    if (!this.isPower) {
      getDeptListByUser().then(
        res => {
          this.depList = res.data
        }
      )
    }
  },

  methods: {

    // 公司类型选择方法
    async selectOrgType(v) {
      this.formInline.companyId = null
      const { data } = await getDeptList({ parentId: v, status: 0 });
      this.depList = data;
    },

    setTabs(e) {
      console.log(this.activeName);
      this.getData();
    },
    async getDptData() {
      const res = await getDeptList({ parentId: 100, status: 0 });
      this.companyTypeList = res.data;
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
    // 传的值是筛选类型 只做筛选
    async getData(propsObj) {
      let obj = {};
      obj.companyId = this.formInline.companyId;
      obj.orgType = this.formInline.orgType;

      // obj.year = this.radio == '1' ? this.formInline.date : this.formInline.month;
      // obj.yearMonth = this.formInline.time;
      // obj.orgType = this.activeName == 1 ? 2 : this.activeName == 2 ? 1 : null;
      // 时间类型(默认查月)
      obj.timeType = 'MONTH'

      // 自定义就都传
      if (propsObj && propsObj.timeType == 'CUSTOM') {
        obj.timeType = propsObj.timeType
        obj.startTime = propsObj.startTime
        obj.endTime = propsObj.endTime
      } else if (propsObj && propsObj.timeType != 'CUSTOM') {
        obj.timeType = propsObj.timeType
      }

      this.formInline.timeType = propsObj?.timeType || this.formInline.timeType


      const res = await reqGetCount(obj)
      console.log(res.data);


      this.departureRate = res.data.departureRate
      this.arrivalRate = res.data.arrivalRate
      this.completionRate = res.data.completionRate
      this.rescueNum = res.data.rescueNum;
      this.hbRescueNum = res.data.hbRescueNum;
      this.hbTotalAmount = res.data.hbTotalAmount;
      this.totalAmount = res.data.totalAmount;
      this.totalMileage = res.data.totalMileage
      this.hbMileage = res.data.hbMileage
      // 各公司清障救援收入（万元）统计
      this.companyGsSrRatioList = res.data.companyGsSrRatioList
      this.companyGsSrRatioList.sort((a,b)=>b.totalAmount - a.totalAmount)
      // 公司工单比例
      this.companyGsGdRatioList = res.data.companyGsGdRatioList || [];
      this.companyGsGdRatioList.sort((a,b)=>b.totalCount - a.totalCount)
      // 里程统计
      this.companyMileagelist = res.data.companyMileageList || []
      this.companyMileagelist.sort((a,b)=>b.totalMileage - a.totalMileage)
      // 公司收入
      let ls1 = res.data.companyGsSrRatioList || [], ls1s = [];
      console.log(ls1);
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
      ls6s = this.setChartData(ls6, 'totalCount', 'company')
      let ls7s = this.setChartData(ls6, 'totalCount', 'company')

      // ls1s = [...ls1s,...ls2s,...ls3s,...ls4s,...ls6s,...ls5s]

      // 各公司清障救援收入占比统计
      czllChartOption.init(this.$refs["pbcChart"]);
      czllChartOption.show(ls1s, '', res.data.totalCompanyAmount);

      // 各公司清障救援收入（万元）统计
      // tChartOption.init(this.$refs["tChart-sr"]);
      // tChartOption.show(ls1s);


      //  清障救援类型占比
      pChartOption.init(this.$refs["sChart"]);
      pChartOption.show(ls2s);

      // pChartOption.init(this.$refs["pChart"]);
      // pChartOption.show(ls3s);
      // tChartOption.init(this.$refs["tChart"]);
      // tChartOption.show(ls4s);

      // 里程统计
      // tChartOption.init(this.$refs["tChart"]);
      // tChartOption.show(ls5s);

      // 各公司清障救援工单占比统计
      pChartOption.init(this.$refs["pbcChart-gd"]);
      pChartOption.show(ls6s);

      // 各公司清障救援工单数
      // tChartOption.init(this.$refs["tChart-gd"]);
      // tChartOption.show(ls7s);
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
    flex-wrap: wrap;

    .card {
      width: 32.5%;
      margin-right: 20px;

      &:nth-child(3n) {
        margin-right: 0;
      }
    }

    .b_table {
      height: 314px;
      background: #FFFFFF;
      // border: 1px solid #E0E0E0;
      padding: 0 12px 12px;
      margin-top: 12px;
      box-sizing: border-box;
      overflow-x: hidden;
      overflow-y: auto;
      position: relative;

      &::-webkit-scrollbar {
        display: none
      }


      .t_item {
        width: 100%;
        height: 40px;
        display: flex;
        justify-content: space-between;


        .item {
          flex: 1;
          font-size: 14px;
          color: #999999;
          border-bottom: 1px solid #EAEAEA;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .one {
          width: 22px;
          height: 22px;
          background: #FF0202;
          border-radius: 50%;
          color: #fff;
          display: flex;
          justify-content: center;
          align-items: center;

        }

        .two {
          width: 22px;
          height: 22px;
          background: #FF7302;
          color: #fff;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .three {
          width: 22px;
          height: 22px;
          background: #FFAF02;
          border-radius: 50%;
          color: #fff;
          display: flex;
          justify-content: center;
          align-items: center;
        }
      }

      .header {
        background: #F1F6FF;
        position: sticky;
        left: 0;
        top: 0;
        z-index: 1;


        .item {
          border: none;
        }
      }
    }

  }

  .item-card-list {
    .item-card {
      flex: 1;
      margin-right: 20px;

      &:last-child {
        margin-right: 0;
      }
    }
  }

  .chart-card-list {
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