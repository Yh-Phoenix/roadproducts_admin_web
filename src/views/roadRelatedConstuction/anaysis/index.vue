<!-- 涉路施工分析 -->

<template>
  <div class="app-container">
    <div class="params">
      <el-form :inline="true" :model="formInline">
        <el-col :span="5" v-if="isPower">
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
          <!-- <el-form-item label=""> -->
            <ParamsCard @parentQueryFn="getData"></ParamsCard>
          <!-- </el-form-item> -->
        </el-col>

      </el-form>
    </div>
    <div class="anaysis_content">
      <div class="bottom_statistics">
        <div class="left">
          <div class="left_top">
            <div class="lcotent">
              <HeaderTitle :title="'涉路施工项目数'"></HeaderTitle>
              <div class="lcontent-list">
                <div class="left_text">
                  <div class="text">
                    <p>{{ projectNum.totalCnt }} <span>起</span></p>
                    <p>项目总数</p>
                  </div>
                </div>
                <div class="left_text">
                  <div class="text">
                    <p>{{ projectNum.endCnt }} <span>起</span></p>
                    <p>集团已办结项目</p>
                  </div>
                </div>
                <div class="left_text">
                  <div class="text">
                    <p>{{ projectNum.completedCnt }} <span>起</span></p>
                    <p>已完结项目</p>
                  </div>
                </div>
                <div class="left_text">
                  <div class="text">
                    <p>{{ projectNum.inProgressCnt }} <span>起</span></p>
                    <p>办理中项目</p>
                  </div>
                </div>
              </div>
            </div>
            <div class="lcotent">
              <HeaderTitle :title="'涉路施工项目赔(补)偿收入'"></HeaderTitle>
              <div class="lcontent-list">
                <div class="left_text">
                  <div class="text">
                    <p>{{ projectNum.totalAmt }} <span>万元</span></p>
                    <p>总收入</p>
                  </div>
                </div>
                <!-- <div class="left_text">
                  <div class="text">
                    <p>{{ projectNum.completedAmt }} <span>万元</span></p>
                    <p>已办理收入</p>
                  </div>
                </div>
                <div class="left_text">
                  <div class="text">
                    <p>{{ projectNum.inProgressAmt }} <span>万元</span></p>
                    <p>办理中收入</p>
                  </div>
                </div> -->
              </div>
            </div>
          </div>
          <div class="left_bottom">
            <HeaderTitle :title="'涉路施工项目情况统计'"></HeaderTitle>
            <div class="chart">
              <div v-loading="loading" ref="situation_statistics" id="situation_statistics"
                style="width: 100%; height: 330px;"></div>
            </div>
          </div>
        </div>
        <div class="right">
          <HeaderTitle :title="TitleName"></HeaderTitle>
          <div class="tab" v-if="showTab">
            <span v-for="t in tabsList" @click="activeTab = t.id" :key="t.id"
              :class="{ 'tab_active': activeTab == t.id }">{{ t.label }}</span>
          </div>
          <div class="anaysis_table_div">
            <AnaysisTable :tableHeader="tableHeader" style="height: 496px;" :tableData="tableData" :isRoad="trueRoad"></AnaysisTable>
          </div>
        </div>
      </div>
      <div class="top_cards">
        <div class="card">
          <HeaderTitle title="涉路施工项目类型占比"></HeaderTitle>
          <div class="card_content">
            <div ref="lxzbChart" style="height: 300px; width: 100%"></div>
          </div>
        </div>
        <div class="card" style="position: relative;">
          <HeaderTitle title="涉路施工项目办理情况统计" >
            <div @click="getHandleRatio(true)" style="position: absolute;right: 20px;top: 5px;" >
              <el-button size="small">截止当前</el-button>
            </div>
          </HeaderTitle>
          <div class="card_content">
            <div ref="xmChart" style="height: 300px; width: 100%"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getClaimTotalInfo, getCompensationStatistics, getCompensationEventHandlingRanking } from "@/api/compensation/anaysis.js";
import { getDeptList, getDeptListByUser } from "@/api/common.js";
import ParamsCard from '@/components/ParamsCard/indexCopy.vue';
import HeaderTitle from '@/components/HeaderTitle';
import AnaysisTable from '@/components/AnaysisTable'
import lineBarChart from "../../echartsComponents/lineBarChart";
import pieChartOption from "./pieChart";
import barChartOption from "./barChart";
import { tatisticsTotal, statisticsCompanyStat, statisticscompanyRank, statistiStatTypeRatio, statistiStatTypeCount } from '@/api/roadRelatedConstuction'
import * as echarts from 'echarts';
import moment from "moment";
const colorList = Object.freeze([
  { name: '立交枢纽', color: '#165DFF' },
  { name: '电力上跨', color: '#9FDB1D' },
  { name: '桥梁上跨', color: '#F7BA1E' },
  { name: '道路下穿', color: '#722ED1' },
  { name: '管道穿越', color: '#14C9C9' },
  { name: '其他', color: '#C9CDD4' },
]);
export default {
  components: {
    ParamsCard,
    HeaderTitle,
    AnaysisTable
  },
  watch: {
    activeTab(n, o) {
      if (n != o) {
        this.tableHeader = ['排名', '公司', this.tabsList[n - 1].label]
        this.tableData = []
        if (n == '1') {
          this.boxTableData.map(t => {
            this.tableData.push({
              name: t.deptName,
              value: t.count
            })
          })
        } else if (n == '2') {
          this.boxTableData.map(t => {
            this.tableData.push({
              name: t.deptName,
              value: t.amount
            })
          })
        }
        this.tableData = this.tableData.sort((a, b) => b.value - a.value)
      }
    },
  },
  data() {
    return {
      trueRoad:false,
      TitleName:'各公司涉路施工项目情况排名',
      showTab:true,
      projectNum: {},// 项目数、收入
      boxTableData: [],
      param: {},
      // 是否显示公司类型
      isPower: false,
      loading: true,

      // 饼图数据
      pieData: [
        // { value: 40, name: '立交枢纽', percent: 40, color: '#165DFF' },
        // { value: 20, name: '电力上跨', percent: 20, color: '#9FDB1D' },
        // { value: 20, name: '桥梁上跨', percent: 20.25, color: '#F7BA1E' },
        // { value: 20, name: '道路下穿', percent: 19.75, color: '#722ED1' },
        // { value: 20, name: '管道穿越', percent: 19.75, color: '#14C9C9' },
        // { value: 20, name: '其他', percent: 19.75, color: '#C9CDD4' },
      ],
      colorKey: colorList,
      // 表头
      tableHeader: ['排名', '公司', '项目数'],
      // 表格数据
      tableData: [],

      activeTab: 1,
      tabsList: [
        {
          label: '项目数',
          id: 1
        },
        {
          label: '总收入',
          id: 2
        },
      ],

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

  mounted() {
    this.getDptData();
    this.getData();

    // console.log(this.$store.getters.userInfo.dept);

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
  methods: {

    // 各公司路产赔偿情况统计
    situationStatisticsFn(data) {

      let dataArr = []
      data.map(t => {
        dataArr.push({
          name: t.deptName,
          ext1: t.count,
          ext2: t.amount,
        })
      })
      let x, y1, y2 = []
      x = dataArr?.map(e => e.name)
      y1 = dataArr?.map(e => e.ext1 || 0)
      y2 = dataArr?.map(e => e.ext2 || 0)
      let chartDom = document.getElementById('situation_statistics');
      let myChart = echarts.init(chartDom);
      // lineBarChart.init(document.getElementById('situation_statistics'))
      // lineBarChart.show(dataArr)
      let option = {
        // legend: {
        //   data: ['工单数', '总金额']
        // },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'cross',
          }
        },
        grid: {
          left: '2%',
          right: '2%',
          bottom: '2%',
          top: '10%',
          containLabel: true
        },
        xAxis: [
          {
            type: 'category',
            data: x,
            axisLabel: {
              rotate: 40,
            },
            triggerEvent: true  // 注意这里
          }
        ],
        yAxis: [
          {
            type: 'value',
            interval: 1, // 设置 Y 轴步长为 1，即固定为整数
            name: '起'
          },
          {
            type: 'value',
            name: '万元',
          }
        ],
        series: [
          {
            name: '工单数',
            type: 'bar',
            tooltip: {
              valueFormatter: function (value) {
                return value + ' 起';
              }
            },
            barWidth: 20,
            itemStyle: {
              color: '#2F7EF5'
            },
            data: y1
          },
          {
            name: '总金额',
            type: 'line',
            yAxisIndex: 1,
            tooltip: {
              valueFormatter: function (value) {
                return value + ' 万元';
              }
            },
            itemStyle: {
              color: '#FF7D00'
            },
            data: y2
          }
        ],
      };
      myChart.setOption(option)
    },

    // 公司类型选择
    async changCompanyType(e) {
      this.formInline.companyId = ''
      if (!e) {
        return
      }
      // 公司列表获取
      let { data } = await getDeptList({ ancestors: e, status: 0, type: 1 })
      this.depList = data
      console.log(data);
    },

    // 公司类型
    async getDptData() {
      const res = await getDeptList({ parentId: 100, status: 0 });
      this.companyTypeList = res.data;
    },

    async getData(propsObj) {
      console.log(propsObj,'@@@');
      
      this.loading = true
      const param = {
        ...this.formInline,
        // endTime: "2024-02-29",
        // startTime: "2023-01-01",
        // timeType: 'CUSTOM'
      };
      if(param.companyId){
        let name =  this.depList.find(i => i.deptId == param.companyId).deptName
        this.TitleName =`${name}涉路施工项目情况排名`
        this.tableHeader = ['监管中队','项目名称','总收入']
        this.showTab = false
      }else{
        this.TitleName ='各公司涉路施工项目情况排名'
        this.tableHeader = ['排名', '公司', '项目数']
        this.showTab = true
      }
      if (propsObj && propsObj.timeType == 'CUSTOM') {
        param.timeType = propsObj.timeType
        param.startTime = propsObj.startTime
        param.endTime = propsObj.endTime
      } else if (propsObj && propsObj.timeType != 'CUSTOM') {
        param.timeType = propsObj.timeType || 'MONTH'
        param.statDateStr = propsObj.statDateStr || null
      }
       if(propsObj && propsObj.timeType == 'YEAR'&&propsObj.halfYear){
                param.halfYear = propsObj.halfYear
            }
      param.companyType = param.companyType == 102 ? 2 : param.companyType == 101 ? 1 : '';

      this.formInline.timeType = propsObj?.timeType || this.formInline.timeType
      //  用来做表格切换的请求参数
      this.param = param
      this.getProjectNum()
      this.getProjectPosition()
      this.getCompanyRank()
      this.getProjectTypeRatio()
      this.getHandleRatio()
      this.loading = false

    },
    // 项目数、赔偿收入
    async getProjectNum() {
      const res = await tatisticsTotal({ ...this.param })
      this.projectNum = res.data
    },
    // 项目情况统计
    async getProjectPosition() {
      const res = await statisticsCompanyStat({ ...this.param })
      this.situationStatisticsFn(res.data)
    },
    // 各公司涉路施工项目情况排名
    async getCompanyRank() {
      const res = await statisticscompanyRank({ ...this.param })
      this.boxTableData = res.data
      this.tableData = []
      if(this.param.companyId){
        this.trueRoad = true
        this.boxTableData.map(t => {
        this.tableData.push({
          dept:t.regulatoryDeptName,
          name: t.projectName,
          value: t.count
        })
      })
      }else{
        this.trueRoad = false
        this.boxTableData.map(t => {
        this.tableData.push({
          name: t.deptName,
          value: t.count
        })
      })
      this.tableData = this.tableData.sort((a, b) => b.value - a.value)
      }
    },
    // 涉路施工项目类型占比
    async getProjectTypeRatio() {
      const res = await statistiStatTypeRatio({ ...this.param })
      res.data.forEach((item) => {
        item.value = item.data
        item.percent = item.ratio || 0
        this.colorKey.map((item1) => {
          if (item.name == item1.name) item.color = item1.color
        })
      })
      this.pieData = res.data
      pieChartOption.init(this.$refs["lxzbChart"]);
      pieChartOption.show(this.pieData);
    },
    // 涉路施工已办理未办理占比
    async getHandleRatio(falg = false) {

      let bodyData = { ...this.param }

      if (falg) {
        bodyData = {
          timeType: 'CUSTOM',
          startTime: '2023-01-01 00:00:00',
          endTime: moment(new Date()).format('YYYY-MM-DD HH:mm:ss'),
        }
      }


      const res = await statistiStatTypeCount(bodyData)

      let x = []
      let arr1 = []
      let arr2 = []
      let arr3 = []
      console.log(res);
      res.data.map((item) => {
        x.push(item.name)
        arr1.push(item.ext1)
        arr2.push(item.data)
        arr3.push(item.ext2)
      })
      barChartOption.init(this.$refs["xmChart"]);
      barChartOption.show({
        arr1,
        arr2,
        arr3,
        x
      });
    }
  },
};
</script>

<style lang="scss" scoped>
.app-container {
  width: 100%;
  height: 100%;
  overflow-x: hidden;
}

.params {
  background-color: #fff;
  height: 65px;
  padding: 15px;
  box-sizing: border-box;

  .el-radio {
    margin-right: 10px;
  }
}


.anaysis_content {
  width: 100%;
  padding: 5px 0 15px;
  box-sizing: border-box;
  overflow: hidden;
  font-size: 16px;
  color: #000;

  .top_cards {
    display: flex;

    .card {
      flex: 1;
      // height: 178px;
      background-color: #fff;
      border-radius: 0px 0px 0px 0px;

      &:first-child {
        margin-right: 15px;
      }

      .card_content {
        display: flex;
        margin: 15px 0;
        align-items: center;

        .left_text {
          flex: 0 0 65%;
          display: flex;
          height: 112px;


          .text {
            flex: 1;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;

            p {
              font-size: 22px;
              font-family: Source Han Sans, Source Han Sans;
              font-weight: 700;
              color: #222222;
              line-height: 22px;
              -webkit-background-clip: text;
              text-align: center;
              margin: 3px 0 8px;


              span {
                // width: 16px;
                // height: 23px;
                font-size: 16px;
                font-family: Source Han Sans, Source Han Sans;
                font-weight: 400;
                color: #B5B5B5;
                line-height: 16px;
                -webkit-background-clip: text;
              }

              &:last-child {
                font-size: 16px;
                margin: 0px;

              }
            }
          }
        }

        .right_annular {
          flex: 0 0 35%;
          display: flex;

          .progress_div {
            position: relative;
            width: 112px;
            height: 112px;

            .progress_text {
              position: absolute;
              left: 50%;
              top: 50%;
              transform: translate(-50%, -50%);
              display: flex;
              flex-direction: column;
              align-items: center;

              span {
                font-weight: bold;

                &:first-child {
                  font-size: 20px;
                }
              }
            }
          }

          .proportion {

            margin: 0 8px;

            .m_proportion,
            .y_proportion {
              display: flex;
              align-items: center;
              justify-content: space-between;
              height: 28px;
              border-radius: 255px 255px 255px 255px;
              opacity: 1;
              font-size: 12px;
              padding: 3px 8px;
              box-sizing: border-box;

              svg {
                margin-left: 3px;
              }
            }

            .y_proportion {
              color: #FF2E2E;
              background: #FFF6F6;
            }

            .m_proportion {
              color: #1AB74A;
              background: #F7FFF9;

            }



          }

        }
      }
    }
  }

  .bottom_statistics {
    display: flex;
    margin-bottom: 15px;

    .left {
      flex: 1;
      // height: 500px;
      margin-right: 15px;

      .left_top {
        display: flex;
        width: 100%;

        .lcotent {
          background-color: #fff;
          flex: 1;
          height: 178px;
          box-sizing: border-box;

          &:first-child {
            margin-right: 16px;
          }

          .lcontent-list {
            display: flex;
            margin: 15px 0;
            align-items: center;

            .left_text {
              flex: 1;
              display: flex;
              height: 112px;


              .text {
                flex: 1;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;

                p {
                  font-size: 22px;
                  font-family: Source Han Sans, Source Han Sans;
                  font-weight: 700;
                  color: #222222;
                  line-height: 22px;
                  -webkit-background-clip: text;
                  text-align: center;
                  margin: 3px 0 8px;


                  span {
                    font-size: 16px;
                    font-family: Source Han Sans, Source Han Sans;
                    font-weight: 400;
                    color: #B5B5B5;
                    line-height: 16px;
                    -webkit-background-clip: text;
                  }

                  &:last-child {
                    font-size: 16px;
                    margin: 0px;

                  }
                }
              }
            }
          }
        }

      }

      .left_bottom {
        margin-top: 15px;
        background-color: #fff;
      }


    }

    .right {
      flex: 0 0 35%;
      background-color: #fff;

      position: relative;

      .tab {
        position: absolute;
        right: 15px;
        top: 15px;
        font-size: 14px;
        font-weight: 400;
        color: #4E5969;
        padding: 3px;
        background-color: #F2F3F8;
        cursor: pointer;

        span {
          display: inline-block;
          height: 26px;
          opacity: 1;
          padding: 3px 8px;

          &.tab_active {
            background: #fff;
            color: #1664FF;
          }
        }
      }

      .anaysis_table_div {
        flex: 1;
        margin-top: 25px;
        max-height: 717px;
        overflow-y: auto;
      }
    }
  }
}
</style>
