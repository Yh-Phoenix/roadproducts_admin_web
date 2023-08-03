<!-- 清障救援分析(已弃用) -->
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
        </el-form-item>

        <el-form-item label="">
          <el-date-picker v-model="formInline.date" type="year" placeholder="选择年">
          </el-date-picker>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onSubmit">查询</el-button>
        </el-form-item>
      </el-form>
    </div>

    
    <div class="t_list">
      <div class="t_item">
        <div class="icon">
          <img src="@/assets/icons/004.png" alt="" />
        </div>

        <div class="t_right">
          <div class="title">清障救援次数</div>
          <div class="num"><span>{{ rescueNum }}</span>次</div>
          <div class="tb">  
            <span class="right">环比上月同期：<span class="percentage"><i v-if="hbRescueNum > 0" class="el-icon-caret-top"></i>
                <i v-else class="el-icon-caret-bottom"></i> {{ hbRescueNum }}%</span></span>
          </div>
        </div>
      </div>
      <div class="t_item t_item2">
        <div class="icon">
          <img src="@/assets/icons/002.png" alt="" />
        </div>
        <div class="t_right">
          <div class="title">清障救援总金额</div>
          <div class="num"><span>{{ totalAmount }}</span>元</div>
          <div class="tb">
            <span class="right">环比上月同期：<span class="percentage"><i v-if="hbTotalAmount > 0" class="el-icon-caret-top"></i>
                <i v-else class="el-icon-caret-bottom"></i>
                {{ hbTotalAmount }}%</span></span>
          </div>
        </div>
      </div>
      <div class="t_item t_item6">
        <div class="icon">
          <img src="@/assets/icons/005.png" alt="" />
        </div>
        <div class="t_right">
          <div class="title">当年作业里程总计</div>
          <div class="num"><span>{{ totalMileage }}</span>Km</div>
          <div class="tb">
            <span class="right">环比上月同期：<span class="percentage"><i v-if="hbMileage > 0" class="el-icon-caret-top"></i>
                <i v-else class="el-icon-caret-bottom"></i>
                {{ hbMileage }}%</span></span>
          </div>
        </div>
      </div>
      <div class="t_item t_item3">
        <div class="icon">
          <img src="@/assets/icons/003.png" alt="" />
        </div>
        <div class="t_right">
          <div class="title">各公司清障救援工单数占比</div>
          <div class="i_list">
            <div v-for="item in companyGsGdRatioList" :key="item.company" class="i_item">
              {{ item.company.slice(0, 4) }}：<span>{{ item.companyRatio }}%</span></div>
          </div>
        </div>
      </div>
    </div>
    <div class="b_list">
      <div class="b_left">
        <el-tabs v-model="activeName" @tab-click="setTabs">
          <el-tab-pane label="各月清障收入情况" name="0"></el-tab-pane>
          <el-tab-pane label="高速公路管理公司清障收入" name="1"></el-tab-pane>
          <el-tab-pane label="经营性路段公司清障收入" name="2"></el-tab-pane>
        </el-tabs>
        <div class="b_left_chart">
          <div ref="tChart" style="height: 314px; width: 100%"></div>
        </div>
      </div>
      <div class="b_right">
        <div class="title">清障救援工单数量月排名</div>
        <div class="b_table">
          <div class="t_item header">
            <div class="item">排名</div>
            <div class="item">月份/时间</div>
            <div class="item">次数</div>
          </div>
          <div class="t_item" v-for="(item, index) in sortList" :key="item.date">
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
            <div class="item">{{ item.date }}</div>
            <div class="item">{{ item.rescueNum }}</div>
          </div>
        </div>
      </div>
      <div class="b_right">
        <div class="title">清障救援作业里程月排名</div>
        <div class="b_table">
          <div class="t_item header">
            <div class="item">排名</div>
            <div class="item">公司</div>
            <div class="item">里程</div>
          </div>
          <div class="t_item" v-for="(item, index) in companyMileagelist" :key="index">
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
            <div class="item">{{ item.company }}</div>
            <div class="item">{{ item.totalMileage }}</div>
          </div>
        </div>
      </div>
    </div>
    <div class="charts_list">
      <div class="c_item">
        <div class="title">清障收入占比情况（万元）</div>
        <div class="chart">
          <div ref="pChart" style="width: 100%; height: 235px"></div>
        </div>
      </div>
      <div class="c_item">
        <div class="title">清障类型占比</div>
        <div class="chart">
          <div ref="sChart" style="width: 100%; height: 235px"></div>
        </div>
      </div>
      <div class="c_item">
        <div class="title">各公司清障救援收入占比</div>
        <div class="chart">
          <div ref="pbcChart" style="width: 100%; height: 235px"></div>
        </div>
      </div>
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
export default {
  data() {
    return {
      totalMileage: 0,
      hbMileage: 0,
      activeName: 0,
      rescueNum: 0,
      totalAmount: 0,
      hbRescueNum: 0,
      hbTotalAmount: 0,
      formInline: {
        companyId: "",
        date: moment(new Date()).format('YYYY')
      },
      depList: [],
      companyGsGdRatioList: [],
      sortList: [],
      companyMileagelist: [] //月排行
    };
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
      obj.year = this.formInline.date;
      obj.yearMonth = this.formInline.time;
      obj.orgType = this.activeName == 1 ? 2 : this.activeName == 2 ? 1 : null;
      const res = await reqGetCount(obj)
      this.rescueNum = res.data.rescueNum;
      this.hbRescueNum = res.data.hbRescueNum;
      this.hbTotalAmount = res.data.hbTotalAmount;
      this.totalAmount = res.data.totalAmount;
      this.totalMileage = res.data.totalMileage
      this.hbMileage = res.data.hbMileage
      this.companyGsGdRatioList = res.data.companyGsGdRatioList || [];
      this.companyMileagelist = res.data.companyMileageList || []
      this.sortList = res.data.sortList || [];
      let ls1 = res.data.companyGsSrRatioList || [], ls1s = [];
      let ls2 = res.data.qzLxRatioList || [], ls2s = [];
      let ls3 = res.data.orgTypeRatioList || [], ls3s = [];
      let ls4 = res.data.inComeList || [], ls4s = [];
      for (let i = 0; i < ls4.length; i++) {
        let obj = {};
        obj.value = parseFloat(ls4[i].totalAmount);
        obj.name = ls4[i].date;
        ls4s.push(obj);
      };
      for (let i = 0; i < ls1.length; i++) {
        let obj = {};
        obj.value = parseFloat(ls1[i].totalAmount);
        obj.name = ls1[i].company;
        ls1s.push(obj);
      };
      for (let i = 0; i < ls2.length; i++) {
        let obj = {};
        obj.value = parseFloat(ls2[i].rescueNum);
        obj.name = ls2[i].sglxValue;
        ls2s.push(obj);
      };
      for (let i = 0; i < ls3.length; i++) {
        let obj = {};
        obj.value = parseFloat(ls3[i].totalAmount);
        obj.name = ls3[i].orgTypeValue;
        ls3s.push(obj);
      };
      czllChartOption.init(this.$refs["pbcChart"]);
      czllChartOption.show(ls1s, '', res.data.totalCompanyAmount);
      pChartOption.init(this.$refs["sChart"]);
      pChartOption.show(ls2s);
      pChartOption.init(this.$refs["pChart"]);
      pChartOption.show(ls3s);
      tChartOption.init(this.$refs["tChart"]);
      tChartOption.show(ls4s);
    },
  },
};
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
    width: 25%;
    height: 180px;
    background: rgba(222, 247, 251, 0.55);
    border: 1px solid #e0e0e0;
    border-radius: 3px;
    margin-right: 22px;
    padding: 15px 19px;

    &:last-child {
      margin-right: 0;
    }

    .icon {
      width: 70px;
      height: 70px;
      background: #42a4ff;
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
          color: #ff4800;
        }
      }

      .tb {
        margin-top: 34px;

        .right {
          .percentage {
            color: #ec4141;
          }
        }
      }
    }
  }

  .t_item2 {
    background: rgba(222, 247, 251, 0.55);

    .icon {
      background: #42a4ff;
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
    background: rgba(223, 230, 249, 0.42);

    .icon {
      flex-shrink: 0;
      background: #a191dd;
    }

    .i_list {
      display: flex;
      flex-wrap: wrap;
      margin-top: 30px;
      font-size: 14px;

      .i_item {
        width: 120px;
        margin-right: 5px;
        margin-bottom: 10px;

        span {
          color: #ff4800;
        }
      }
    }
  }

  .t_item6 {
    background: rgba(223, 230, 249, 0.42);

    .icon {
      flex-shrink: 0;
      background: #FFBF13;
    }

    .i_list {
      display: flex;
      flex-wrap: wrap;
      margin-top: 30px;
      font-size: 14px;

      .i_item {
        width: 120px;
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
      background: #ffffff;
      border: 1px solid #e0e0e0;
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
      overflow-y: auto;
      background: #ffffff;
      border: 1px solid #e0e0e0;
      padding: 12px;
      box-sizing: border-box;

      .t_item {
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