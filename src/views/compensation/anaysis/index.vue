<!-- 路网巡查分析(24-08-22新分析页) -->
<template>
    <div class="app-container">

        <div class="params">

            <el-form :inline="true" :model="formInline">
                <el-row>

                    <el-col :span="3" v-if="isPower">
                        <el-form-item label-width="100px" label="" prop="companyType">
                            <el-select @change="selectOrgType" v-model="formInline.companyType" clearable
                                placeholder="请选择公司类型">
                                <el-option v-for="item in companyTypeList" :key="item.deptId" :label="item.deptName"
                                    :value="item.deptId"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>

                    <el-col :span="3">
                        <el-form-item label="">
                            <el-select v-model="formInline.companyId" clearable placeholder="请所属选择公司"
                                @change="selectcompany">
                                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                    :value="item.deptId"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="3">
                        <el-form-item label="">
                            <el-cascader v-model="formInline.deptId" placeholder="请选择部门名称" popper-class="cascader"
                                ref="cascader" :key="cascaderKey" :options="deptmentList"
                                :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                                expand-trigger="hover"></el-cascader>
                        </el-form-item>
                    </el-col>
                    <el-col :span="14">

                        <ParamsCard @parentQueryFn="getData"></ParamsCard>
                    </el-col>

                </el-row>
                <el-row>
                    <el-col>
                        <span class="order_type">处理方式</span>
                        <el-button :type="!formInline.compensationMethod ? 'primary' : ''" size="small"
                            @click="changeDeal('')">全部</el-button>
                        <el-button :type="formInline.compensationMethod.split(',').includes('1') ? 'primary' : ''"
                            size="small" @click="changeDeal('1')">缴费</el-button>
                        <el-button :type="formInline.compensationMethod.split(',').includes('4') ? 'primary' : ''"
                            size="small" @click="changeDeal('4')">逃逸</el-button>
                        <el-button :type="formInline.compensationMethod.split(',').includes('2') ? 'primary' : ''"
                            size="small" @click="changeDeal('2')">自行恢复</el-button>
                        <el-button :type="formInline.compensationMethod.split(',').includes('3') ? 'primary' : ''"
                            size="small" @click="changeDeal('3')">缴费及自行恢复</el-button>
                    </el-col>

                </el-row>
            </el-form>
        </div>
        <div class="content" v-loading="loading">
            <div class="top">
                <div class="top_left">
                    <div class="c_header">
                        <HeaderTitle title="路产赔补偿基本情况"></HeaderTitle>
                        <span class="c_h_look" @click="lookBaseData">查看详情</span>
                    </div>
                    <div class="base_position">
                        <div class="b_p_top">
                            <div class="b_p_item" v-for="(item, index) in baseList" :key="item.id"
                                :style="{ width: index == 1 || index == 3 ? '52%' : '47%' }">
                                <h4 class="b_p_i_h4">{{ item.title }}</h4>
                                <div class="b_p_i_content">
                                    <div class="fitst">
                                        <div>{{ item.firstTitle }}</div>
                                        <div class="first_num"><span class="first_span">{{ item.total
                                                }}</span>{{ index > 2 ? '万元' : '个' }}</div>
                                    </div>
                                    <div class="fitst last">
                                        <div>{{ item.secondTitle }}</div>
                                        <div class="first_num"><span class="first_span"> {{ item.finishNum
                                                }}</span>{{ index > 2 ? '万元' : '个' }}</div>
                                        <div class="num_box">同比：
                                            <span class="num_compare"
                                                :style="{ color: item.finishCompareRatio > 0 ? 'red' : 'green' }">{{
                item.finishCompareRatio
            }}%
                                                <img src="@/assets/icons/to-top-red.png"
                                                    style="width: 16px;height: 16px;"
                                                    v-if="item.finishCompareRatio > 0" />
                                                <img src="@/assets/icons/to-top-green.png"
                                                    style="width: 16px;height: 16px;" v-else />
                                            </span>
                                        </div>
                                        <div class="num_box">环比：<span class="num_compare"
                                                :style="{ color: item.finishCircleRatio > 0 ? 'red' : 'green' }">{{
                item.finishCircleRatio }}%
                                                <img src="@/assets/icons/to-top-red.png"
                                                    style="width: 16px;height: 16px;"
                                                    v-if="item.finishCircleRatio > 0" />
                                                <img src="@/assets/icons/to-top-green.png"
                                                    style="width: 16px;height: 16px;" v-else /></span></div>
                                    </div>
                                    <div class="fitst last">
                                        <div>{{ item.thirdTitle }}</div>
                                        <div class="first_num"><span class="first_span"> {{ item.unFinishedNum
                                                }}</span>{{ index > 2 ? '万元' : '个' }}</div>
                                        <div class="num_box">同比：<span class="num_compare"
                                                :style="{ color: item.unFinishedCompareRatio > 0 ? 'red' : 'green' }">{{
                item.unFinishedCompareRatio }}%
                                                <img src="@/assets/icons/to-top-red.png"
                                                    style="width: 16px;height: 16px;"
                                                    v-if="item.unFinishedCompareRatio > 0" />
                                                <img src="@/assets/icons/to-top-green.png"
                                                    style="width: 16px;height: 16px;" v-else />
                                            </span></div>
                                        <div class="num_box">环比：<span class="num_compare"
                                                :style="{ color: item.unFinishedCircleRatio > 0 ? 'red' : 'green' }">{{
                item.unFinishedCircleRatio }}%
                                                <img src="@/assets/icons/to-top-red.png"
                                                    style="width: 16px;height: 16px;"
                                                    v-if="item.unFinishedCircleRatio > 0" />
                                                <img src="@/assets/icons/to-top-green.png"
                                                    style="width: 16px;height: 16px;" v-else />
                                            </span></div>
                                    </div>
                                    <div class="fitst last" style="width: 20%;">
                                        <div style="text-align: center;">{{ item.lastTitle }}</div>
                                        <el-progress type="circle" :percentage="item.ratio"
                                            :stroke-width="16"></el-progress>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="mileage_left" v-loading="trendLoading">
                    <div class="c_header">
                        <HeaderTitle title="路产赔补偿事件趋势分析"></HeaderTitle>
                        <div class="tabs" style="width: 200px;">
                            <div @click="handleTabs(1)" :class="['tab', qsfxtabs == 1 ? 'tab_s' : '']">事件数</div>
                            <div @click="handleTabs(2)" :class="['tab', qsfxtabs == 2 ? 'tab_s' : '']">赔付金额</div>
                            <div @click="handleTabs(3)" :class="['tab', qsfxtabs == 3 ? 'tab_s' : '']">比率</div>
                        </div>
                    </div>
                    <!-- 统计时间 -->
                    <div class="daytime">
                        <div>
                            <div style="height: 100%;margin-right: 16px;">统计时间</div>
                            <el-radio v-model="orderParams.timeType" label="MONTH">按月</el-radio>
                            <el-radio v-model="orderParams.timeType" label="YEAR">按年</el-radio>
                            <el-date-picker style="width: 100px;margin-right: 10px;" v-model="year" type="year"
                                placeholder="选择年" value-format="yyyy">
                            </el-date-picker>
                            <el-select v-model="month" placeholder="请选择月" style="width: 100px;margin-right: 10px;"
                                v-if="orderParams.timeType == 'MONTH'">
                                <el-option v-for="(item, index) in monthList" :key="item.value" :label="item.label"
                                    :value="item.value"></el-option>
                            </el-select>
                            <el-button type="primary" size="small" @click="barSearch">查询</el-button>
                        </div>
                        <div class="c_h_look" @click="lookBaseData">查看详情</div>
                    </div>
                    <div style="width: 100%;height: 400px;" id="mileage_echart"></div>
                </div>
            </div>

            <div class="mileage" style="margin-top: 16px;">
                <!-- 赔补偿事故类型占比(TOP5) -->
                <div class="top_right">
                    <div class="c_header">
                        <HeaderTitle title="赔补偿事故类型占比(TOP5)"></HeaderTitle>
                        <span class="c_h_look" @click="lookAccidentType">查看详情</span>
                    </div>
                    <div id="sunEcharts"></div>
                </div>
                <div class="top_right">
                    <div class="c_header">
                        <HeaderTitle title="赔补偿路产类型占比"></HeaderTitle>
                        <span class="c_h_look" @click="lookLossList">查看详情</span>
                    </div>
                    <div id="typeRatio"></div>
                </div>
                <div class="mileage_right">
                    <div class="c_header">
                        <HeaderTitle title="各公司路产赔补偿事件办理情况排名"></HeaderTitle>
                        <div class="tabs" style="width: 200px;">
                            <div @click="handleQkpmTabs(1)" :class="['tab', qkpmtabs == 1 ? 'tab_s' : '']">办结率</div>
                            <div @click="handleQkpmTabs(2)" :class="['tab', qkpmtabs == 2 ? 'tab_s' : '']">赔付率</div>
                            <div @click="handleQkpmTabs(3)" :class="['tab', qkpmtabs == 3 ? 'tab_s' : '']">恢复率</div>
                        </div>
                    </div>
                    <AnaysisTable :tableHeader="companyRankHeader" :tableData="companyRank" :isPbc="true" style="height:255px"
                        @enterList="enterCompanyList1" />
                </div>
            </div>

        </div>
        <el-dialog title="路产赔补偿基本情况详情" :visible.sync="dialogShow" width="80%">
            <BaseData />
        </el-dialog>
        <el-dialog title="赔补偿事故类型清单" :visible.sync="dialogAccident" width="70%">
            <AccidentType />
        </el-dialog>
        <el-dialog title="赔补偿路产损失清单" :visible.sync="dialogLoss" width="70%">
            <LossList />
        </el-dialog>
    </div>
</template>

<script>
import moment from 'moment';
import { getDeptList, getDeptListByUser, getDepartmentList } from '@/api/common.js'
import { statAnalysis, trendAnalysis } from '@/api/compensation/anaysis'
import ParamsCard from '@/components/ParamsCard/indexCopy.vue';
import HeaderTitle from '@/components/HeaderTitle';
import * as echarts from 'echarts'
import { getDicts } from "@/api/system/dict/data.js";
import AnaysisTable from '@/components/AnaysisTable'
import BaseData from './dialog/baseData.vue'
import AccidentType from './dialog/accidentType.vue'
import LossList from './dialog/lossList.vue'
export default {
    components: { ParamsCard, HeaderTitle, AnaysisTable, BaseData, AccidentType, LossList },
    data() {
        return {

            loading: false,
            trendLoading: false,
            cascaderKey: 1,
            companyRank: [],
            myChart: null,//
            qsfxtabs: 1,//趋势分析tab值
            qkpmtabs: 1,
            dialogShow: false,
            dialogAccident: false,
            dialogLoss: false,
            companyRankHeader: ['排名', '公司', '办结数','办结率(%)'],
            colorArr: ['#2F7EF5', '#A2C7FF', '#5D9654', '#AFDCA9'],
            param: {},
            isPower: false,
            roles: '', //admin公司角色 
            formInline: {
                companyType: '',//公司类型id
                timeType: 'MONTH',
                companyId: '', //公司id
                deptId: '', //中队id
                compensationMethod: '',
            },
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
            deptmentList: [],
            //公司类型数据 
            companyTypeList: null,
            // 单选框绑定数据
            radio: '1',
            depList: [],
            baseList: [
                {
                    id: 0,
                    title: '事件完结情况',
                    firstTitle: '事件总数',
                    secondTitle: '已完结事件数',
                    thirdTitle: '未完结事件数',
                    lastTitle: '完结率',
                    total: 0,
                    finishNum: 0,
                    unFinishedNum: 0,
                    finishCompareRatio: 0,
                    finishCircleRatio: 0,
                    unFinishedCompareRatio: 0,
                    unFinishedCircleRatio: 0,
                    ratio: 0
                },
                {
                    id: 1,
                    title: '事件办结情况',
                    firstTitle: '事件总数',
                    secondTitle: '已办结事件数',
                    thirdTitle: '未办结事件数',
                    lastTitle: '办结率',
                    total: 0,
                    finishNum: 0,
                    unFinishedNum: 0,
                    finishCompareRatio: 0,
                    finishCircleRatio: 0,
                    unFinishedCompareRatio: 0,
                    unFinishedCircleRatio: 0,
                    ratio: 0
                },
                {
                    id: 2,
                    title: '事件恢复情况',
                    firstTitle: '事件总数',
                    secondTitle: '已恢复(验收)数',
                    thirdTitle: '未恢复(验收)数',
                    lastTitle: '路产恢复率',
                    total: 0,
                    finishNum: 0,
                    unFinishedNum: 0,
                    finishCompareRatio: 0,
                    finishCircleRatio: 0,
                    unFinishedCompareRatio: 0,
                    unFinishedCircleRatio: 0,
                    ratio: 0
                },
                {
                    id: 3,
                    title: '事件赔付情况',
                    firstTitle: '应收总金额',
                    secondTitle: '已赔付(验收)数',
                    thirdTitle: '未赔付金额',
                    lastTitle: '赔付率',
                    total: 0,
                    finishNum: 0,
                    unFinishedNum: 0,
                    finishCompareRatio: 0,
                    finishCircleRatio: 0,
                    unFinishedCompareRatio: 0,
                    unFinishedCircleRatio: 0,
                    ratio: 0
                },
            ]
        }
    },
    created() {
        // this.roles = this.$store.getters.roles[0]
    },
    mounted() {
        this.getDptData()
        this.getData()
        let flag = [0, 1, 2].indexOf(this.$store.getters.userInfo.dept.type)
        if (flag != -1) {
            this.isPower = true
            return
        }
        getDeptListByUser().then(
            res => {
                this.depList = res.data
            }
        )
    },
    computed: {},

    methods: {
        // 处理方式
        changeDeal(e) {
            if (!e) {
                this.formInline.compensationMethod = ''
            } else {
                !this.formInline.compensationMethod ? this.formInline.compensationMethod = e : this.formInline.compensationMethod.split(',').includes(e) ? this.formInline.compensationMethod = this.formInline.compensationMethod.split(',').filter(i => i != e).join(',') : this.formInline.compensationMethod = this.formInline.compensationMethod + ',' + e
            }
        },
        async barSearch() {
            this.trendLoading = true
            if (this.orderParams.timeType == 'MONTH' && this.month && !this.year) this.orderParams.statDateStr = moment(new Date()).format('yyyy') + '-' + this.month
            if (this.orderParams.timeType == 'MONTH' && this.month && this.year) this.orderParams.statDateStr = this.year + '-' + this.month
            if (this.orderParams.timeType == 'YEAR' && this.year) this.orderParams.statDateStr = this.year
            const barRes = await trendAnalysis({ ...this.formInline, ...this.orderParams }, this.qsfxtabs)
            switch (this.qsfxtabs) {
                case 1:
                    this.drawBarEcharts(barRes.data)
                    break;
                case 2:
                    this.drawBarMoney(barRes.data)
                    break;
                case 3:
                    this.drawLineEcharts(barRes.data)
                    break;
                default:
                    break;
            }
            this.trendLoading = false
        },
        // 公司改变
        async selectcompany(e) {
            const res = await getDepartmentList(e)
            this.deptmentList = res.data
        },
        // 趋势分析切换tab值
        async handleTabs(e) {
            // 相同不触发
            if (this.qsfxtabs == e) return
            this.trendLoading = true
            this.qsfxtabs = e
            this.myChart.dispose(); // 销毁 ECharts 实例
            this.myChart = null
            const barRes = await trendAnalysis({ timeType: 'YEAR', statDateStr: '2024' }, e)
            switch (e) {
                case 1:
                    this.drawBarEcharts(barRes.data)
                    break;
                case 2:
                    this.drawBarMoney(barRes.data)
                    break;
                case 3:
                    this.drawLineEcharts(barRes.data)
                    break;
                default:
                    break;
            }
            this.trendLoading = false
        },
        // 情况排名tabs切换
        handleQkpmTabs(e) {
            if (this.qkpmtabs == e) return
            this.qkpmtabs = e
            switch (e) {
                case 1:
                    this.companyRankHeader = ['排名', '公司', '办结数','办结率(%)']
                    this.companyRank.map((item) => {
                        item.value = item.completedRate
                        item.number = item.completedCount
                    })
                    break;
                case 2:
                    this.companyRankHeader = ['排名', '公司', '赔付数','赔付率(%)']
                    this.companyRank.map((item) => {
                        item.value = item.payoutAmountRate
                        item.number = item.payoutCount
                    })
                    break;
                case 3:
                    this.companyRankHeader = ['排名', '公司', '恢复数','恢复率(%)']
                    this.companyRank.map((item) => {
                        item.value = item.recoveryRate
                        item.number = item.recoveryCount
                    })
                    break;
                default:
                    break;
            }
            this.companyRank.sort((a, b) => b.value - a.value)
        },
        enterCompanyList1() {

        },
        // 基本情况弹窗
        lookBaseData() {
            this.dialogShow = true
        },
        // 事故类型弹窗
        lookAccidentType() {
            this.dialogAccident = true
        },
        lookLossList() {
            this.dialogLoss = true
        },
        // 赔补偿路产类型占比
        getTypeRatio(data) {
            data.forEach(i => i.value = i.data)
            let chartDom = document.getElementById('typeRatio');
            let myChart = echarts.init(chartDom);
            let option = {
                color: ['#2F7EF5', '#14C9C9', '#FAC858', '#FA9466', '#FF6C76', '#A458FA'],
                tooltip: {
                    trigger: 'item',
                    formatter: function (params) {
                        // 自定义提示框内容
                        return `${params.name}<br/>(${params.percent}%)`;
                    }
                },
                legend: {
                    bottom: '5%',
                    icon: 'pin',
                },
                series: [
                    {
                        type: 'pie',
                        radius: ['40%', '50%'],
                        center: ['50%', '35%'],
                        label: {
                            formatter: `{b}：{d}%`,

                        },
                        data: data
                    }
                ]
            };

            option && myChart.setOption(option);
        },
        // 赔补偿事故类型占比(TOP5)
        drawSunEcharts(data) {
            data.forEach(i => {
                i.value = i.data
            })
            let chartDom = document.getElementById('sunEcharts');
            let myChart = echarts.init(chartDom);
            let option = {
                color: ['#2F7EF5', '#14C9C9', '#FAC858', '#FA9466', '#FF6C76', '#A458FA'],
                legend: {
                    orient: 'vertical',
                    left: 200,
                    top: 40,
                    icon: 'pin',
                    textStyle: {
                        rich: {
                            one: {
                                width: 100,
                                color: '#444444',
                                // fontWeight: 'bolder'
                            },
                            two: {
                                width: 40,
                                color: '#666666',
                                fontSize: 12
                            }
                        },
                    },
                    formatter: function (name) {
                        // 获取所有系列数据
                        const seriesData = option.series[0].data;
                        // 查找与当前图例名称匹配的数据项
                        const dataItem = seriesData.find(item => item.name === name);
                        if (!dataItem) {
                            return name; // 如果没有找到数据项，则仅返回名称
                        }
                        // 返回格式化的字符串
                        return `{one|${name}}{two|${dataItem.value}}{two|${dataItem.ratio + '%'}}`;
                    },
                },
                series: [
                    {
                        type: 'pie',
                        radius: '50%',
                        center: ['20%', '50%'],
                        data: data,
                        label: {
                            show: false // 隐藏标签文字
                        },
                    }
                ]
            };
            option && myChart.setOption(option);
        },
        // 路产赔补偿事件趋势分析(事件数)
        drawBarEcharts(data) {
            let barX = []
            let barY1 = []
            let barY2 = []
            let barY3 = []
            let barY4 = []
            data.map((item) => {
                barX.push(item.name)
                barY1.push(item.ybjCount)
                barY2.push(item.wbjCount)
                barY3.push(item.yysCount)
                barY4.push(item.wysCount)
            })
            let nameList = ['已办结事件数', '未办结事件数', '已验收事件数', '未验收事件数']
            let chartDom = document.getElementById('mileage_echart');
            this.myChart = echarts.init(chartDom);
            const grid = {
                left: 100,
                right: 100,
                top: 60,
                bottom: 50
            };
            const series = [
                {
                    name: nameList[0],
                    type: 'bar',
                    stack: 'Bd',
                    emphasis: {
                        focus: 'series'
                    },
                    itemStyle: {
                        color: '#A2C7FF'
                    },
                    data: barY1
                },
                {
                    name: nameList[1],
                    type: 'bar',
                    stack: 'Bd',
                    emphasis: {
                        focus: 'series'
                    },
                    itemStyle: {
                        color: '#2F7EF5'
                    },
                    data: barY2
                },
                {
                    name: nameList[2],
                    type: 'bar',
                    stack: 'Ad',
                    emphasis: {
                        focus: 'series'
                    },
                    itemStyle: {
                        color: '#AFDCA9'
                    },
                    data: barY3
                },
                {
                    name: nameList[3],
                    type: 'bar',
                    stack: 'Ad',
                    emphasis: {
                        focus: 'series'
                    },
                    itemStyle: {
                        color: '#5D9654'
                    },
                    data: barY4
                },

            ]
            let option = {
                tooltip: {
                    show: true,
                       formatter:`{c}`
                },
                legend: {
                    selectedMode: false
                },
                grid,
                yAxis: {
                    type: 'value'
                },
                xAxis: {
                    type: 'category',
                    data: barX
                },
                series
            };

            option && this.myChart.setOption(option);
        },
        // 路产赔补偿事件趋势分析(赔付金额)
        drawBarMoney(data) {
            let barX = []
            let barY1 = []
            let barY2 = []
            if (data && data.length > 0) {
                data.map((item) => {
                    barX.push(item.name)
                    barY1.push(item.ypfAmount)
                    barY2.push(item.wpfAmount)
                })
            }
            let chartDom = document.getElementById('mileage_echart');
            this.myChart = echarts.init(chartDom);
            const grid = {
                left: 100,
                right: 100,
                top: 60,
                bottom: 50
            };
            const series = [
                {
                    name: '已赔付金额',
                    type: 'bar',
                    stack: 'Ad',
                    emphasis: {
                        focus: 'series'
                    },
                    itemStyle: {
                        color: '#FF9A36'
                    },
                    data: barY1
                },
                {
                    name: '未赔付金额',
                    type: 'bar',
                    stack: 'Ad',
                    emphasis: {
                        focus: 'series'
                    },
                    itemStyle: {
                        color: '#FFD7AC'
                    },
                    data: barY2
                },

            ]
            let option = {
                tooltip: {
                    show: true,
                    formatter:`{c}`
                },
                legend: {
                    data: ['已赔付金额', '未赔付金额']
                },
                grid,
                yAxis: {
                    type: 'value'
                },
                xAxis: {
                    type: 'category',
                    data: barX
                },
                series
            };

            option && this.myChart.setOption(option);
        },
        // 路产赔补偿事件趋势分析(比率)
        drawLineEcharts(data) {
            let lineX = []
            let lineY1 = []
            let lineY2 = []
            let lineY3 = []
            if (data && data.length > 0) {
                data.map((item) => {
                    lineX.push(item.name)
                    lineY1.push(item.bjRate)
                    lineY2.push(item.pfRate)
                    lineY3.push(item.hfRate)
                })
            }
            let chartDom = document.getElementById('mileage_echart');
            this.myChart = echarts.init(chartDom);
            let option = {
                tooltip: {
                    show: true,
                    formatter:`{c}`
                },
                legend: {
                    data: ['办结率', '赔付率', '路产恢复率'],
                    icon: 'roundRect'
                },
                xAxis: {
                    type: 'category',
                    data: lineX
                },
                yAxis: {
                    type: 'value'
                },
                series: [
                    {
                        name: '办结率',
                        data: lineY1,
                        type: 'line',
                        itemStyle: {
                            color: '#2F7EF5'
                        },
                    },
                    {
                        name: '赔付率',
                        data: lineY2,
                        type: 'line',
                        itemStyle: {
                            color: '#FF920D'
                        },
                    },
                    {
                        name: '路产恢复率',
                        data: lineY3,
                        type: 'line',
                        itemStyle: {
                            color: '#75C388'
                        },
                    },
                ]
            };

            option && this.myChart.setOption(option);
        },
        // 公司类型选择方法
        async selectOrgType(v) {
            this.formInline.companyId = null
            const { data } = await getDeptList({ ancestors: v, status: 0, type: 1 });
            this.depList = data;
        },
        async getDptData() {
            // const res = await getDeptList({ parentId: 100, status: 0 })
            const res = await getDeptList({ parentId: 100, status: 0 });
            this.companyTypeList = res.data;
        },
        // 传的值是筛选数据 只做筛选
        async getData(propsObj) {
            console.log('propsObj',propsObj)
            this.loading = true
            const param = { ...this.formInline }
            if (propsObj && propsObj.timeType == 'CUSTOM') {
                param.timeType = propsObj.timeType
                param.beginTime = propsObj.startTime
                param.endTime = propsObj.endTime
            } else if (propsObj && propsObj.timeType != 'CUSTOM') {
                param.timeType = propsObj.timeType
                param.statDateStr = propsObj.statDateStr
            } 
             if(propsObj && propsObj.timeType == 'YEAR'&&propsObj.halfYear){
                param.halfYear = propsObj.halfYear
            }
            param.companyType = param.companyType == 102 ? 2 : param.companyType == 101 ? 1 : '';

            // 4是逃逸 不能传  需要用isEscape
            param.isEscape = param.compensationMethod.includes('4') ? 1 : undefined;
            param.compensationMethod = param.compensationMethod.split(',').filter(t => t != 4).join(',');
            console.log("params父组件",param)
            this.formInline.timeType = propsObj?.timeType || this.formInline.timeType
            const res = await statAnalysis({ ...param })
            const barRes = await trendAnalysis({ ...param, ...this.orderParams }, this.qsfxtabs)
            const { basicInfo, accidentTypeList, companyRankings, roadCategoryList } = res.data
            // 事件完结情况
            this.baseList[0].total = basicInfo.totalCount
            this.baseList[0].finishNum = basicInfo.ywjCount
            this.baseList[0].unFinishedNum = basicInfo.wwjCount
            this.baseList[0].finishCompareRatio = basicInfo.ywjCountYOY
            this.baseList[0].finishCircleRatio = basicInfo.ywjCountMOM 
            this.baseList[0].unFinishedCompareRatio = basicInfo.wwjCountMOM
            this.baseList[0].unFinishedCircleRatio = basicInfo.wwjCountYOY
            this.baseList[0].ratio = Number(basicInfo.wjRate)
            // 事件办结情况
            this.baseList[1].total = basicInfo.totalCount
            this.baseList[1].finishNum = basicInfo.ybjCount
            this.baseList[1].unFinishedNum = basicInfo.wbjCount
            this.baseList[1].finishCompareRatio = basicInfo.ybjCountMOM
            this.baseList[1].finishCircleRatio = basicInfo.ybjCountYOY
            this.baseList[1].unFinishedCompareRatio = basicInfo.wbjCountMOM
            this.baseList[1].unFinishedCircleRatio = basicInfo.wbjCountYOY
            this.baseList[1].ratio = Number(basicInfo.bjRate)
            // 事件恢复情况
            this.baseList[2].total = basicInfo.totalCount
            this.baseList[2].finishNum = basicInfo.yhfCount
            this.baseList[2].unFinishedNum = basicInfo.whfCount
            this.baseList[2].finishCompareRatio = basicInfo.yhfCountMOM
            this.baseList[2].finishCircleRatio = basicInfo.yhfCountYOY
            this.baseList[2].unFinishedCompareRatio = basicInfo.whfCountMOM
            this.baseList[2].unFinishedCircleRatio = basicInfo.whfCountYOY
            this.baseList[2].ratio = Number(basicInfo.hfRate)
            // 事件赔付情况
            this.baseList[3].total = basicInfo.pfAmount
            this.baseList[3].finishNum = basicInfo.ypfAmount
            this.baseList[3].unFinishedNum = basicInfo.wpfAmount
            this.baseList[3].finishCompareRatio = basicInfo.ypfAmountMOM
            this.baseList[3].finishCircleRatio = basicInfo.ypfAmountYOY
            this.baseList[3].unFinishedCompareRatio = basicInfo.wpfAmountMOM
            this.baseList[3].unFinishedCircleRatio = basicInfo.wpfAmountYOY
            this.baseList[3].ratio = Number(basicInfo.pfRate)
            // 赔补偿事故类型占比(TOP5)
            this.drawSunEcharts(accidentTypeList)
            // 赔补偿路产类型占比
            this.getTypeRatio(roadCategoryList)
            this.drawBarEcharts(barRes.data)
            companyRankings.map((item) => {
                item.name = item.companyName
                item.value = item.completedRate
                item.number = item.completedCount
            })
            companyRankings.sort((a, b) => b.value - a.value)
            this.companyRank = companyRankings
            this.loading = false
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

    .content {
        display: flex;

        .top {
            margin-top: 16px;
            width: 70%;

            .top_left {
                background: #FFFFFF;
                margin-bottom: 16px;
                height: 360px;

                .base_position {
                    margin: 16px;
                    margin-bottom: 0;

                    .b_p_top {
                        display: flex;
                        justify-content: space-between;
                        flex-wrap: wrap;

                        .b_p_item {
                            width: 49%;
                            height: 140px;
                            border-radius: 4px 4px 4px 4px;
                            border: 1px solid #E4E4E4;
                            margin-bottom: 16px;

                            .b_p_i_h4 {
                                margin: 10px 16px;
                                font-weight: 700;
                                font-size: 14px;
                                color: #333333;
                            }

                            .b_p_i_content {
                                display: flex;

                                .fitst {
                                    width: 25%;
                                    padding-left: 14px;

                                    .first_num {
                                        margin: 4px 0;
                                        font-weight: 400;
                                        font-size: 14px;
                                        color: #999999;
                                    }

                                    .first_span {
                                        font-weight: 700;
                                        font-size: 20px;
                                        color: #222222;
                                        margin-right: 6px;
                                    }

                                    .num_box {
                                        display: flex;

                                        .num_compare {
                                            display: flex;
                                            align-items: center;
                                        }
                                    }
                                }

                                .last {
                                    position: relative;

                                    &::before {
                                        content: '';
                                        position: absolute;
                                        left: 0;
                                        background-color: #E4E4E4;
                                        height: 80px;
                                        width: 1px;
                                    }
                                }
                            }
                        }
                    }
                }
            }

            .mileage_left {
                background: #FFFFFF;

                .daytime {
                    margin: 0 30px;
                    display: flex;
                    align-items: center;
                    margin-bottom: 12px;
                    justify-content: space-between;
                }
            }
        }

        .mileage {
            flex: 1;

            .top_right {
                margin-left: 16px;
                background: #FFFFFF;

                #sunEcharts {
                    width: 94%;
                    margin: 15px;
                    height: 220px;
                }

                #typeRatio {
                    width: 94%;
                    margin: 15px;
                    height: 220px;
                }
            }

            .mileage_right {
                height: 322px;
                margin-left: 16px;
                flex: 1;
                background: #FFFFFF;
            }
        }
    }
}

.params {
    background-color: #fff;
    padding: 15px;
    height: 120px;
    box-sizing: border-box;

    .order_type {
        margin-right: 13px;
        font-weight: 400;
        font-size: 14px;
        color: #333333;
    }

    .el-radio {
        margin-right: 10px;
    }
}

.little_title {
    width: 94px;
    text-align: center;
    font-weight: 700;
    font-size: 14px;
    color: #333333;
    position: relative;

    &::before {
        position: absolute;
        left: 0;
        content: '';
        width: 3px;
        height: 14px;
        top: 50%;
        transform: translate(-50%, -50%);
        background-color: #2F7EF5;
    }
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
        background: #F2F3F8;
        display: flex;
        display: flex;
        align-items: center;

        .tab {
            text-align: center;
            flex: 1;
            font-size: 14px;
            color: #4E5969;
            cursor: pointer;
        }

        .tab_s {
            margin: 0 2px;
            height: 26px;
            line-height: 26px;
            text-align: center;
            background: #FFFFFF;
            font-weight: 600;
            color: #1664FF;
        }
    }
}

.c_h_look {
    font-weight: 400;
    font-size: 14px;
    color: #2F7EF5;
    cursor: pointer;
}

::v-deep .el-progress {
    width: 100px;
    height: 80px;
    display: flex;
    align-items: center;
    justify-content: center;
}

::v-deep .el-progress .el-progress-circle {
    width: 70px !important;
    height: 70px !important;
}
</style>
<style>
.cascader .el-cascader-panel .el-radio {
    width: 100%;
    height: 100%;
    z-index: 10;
    position: absolute;
    top: 10px;
    right: 10px;
}

.cascader .el-cascader-panel .el-radio__input {
    visibility: hidden;
}

.cascader .el-cascader-panel .el-cascader-node__postfix {
    top: 10px;
}
</style>