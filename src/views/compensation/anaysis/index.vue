<!-- 赔补偿分析 -->
<template>
  <div class="app-container">
    <div class="params">
      <el-form :inline="true" :model="formInline">

        <el-col :span="5">
          <el-form-item label="所属公司" v-if="gly">
            <el-select v-model="formInline.companyId" clearable placeholder="请选择运营公司">
              <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                :value="item.deptId"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <!-- 筛选组件 -->
        <el-col :span="19">
          <el-form-item label="">
            <ParamsCard @parentQueryFn="getData"></ParamsCard>
          </el-form-item>
        </el-col>

      <!-- <el-form-item label="">
          <el-radio v-model="radio" label="1">按年</el-radio>
          <el-radio v-model="radio" label="2">按月</el-radio>
        </el-form-item>

        <el-form-item label="年" v-show="radio == 1">
          <el-date-picker v-model="formInline.year" value-format="yyyy" type="year" placeholder="选择年">
          </el-date-picker>
        </el-form-item>

        <el-form-item label="月" v-show="radio == 2">
          <el-date-picker v-model="formInline.month" value-format="MM" type="month" placeholder="选择月">
          </el-date-picker>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="getData">查询</el-button>
          </el-form-item> -->
      </el-form>
    </div>
    <div class="t_list">
      <div class="t_item">
        <div class="icon">
          <img src="@/assets/icons/001.png" alt="" />
        </div>
        <div class="t_right">
          <div class="title">路赔事件次数{{ this.queryType }}</div>
          <div class="num">
            <span>{{
              statClaimSummary.claimCnt ? statClaimSummary.claimCnt : 0 | formatNum
            }}</span>
          </div>
          <div class="mileageCompleted">
            <span>已办结：{{
              statClaimSummary.completedRatio
              ? statClaimSummary.completedRatio
              : 0
            }}%</span>
            <el-progress :stroke-width="10" :show-text="false"
              :percentage="statClaimSummary.completedRatio"></el-progress>
            <div class="tb">
              <span class="right">月同比：<span class="percentage"><i v-if="statClaimSummary.claimMonthRatio > 0"
                    class="el-icon-caret-top"></i>
                  <i v-else class="el-icon-caret-bottom"></i>
                  {{
                    statClaimSummary.claimMonthRatio
                    ? statClaimSummary.claimMonthRatio
                    : 0
                  }}%</span></span>
              <span class="right" style="margin-left: 15px">年同比：<span class="percentage"><i
                    v-if="statClaimSummary.claimYearRatio > 0" class="el-icon-caret-top"></i>
                  <i v-else class="el-icon-caret-bottom"></i>
                  {{
                    statClaimSummary.claimYearRatio
                    ? statClaimSummary.claimYearRatio
                    : 0
                  }}%</span></span>
            </div>
          </div>
        </div>
      </div>
      <div class="t_item t_item2">
        <div class="icon">
          <img src="@/assets/icons/002.png" alt="" />
        </div>
        <div class="t_right">
          <div class="title">路赔补偿总金额{{ this.queryType }}</div>
          <div class="num">
            <span>{{
              statClaimSummary.claimAmount ? statClaimSummary.claimAmount : 0 | formatNum
            }}</span>
          </div>
          <div class="money_c">
            <div class="money_item">
              <div>已收总金额</div>
              <div class="right">
                <span>{{
                  statClaimSummary.receivedAmount
                  ? statClaimSummary.receivedAmount
                  : 0 | formatNum
                }}</span>元
              </div>
            </div>
            <div class="money_item">
              <div>未收总金额</div>
              <div class="right">
                <span>{{
                  statClaimSummary.unreceivedAmount
                  ? statClaimSummary.unreceivedAmount
                  : 0 | formatNum
                }}</span>元
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="t_item t_item3">
        <div class="icon">
          <img src="@/assets/icons/003.png" alt="" />
        </div>
        <div class="t_right">
          <div class="title">各公司赔补偿数量占比{{ this.queryType }}</div>
          <div class="i_list">
            <div class="i_item" v-for="(item, idx) in claimOrgList" :key="idx">
              {{ item.orgDesc }}：<span>{{ item.claimCntRatio }}%</span>
            </div>
          </div>
        </div>
      </div>
      <div class="t_item t_item4">
        <div class="icon">
          <img src="@/assets/icons/006.png" alt="" />
        </div>
        <div class="t_right">
          <div class="title">各公司赔补偿金额占比{{ this.queryType }}</div>
          <div class="i_list">
            <div class="i_item" v-for="(item, idx) in claimOrgListAmount" :key="idx">
              {{ item.orgDesc }}：<span>{{ item.claimAmountRatio }}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="b_list">
      <div class="b_left" style="display:flex;">
        <div class="time">
          <p>事件处理时间{{ this.queryType }}</p>
          <div id="timeChart" style="height: 240px; width: 100%"></div>
        </div>
        <div class="position">
          <p>赔补偿的事故类型占比{{ this.queryType }}</p>
          <div ref="cChart" style="width: 100%; height: 235px;transform: translateX(15px);"></div>
        </div>
        <div class="acident">
          <p>各月路赔发生情况</p>

          <!-- <div ref="tChart" style="height: 235px; width: 100%"></div> -->

          <!-- 数据多时转换成表格 -->
          <div class="b_table">
            <div class="t_item header">
              <div class="item">排名</div>
              <div class="item">月份</div>
              <div class="item">次数</div>
            </div>
            <div class="t_item" v-for="(item, index) in claimTimeList" :key="index">
              <div class="item">
                <div :class="[index + 1 == 1 ? 'one' : index + 1 == 2 ? 'two' : index + 1 == 3 ? 'three' : '']">{{ index +
                  1
                }}</div>
              </div>
              <div class="item">{{ item.time }}月</div>
              <div class="item">{{ item.claimCnt }}</div>
            </div>
          </div>

        </div>
        <!--        <el-tabs v-model="activeName">-->
        <!--          <el-tab-pane label="各月路赔发生情况" name="1"></el-tab-pane>-->
        <!--          <el-tab-pane label="各月路赔收入情况" name="2"></el-tab-pane>-->
        <!--        </el-tabs>-->
        <!--        <div class="b_left_chart">-->
        <!--          <div ref="tChart" style="height: 314px; width: 100%"></div>-->
        <!--        </div>-->
      </div>
      <div class="bottom" style="display: flex">
        <div class="b_right">
          <div class="pc">
            <p>赔补偿数量月排名{{ this.queryType }}</p>
            <div class="b_table">
              <div class="t_item header">
                <div class="item">排名</div>
                <div class="item">月份</div>
                <div class="item">次数</div>
              </div>
              <div class="t_item" v-for="(item, index) in claimQuantityRankList.slice(0, 6)" :key="index">
                <div class="item">
                  <div :class="[
                    index + 1 == 1
                      ? 'one'
                      : index + 1 == 2
                        ? 'two'
                        : index + 1 == 3
                          ? 'three'
                          : '',
                  ]">
                    {{ index + 1 }}
                  </div>
                </div>
                <div class="item">{{ item.name }}月</div>
                <div class="item">{{ item.data }}</div>
              </div>
            </div>
          </div>
          <!--        <div class="title">赔补偿数量月排名</div>-->
          <!--        <div class="b_table">-->
          <!--          <div class="t_item header">-->
          <!--            <div class="item">排名</div>-->
          <!--            <div class="item">月份</div>-->
          <!--            <div class="item">次数</div>-->
          <!--          </div>-->
          <!--          <div class="t_item" v-for="(item, index) in claimQuantityRankList.slice(0, 6)" :key="index">-->
          <!--            <div class="item">-->
          <!--              <div :class="[-->
          <!--                index + 1 == 1-->
          <!--                  ? 'one'-->
          <!--                  : index + 1 == 2-->
          <!--                    ? 'two'-->
          <!--                    : index + 1 == 3-->
          <!--                      ? 'three'-->
          <!--                      : '',-->
          <!--              ]">-->
          <!--                {{ index + 1 }}-->
          <!--              </div>-->
          <!--            </div>-->
          <!--            <div class="item">{{ item.name }}月</div>-->
          <!--            <div class="item">{{ item.data }}</div>-->
          <!--          </div>-->
          <!--        </div>-->
        </div>
        <div class="b_right">
          <div class="pm">
            <p>公司赔补偿数量排名{{ this.queryType }}</p>
            <div class="b_table">
              <div class="t_item header">
                <div class="item">排名</div>
                <div class="item">公司</div>
                <div class="item">次数</div>
              </div>
              <div class="t_item" v-for="(item, index) in orgCountRankList" :key="index">
                <div class="item">
                  <div :class="[
                    index + 1 == 1
                      ? 'one'
                      : index + 1 == 2
                        ? 'two'
                        : index + 1 == 3
                          ? 'three'
                          : '',
                  ]">
                    {{ index + 1 }}
                  </div>
                </div>
                <div class="item">{{ item.name }}</div>
                <div class="item">{{ item.data }}</div>
              </div>
            </div>
          </div>
          <!--        <div class="title">公司赔补偿数量排名</div>-->
          <!--        <div class="b_table">-->
          <!--          <div class="t_item header">-->
          <!--            <div class="item">排名</div>-->
          <!--            <div class="item">公司</div>-->
          <!--            <div class="item">次数</div>-->
          <!--          </div>-->
          <!--          <div class="t_item" v-for="(item, index) in orgCountRankList" :key="index">-->
          <!--            <div class="item">-->
          <!--              <div :class="[-->
          <!--                index + 1 == 1-->
          <!--                  ? 'one'-->
          <!--                  : index + 1 == 2-->
          <!--                    ? 'two'-->
          <!--                    : index + 1 == 3-->
          <!--                      ? 'three'-->
          <!--                      : '',-->
          <!--              ]">-->
          <!--                {{ index + 1 }}-->
          <!--              </div>-->
          <!--            </div>-->
          <!--            <div class="item">{{ item.name }}</div>-->
          <!--            <div class="item">{{ item.data }}</div>-->
          <!--          </div>-->
          <!--        </div>-->
        </div>
        <div class="income">
          <p>各月路赔收入情况</p>
          <!-- <div id="t1Chart" style="height: 235px; width: 100%"></div> -->
          <!-- 数据多时转换成表格 -->
          <div class="b_table">
            <div class="t_item header">
              <div class="item">排名</div>
              <div class="item">月份</div>
              <div class="item">收入</div>
            </div>
            <div class="t_item" v-for="(item, index) in claimTimeincomeList" :key="index">
              <div class="item">
                <div :class="[index + 1 == 1 ? 'one' : index + 1 == 2 ? 'two' : index + 1 == 3 ? 'three' : '']">{{ index +
                  1
                }}</div>
              </div>
              <div class="item">{{ item.time }}月</div>
              <div class="item">{{ item.claimAmount }}</div>
            </div>
          </div>

        </div>
      </div>
    </div>
    <div class="charts_list">
      <div class="c_item" v-if="gly">
        <div class="title">2023年集团公司路赔事件数量占比{{ this.queryType }}</div>
        <div class="chart">
          <div ref="pChart" style="width: 100%; height: 235px"></div>
        </div>
      </div>
      <div class="c_item" v-if="gly">
        <div class="title">2023年集团公司路赔收入占比（万元）{{ this.queryType }}</div>
        <div class="chart">
          <div ref="sChart" style="width: 100%; height: 235px"></div>
        </div>
      </div>
      <!--      <div class="c_item">-->
      <!--        <div class="title">赔补偿的事故类型占比</div>-->
      <!--        <div class="chart">-->
      <!--          <div ref="cChart" style="width: 100%; height: 235px"></div>-->
      <!--        </div>-->
      <!--      </div>-->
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
      claimTimeincomeList:[],
      claimOrgListAmount:[],
      statClaimSummary: {},
      orgCountRankList: [],
      claimOrgList: [],
      claimTimeList: [],
      claimQuantityRankList: [],
      activeName: "",
      // 事件处理时间
      processTimeList: [],
      depList: [],
      formInline: {
        companyId: "",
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
    const user = this.$store.getters.userInfo;
    this.gly = user.gly
    this.getDptData();
    this.getData();

    // this.t1Chart = echarts.init(document.getElementById('t1Chart'));
  },
  methods: {

    // 升序方法
    // ascendingorderFn(arr, att) {
    //   return arr.sort((a, b) => a[att] > b[att] ? -1 : a[att] > b[att] ? 1 : 0)
    // },

    async getDptData() {
      const res = await getDeptList({ parentId: 100, status: 0 });
      this.depList = res.data;
    },
    async getData(propsObj) {
      const param = { ...this.formInline };
      // console.log(propsObj);
      if (propsObj && propsObj.timeType == 'CUSTOM') {
        param.timeType = propsObj.timeType
        param.startTime = propsObj.startTime
        param.endTime = propsObj.endTime
      } else if (propsObj && propsObj.timeType != 'CUSTOM') {
        param.timeType = propsObj.timeType || 'MONTH'
      }

      this.formInline.timeType = propsObj?.timeType || this.formInline.timeType


      // 当按月查询时修改字段值(废弃)
      // param.year = this.radio == '1' ? param.year : param.month
      const res = await getClaimTotalInfo(param);
      console.log(res.data);
      this.statClaimSummary = res.data.statClaimSummary;
      this.claimOrgList = res.data.claimOrgList;
      this.claimOrgListAmount = res.data.claimOrgList
      // 各公司赔补偿数量占比从大到小排序
      this.claimOrgList.sort((a,b)=>b.claimCntRatio - a.claimCntRatio)
      // 各公司赔补偿金额占比从大到小排序
      this.claimOrgListAmount.sort((a,b)=>b.claimAmountRatio - a.claimAmountRatio)
      this.claimTimeList = res.data.claimTimeList;
      // 深拷贝一份数据 防止排序时覆盖原有排序
      this.claimTimeincomeList = JSON.parse(JSON.stringify(res.data.claimTimeList))
      // 月路赔发生情况按从大到小排序
      this.claimTimeList.sort((a,b)=>b.claimCnt - a.claimCnt)
      // 各月路赔收入情况按从大到小排序
      this.claimTimeincomeList.sort((a,b) =>b.claimAmount - a.claimAmount)
      this.orgCountRankList = res.data.orgCountRankList
      this.claimQuantityRankList = res.data.claimQuantityRankList;
      this.activeName = "1";
      this.processTimeList = res.data.processTime

      let timeChart = echarts.init(document.getElementById('timeChart'));
      let echartData = [
        { value: this.processTimeList?.within24Hours, name: '24小时内' },
        { value: this.processTimeList?.within24To48Hours, name: '24-48小时' },
        { value: this.processTimeList?.within48To72Hours, name: '48-72小时' },
        { value: this.processTimeList?.above72Hours, name: '72小时以上' },
      ]
      console.log(echartData);
      timeChart.setOption({
        tooltip: {
          trigger: 'item'
        },
        legend: {
          right: '20px',
          top: '70px',
          // left: 'center'
          orient: 'vertical',
          icon: 'circle',
        },
        series: [
          {
            type: 'pie',
            center:['34%','55%'],
            radius: ['40%', '55%'],
            avoidLabelOverlap: false,
            // label: {
            //   show: false,
            //   position: 'center'
            // },
            emphasis: {
              label: {
                show: true,
                fontSize: 40,
                fontWeight: 'bold'
              }
            },
            // labelLine: {
            //   show: false
            // },
            data: echartData
          }
        ]
      })

      // 做升序处理
      // this.claimQuantityRankSrOrder = this.ascendingorderFn(this.claimTimeList,'claimAmount')
      // this.claimQuantityRankOrder = this.ascendingorderFn(this.claimTimeList,'claimCnt')
      // console.log(this.ascendingorderFn(this.claimTimeList,'claimAmount'));

      const arr = res.data.orgTypeList?.map((e) => {
        return {
          name: e.orgType,
          value: e.claimCnt,
        };
      });
      const arr2 = res.data.orgTypeList?.map((e) => {
        return {
          name: e.orgType,
          value: (e.claimAmount / 10000).toFixed(2),
        };
      });

 

      const arr3 = res.data.accidentTypeList.map((e) => {
        return {
          name: e.name,
          value: e.data,
        };
      });



      const arr5 = this.claimTimeList.map((e) => {
        return {
          name: e.time + "月",
          value: e.claimCnt,
        };
      });
      const obj1 = {
        arr1: [],
        arr2: []
      }
      const arr6 = this.claimTimeList.map((e) => {
        // console.log(e)
        obj1.arr1.push(e.time + '月')
        if (!e.claimAmount) e.claimAmount == 0
        obj1.arr2.push(e.claimAmount)
      });
      // tChartOption.init(this.$refs["tChart"]);
      // tChartOption.show(arr5);
      // this.t1Chart.setOption(
      //   {
      //     grid: {
      //       left: '3%',
      //       right: '4%',
      //       bottom: '3%',
      //       top: '6%',
      //       containLabel: true
      //     },
      //     xAxis: {
      //       name: '',
      //       type: 'category',
      //       boundaryGap: true,
      //       axisLine: {
      //         lineStyle: {
      //           type: 'solid',
      //           color: '#999999', //左边线的颜色
      //         }
      //       },
      //       axisLabel: {
      //         textStyle: {
      //           color: '#999999', //坐标值得具体的颜色
      //         }
      //       },
      //       axisTick: { // 去除坐标轴上的刻度线
      //         show: false
      //       },
      //       data: obj1.arr1
      //     },
      //     yAxis: {
      //       type: 'value',
      //       splitLine: {
      //         lineStyle: {
      //           color: "#999999"
      //         }
      //       },
      //       axisTick: { // 去除坐标轴上的刻度线
      //         show: false
      //       },
      //       axisLine: {
      //         lineStyle: {
      //           type: 'solid',
      //           color: '#999999', //左边线的颜色
      //         }
      //       },
      //       axisLabel: {
      //         textStyle: {
      //           color: '#999999', //坐标值得具体的颜色
      //         }
      //       },

      //     },
      //     series: [
      //       {
      //         type: 'bar',
      //         data: obj1.arr2,
      //         barWidth: 15,
      //         itemStyle: {
      //           normal: {
      //             //这里是颜色
      //             color: '#008AFF',
      //             barBorderRadius: [40, 40, 40, 40],
      //             label: {
      //               show: true,
      //               position: 'top',
      //               color: '#2F2F2F',
      //               formatter: function (params) {
      //                 return params.value
      //               },
      //             }
      //           }
      //         }
      //       }
      //     ]
      //   }
      // )

      if (this.gly) {
        pChartOption.init(this.$refs["pChart"]);
        pChartOption2.init(this.$refs["sChart"]);
        pChartOption.show(arr);
        pChartOption2.show(arr2);
      }
      pChartOption.init(this.$refs["cChart"]);
      pChartOption.show(arr3);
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

.t_list {
  width: 100%;
  display: flex;
  // justify-content: space-between;

  .t_item {
    position: relative;
    width: 25%;
    display: flex;
    // width: 570px;
    height: 180px;
    background: #FFFFFF;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
    border: 1px solid #e0e0e0;
    border-radius: 3px;
    margin-right: 22px;
    padding: 15px 8px 15px 14px;

    &:last-child {
      margin-right: 0;
    }

    .icon {
      width: 104px;
      height: 83px;
      position: absolute;
      top: 0;
      right: 0;
      background: #3ecce5;
      border-radius: 0 0 0 104px;
      display: flex;
      justify-content: center;
      align-items: center;
      opacity: 0.4;

      img {
        height: 46px;
        width: 46px;
        margin-bottom: 15px;
        margin-left: 10px;
      }
    }

    .t_right {
      margin-left: 14px;
      font-size: 16px;
      color: #222222;

      .num {
        margin: 8px 0 10px;

        span {
          font-size: 34px;
          color: #ff4800;
        }
      }

      .mileageCompleted {
        font-size: 14px;

        .tb {
          margin-top: 14px;

          .right {
            .percentage {
              color: #ec4141;
            }
          }
        }
      }
    }
  }

  .t_item2 {
    background: #FFFFFF;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);

    .icon {
      background: #ebb882;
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
            color: #ff4800;
          }
        }
      }
    }
  }

  .t_item3 {
    background: #FFFFFF;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
    padding-right: 4px;
    padding-bottom: 4px;
    overflow: hidden;

    .icon {
      flex-shrink: 0;
      background: #a191dd;
    }

    .i_list {
      display: flex;
      flex-wrap: wrap;
      margin-top: 30px;
      font-size: 14px;
      overflow: hidden;

      .i_item {
        width: 140px;
        margin-right: 5px;
        margin-bottom: 10px;

        span {
          color: #ff4800;
        }
      }
    }
  }

  .t_item4 {
    background: #FFFFFF;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
    padding-right: 4px;
    padding-bottom: 4px;
    overflow: hidden;

    .icon {
      flex-shrink: 0;
      background: #FA9466;
    }

    .i_list {
      display: flex;
      flex-wrap: wrap;
      margin-top: 30px;
      font-size: 14px;
      overflow: hidden;

      .i_item {
        // width: 100%;
        width: 140px;
        margin-right: 5px;
        margin-bottom: 10px;

        span {
          color: #ff4800;
        }
      }
    }
  }
}

.b_list {
  margin: 20px 0;

  .b_left {
    ::v-deep .el-tabs__header {
      margin: 0 !important;
    }

    .b_left_chart {
      // margin-top: -14px;
      height: 314px;
      background: #ffffff;
      border: 1px solid #e0e0e0;
    }

  }

  .time {
    width: 547px;
    height: 288px;
    background: #FFFFFF;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
    border-radius: 4px;

    p {
      padding: 17px 0 0 16px;
      margin: 0
    }
  }

  .position {
    margin: 0 20px;
    width: 547px;
    height: 288px;
    background: #FFFFFF;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
    border-radius: 4px;

    p {
      padding: 17px 0 0 16px;
      margin: 0
    }
  }

  .income,
  .acident {
    .b_table {
      height: 80%;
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

  .acident {
    width: 547px;
    height: 288px;
    background: #FFFFFF;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
    border-radius: 4px;

    p {
      padding: 17px 0 0 16px;
      margin: 0
    }



  }

  .pc {
    width: 543px;
    height: 288px;
    background: #FFFFFF;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
    border-radius: 4px;

    p {
      padding: 17px 0 0 16px;
      margin: 0
    }
  }

  .pm {
    margin: 0 20px;
    width: 543px;
    height: 288px;
    background: #FFFFFF;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
    border-radius: 4px;

    p {
      padding: 17px 0 0 16px;
      margin: 0
    }
  }

  .income {
    margin-top: 18px;
    width: 547px;
    height: 288px;
    background: #FFFFFF;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
    border-radius: 4px;

    p {
      padding: 17px 0 0 16px;
      margin: 0
    }
  }

  .b_right {
    //margin-left: 22px;
    //width: 573px;
    margin-top: 18px;
    display: flex;
    //.title {
    //  color: #222222;
    //  font-size: 14px;
    //  height: 40px;
    //  line-height: 40px;
    //}

    .b_table {
      height: 243px;
      background: #ffffff;
      //border: 1px solid #e0e0e0;
      padding: 12px;
      box-sizing: border-box;
      overflow: auto;

      .t_item {
        width: 501px;
        height: 40px;
        display: flex;

        .item {
          flex: 1;
          font-size: 14px;
          color: #999999;
          border-bottom: 1px solid #eaeaea;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .one {
          width: 22px;
          height: 22px;
          background: #ff0202;
          border-radius: 50%;
          color: #fff;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .two {
          width: 22px;
          height: 22px;
          background: #ff7302;
          color: #fff;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .three {
          width: 22px;
          height: 22px;
          background: #ffaf02;
          border-radius: 50%;
          color: #fff;
          display: flex;
          justify-content: center;
          align-items: center;
        }
      }

      .header {
        background: #f1f6ff;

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
      background: #ffffff;
      border: 1px solid #e0e0e0;
      box-sizing: border-box;
    }
  }
}
</style>
