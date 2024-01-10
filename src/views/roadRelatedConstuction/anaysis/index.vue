<!-- 涉路施工分析 -->
<template>
  <div class="app-container">
    <div class="params">
      <el-form :inline="true" :model="formInline">

        <el-row>

          <el-col :span="5" v-if="isPower">
            <el-form-item label-width="100px" label="公司类型" prop="companyType">
              <el-select @change="selectOrgType" v-model="formInline.companyType" clearable placeholder="选择公司">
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

          <el-col :span="14">
            <ParamsCard @parentQueryFn="getData"></ParamsCard>
          </el-col>
        </el-row>
        <!-- <el-form-item label="统计时间">
          <el-radio v-model="radio" label="1">按年</el-radio>
          <el-radio v-model="radio" label="2">按月</el-radio>
          <el-date-picker v-show="radio == 1" value-format="yyyy" v-model="formInline.year" type="year" placeholder="选择年">
          </el-date-picker>
          <el-date-picker v-show="radio == 2" v-model="formInline.month" value-format="MM" type="month" placeholder="选择月">
          </el-date-picker>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="getData">查询</el-button>
        </el-form-item> -->
      </el-form>
    </div>
    <div class="t_list">

      <div class="t_item">

        <div class="t_right">
          <div class="title">涉路施工次数{{ queryType }}</div>
          <div class="num">
            <span>{{ info.statSummary && info.statSummary.totalCount | formatNum }}</span>次
          </div>
          <div class="mileageCompleted">
            <!-- <span>已办结：{{  info.statSummary&&info.statSummary.totalCount }}%</span>
            <el-progress :stroke-width="10" :show-text="false" :percentage="95"></el-progress> -->
            <div class="tb">
              <span class="right">月同比：<span class="percentage"><i
                    v-if="info.statSummary && info.statSummary.monthRatio > 0" class="el-icon-caret-top"></i> <i v-else
                    class="el-icon-caret-bottom"></i>{{
                      info.statSummary && info.statSummary.monthRatio }}%</span></span>
              <span class="right" style="margin-left:15px">年同比：<span class="percentage"><i
                    v-if="info.statSummary && info.statSummary.yearRatio > 0" class="el-icon-caret-top"></i> <i v-else
                    class="el-icon-caret-bottom"></i>
                  {{ info.statSummary && info.statSummary.yearRatio }}%</span></span>
            </div>
          </div>
        </div>

        <div class="icon">
          <img src="@/assets/icons/anaysis6.png" alt="">
        </div>

      </div>

      <div class="t_item t_item2">

        <div class="t_right">
          <div class="title">涉路施工赔偿总金额{{ queryType }}</div>
          <div class="num">
            <span>{{ info.statSummary && info.statSummary.totalAmount | formatNum }}</span>万元
          </div>
          <!-- <div class="money_c">
            <div class="money_item">
              <div>已收总金额</div>
              <div class="right"><span>{{  info.statSummary&&info.statSummary.yearRatio }}</span>元</div>
            </div>
            <div class="money_item">
              <div>未收总金额 </div>
              <div class="right"><span>{{  info.statSummary&&info.statSummary.yearRatio }}</span>元</div>
            </div>
          </div> -->
        </div>

        <div class="icon">
          <img src="@/assets/icons/anaysis7.png" alt="">
        </div>
      </div>

      <div class="t_item t_item3" style="padding-right: 10px;">

        <div class="t_right">
          <div class="title">涉路施工赔偿数量占比{{ queryType }}</div>
          <div class="i_list">
            <div class="i_item" v-for="(item, index) in info.statOrgList" :key="index">
              {{ item.orgName && item.orgName.slice(0, 4) }}：<span>{{ item.totalCountRatio }}%</span>
            </div>
          </div>
        </div>

        <div class="icon">
          <img src="@/assets/icons/anaysis8.png" alt="">
        </div>

      </div>
    </div>

    <div class="card-list">

      <ChartCard :title="'各月涉路施工数量情况' + queryType">

        <!-- <div v-if="statTimeList.length > 1" ref="tChartNum" style="height: 314px;width: 100%;"></div> -->

        <!-- 数据多时转换成表格 -->
        <div class="b_table">
          <div class="t_item header">
            <div class="item">排名</div>
            <div class="item">月份</div>
            <div class="item">次数</div>
          </div>
          <div class="t_item" v-for="(item, index) in info.statTimeList" :key="index">
            <div class="item">
              <div :class="[index + 1 == 1 ? 'one' : index + 1 == 2 ? 'two' : index + 1 == 3 ? 'three' : '']">{{ index + 1
              }}</div>
            </div>
            <div class="item">{{ item.time }}月</div>
            <div class="item">{{ item.totalCount }}</div>
          </div>
        </div>

      </ChartCard>

      <ChartCard :title="'各月涉路施工赔补偿收入情况' + queryType">

        <!-- <div ref="tChart" style="height: 314px;width: 100%;"></div> -->

        <!-- 数据多时转换成表格 -->
        <div class="b_table">
          <div class="t_item header">
            <div class="item">排名</div>
            <div class="item">月份</div>
            <div class="item">金额</div>
          </div>
          <div class="t_item" v-for="(item, index) in statTimeincomeList" :key="index">
            <div class="item">
              <div :class="[index + 1 == 1 ? 'one' : index + 1 == 2 ? 'two' : index + 1 == 3 ? 'three' : '']">{{ index + 1
              }}</div>
            </div>
            <div class="item">{{ item.time }}月</div>
            <div class="item">{{ item.totalAmount }}</div>
          </div>
        </div>

      </ChartCard>

      <ChartCard :title="'涉路施工项目类型占比' + queryType">
        <div ref="pbcChart" style="width:100%;height:235px"></div>
      </ChartCard>

      <ChartCard :title="'涉路施工赔补偿月排名' + queryType">

        <div class="b_table">
          <div class="t_item header">
            <div class="item">排名</div>
            <div class="item">月份</div>
            <div class="item">次数</div>
          </div>
          <div class="t_item" v-for="(item, index) in info.totalCountRankList" :key="index">
            <div class="item">
              <div :class="[index + 1 == 1 ? 'one' : index + 1 == 2 ? 'two' : index + 1 == 3 ? 'three' : '']">{{ index + 1
              }}</div>
            </div>
            <div class="item">{{ item.name }}月</div>
            <div class="item">{{ item.data }}</div>
          </div>
        </div>

      </ChartCard>

      <ChartCard :title="'公司涉路施工赔补偿月排名' + queryType">

        <div class="b_table">
          <div class="t_item header">
            <div class="item">排名</div>
            <div class="item">公司</div>
            <div class="item">次数</div>
          </div>
          <div class="t_item" v-for="(item, index) in info.statOrgList" :key="index">
            <div class="item">
              <div :class="[index + 1 == 1 ? 'one' : index + 1 == 2 ? 'two' : index + 1 == 3 ? 'three' : '']">{{ index + 1
              }}</div>
            </div>
            <div class="item">{{ item.orgName }}</div>
            <div class="item">{{ item.totalCount }}</div>
          </div>
        </div>


      </ChartCard>

      <div class="card"></div>



    </div>

    <!-- <div class="b_list">
      <div class="b_left">
        <el-tabs v-model="activeName">
          <el-tab-pane label="各月涉路施工赔补偿情况" name="1"></el-tab-pane>
          <el-tab-pane label="各月涉路施工赔补偿收入情况" name="2"></el-tab-pane>
        </el-tabs>
        <div class="b_left_chart">
          <div ref="tChart" style="height: 314px;width: 100%;"></div>
        </div>
      </div>
      <div class="b_right">
        <div class="title">涉路施工赔补偿月排名</div>
        <div class="b_table">
          <div class="t_item header">
            <div class="item">排名</div>
            <div class="item">月份</div>
            <div class="item">次数</div>
          </div>
          <div class="t_item" v-for="(item, index) in info.totalCountRankList" :key="index">
            <div class="item">
              <div :class="[index + 1 == 1 ? 'one' : index + 1 == 2 ? 'two' : index + 1 == 3 ? 'three' : '']">{{ index + 1
              }}</div>
            </div>
            <div class="item">{{ item.name }}月</div>
            <div class="item">{{ item.data }}</div>
          </div>
        </div>
      </div>
    </div>
    <div class="charts_list">
      <div class="c_item">
        <div class="title">集团公司办理涉路施工项目占比</div>
        <div class="chart">
          <div ref="pChart" style="width:100%;height:235px"></div>
        </div>
      </div>
      <div class="c_item">
        <div class="title">集团公司涉路施工类型占比（万元）</div>
        <div class="chart">
          <div ref="sChart" style="width:100%;height:235px"></div>
        </div>
      </div>
      <div class="c_item">
        <div class="title">涉路施工赔补偿类型占比</div>
        <div class="chart">
          <div ref="pbcChart" style="width:100%;height:235px"></div>
        </div>
      </div>
    </div> -->
  </div>
</template>

<script>
import moment from 'moment'
import tChartOption from "../../echartsComponents/barChartOne";
import pChartOption from "../../echartsComponents/pieChartThree";
import czllChartOption from "../../echartsComponents/pieChartTwo";
import { getDeptList, getDeptListByUser } from "@/api/common.js";
import { getRoadConstruct } from '@/api/roadRelatedConstuction/index.js'
import ChartCard from '@/components/ChartCard'
import ParamsCard from '@/components/ParamsCard';

export default {
  data() {
    return {
      // 是否显示公司类型
      isPower: false,
      statTimeincomeList: [],
      depList: [],
      activeName: 1,
      formInline: {
        companyId: "",
        timeType: 'MONTH',
        // 公司类型
        companyType: '',
        // year: moment(new Date()).format('YYYY'),
        // month: moment(new Date()).format('MM')

      },
      //公司类型数据 
      companyTypeList: null,
      // 单选框绑定数据
      radio: '1',
      statTimeList: [],
      info: {}
    }
  },
  components: { ChartCard, ParamsCard },
  watch: {
    activeName: {
      handler(value) {
        if (value == 1) {
          const arr = this.statTimeList.map(e => {
            return {
              name: e.time + '月',
              value: e.totalCount
            }
          })
          // tChartOption.show(arr)
        }
        if (value == 2) {
          const arr = this.statTimeList.map(e => {
            return {
              name: e.time + '月',
              value: e.totalAmount
            }
          })
          // tChartOption.show(arr)
        }
      }
    }
  },
  mounted() {


    this.getDptData();
    this.getData();

    let flag = [100, 101, 102, 103].indexOf(this.$store.getters.userInfo.dept.type)
    if (flag == -1) {
      this.isPower = true
      return
    }
    getDeptListByUser().then(
      res => {
        this.depList = res.data
      }
    )
  },

  computed: {
    // 当前是按本月查询 还是本年查询
    queryType() {
      let str = this.formInline.timeType == 'MONTH' ? '(本月)' : '(本年)'
      if (this.formInline.timeType == 'CUSTOM') str = ''
      return str
    }

  },


  methods: {

    // 公司类型选择方法
    async selectOrgType(v) {
      this.formInline.companyId = null
      const { data } = await getDeptList({ ancestors: v, status: 0, type: 1 });
      this.depList = data;
    },

    async getDptData() {
      const res = await getDeptList({ parentId: 100, status: 0 });
      this.companyTypeList = res.data;
    },
    // 传的值是筛选数据 只做筛选
    async getData(propsObj) {
      const param = { ...this.formInline }

      if (propsObj && propsObj.timeType == 'CUSTOM') {
        param.timeType = propsObj.timeType
        param.startTime = propsObj.startTime
        param.endTime = propsObj.endTime
      } else if (propsObj && propsObj.timeType != 'CUSTOM') {
        param.timeType = propsObj.timeType || 'MONTH'
      }
      this.formInline.timeType = propsObj?.timeType || this.formInline.timeType
      param.companyType = param.companyType == 102 ? 2 : param.companyType == 101 ? 1 : '';

      const res = await getRoadConstruct(param)
      this.info = res.data
      // 涉路施工赔偿数量占比按从大到小排序
      this.info.statOrgList.sort((a, b) => b.totalCountRatio - a.totalCountRatio)
      this.statTimeincomeList = this.info.statTimeList
      // 各月涉路施工数量情况按从大到小排序
      this.info.statTimeList.sort((a, b) => b.totalCount - a.totalCount)
      // 各月涉路施工赔补偿收入情况按从大到小排序
      this.statTimeincomeList.sort((a, b) => b.totalAmount - a.totalAmount)
      let arr = res.data.orgTypeList.map(e => {
        return {
          name: e.orgType,
          value: e.totalCount,
        }
      })
      let arr2 = res.data.orgTypeList.map(e => {
        return {
          name: e.orgType,
          value: (e.totalAmount / 10000).toFixed(2),
        }
      })
      // pChartOption.init(this.$refs["pChart"]);
      // pChartOption.show(arr)
      // pChartOption.init(this.$refs["sChart"]);
      // pChartOption.show(arr2)
      let arr3 = res.data.typeList.map(e => {
        return {
          name: e.type,
          value: e.totalCount,
        }
      })
      let total = 0
      total = arr3.reduce((t, c) => { return t + c.value }, 0)
      czllChartOption.init(this.$refs["pbcChart"]);
      czllChartOption.show(arr3, '', total);

      this.activeName = '1'
      this.statTimeList = res.data.statTimeList
      const arr4 = this.statTimeList.map(e => {
        return {
          name: e.time + '月',
          value: e.totalCount
        }
      })

      // 各月涉路施工赔补偿收入情况
      // tChartOption.init(this.$refs["tChart"]);
      // tChartOption.show(arr4, {
      //   color: '#a67ae4'
      // })

      // 各月涉路施工数量情况
      // 数据多于1时转成表格形式(这里没做判断 需要判断的是里面的数据有值 而不是null)
      // if (arr4.length < 1) {
      //   tChartOption.init(this.$refs["tChartNum"]);
      //   tChartOption.show(arr4, {
      //     color: '#008aff'
      //   })
      // }

      // tChartOption.show(arr4)
    },
  }
}
</script>

<style lang="scss" scoped>
.app-container {
  background-color: #e8ecf0;

  .params {
    height: 65px;
    padding: 15px;
    background-color: #fff;

    .el-radio {
      margin-right: 10px;
    }
  }

  // 卡片集合
  .card-list {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;

    .card {
      width: 32.5%;
      min-height: 363px;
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



  .t_list {
    width: 100%;
    display: flex;
    margin: 20px 0;
    // justify-content: space-between;

    .t_item {
      display: flex;
      justify-content: space-between;
      width: 32.5%;
      // flex: 1;
      height: 180px;
      background: #fff;
      border: 1px solid #E0E0E0;
      border-radius: 3px;
      margin-right: 20px;
      padding: 0 19px 15px;
      overflow-x: hidden;
      box-sizing: border-box;

      .title {
        position: relative;

        &::before {
          display: block;
          content: '';
          width: 18px;
          height: 18px;
          position: absolute;
          left: -27px;
          top: 3px;
          background-color: #3ECCE5;
          border-radius: 50%;
        }

      }

      &.t_item2 .title::before {
        background-color: #f7e3cd;
      }

      &.t_item3 .title::before {
        background-color: #c8e6bf;
      }

      &:last-child {
        margin-right: 0;
      }

      .icon {
        width: 100px;
        height: 83px;
        position: relative;
        right: -19px;
        top: 0;

        img {
          height: 100%;
          width: 100%;
        }
      }

      .t_right {
        // margin-left: 14px;
        font-size: 16px;
        color: #222222;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 20px 0;





        .num {
          // margin: 15px 0 ;

          span {
            font-size: 34px;
            color: #FF4800;
          }
        }

        .mileageCompleted {
          font-size: 14px;

          .tb {
            margin-top: 14px;

            .right {
              .percentage {
                color: #EC4141;
              }
            }
          }
        }
      }
    }

    .t_item2 {
      background: #fff;

      .icon {
        // background: #76BF5F;
      }

      .money_c {
        margin-top: 26px;

        .money_item {
          display: flex;
          justify-content: space-between;
          width: 180px;
          margin-bottom: 10px;
          font-size: 14px;

          .right {
            align-self: flex-end;

            span {
              color: #FF4800;
            }
          }
        }
      }
    }

    .t_item3 {
      background: #fff;

      .icon {
        flex-shrink: 0;
        // background: #A191DD;
      }

      .i_list {
        display: flex;
        flex-wrap: wrap;
        margin-top: 30px;
        font-size: 14px;

        .i_item {
          width: 120px;
          margin-right: 5px;
          margin-bottom: 5px;

          span {
            color: #FF4800;
          }
        }
      }
    }
  }

  .b_list {
    display: flex;
    margin: 20px 0;

    .b_left {
      width: 1180px;

      ::v-deep .el-tabs__header {
        margin: 0 !important;
      }

      .b_left_chart {
        // margin-top: -14px;
        height: 314px;
        background: #FFFFFF;
        border: 1px solid #E0E0E0;
      }
    }

    .b_right {
      margin-left: 22px;
      width: 573px;


      .title {
        color: #222222;
        font-size: 14px;
        height: 40px;
        line-height: 40px;

      }

      .b_table {
        height: 314px;
        background: #FFFFFF;
        border: 1px solid #E0E0E0;
        padding: 12px;
        box-sizing: border-box;
        overflow-x: hidden;
        overflow-y: auto;

        .t_item {
          width: 363px;
          height: 40px;
          display: flex;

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

          .item {
            border: none;
          }
        }
      }
    }
  }

  .charts_list {
    display: flex;
    margin-top: 20px;

    .c_item {
      margin-right: 22px;
      width: 570px;

      &:last-child {
        margin: 0;
      }

      .title {
        color: #222222;
        font-size: 14px;
        height: 40px;
        line-height: 40px;
      }

      .chart {
        height: 235px;
        background: #FFFFFF;
        border: 1px solid #E0E0E0;
        box-sizing: border-box;
      }
    }
  }
}
</style>