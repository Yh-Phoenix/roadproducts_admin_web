<!-- 新分析页 -->
<template>
  <div class="clearance_anaysis" v-loading="loading">

    <paramsCom :handerQuery="queryFn"></paramsCom>

    <div class="card">
      <HeaderTitle title="清障救援基本情况">

        <div class="details_btn" @click="handleDetails(1)">
          查看详情
        </div>
      </HeaderTitle>
      <div class="card_item_list">

        <div class="card_item" :class="!!formInline.clearanceType&&index==0?'card_shrink':''" v-for="(item,index) in basicInfo" :key="item.id">

          <div class="item_title">
            {{ item.title }}
          </div>

          <el-row style="margin-top: 8px;height:calc(100% - 20px); ">
            <div v-for="(t, i) in item.children" :key="t.id">
              <el-col :span="!formInline.clearanceType&&index==0?8:24" class="item_col"
                v-if="(t.secondTitle=='故障任务数'&&formInline.clearanceType==2&&index==0)||(t.secondTitle=='事故任务数'&&formInline.clearanceType==1&&index==0)||(!formInline.clearanceType&&index==0)">
                <!-- <template
                 > -->
                <div class="item_label">
                  {{ t.secondTitle }}
                </div>
                <div class="item_label_num">
                  <b>{{ t.num1 }}</b> {{ item.unit }}
                </div>
                <div class="item_label_percentage" v-if="t.num4">
                  <span>占比：</span>
                  <div class="">
                    <span>{{ t.num4 || '0' }}%</span>
                  </div>
                </div>

                <div class="item_label_percentage" v-if="t.num2 && i == 0">
                  <span>完结率：</span>
                  <div class="">
                    <span>{{ t.num2 || '0' }}%</span>
                  </div>
                </div>

                <div class="item_label_percentage" v-if="t.num2 && i != 0">
                  <span>同比：</span>
                  <div :class="t.num2 > 0 ? 'text_red' : 'text_green'">
                    <span>{{ t.num2 || '0' }}%</span>
                    <img src="@/assets/icons/to-top-red.png" style="width: 16px;height: 16px;" v-if="t.num2 > 0" />
                    <img src="@/assets/icons/to-top-green.png" style="width: 16px;height: 16px;" v-else />
                  </div>
                </div>

                <div class="item_label_percentage" v-if="t.num3">
                  <span>环比：</span>
                  <div :class="t.num3 > 0 ? 'text_red' : 'text_green'">
                    <span>{{ t.num3 || '0' }}%</span>
                    <img src="@/assets/icons/to-top-red.png" style="width: 16px;height: 16px;" v-if="t.num3 > 0" />
                    <img src="@/assets/icons/to-top-green.png" style="width: 16px;height: 16px;" v-else />
                  </div>
                </div>
                <!-- </template> -->
              </el-col> <el-col :span="8" class="item_col" v-if="index!=0">

                <div class="item_label">
                  {{ t.secondTitle }}
                </div>
                <div class="item_label_num">
                  <b>{{ t.num1 }}</b> {{ item.unit }}
                </div>
                <div class="item_label_percentage" v-if="t.num4">
                  <span>占比：</span>
                  <div class="">
                    <span>{{ t.num4 || '0' }}%</span>
                  </div>
                </div>

                <div class="item_label_percentage" v-if="t.num2 && i == 0">
                  <span>完结率：</span>
                  <div class="">
                    <span>{{ t.num2 || '0' }}%</span>
                  </div>
                </div>

                <div class="item_label_percentage" v-if="t.num2 && i != 0">
                  <span>同比：</span>
                  <div :class="t.num2 > 0 ? 'text_red' : 'text_green'">
                    <span>{{ t.num2 || '0' }}%</span>
                    <img src="@/assets/icons/to-top-red.png" style="width: 16px;height: 16px;" v-if="t.num2 > 0" />
                    <img src="@/assets/icons/to-top-green.png" style="width: 16px;height: 16px;" v-else />
                  </div>
                </div>

                <div class="item_label_percentage" v-if="t.num3">
                  <span>环比：</span>
                  <div :class="t.num3 > 0 ? 'text_red' : 'text_green'">
                    <span>{{ t.num3 || '0' }}%</span>
                    <img src="@/assets/icons/to-top-red.png" style="width: 16px;height: 16px;" v-if="t.num3 > 0" />
                    <img src="@/assets/icons/to-top-green.png" style="width: 16px;height: 16px;" v-else />
                  </div>
                </div>
              </el-col>

            </div>
          </el-row>

        </div>

      </div>
    </div>

    <el-row :gutter="24" style="display: flex;height: auto;">
      <el-col :span="16" style="flex: 1 1 66.66%;display: flex;flex-direction: column;">
        <div class="card">
          <HeaderTitle title="清障救援服务质效情况">
            <div class="details_btn" @click="handleDetails(2)">
              查看详情
            </div>
          </HeaderTitle>

          <el-row :gutter="24" class="card_item_list">
            <el-col :span="8" class="item_col item_col2">
              <div class="card_item" style="display: flex;align-items: center;justify-content: space-around;">
                <div v-for="(t, i) in pieChart" :key="t.id">
                  <div class="item_label">
                    {{ t.secondTitle }}
                  </div>
                  <el-progress v-if="i == 0" style="margin: 5px 8px;" :color="'#195afc'" :stroke-width="7" :width="60" type="circle"   :percentage="Number(t.num1)"
                    >
                    </el-progress>

                  <el-progress v-if="i == 1" style="margin: 5px 8px;" :color="'#16c6c1'" :stroke-width="7" :width="60" type="circle"
                    :percentage="Number(t.num1)"></el-progress>
                  <div class="item_label_percentage">
                    <span>同比：</span>
                    <div :class="t.num2 > 0 ? 'text_red' : 'text_green'">
                      <span>{{ t.num2 }}%</span>
                      <img src="@/assets/icons/to-top-red.png" style="width: 16px;height: 16px;" v-if="t.num2 > 0" />
                      <img src="@/assets/icons/to-top-green.png" style="width: 16px;height: 16px;" v-else />
                    </div>
                  </div>

                  <div class="item_label_percentage">
                    <span>环比：</span>
                    <div :class="t.num3 > 0 ? 'text_red' : 'text_green'">
                      <span> {{ t.num3 }}%</span>
                      <img src="@/assets/icons/to-top-red.png" style="width: 16px;height: 16px;" v-if="t.num3 > 0" />
                      <img src="@/assets/icons/to-top-green.png" style="width: 16px;height: 16px;" v-else />
                    </div>
                  </div>
                </div>
              </div>
            </el-col>
            <el-col :span="item.span" v-for="(item, index) in efficiency" :key="item.id">
              <div class="card_item">

                <div class="item_title">
                  {{ item.title }}
                </div>

                <el-row style="margin-top: 8px;height:calc(100% - 20px);">
                  <el-col :span="8" class="item_col item_col2" v-for="(t, i) in item.children" :key="t.id">
                    <div class="item_label">
                      {{ t.secondTitle }}
                    </div>
                    <!-- <el-progress v-if="index == 0 && i == 0" style="margin: 5px 8px;" :color="'#195afc'"
                      :stroke-width="7" :width="60" type="circle" :percentage="Number(t.num1)"></el-progress>

                    <el-progress v-if="index == 0 && i == 1" style="margin: 5px 8px;" :color="'#16c6c1'"
                      :stroke-width="7" :width="60" type="circle" :percentage="Number(t.num1)"></el-progress> -->

                    <div class="item_label_num" v-if="[0].includes(i) && index == 0">
                      <b>{{ t.num0 }}</b> 起
                    </div>
                    <div class="item_label_num" v-if="[0].includes(i) && index == 1">
                      <b>{{ t.num0 }}</b> 起
                    </div>
                    <div class="item_label_percentage" v-if="(index == 0 && [0].includes(i)) || (index == 1 && [0].includes(i))">
                      <span>占比：</span>
                      <div>
                        <span>{{ t.num1 }}%</span>
                      </div>
                    </div>

                    <div class="item_label_num" v-if="![0].includes(i)">
                      <b>{{ t.num1 }}</b> 分钟
                    </div>

                    <div class="item_label_percentage">
                      <span>同比：</span>
                      <div :class="t.num2 > 0 ? 'text_red' : 'text_green'">
                        <span>{{ t.num2 }}%</span>
                        <img src="@/assets/icons/to-top-red.png" style="width: 16px;height: 16px;" v-if="t.num2 > 0" />
                        <img src="@/assets/icons/to-top-green.png" style="width: 16px;height: 16px;" v-else />
                      </div>
                    </div>

                    <div class="item_label_percentage">
                      <span>环比：</span>
                      <div :class="t.num3 > 0 ? 'text_red' : 'text_green'">
                        <span> {{ t.num3 }}%</span>
                        <img src="@/assets/icons/to-top-red.png" style="width: 16px;height: 16px;" v-if="t.num3 > 0" />
                        <img src="@/assets/icons/to-top-green.png" style="width: 16px;height: 16px;" v-else />
                      </div>
                    </div>

                  </el-col>

                </el-row>

              </div>
            </el-col>

          </el-row>

        </div>

        <div class="card" style="flex: 1;display: flex;flex-direction: column;">
          <HeaderTitle title="清障救援趋势分析">
            <!-- 统计时间 -->
            <div class="daytime" style=" 
           ">
              <div>
                <span style="height: 100%;margin-right: 16px;">统计时间</span>
                <el-radio v-model="orderParams.timeType" label="MONTH">按日</el-radio>
                <el-radio v-model="orderParams.timeType" label="YEAR">按月</el-radio>
                <el-radio v-model="orderParams.timeType" label="FIVE_YEARS">按年</el-radio>
                <!-- <el-date-picker style="width: 100px;margin-right: 10px;" v-model="year" type="year" placeholder="选择年"
                  value-format="yyyy">
                </el-date-picker>
                <el-select clearable v-model="month" placeholder="请选择月" style="width: 100px;margin-right: 10px;"
                  v-if="orderParams.timeType == 'MONTH'">
                  <el-option v-for="(item, index) in monthList" :key="item.value" :label="item.label"
                    :value="item.value"></el-option>
                </el-select> -->
                <el-button type="primary" size="small" @click="barSearch">查询</el-button>
              </div>
            </div>
          </HeaderTitle>
          <div v-loading="chartLoading" ref="tjChart" id="tjChart" style="margin-top:10px;flex: 1;"></div>
        </div>
      </el-col>

      <el-col :span="8" style="flex: 1 1 33.33%">
        <div class="card">
          <div class="c_header">
            <HeaderTitle :title="companyName" />
            <div class="tabs">
              <div @click="handleTabs(1)" :class="['tab', qzjytabs == 1 ? 'tab_s' : '']">工单数</div>
              <div @click="handleTabs(2)" :class="['tab', qzjytabs == 2 ? 'tab_s' : '']">总金额</div>
            </div>
          </div>
          <AnaysisTable style="height:645px" :tableHeader="companyRankHeader" :tableData="companyRank" />
        </div>
      </el-col>

    </el-row>

    <el-dialog class="process_orders_dialog" :title="dialogType == 1 ? '清障救援详情' : '质效服务详情'" :visible.sync="dialogVisible" width="83%">
      <DialogDetailed :dialogType="dialogType" />
    </el-dialog>

  </div>

</template>

<script>
import moment from 'moment';
import HeaderTitle from '@/components/HeaderTitle'
import { getDeptList, getDeptListByUser, getDepartmentTree } from "@/api/common.js";
import { statAnalysis, trendAnalysis } from "@/api/clearanceRescue/anaysis.js";
import AnaysisTable from '@/components/AnaysisTable'
import tChartOption from "@/views/echartsComponents/lineBarChart";
import ParamsCom from "./newComponents/paramsComcopy.vue"
import DialogDetailed from "./newComponents/DialogDetailed"
export default {
  components: { HeaderTitle, AnaysisTable, ParamsCom, DialogDetailed },
  data() {
    return {
      dialogVisible: false,
      chartLoading: false,
      loading: false,
      formInline: {
        isDelayedRescue: undefined,
        timeType: 'MONTH'
      },
      isPower: false,
      qzjytabs: 1, //各公司清障救援情况排名 1总次数 2总金额
      companyRank: [],//各公司清障救援情况排名
      companyName: '各公司清障救援情况排名',
      companyRankArr: [],
      companyRankHeader: ['排名', '公司', '工单数(个)'],
      // 清障救援基本情况
      basicInfo: [
        {
          title: '调度任务',
          id: 'one',
          // 单位
          unit: '个',
          children: [
            {
              secondTitle: '任务总数',
              num1: 0,
              id: 'one_1',
            },
            {
              secondTitle: '故障任务数',
              num1: 0,
              num2: '0%',
              num3: '0%',
              id: 'one_2',
            },
            {
              secondTitle: '事故任务数',
              num1: 0,
              num2: '0%',
              num3: '0%',
              id: 'one_3',
            },
          ]
        },
        {
          title: '清障工单信息',
          id: 'two',
          unit: '个',

          children: [
            {
              secondTitle: '工单总数',
              num1: 0,
              num2: '0%',
              id: 'two_1',
            },
            {
              secondTitle: '已完结工单数',
              num1: 0,
              num2: '0%',
              num3: '0%',
              id: 'two_2',
            },
            {
              secondTitle: '未完结工单数',
              num1: 0,
              num2: '0%',
              num3: '0%',
              id: 'two_3',
            },
          ]
        },
        {
          title: '清障金额信息',
          id: 'three',
          unit: '万元',

          children: [
            {
              secondTitle: '总金额',
              num1: 0,
              id: 'three_1',
            },
            {
              secondTitle: '自主救援金额',
              num1: 0,
              num2: '0%',
              num3: '0%',
              num4: 0,
              id: 'three_2',
            },
            {
              secondTitle: '社会救援金额',
              num1: 0,
              num2: '0%',
              num3: '0%',
              num4: 0,
              id: 'three_3',
            },
          ]
        },
        {
          title: '清障里程信息',
          id: 'four',
          unit: '万公里',

          children: [
            {
              secondTitle: '总拖行里程',
              num1: 0,
              id: 'four_1',
            },
            {
              secondTitle: '自主救援拖行里程',
              num1: 0,
              num2: '0%',
              num3: '0%',
              id: 'four_2',
            },
            {
              secondTitle: '社会救援拖行里程',
              num1: 0,
              num2: '0%',
              num3: '0%',
              id: 'four_3',
            },
          ]
        },
      ],
      pieChart: [
        {
          secondTitle: '10分钟出发率',
          num1: 0,
          num2: 0,
          num3: 0,
          id: 'five_1',
        },
        {
          secondTitle: '40分钟到达率',
          num1: 0,
          num2: '0',
          num3: '0',
          id: 'five_2',
        },
      ],
      efficiency: [
        {
          title: '自主救援',
          id: 'five',
          span: 8,
          children: [
            // {
            //   secondTitle: '10分钟出发率',
            //   num1: 0,
            //   num2: 0,
            //   num3: 0,
            //   id: 'five_1',
            // },
            // {
            //   secondTitle: '40分钟到达率',
            //   num1: 0,
            //   num2: '0',
            //   num3: '0',
            //   id: 'five_2',
            // },
            {
              num0: '0',
              num1: 0,
              num2: '0',
              num3: '0',
              id: 'five_5',
            },
            {
              secondTitle: '平均作业时长',
              num1: 0,
              num2: '0',
              num3: '0',
              id: 'five_3',
            },
            {
              secondTitle: '平均审核时长',
              num1: 0,
              num2: '0',
              num3: '0',
              id: 'five_4',
            },
          ]
        },
        {
          title: '社会救援',
          id: 'six',
          span: 8,
          children: [
            {
              num0: '0',
              num1: 0,
              num2: '0',
              num3: '0',
              id: 'five_5',
            },
            {
              secondTitle: '平均作业时长',
              num1: 0,
              num2: 0,
              num3: 0,
              id: 'six_1',
            },
            {
              secondTitle: '平均审核时长',
              num1: 0,
              num2: '0',
              num3: '0',
              id: 'six_2',
            },
          ]
        },
      ],
      dialogType: 1,
      orderParams: {
        timeType: 'MONTH',
        statDateStr: null
      },//工单分析时间查询参数
      year: null,
      month: null,
      monthList: [
        {
          label: '一月',
          value: '01'
        },
        {
          label: '二月',
          value: '02'
        },
        {
          label: '三月',
          value: '03'
        },
        {
          label: '四月',
          value: '04'
        },
        {
          label: '五月',
          value: '05'
        },
        {
          label: '六月',
          value: '06'
        },
        {
          label: '七月',
          value: '07'
        },
        {
          label: '八月',
          value: '08'
        },
        {
          label: '九月',
          value: '09'
        },
        {
          label: '十月',
          value: '10'
        },
        {
          label: '十一月',
          value: '11'
        },
        {
          label: '十二月',
          value: '12'
        }
      ],
    };
  },

  mounted() {

    this.getData()


  },

  methods: {

    handleDetails(type) {
      this.dialogType = type
      this.dialogVisible = true
    },

    // 条件查询方法
    queryFn(data) {


      this.formInline = data
      this.getData()
    },

    async barSearch() {
      if (this.orderParams.timeType == 'MONTH' && this.month && !this.year) this.orderParams.statDateStr = moment(new Date()).format('yyyy') + '-' + this.month
      if (this.orderParams.timeType == 'MONTH' && this.month && this.year) this.orderParams.statDateStr = this.year + '-' + this.month
      if (this.orderParams.timeType == 'YEAR' && this.year) this.orderParams.statDateStr = this.year
      let params = { ...this.formInline, ...this.orderParams }
      let res = await trendAnalysis(params)
      this.setTrendAnalysis(res.data)
    },
    // 清障救援趋势分析折线柱状图
    setTrendAnalysis(data = []) {
      this.chartLoading = true
      const el = document.getElementById('tjChart')
      tChartOption.init(this.$refs["tjChart"]);
      data.map(t => {
        t.name = t.name
        t.ext1 = t.count
        t.ext2 = t.amount
      })
      tChartOption.show(data, {
        yAxis: [
          {
            type: 'value',
            name: '次'
          },
          {
            type: 'value',
            name: '万元',
          }
        ]
      });
      this.chartLoading = false
    },

    // 公司排名改变
    handleTabs(type) {
      this.qzjytabs = type
      if (type == 1) {
        this.companyRankHeader.splice(2, 1, '工单数(个)')
        this.companyRank = this.companyRankArr.map(e => {
          return {
            name: e.deptName,
            value: e.count
          }
        }).sort((a, b) => { return b.value - a.value })
      } else {
        this.companyRankHeader.splice(2, 1, '总金额')
        this.companyRank = this.companyRankArr.map(e => {
          return {
            name: e.deptName,
            value: e.amount
          }
        }).sort((a, b) => { return b.value - a.value })
      }

    },


    async getData() {
      this.loading = true
      let params = this.formInline
      let { data } = await statAnalysis(params)
      let res = await trendAnalysis({ ...params, ...this.orderParams })
      this.setTrendAnalysis(res.data)
      if (params.companyId) {
        this.companyName = `${this.formInline.companyName || ''}清障救援情况排名`
        this.companyRankHeader[1] = '中队'
      } else {
        this.companyName = '各公司清障救援情况排名'
        this.companyRankHeader[1] = '公司'
      }

      // 调度任务
      this.basicInfo[0].children[0].num1 = data.basicInfo.ddTotalCount

      this.basicInfo[0].children[1].num1 = data.basicInfo.ddGzCount
      this.basicInfo[0].children[1].num2 = data.basicInfo.ddGzCountYOY
      this.basicInfo[0].children[1].num3 = data.basicInfo.ddGzCountMOM

      this.basicInfo[0].children[2].num1 = data.basicInfo.ddSgCount
      this.basicInfo[0].children[2].num2 = data.basicInfo.ddSgCountYOY
      this.basicInfo[0].children[2].num3 = data.basicInfo.ddSgCountMOM


      // 清障工单信息
      this.basicInfo[1].children[0].num1 = data.basicInfo.totalCount
      this.basicInfo[1].children[0].num2 = data.basicInfo.completedRate

      this.basicInfo[1].children[1].num1 = data.basicInfo.completedCount
      this.basicInfo[1].children[1].num2 = data.basicInfo.completedCountYOY
      this.basicInfo[1].children[1].num3 = data.basicInfo.completedCountMOM


      this.basicInfo[1].children[2].num1 = data.basicInfo.notCompletedCount
      this.basicInfo[1].children[2].num2 = data.basicInfo.notCompletedCountYOY
      this.basicInfo[1].children[2].num3 = data.basicInfo.notCompletedCountMOM

      // 清障金额信息
      this.basicInfo[2].children[0].num1 = data.basicInfo.totalAmount

      this.basicInfo[2].children[1].num1 = data.basicInfo.zzAmount
      this.basicInfo[2].children[1].num2 = data.basicInfo.zzAmountYOY
      this.basicInfo[2].children[1].num3 = data.basicInfo.zzAmountMOM
      this.basicInfo[2].children[1].num4 = data.basicInfo.zzAmountRate

      this.basicInfo[2].children[2].num1 = data.basicInfo.shAmount
      this.basicInfo[2].children[2].num2 = data.basicInfo.shAmountYOY
      this.basicInfo[2].children[2].num3 = data.basicInfo.shAmountMOM
      this.basicInfo[2].children[2].num4 = data.basicInfo.shAmountRate

      // 清障里程信息
      this.basicInfo[3].children[0].num1 = data.basicInfo.towingMileage

      this.basicInfo[3].children[1].num1 = data.basicInfo.zzTowingMileage
      this.basicInfo[3].children[1].num2 = data.basicInfo.zzTowingMileageYOY
      this.basicInfo[3].children[1].num3 = data.basicInfo.zzTowingMileageMOM

      this.basicInfo[3].children[2].num1 = data.basicInfo.shTowingMileage
      this.basicInfo[3].children[2].num2 = data.basicInfo.shTowingMileageYOY
      this.basicInfo[3].children[2].num3 = data.basicInfo.shTowingMileageMOM

      // 清障10分钟出发和40分钟到达
      this.pieChart[0].num1 = data.efficiency.cfRate
      this.pieChart[0].num2 = data.efficiency.cfRateYOY
      this.pieChart[0].num3 = data.efficiency.cfRateMOM
      this.pieChart[1].num1 = data.efficiency.ddRate
      this.pieChart[1].num2 = data.efficiency.ddRateYOY
      this.pieChart[1].num3 = data.efficiency.ddRateMOM

      // 清障救援服务质效情况-自主救援

      // this.efficiency[0].children[0].num1 = data.efficiency.zz10MinuteDepartureRate
      // this.efficiency[0].children[0].num2 = data.efficiency.zz10MinuteDepartureRateYOY
      // this.efficiency[0].children[0].num3 = data.efficiency.zz10MinuteDepartureRateMOM


      // this.efficiency[0].children[1].num1 = data.efficiency.zz40MinuteReachRate
      // this.efficiency[0].children[1].num2 = data.efficiency.zz40MinuteReachRateYOY
      // this.efficiency[0].children[1].num3 = data.efficiency.zz40MinuteReachRateMOM

      this.efficiency[0].children[0].num0 = data.basicInfo.zzCount
      this.efficiency[0].children[0].num1 = data.basicInfo.zzCountRate
      this.efficiency[0].children[0].num2 = data.basicInfo.zzCountYOY
      this.efficiency[0].children[0].num3 = data.basicInfo.zzCountMOM


      this.efficiency[0].children[1].num1 = data.efficiency.zzAvgOperTime
      this.efficiency[0].children[1].num2 = data.efficiency.zzAvgOperTimeYOY
      this.efficiency[0].children[1].num3 = data.efficiency.zzAvgOperTimeMOM

      this.efficiency[0].children[2].num1 = data.efficiency.zzAvgApproveTime
      this.efficiency[0].children[2].num2 = data.efficiency.shAvgOperTimeYOY
      this.efficiency[0].children[2].num3 = data.efficiency.shAvgOperTimeMOM

      // 清障救援服务质效情况-社会救援
      this.efficiency[1].children[0].num0 = data.basicInfo.shCount
      this.efficiency[1].children[0].num1 = data.basicInfo.shCountRate
      this.efficiency[1].children[0].num2 = data.basicInfo.shCountYOY
      this.efficiency[1].children[0].num3 = data.basicInfo.shCountMOM


      this.efficiency[1].children[1].num1 = data.efficiency.shAvgOperTime
      this.efficiency[1].children[1].num2 = data.efficiency.shAvgOperTimeYOY
      this.efficiency[1].children[1].num3 = data.efficiency.shAvgOperTimeMOM

      this.efficiency[1].children[2].num1 = data.efficiency.shAvgApproveTime
      this.efficiency[1].children[2].num2 = data.efficiency.shAvgApproveTimeYOY
      this.efficiency[1].children[2].num3 = data.efficiency.shAvgApproveTimeMOM



      this.companyRankArr = data.companyRankings



      this.handleTabs(1)


      this.loading = false

    },
  },
};
</script>

<style lang="scss" scoped>
.process_orders_dialog ::v-deep .el-dialog__body {
  padding: 15px 35px;
  border-top: 1px solid #ccc;
  box-sizing: border-box;
}

.process_orders_dialog ::v-deep .el-form-item {
  margin-bottom: 15px;
}

.clearance_anaysis {
  padding: 15px;
  background-color: #f8f8f8;
  min-height: 100vh;

  .card {
    background-color: #fff;
    margin-top: 15px;
    position: relative;

    .daytime {
      position: absolute;
      right: 0;
      top: 5px;
      margin: 0 30px;
      display: flex;
      align-items: center;
      margin-bottom: 12px;
      justify-content: space-between;
    }

    .details_btn {
      position: absolute;
      right: 0;
      top: 0;
      padding: 8px 15px;
      font-family: Source Han Sans, Source Han Sans;
      font-weight: 400;
      font-size: 14px;
      color: #2f7ef5;
      line-height: 20px;
      text-align: left;
      font-style: normal;
      text-transform: none;
      cursor: pointer;
    }

    .c_header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 15px;
      margin-right: 16px;

      .tabs {
        width: 124px;
        height: 30px;
        background: #f2f3f8;
        display: flex;
        display: flex;
        align-items: center;

        .tab {
          text-align: center;
          flex: 1;
          font-size: 14px;
          color: #4e5969;
          cursor: pointer;
        }

        .tab_s {
          margin: 0 2px;
          height: 26px;
          line-height: 26px;
          text-align: center;
          background: #ffffff;
          font-weight: 600;
          color: #1664ff;
        }
      }
    }

    .card_item_list {
      padding: 15px;
      // height: 170px;
      box-sizing: border-box;
      font-size: 14px;
      display: flex;
      .card_item.card_shrink {
        flex: 0.3;
      }
      .card_item {
        flex: 1;
        margin-right: 15px;
        padding: 10px;
        // height: 100%;
        height: 170px;
        box-sizing: border-box;
        border-radius: 4px 4px 4px 4px;
        border: 1px solid #e4e4e4;

        &:last-child {
          margin-right: 0;
        }

        .item_col {
          padding-left: 4px;
          height: 100%;

          &:nth-child(2) {
            border-left: 1px solid #e4e4e4;
            border-right: 1px solid #e4e4e4;
          }

          &.item_col2:nth-child(2) {
            border: none;
          }

          .item_label_percentage {
            display: flex;
            line-height: 20px;

            .text_red {
              color: #ff2e2e;
              font-size: 14px;
              display: flex;
              align-items: center;
            }

            .text_green {
              color: #1ab74a;
              font-size: 14px;
              display: flex;
              align-items: center;
            }
          }
        }

        .item_title {
          font-family: Source Han Sans, Source Han Sans;
          font-weight: 700;
          font-size: 14px;
          color: #333333;
          line-height: 20px;
          text-align: left;
          font-style: normal;
          text-transform: none;
        }

        .item_label {
          font-family: Source Han Sans, Source Han Sans;
          font-weight: 400;
          font-size: 14px;
          color: #222222;
          line-height: 20px;
          text-align: left;
          font-style: normal;
          text-transform: none;
        }

        .item_label_num {
          font-family: Source Han Sans, Source Han Sans;
          font-weight: 400;
          font-size: 14px;
          color: #999999;
          line-height: 20px;
          text-align: left;
          font-style: normal;
          text-transform: none;

          b {
            font-family: Source Han Sans, Source Han Sans;
            font-weight: 700;
            font-size: 20px;
            color: #222222;
            line-height: 29px;
            text-align: left;
            font-style: normal;
            text-transform: none;
          }
        }

        .item_label_percentage {
          font-family: Source Han Sans, Source Han Sans;
          font-weight: 400;
          font-size: 12px;
          color: #999999;
          line-height: 17px;
          text-align: left;
          font-style: normal;
          text-transform: none;
          display: flex;
        }
      }
    }
  }
}

.percentage-label {
  font-size: 19px;
  font-weight: 800;
}


 ::v-deep .el-progress__text {
  font-size: 13px !important;
  font-weight: 800!important;
}


</style>