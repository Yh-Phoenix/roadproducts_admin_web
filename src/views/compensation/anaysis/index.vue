<!-- 赔补偿分析 -->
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
          <el-form-item label="">
            <ParamsCard @parentQueryFn="getData"></ParamsCard>
          </el-form-item>
        </el-col>

      </el-form>
    </div>

    <div class="anaysis_content">
      <div class="top_cards">

        <div class="card" v-for="t in topCardData" :key="t.id" @click="openDialog(t.title)">
          <HeaderTitle :title="t.title"></HeaderTitle>

          <div class="card_content">
            <div class="left_text">
              <div class="text" v-for="(l, i) in t.leftText" :key="i">
                <p>{{ l.num }} <span>{{ l.unit }}</span></p>
                <p @click="enterQuery('total', l.label)">{{ l.label }}</p>
              </div>
            </div>

            <div class="right_annular">

              <div class="progress_div" @click.stop="openDialog(t.progressLabel)">


                <el-progress :color="t.progressColor" :stroke-width="10" :width="112" type="circle"
                  :percentage="t.progressVal" :show-text="false">
                </el-progress>
                <div class="progress_text">
                  <span>{{ t.progressVal }}%</span>
                  <span>{{ t.progressLabel }}</span>
                </div>
              </div>

              <!-- <div class="proportion">
                <p class="y_proportion">
                  年同比:{{ t.yearTb }}%
                  <svg style="transform: rotate(-90deg);" t="1704794263757" class="icon" viewBox="0 0 1025 1024"
                    version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="12760" width="12" height="12">
                    <path
                      d="M516.22268 160.461856l418.045361 347.315464-418.045361 348.371134zM89.731959 376.874227h426.490721V633.402062H89.731959z"
                      fill="#FF2E2E" p-id="12761"></path>
                  </svg>
                </p>
                <p class="m_proportion">
                  月环比:{{ t.monthHb }}%
                  <svg style="transform: rotate(90deg);" t="1704794263757" class="icon" viewBox="0 0 1025 1024"
                    version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="12760" width="12" height="12">
                    <path
                      d="M516.22268 160.461856l418.045361 347.315464-418.045361 348.371134zM89.731959 376.874227h426.490721V633.402062H89.731959z"
                      fill="#1AB74A" p-id="12761"></path>
                  </svg>
                </p>
              </div> -->

            </div>
          </div>

        </div>


      </div>

      <div class="bottom_statistics">

        <div class="left">

          <div class="left_top">
            <div class="left_top_one">
              <HeaderTitle :title="'赔补偿事故类型占比（TOP5）'"></HeaderTitle>
              <div class="left_top_content">

                <div class="chart">
                  <div ref="type_proportion" id="type_proportion" style="width: 100%; height: 330px;"></div>
                </div>

                <!-- <div class="chart_data">
                <div class="chart_data_item" :style="{
                  borderBottomColor: c.color,
                  borderLeftColor: c.color
                }" v-for="(c, i) in pieData" :key="i">
                  <div class="item_btn" :style="{ '--color': c.color, backgroundColor: c.bgColor }">

                  </div>

                  <span>{{ c.name }}</span>
                  <span @click="enterQuery('accidentType', c.name)">{{ c.value }}次（{{ c.percent }}%）</span>
                </div>
              </div> -->

              </div>
            </div>
            <div class="left_top_two">
              <HeaderTitle :title="'赔补偿路产类型占比'"></HeaderTitle>
              <div ref="type_roadType" id="type_roadType" style="width: 100%; height: 330px;"></div>
            </div>
          </div>

          <div class="left_bottom">
            <HeaderTitle :title="'各公司路产赔补偿情况统计'"></HeaderTitle>
            <div class="chart">
              <div v-loading="loading" ref="situation_statistics" id="situation_statistics"
                style="width: 100%; height: 330px;"></div>
            </div>
          </div>

        </div>

        <div class="right">
          <HeaderTitle :title="'各公司路产赔补偿事件办理情况排名'"></HeaderTitle>
          <div class="tab">
            <span v-for="t in tabsList" @click="activeTab = t.id" :key="t.id"
              :class="{ 'tab_active': activeTab == t.id }">{{ t.label }}</span>
          </div>
          <div class="anaysis_table_div">
            <AnaysisTable :tableHeader="tableHeader" :tableData="tableData"></AnaysisTable>
          </div>
        </div>
      </div>



    </div>
    <!-- 弹窗 -->
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="70%">
      <!-- 折线图 -->
      <div v-if="diaShow == 'line'" v-loading="lineLoading">
        <div id="line-charts" ref="line-charts" style="width: 100%;height: 600px;"></div>
      </div>
      <!-- 表格数据 -->
      <div style="width: 100%;" v-if="diaShow == 'table'">
        <vxe-grid highlight-hover-row stripe border max-height="600" :loading="table.loading" :columns="columns"
          :data="table.datas">
        </vxe-grid>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getClaimTotalInfo, getCompensationStatistics, getCompensationEventHandlingRanking } from "@/api/compensation/anaysis.js";
import { getDeptList, getDeptListByUser } from "@/api/common.js";
import * as echarts from 'echarts';
import ParamsCard from '@/components/ParamsCard';
import HeaderTitle from '@/components/HeaderTitle';
import AnaysisTable from '@/components/AnaysisTable'
import lineBarChart from "../../echartsComponents/lineBarChart";
import { getDicts } from '@/api/system/dict/data'
import { getComplateRateTable, getcompanyLine, getAccidentPosition } from '@/api/compensationStatistics'
import moment from 'moment'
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
        getCompensationEventHandlingRanking({ ...this.param, type: n }).then(res => {
          this.tableData = []
          res.data.map(t => {
            this.tableData.push({
              name: t.orgDesc,
              value: t.rate
            })
          })

        })

      }
    },
  },
  data() {
    return {
      dialogTitle: '',
      lineLoading: false,
      // 所有公司的列表数据
      allCompanyList: [],
      diaShow: null,
      // 表格配置
      table: {
        loading: true,
        datas: [],
      },
      columns: [],
      dialogVisible: false,//弹窗
      accidentTypeList: [],//事故类型字典数据
      param: {},
      // 是否显示公司类型
      isPower: false,
      loading: true,
      topCardData: [
        {
          id: 0,
          title: '路赔事件数',
          progressVal: 60,
          progressLabel: '办结率',
          progressColor: '#165dff',
          yearTb: 93.21,
          monthHb: 93.21,
          leftText: [
            {
              num: '6,000',
              unit: '次',
              label: '总次数'
            },
            {
              num: '5,800',
              unit: '次',
              label: '已办结次数'
            },
          ]

        },

        {
          id: 1,
          title: '路赔补偿金额',
          progressVal: 0,
          progressLabel: '赔付率',
          progressColor: '#fa9466',
          yearTb: 93.21,
          monthHb: 93.21,
          leftText: [
            {
              num: '30,000.00',
              unit: '元',
              label: '路赔补偿总金额'
            },
            {
              num: '5,461.12',
              unit: '元',
              label: '已收金额'
            },
            {
              num: '35,461.12',
              unit: '元',
              label: '未收金额'
            },
          ]

        },

      ],

      // 饼图数据
      pieData: [
        // { value: 40, name: '撞护栏', percent: 40, bgColor: '#b9efef', color: '#14c9c9' },
        // { value: 20, name: '追尾刮擦', percent: 20, bgColor: '#c1d9fd', color: '#2f7ef5' },
        // { value: 20, name: '刚蹭', percent: 20.25, bgColor: '#feefcd', color: '#fac858' },
        // { value: 20, name: '多车追尾事故', percent: 19.75, bgColor: '#fedfd2', color: '#fa9466' },
      ],

      pieDataColor: [
        { bgColor: '#b9efef', color: '#14c9c9' },
        { bgColor: '#c1d9fd', color: '#2f7ef5' },
        { bgColor: '#feefcd', color: '#fac858' },
        { bgColor: '#fedfd2', color: '#fa9466' },
        { bgColor: '#9AFF9A', color: '#00FF00' },
        { bgColor: '#97FFFF', color: '#00FFFF' },
        { bgColor: '#fedfd2', color: '#FFD39B' },
        { bgColor: '#FF69B4', color: '#FF1493' },
        { bgColor: '#DDA0DD', color: '#FF00FF' },
        { bgColor: '#CD96CD', color: '#8B008B' },
        { bgColor: '#87CEFF', color: '#00BFFF' },
        { bgColor: '#FFBBFF', color: '#FF83FA' },
        { bgColor: '#AB82FF', color: '#9B30FF' },
      ],
      // 表头
      tableHeader: ['排名', '公司', '办结率'],
      // 表格数据
      tableData: [
        // {
        //   name: '太长公司',
        //   value: '33.12%'
        // },
        // {
        //   name: '长治公司',
        //   value: '33.12%'
        // },
      ],

      activeTab: 1,
      tabsList: [
        {
          label: '办结率',
          id: 1
        },
        {
          label: '赔付率',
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
    // 获取事故类型字典数据
    getDicts('accident_type').then(res => {
      this.accidentTypeList = res.data
    })
    // 获取所有公司的数据
    getDeptListByUser().then(
      res => {
        this.allCompanyList = res.data
      }
    )
    // 判断是否有选择公司类型的权限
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
    // 赔补偿类型占比跳转列表
    enterQuery(type, name) {
      let { startTime, endTime } = this.getBusinessTime()
      if (type == 'accidentType') {
        let arr = this.accidentTypeList.filter(item => item.dictLabel == name)
        this.$router.push({ path: `/compensationManagement/list`, query: { ...this.param, accidentType: arr[0].dictValue, anaysis: 1, startTime, endTime, status: '4' } })
        // accidentType=${arr[0].dictValue}
      }
      if (type == 'total') {
        if (name == '总次数') {
          this.$router.push({ path: `/compensationManagement/list`, query: { ...this.param, anaysis: 1, startTime, endTime, status: '4' } })
        } else if (name == '已办结次数') {
          this.$router.push({ path: `/compensationManagement/list`, query: { ...this.param, completeStatus: 1, anaysis: 1, startTime, endTime, status: '4' } })
          // completeStatus=1
        }
      }
    },
    async openDialog(name) {
      if (name == '路赔补偿金额' || name == '办结率') {
        this.columns = [
          {
            title: "路产赔补偿情况",
            align: "center",
            children: [
              {
                title: "公司名称",
                align: "center",
                field: 'companyDesc'
              },
              {
                title: "路产赔补偿事件(起)",
                align: "center",
                field: 'thisClaimCnt'
              },
              {
                title: "已办结事件(起)",
                align: "center",
                field: 'thisHandleCnt'
              },
              {
                title: "办结率",
                align: "center",
                field: 'thisHandleRate'
              },
              // {
              //   title: "路产赔补偿收入(元)",
              //   align: "center",
              //   field: 'sumReceivedAmount'
              // },
              {
                title: "应收金额(元)",
                align: "center",
                field: 'thisTotalAmount'
              },
              {
                title: "已收金额(元)",
                align: "center",
                field: 'thisReceivedAmount'
              },
              {
                title: "未收金额(元)",
                align: "center",
                field: 'thisUnReceivedAmount'
              },
              {
                title: "赔付率",
                align: "center",
                field: 'thisRate'
              },
            ]
          },
        ],
          this.diaShow = 'table'
        this.dialogVisible = true
        this.dialogTitle = '路产赔补偿情况'
        let companyId = null
        if (this.$store.getters.userInfo.dept.type == 0 || this.$store.getters.userInfo.dept.deptId == 99) {
          companyId = this.param.companyId
        } else {
          companyId = this.$store.getters.userInfo.dept.deptId
        }
        await getComplateRateTable({ ...this.param, companyId }).then(res => {
          this.table.datas = res.data
        })
        this.table.loading = false
      } else {
        return
      }
    },
    // 赔补偿事故类型占比图
    typeProportionFn(data, that) {

      let typeProportion = echarts.init(document.getElementById('type_proportion'));

      typeProportion.setOption({
        tooltip: {
          trigger: 'item'
        },
        legend: {
          icon: 'circle',
          top: '5%',
          right: '0%',
          orient: 'vertical',
          textStyle: {
            rich: {
              name: {
                width: 80,
                padding: [0, 0, 0, 10],
              },
              value: {
                width: 40,
                padding: [0, 20, 0, 10],
              },
              percent: {
              },
            }
          },
          formatter: function (name) {
            let i = data.filter((item) => item.name == name)[0]
            return `{name|${i.name}}{value|${i.value}}{percent|${i.percent}}`
          }
        },
        series: [
          {
            type: 'pie',
            center: ['28%', '50%'],
            // radius: ['10%', '15%'],  
            avoidLabelOverlap: false,
            emphasis: {
              label: {
                show: false,
                fontSize: 40,
                fontWeight: 'bold'
              }
            },
            label: {
              show: false,
              formatter: function (pram) {
                return `{a|${pram.data.name} \n ${pram.percent}% }`
              },
              padding: [10, -80, 10, -80],
              rich: {
                a: {
                  fontSize: 14,
                  color: '#000',
                  fontWeight: 500,
                  lineHeight: 24,
                  align: "right",
                },
              },
            },
            labelLine: {
              length: 15,
              length2: 100,
            },

            itemStyle: {
              normal: {
                color: function (colors) {
                  return data[colors.dataIndex].color;
                }
              },
            },

            data: data || this.pieData
          }
        ]
      })
      // 饼图绑定点击事件
      typeProportion.off('click')
      typeProportion.on('click', async function (params) {
        await getAccidentPosition({ ...that.param }).then(res => {
          const data1 = res.data.data
          // 转换数据结构
          const transformedData = [];
          data1.forEach(item => {
            const rowData = { companyName: item.companyName };
            item.data.forEach(subItem => {
              rowData[subItem.name] = subItem.data;
            });
            transformedData.push(rowData);
          });
          that.columns = [
            {
              title: "路产赔补偿事故类型情况(TOP5)",
              align: "center",
              children: [
                {
                  title: "公司名称",
                  align: "center",
                  field: 'companyName'
                },
                {
                  title: Object.keys(transformedData[0])[1],
                  align: "center",
                  field: Object.keys(transformedData[0])[1]
                },
                {
                  title: Object.keys(transformedData[0])[2],
                  align: "center",
                  field: Object.keys(transformedData[0])[2]
                },
                {
                  title: Object.keys(transformedData[0])[3],
                  align: "center",
                  field: Object.keys(transformedData[0])[3]
                },
                {
                  title: Object.keys(transformedData[0])[4],
                  align: "center",
                  field: Object.keys(transformedData[0])[4]
                },
                {
                  title: Object.keys(transformedData[0])[5],
                  align: "center",
                  field: Object.keys(transformedData[0])[5]
                },
                {
                  title: Object.keys(transformedData[0])[6],
                  align: "center",
                  field: Object.keys(transformedData[0])[6]
                },
              ]
            }
          ]
          that.table.datas = transformedData
        })
        that.table.loading = false
        that.diaShow = 'table'
        that.dialogVisible = true
        that.dialogTitle = '路产赔补偿事故类型情况(TOP5)'
      })
    },

    // 各公司路产赔补偿情况统计
    situationStatisticsFn(data, that) {
      let dataArr = []
      data.map(t => {
        dataArr.push({
          name: t.orgDesc,
          ext1: t.claimCnt,
          ext2: t.claimAmount,
        })
      })
      const el = document.getElementById('situation_statistics')
      lineBarChart.init(document.getElementById('situation_statistics'))
      lineBarChart.show(dataArr)
      echarts.getInstanceByDom(el).off('click')
      echarts.getInstanceByDom(el).on('click', function (event) {
        if (event.event.target.type === 'tspan') {
          const { text } = event.event.target.style
          const arr = that.allCompanyList.filter(item => item.deptName == text)
          that.diaShow = 'line'
          that.dialogVisible = true
          that.getLine(arr[0])
        }
      })
    },
    // 各公司路产赔补偿情况统计折线图
    async getLine(data) {
      this.dialogTitle = data.deptName + '路产赔补偿情况统计折线图'
      this.lineLoading = true
      const res = await getcompanyLine({ ...this.param, companyId: data.deptId })
      let dataArr = []
      res.data.map(t => {
        dataArr.push({
          name: t.orgDesc,
          ext1: t.claimCnt,
          ext2: t.claimAmount,
        })
      })
      this.$nextTick(() => {
        let chartDom = document.getElementById('line-charts');
        lineBarChart.init(chartDom)
        lineBarChart.show(dataArr)
        this.lineLoading = false
      })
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
    },

    // 公司类型
    async getDptData() {
      const res = await getDeptList({ parentId: 100, status: 0 });
      this.companyTypeList = res.data;
    },
    // 获取路产赔补偿类型占比
    async getTypeRatio(data) {
      let color = ["#14c9c9", "#2f7ef5", "#fac858", "#FF007F", "#fa9466", "#00FF00", "#00FFFF", "#FF99CC", "FFFF00", "#FFFACD", "BC8F8F"]
      let chartDom = document.getElementById('type_roadType');
      let myChart = echarts.init(chartDom);
      let option = {
        tooltip: {
          trigger: 'item',
          formatter: '{b}<br/>({d}%)'
        },
        legend: {
          icon: 'circle',
          bottom: '0%',
          // textStyle: {
          //   rich: {
          //     name: {
          //       width: 80,
          //       padding: [0, 0, 0, 10],
          //     },
          //     value: {
          //       width: 40,
          //       padding: [0, 20, 0, 10],
          //     },
          //     percent: {
          //     },
          //   }
          // },
          // formatter: 
        },
        series: [
          {
            type: 'pie',
            radius: ['45%', '60%'],
            labelLine: {
              length: 30
            },
            label: {
              formatter: '{b|{b}\n\n}{d}%  ',
              rich: {

              }
            },
            itemStyle: {
              normal: {
                color: function (colors) {
                  return color[colors.dataIndex];
                }
              },
            },
            data: data
          }
        ]
      };

      option && myChart.setOption(option);
    },
    async getData(propsObj) {
      this.loading = true
      const param = {
        ...this.formInline,
        // endTime: "2024-02-29",
        // startTime: "2023-01-01",
        // timeType: 'CUSTOM'
      };
      if (propsObj && propsObj.timeType == 'CUSTOM') {
        param.timeType = propsObj.timeType
        param.startTime = propsObj.startTime + ' 00:00:00'
        param.endTime = propsObj.endTime + ' 23:59:59'
      } else if (propsObj && propsObj.timeType != 'CUSTOM') {
        param.timeType = propsObj.timeType || 'MONTH'
      }
      param.companyType = param.companyType == 102 ? 2 : param.companyType == 101 ? 1 : '';

      this.formInline.timeType = propsObj?.timeType || this.formInline.timeType
      //  用来做表格切换的请求参数
      this.param = param

      const res = await getClaimTotalInfo(param);
      
      // 赔补偿路产类型占比
      res.data.roadCategoryList.forEach((item) => {
        item.value = item.data
      })
      this.getTypeRatio(res.data.roadCategoryList)

      // console.log(res.data);
      let statClaimSummary = res.data.statClaimSummary
      // 总次数
      this.topCardData[0].leftText[0].num = statClaimSummary.claimCnt
      // 已办结次数
      this.topCardData[0].leftText[1].num = statClaimSummary.endHandleCnt
      // 办结率
      this.topCardData[0].progressVal = statClaimSummary.completedRatio ? Number(statClaimSummary.completedRatio) : ''
      // 年同比
      this.topCardData[0].yearTb = statClaimSummary.claimYearRatio
      // 月环比
      this.topCardData[0].monthHb = statClaimSummary.completedRatio

      // 总金额
      this.topCardData[1].leftText[0].num = statClaimSummary.claimAmount
      // 已收金额
      this.topCardData[1].leftText[1].num = statClaimSummary.receivedAmount
      // 赔付率
      this.topCardData[1].progressVal = statClaimSummary.claimRatio ? Number(statClaimSummary.claimRatio) : ''
      // 未收金额
      this.topCardData[1].leftText[2].num = statClaimSummary.unreceivedAmount

      this.pieData = []
      res.data.accidentTypeList.map((t, i) => {
        this.pieData.push({
          value: t.data,
          name: t.name,
          color: this.pieDataColor[i % this.pieDataColor.length].color,
          bgColor: this.pieDataColor[i % this.pieDataColor.length].bgColor,
          percent: t.ext1
        })
      })
      // console.log(this.pieData);
      this.typeProportionFn(this.pieData, this)


      const res2 = await getCompensationStatistics(param)
      // console.log(res2);
      this.situationStatisticsFn(res2.data, this)

      const res3 = await getCompensationEventHandlingRanking({ ...param, type: this.activeTab })
      this.tableData = []
      res3.data.map(t => {
        this.tableData.push({
          name: t.orgDesc,
          value: t.rate
        })
      })

      // console.log(res3);
      this.loading = false

    },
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

// echarts图例样式
.legend_name {
  width: 100px;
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
    margin-top: 15px;

    .left {
      flex: 1;
      // height: 500px;
      margin-right: 15px;

      .left_top {
        display: flex;
        justify-content: space-between;

        .left_top_one {
          width: 49%;
          background-color: #fff;

          .left_top_content {
            display: flex;
            justify-content: space-between;
            align-items: center;

            .chart {
              flex: 1;
              padding: 15px;
            }

            .chart_data {
              flex: 1;

              .chart_data_item {
                position: relative;
                width: 60%;
                display: flex;
                justify-content: space-between;
                padding: 0 25px 10px;
                border: 2px solid transparent;
                margin-bottom: 25px;

                .item_btn {
                  width: 20px;
                  height: 20px;
                  position: absolute;
                  left: 0;
                  top: -2px;
                  background-color: #b9efef;
                  transform: translateX(-50%);

                  &::after {
                    display: block;
                    width: 10px;
                    height: 10px;
                    content: "";
                    position: absolute;
                    left: 50%;
                    top: 50%;
                    transform: translate(-50%, -50%);
                    background-color: var(--color);
                    border-radius: 50%;
                  }
                }

              }

            }
          }
        }

        .left_top_two {
          width: 49%;
          background-color: #fff;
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

::v-deep .el-dialog__header {
  border-bottom: 1px solid #d3d6df;
}
</style>
