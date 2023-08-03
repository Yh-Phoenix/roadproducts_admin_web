<!-- 涉路施工分析 -->
<!-- 7.28旧版本 -->
<template>
  <div class="app-container">
    <div class="params">
      <el-form :inline="true" :model="formInline">
        <el-form-item label="所属公司" prop="companyId">
          <el-select v-model="formInline.companyId" clearable placeholder="请选择运营公司">
            <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName" :value="item.deptId"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="统计时间">
          <el-date-picker value-format="yyyy" v-model="formInline.year" type="year" placeholder="选择年">
          </el-date-picker>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="getData">查询</el-button>
        </el-form-item> 
      </el-form>
    </div>
    <div class="t_list">
      <div class="t_item">
        <div class="icon">
          <img src="@/assets/icons/001.png" alt="">
        </div>
        <div class="t_right">
          <div class="title">涉路施工次数</div>
          <div class="num">
            <span>{{ info.statSummary && info.statSummary.totalCount }}</span>次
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
      </div>
      <div class="t_item t_item2">
        <div class="icon">
          <img src="@/assets/icons/002.png" alt="">
        </div>
        <div class="t_right">
          <div class="title">涉路施工赔偿总金额</div>
          <div class="num">
            <span>{{ info.statSummary && info.statSummary.totalAmount }}</span>元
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
      </div>
      <div class="t_item t_item3" style="padding-right: 10px;">
        <div class="icon">
          <img src="@/assets/icons/003.png" alt="">
        </div>
        <div class="t_right">
          <div class="title">涉路施工赔偿数量占比</div>
          <div class="i_list">
            <div class="i_item" v-for="(item, index) in info.statOrgList" :key="index">
              {{ item.orgName && item.orgName.slice(0, 4) }}：<span>{{ item.totalCountRatio }}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="b_list">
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
    </div>
  </div>
</template>

<script>
import moment from 'moment'
import tChartOption from "../../echartsComponents/barChartOne";
import pChartOption from "../../echartsComponents/pieChartThree";
import czllChartOption from "../../echartsComponents/pieChartTwo";
import { getDeptList } from "@/api/common.js";
import { getRoadConstruct } from '@/api/roadRelatedConstuction/index.js'
export default {
  data() {
    return {
      depList: [],
      activeName: '1',
      formInline: {
        companyId: "",
        year: moment(new Date()).format('YYYY'),
      },
      statTimeList: [],
      info: {}
    }
  },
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
          tChartOption.show(arr)
        }
        if (value == 2) {
          const arr = this.statTimeList.map(e => {
            return {
              name: e.time + '月',
              value: e.totalAmount
            }
          })
          tChartOption.show(arr)
        }
      }
    }
  },
  mounted() {
    tChartOption.init(this.$refs["tChart"]);
    this.getDptData();
    this.getData();
  },
  methods: {
    async getDptData() {
      const res = await getDeptList({ parentId: 100, status: 0 });
      this.depList = res.data;
    },
    async getData() {
      const res = await getRoadConstruct({ ...this.formInline })
      this.info = res.data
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
      pChartOption.init(this.$refs["pChart"]);
      pChartOption.show(arr)
      pChartOption.init(this.$refs["sChart"]);
      pChartOption.show(arr2)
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
      tChartOption.show(arr4)
    },
  }
}
</script>

<style lang="scss" scoped>
.params {
  .el-radio {
    margin-right: 10px;
  }
}

.t_list {
  width: 100%;
  display: flex;
  // justify-content: space-between;

  .t_item {
    display: flex;
    width: 570px;
    height: 180px;
    background: rgba(222, 247, 251, 0.55);
    border: 1px solid #E0E0E0;
    border-radius: 3px;
    margin-right: 22px;
    padding: 15px 19px;

    &:last-child {
      margin-right: 0;
    }

    .icon {
      width: 70px;
      height: 70px;
      background: #00C0FF;
      border-radius: 15px;
      display: flex;
      justify-content: center;
      align-items: center;

      img {
        height: 49px;
        width: 49px;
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
    background: #F5FBF1;

    .icon {
      background: #76BF5F;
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
    background: rgba(223, 230, 249, 0.42);

    .icon {
      flex-shrink: 0;
      background: #A191DD;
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
}</style>