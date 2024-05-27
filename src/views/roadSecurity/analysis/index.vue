<!-- 路网巡查分析 -->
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
            <el-form-item label="所属公司">
              <el-select v-model="formInline.companyId" clearable placeholder="请选择">
                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                  :value="item.deptId"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="14">

            <ParamsCard @parentQueryFn="getData"></ParamsCard>
          </el-col>

        </el-row>
      </el-form>
    </div>

    <div class="top">

      <div class="top_cards">

        <div class="card" style="flex: 1.5;">
          <HeaderTitle title="巡查任务数"></HeaderTitle>
          <div style="width: 100%;height: 200px;" id="tasks_echart" v-loading="table.loading"></div>
        </div>

        <div class="card" style="flex: 3;">
          <HeaderTitle title="巡查指标考核"></HeaderTitle>

          <div class="circle_list" style="margin-top: 15px;display: flex;justify-content: space-around;">
            <el-progress :color="colorArr[i]" v-for="(t, i) in circleList" :key="t.key" class="after_unit"
              :data-unit="t.label" :stroke-width="12" type="circle" :percentage="t.value"></el-progress>
          </div>

        </div>
      </div>
    </div>


    <div class="mileage" style="margin-bottom: 15px;">
      <div class="card" style="height: 400px;">
        <HeaderTitle title="巡查里程数"></HeaderTitle>
        <div style="width: 100%;height: 350px;" id="mileage_echart" v-loading="table.loading"></div>
      </div>
    </div>

    <!-- 表格数据 -->
    <div class="my-vxe-grid">
      <div style="width: 100%; height: 60px;">
        <el-button type="primary" style="float:right" @click="exportTable">导出</el-button>
      </div>
      <vxe-grid border ref="xTable" @sort-change="handleTableChange" highlight-hover-row stripe resizable auto-resize
        max-height="720" @page-change="handlePageChange" :loading="table.loading" :columns="columns" :data="table.datas"
        :footer-method="footerMethod1" :show-footer="true">

        <template #completionRate="{ row }">
          <el-progress :show-text="false" :percentage="Number(row.completionRate.replace('%',''))"></el-progress>
          {{ row.completionRate }}
        </template>
        <template #within10MinSetOut="{ row }">
          <el-progress :show-text="false" :percentage="Number(row.within10MinSetOut.replace('%',''))"></el-progress>
          {{ row.within10MinSetOut }}
        </template>
        <template #within30MinReach="{ row }">
          <el-progress :show-text="false" :percentage="Number(row.within30MinReach.replace('%',''))"></el-progress>
          {{ row.within30MinReach }}
        </template>
      </vxe-grid>
    </div>
  </div>
</template>

<script>
import moment from 'moment';
import { getDeptList, getDeptListByUser } from '@/api/common.js'
import { getStatList } from '@/api/roadSecurity/index.js'
import { statTotal, statList } from '@/api/roadSecurity/anaysis.js'
import ParamsCard from '@/components/ParamsCard';
import HeaderTitle from '@/components/HeaderTitle';
import * as echarts from 'echarts'
export default {
  components: { ParamsCard, HeaderTitle, },
  data() {
    return {
      colorArr: ['#1890ff', '#ffc81d', '#00cefe', '#a1e8fd', '#fa9466', '#a458fa'],
      footerMethod: [],
      param: {},
      isPower: false,
      roles: '', //admin公司角色 
      formInline: {
        companyType: '',//公司类型id
        timeType: 'MONTH',
        companyId: '', //公司id
        orgId: '', //中队id
        // year: moment(new Date()).format("YYYY"),
        // month: moment(new Date()).format('MM')
      },
      //公司类型数据 
      companyTypeList: null,
      // 单选框绑定数据
      radio: '1',
      // 表格配置
      table: {
        loading: false,
        page: {
          total: 0,
          currentPage: 1,
          pageSize: 10,
          align: 'left',
          pageSizes: [10, 20, 50],
          layouts: ['Sizes', 'PrevJump', 'PrevPage', 'Number', 'NextPage', 'NextJump', 'FullJump',
            'Total'],
          perfect: true
        },
        datas: []
      },
      columns: [
        { title: "公司名称", field: "deptName", align: "center" },
        {
          title: "任务数",
          align: "center",
          children: [
            { field: 'totalCount', title: '总任务数', align: "center", sortable: true },
            { field: 'completedCount', title: '已完成任务数', align: "center", sortable: true },
            { field: 'notCompletedCount', title: '未完成任务数', align: "center", sortable: true },
          ]
        },

        {
          title: "巡查里程数",
          align: "center",
          children: [
            { field: 'totalMileage', title: '总巡查里程数', align: "center", sortable: true },
            { field: 'completedMileage', title: '已完成巡查里程数', align: "center", sortable: true },
            { field: 'notCompletedMileage', title: '未完成巡查里程数', align: "center", sortable: true },
          ]
        },

        {
          title: "指标完成率",
          align: "center",
          children: [
            { slots: { default: "completionRate" }, field: 'completionRate', title: '巡查完成率', align: "center", sortable: true },
            { slots: { default: "within10MinSetOut" }, field: 'within10MinSetOut', title: '10分钟出发率', align: "center", sortable: true },
            { slots: { default: "within30MinReach" }, field: 'within30MinReach', title: '机动巡查30分钟到达率', align: "center", sortable: true },
          ]
        },

      ],
      depList: [],
      analysisData: {},
      circleList: []

    }
  },
  created() {
    // this.roles = this.$store.getters.roles[0]
  },
  mounted() {
    this.getDptData()
    this.getData()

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
    // queryType() {
    //   let str = this.formInline.timeType == 'MONTH' ? '(本月)' : '(本年)'
    //   if (this.formInline.timeType == 'CUSTOM') str = ''
    //   console.log(str);
    //   return str
    // }

  },

  methods: {

    // 统计分析-头部
    async getStatTotal(param) {
      let res = await statTotal(param)

      let datalist = []
      let totalNum = 0

      // 巡查任务ecahrt图
      res.data.patrolTypeList.map(t => {
        totalNum += t.data
        datalist.push({
          value: t.data,
          name: t.name == 0 ? '常规' : t.name == 1 ? '机动' : t.name == 2 ? '专项' : '',
          ratio: t.ratio
        })
      })

      let echartsObj = echarts.init(document.getElementById('tasks_echart'))

      let option = {
        backgroundColor: '#fff',
        color: this.colorArr,
        title: {
          text: `{a|${totalNum}}\n\n{b|总巡查数}`,
          textStyle: {
            rich: {
              a: {
                color: "#333",
                fontSize: 20,
                align: "center",
                fontWeight: 700,
              },
              b: {
                fontSize: 12,
                color: "#666",
                fontWeight: "bold",
                align: "center",
              }
            },

          },

          x: "25%",
          y: "center",
        },
        tooltip: {
          show: true,
          formatter: '{b}{c}次 \t{d}%'
        },
        legend: {
          top: 'center',
          right: '0%',
          itemHeight: 16,
          itemWidth: 16,
          y: '20%',
          width: 20,
          padding: [50, 20, 20],
          textStyle: {
            rich: {
              one: {
                width: 60,
                height: 30,
                color: '#000',
                fontSize: 16,
              },
              two: {
                width: 60,
                height: 30,
                color: '#000',
                fontSize: 16,
              }, three: {
                width: 60,
                height: 30,
                color: '#000',
                fontSize: 16,
              },
            },
          },
          formatter: (name) => {
            var target;
            var rate;
            for (var i = 0; i < datalist.length; i++) {
              if (datalist[i].name == name) {
                target = datalist[i].value;
                rate = datalist[i].ratio;
              }
            }
            return ` {one|${name}} {two|${target}次} {three|(${rate}%)}`;
          },
        },
        series: [{
          type: 'pie',
          // startAngle:45,
          radius: ['50%', '75%'],
          center: ['30%', '50%'],
          clockwise: true,
          zIndex: 4,
          avoidLabelOverlap: true,
          label: {
            show: false,
          },
          labelLine: {
            //label线的长度
            show: false,
          },
          itemStyle: {
            normal: {
              borderWidth: 5,
              borderColor: '#fff',
            }
          },
          data: datalist,
        }]
      };

      echartsObj.setOption(option)

      // 巡查指标考核
      this.analysisData = res.data
      this.circleList = [
        {
          label: '总巡查完成率',
          value: 0,
          key: 'totalCountRate'
        },
        {
          label: '常规巡查完成率',
          value: 0,
          key: 'cgCountRate'
        },
        {
          label: '机动巡查完成率',
          value: 0,
          key: 'jdCountRate'
        },
        {
          label: '专项巡查完成率',
          value: 0,
          key: 'zxCountRate'
        },
        {
          label: '巡查10分钟出发率',
          value: 0,
          key: 'within10MinSetOut'
        },
        {
          label: '机动巡查30分钟到达率',
          value: 0,
          key: 'within30MinReach'
        },
      ]
      this.circleList.map(t => {
        t.value = Number(this.analysisData[t.key].replace('%', ''))
      })

      // 巡查里程数ecahrt图
      let xArr = []
      let yArr1 = []
      let yArr2 = []
      let yArr3 = []
      let yArr4 = []
      let yArr5 = []
      res.data.deptMileageList.map(t => {
        xArr.push(t.deptName)
        yArr1.push(t.cgMileage)
        yArr2.push(t.jdMileage)
        yArr3.push(t.zxMileage)
        yArr4.push(t.within10MinSetOut)
        yArr5.push(t.within30MinReach)
      })
      let echartsObj2 = echarts.init(document.getElementById('mileage_echart'))

      let option2 = {
        title: {
          show: xArr.length == 0,   // 没数据才显示
          extStyle: {
            color: "grey",
            fontSize: 20
          },
          text: "暂无数据",
          left: "center",
          top: "center"
        },
        tooltip: {
          trigger: 'axis',

        },
        barWidth: 30, // 设置柱状图的宽度
        legend: {
          top: 30,
          data: ['常规巡查', '机动巡查', '专项巡查', '10分钟出发率', '机动巡查30分钟到达率'],
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true,
        },
        xAxis: [
          {
            type: 'category',
            data: xArr,
            show: true // 显示 x 轴
          },
        ],
        yAxis: [
          {
            type: 'value',
            name: '里程 km',
            min: 0,
            axisLabel: {
              formatter: '{value} 个',
            },
          },

        ],
        series: [
          {
            name: '常规巡查',
            type: 'bar',
            stack: '版本规模',
            data: yArr1,
          },
          {
            name: '机动巡查',
            type: 'bar',
            stack: '版本规模',


            data: yArr2,
          },
          {
            name: '专项巡查',
            type: 'bar',
            stack: '版本规模',


            data: yArr3,
          },
          {
            name: '10分钟出发率',
            type: 'line',
            data: yArr4,

          },
          {
            name: '机动巡查30分钟到达率',
            type: 'line',
            data: yArr5,

          },
        ],
      };
      echartsObj2.setOption(option2)



      // console.log(res);
    },

    // 获取一个月有多少天 返回的就是最后一天
    getMonthDay(year, month) {
      // console.log(new Date(year, month , 0));
      let days = new Date(year, month, 0).getDate()
      return days
    },

    // 计算开始时间和结束时间 用于跳转页面
    getBusinessTime() {
      let startTime = undefined
      let endTime = undefined
      let Y = moment(new Date).format('yyyy')
      let M = moment(new Date).format('MM')

      // 判断本月、本年、自定义时间
      switch (this.param.timeType) {
        case 'MONTH':
          startTime = `${Y}-${M}-01 00:00:00`
          endTime = `${Y}-${M}-${this.getMonthDay(Y, M)} 00:00:00`
          break;
        case 'YEAR':
          startTime = `${Y}-01-01 00:00:00`
          endTime = `${Y}-12-31 00:00:00`
          break;
        case 'CUSTOM':
          startTime = this.param.startTime
          endTime = this.param.endTime
          break;
        default:
          break;
      }
      return { startTime, endTime }
    },
    // 跳转路网巡查列表
    enterQuery(name) {
      let { startTime, endTime } = this.getBusinessTime()
      if (name == '总巡查任务数') {
        this.$router.push({ path: `/roadSecurity/roadSecurityQuery`, query: { ...this.param, anaysis: 1, startTime, endTime } })
      } else if (name == '已完成任务数') {
        this.$router.push({ path: `/roadSecurity/roadSecurityQuery`, query: { ...this.param, anaysis: 1, startTime, endTime, isComplete: 1 } })
      } else if (name == '未完成任务数') {
        this.$router.push({ path: `/roadSecurity/roadSecurityQuery`, query: { ...this.param, anaysis: 1, startTime, endTime, isComplete: 0 } })
      } else {
        return
      }
    },
    // 导出列表数据
    exportTable() {
      this.download('/statistics/xc/statListExport', { ...this.param }, `巡查情况_${new Date().getTime()}.xlsx`)
    },
    //筛选排序设置
    handleTableChange({ field, order }) {
      // console.log(field);
      // console.log(order);
    },

    // 公司类型选择方法
    async selectOrgType(v) {
      this.formInline.companyId = null
      const { data } = await getDeptList({ ancestors: v, status: 0, type: 1 });
      this.depList = data;
    },

    changeTJSJ(value) {
      if (value != 3) {
        this.formInline.date = []
      }
    },
    async getDptData() {
      const res = await getDeptList({ parentId: 100, status: 0 })
      this.companyTypeList = res.data
    },
    // 传的值是筛选数据 只做筛选
    async getData(propsObj) {
      this.table.loading = true
      const param = { ...this.formInline }
      if (propsObj && propsObj.timeType == 'CUSTOM') {
        param.timeType = propsObj.timeType
        param.startTime = propsObj.startTime + ' 00:00:00'
        param.endTime = propsObj.endTime + ' 23:59:59'
      } else if (propsObj && propsObj.timeType != 'CUSTOM') {
        param.timeType = propsObj.timeType
      }
      param.companyType = param.companyType == 102 ? 2 : param.companyType == 101 ? 1 : '';

      this.formInline.timeType = propsObj?.timeType || this.formInline.timeType
      this.param = param


      this.getStatTotal(param)





      // 列表查询
      // let res2 = await getStatList(param)
      // const totalRow = res2.data.find(item => item.companyDesc == '总计');
      // const filteredData = res2.data.filter(item => item.companyDesc != '总计');
      // this.table.datas = filteredData
      // this.footerMethod = [[totalRow.companyDesc, totalRow.zxcRwNum, totalRow.ywcRwNum, totalRow.wwcRwNum, totalRow.completionCntRate, totalRow.ywcXcLcNum]]

      let res2 = await statList(param)
      this.table.datas = res2.rows
      // console.log(res2);

      this.table.loading = false
    },
    footerMethod1() {
      return this.footerMethod
    },
    handlePageChange({ currentPage, pageSize }) {
      this.table.page.currentPage = currentPage
      this.table.page.pageSize = pageSize
      this.getData()
    },
  }
}
</script>

<style lang="scss" scoped>
.app-container {
  background-color: #eef2f6;
  min-height: 100vh;

  .card {
    padding: 1px 15px;
    background-color: #fff;
  }

  .my-vxe-grid {
    padding: 15px;
    background-color: #fff;
  }


  .after_unit {
    position: relative;

    &::after {
      display: inline-block;
      content: attr(data-unit);
      position: absolute;
      left: 50%;
      bottom: -30px;
      transform: translateX(-50%);
      white-space: nowrap;
    }
  }

  .top {
    width: 100%;
    padding: 5px 0 15px;
    box-sizing: border-box;
    overflow: hidden;
    font-size: 16px;
    color: #000;

    .top_cards {
      display: flex;

      .card {
        // flex: 1;
        // height: 178px;
        padding: 0 15px;
        background-color: #fff;
        border-radius: 0px 0px 0px 0px;

        &:first-child {
          margin-right: 15px;
        }



      }
    }
  }


}

.params {
  background-color: #fff;
  padding: 15px;
  height: 65px;
  box-sizing: border-box;


  .el-radio {
    margin-right: 10px;
  }
}
</style>