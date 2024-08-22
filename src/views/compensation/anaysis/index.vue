<!-- 路网巡查分析 -->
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
                            <el-select v-model="formInline.companyId" clearable placeholder="请所属选择公司">
                                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                    :value="item.deptId"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="3">
                        <el-form-item label="">
                            <el-select v-model="formInline.companyId" clearable placeholder="请选择部门">
                                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                    :value="item.deptId"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="14">

                        <ParamsCard @parentQueryFn="getData"></ParamsCard>
                    </el-col>

                </el-row>
                <el-row>
                    <el-col>
                        <span class="order_type">处理方式</span>
                        <el-button type="primary" size="small">全部</el-button>
                        <el-button type="" size="small">缴费</el-button>
                        <el-button type="" size="small">逃逸</el-button>
                        <el-button type="" size="small">自行恢复</el-button>
                        <el-button type="" size="small">缴费及自行恢复</el-button>
                    </el-col>

                </el-row>
            </el-form>
        </div>
        <div class="content">
            <div class="top">
                <div class="top_left">
                    <div class="c_header">
                        <HeaderTitle title="路产赔补偿基本情况"></HeaderTitle>
                        <span class="c_h_look" @click="lookBaseData">查看详情</span>
                    </div>
                    <div class="base_position">
                        <div class="b_p_top">
                            <div class="b_p_item" v-for="(item, index) in baseList" :key="item.id">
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
                                        <div class="num_box">同比：<span class="num_compare" style="color:red;">{{
                item.finishCompareRatio }}<img src="@/assets/icons/to-top-red.png"
                                                    style="width: 16px;height: 16px;" /></span></div>
                                        <div class="num_box">环比：<span class="num_compare" style="color:green;">{{
                item.finishCircleRatio }}<img src="@/assets/icons/to-top-green.png"
                                                    style="width: 16px;height: 16px;" /></span></div>
                                    </div>
                                    <div class="fitst last">
                                        <div>{{ item.thirdTitle }}</div>
                                        <div class="first_num"><span class="first_span"> {{ item.unFinishedNum
                                                }}</span>{{ index > 2 ? '万元' : '个' }}</div>
                                        <div class="num_box">同比：<span class="num_compare" style="color:red;">{{
                item.unFinishedCompareRatio }}<img src="@/assets/icons/to-top-red.png"
                                                    style="width: 16px;height: 16px;" /></span></div>
                                        <div class="num_box">环比：<span class="num_compare" style="color:green;">{{
                item.unFinishedCircleRatio }}<img src="@/assets/icons/to-top-green.png"
                                                    style="width: 16px;height: 16px;" /></span></div>
                                    </div>
                                    <div class="fitst last">
                                        <div style="text-align: center;">{{ item.lastTitle }}</div>
                                        <el-progress type="circle" :percentage="item.ratio"
                                            :stroke-width="16"></el-progress>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="mileage_left">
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
                            <el-radio v-model="radio" label="1">按月</el-radio>
                            <el-radio v-model="radio" label="2">按年</el-radio>
                            <!-- <el-date-picker style="width: 100px;margin-right: 10px;" v-model="value3" type="year"
                                placeholder="选择年">
                            </el-date-picker> -->
                            <el-select v-model="form.region" placeholder="请选择月"
                                style="width: 100px;margin-right: 10px;">
                                <el-option label="区域一" value="shanghai"></el-option>
                                <el-option label="区域二" value="beijing"></el-option>
                            </el-select>
                            <el-button type="primary" size="small">查询</el-button>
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
                        <span class="c_h_look" @click="lookBaseData">查看详情</span>
                    </div>
                    <div id="sunEcharts"></div>
                </div>
                <div class="top_right">
                    <div class="c_header">
                        <HeaderTitle title="赔补偿路产类型占比"></HeaderTitle>
                        <span class="c_h_look" @click="lookBaseData">查看详情</span>
                    </div>
                    <div id="typeRatio"></div>
                </div>
                <div class="mileage_right">
                    <div class="c_header">
                        <HeaderTitle title="各公司路网巡查情况排名"></HeaderTitle>
                        <div class="tabs">
                            <div @click="handleTabs(1)" :class="['tab', qzjytabs == 1 ? 'tab_s' : '']">总次数</div>
                            <div @click="handleTabs(2)" :class="['tab', qzjytabs == 2 ? 'tab_s' : '']">总金额</div>
                        </div>
                    </div>
                    <AnaysisTable :tableHeader="companyRankHeader" :tableData="companyRank"
                        @enterList="enterCompanyList1" />
                </div>
            </div>

        </div>
        <el-dialog title="路网巡查基本情况" :visible.sync="dialogShow" width="80%">
            <BaseData />
        </el-dialog>
    </div>
</template>

<script>
import moment from 'moment';
import { getDeptList, getDeptListByUser } from '@/api/common.js'
import { statAnalysis, trendAnalysis } from '@/api/compensation/anaysis'
import ParamsCard from '@/components/ParamsCard';
import HeaderTitle from '@/components/HeaderTitle';
import * as echarts from 'echarts'
import AnaysisTable from '@/components/AnaysisTable'
import BaseData from '../../roadSecurity/analysis/components/baseData'
export default {
    components: { ParamsCard, HeaderTitle, AnaysisTable, BaseData },
    data() {
        return {
            form: {
                region: null
            },
            companyRank: [],
            myChart: null,//
            qsfxtabs: 1,//趋势分析tab值
            qzjytabs: 1,
            dialogShow: false,
            companyRankHeader: ['排名', '公司', '巡查率(%)'],
            colorArr: ['#2F7EF5', '#A2C7FF', '#5D9654', '#AFDCA9'],
            param: {},
            isPower: false,
            roles: '', //admin公司角色 
            formInline: {
                companyType: '',//公司类型id
                timeType: 'MONTH',
                companyId: '', //公司id
                orgId: '', //中队id
            },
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
                    secondTitle: '已完结事件数',
                    thirdTitle: '未完结事件数',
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
    computed: {},

    methods: {
        // 趋势分析切换tab值
        async handleTabs(e) {
            // 相同不触发
            if (this.qsfxtabs == e) return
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
        },
        enterCompanyList1() {

        },
        // 基本情况弹窗
        lookBaseData() {
            this.dialogShow = true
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
                legend: {
                    data:['已赔付金额','未赔付金额']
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
                legend: {
                    data:['办结率','赔付率','路产恢复率'],
                    icon:'roundRect'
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
                        name:'办结率',
                        data: lineY1,
                        type: 'line',
                        itemStyle: {
                        color: '#2F7EF5'
                        },
                    },
                    {
                        name:'赔付率',
                        data: lineY2,
                        type: 'line',
                        itemStyle: {
                        color: '#FF920D'
                        },
                    },
                    {
                        name:'路产恢复率',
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
            const res = await getDeptList({ parentId: 100, status: 0 })
            this.companyTypeList = res.data
        },
        // 传的值是筛选数据 只做筛选
        async getData(propsObj) {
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
            const res = await statAnalysis({ timeType: 'YEAR', statDateStr: '2024' })
            const barRes = await trendAnalysis({ timeType: 'YEAR', statDateStr: '2024' }, 1)
            const { basicInfo, accidentTypeList, companyRankings, roadCategoryList } = res.data
            // 事件完结情况
            this.baseList[0].total = basicInfo.wjCount
            this.baseList[0].finishNum = basicInfo.ywjCount
            this.baseList[0].unFinishedNum = basicInfo.wwjCount
            this.baseList[0].finishCompareRatio = basicInfo.ywjCountMOM
            this.baseList[0].finishCircleRatio = basicInfo.ywjCountYOY
            this.baseList[0].unFinishedCompareRatio = basicInfo.wwjCountMOM
            this.baseList[0].unFinishedCircleRatio = basicInfo.wwjCountYOY
            this.baseList[0].ratio = Number(basicInfo.wjRate)
            // 事件办结情况
            this.baseList[1].total = basicInfo.bjCount
            this.baseList[1].finishNum = basicInfo.ybjCount
            this.baseList[1].unFinishedNum = basicInfo.wbjCount
            this.baseList[1].finishCompareRatio = basicInfo.ybjCountMOM
            this.baseList[1].finishCircleRatio = basicInfo.ybjCountYOY
            this.baseList[1].unFinishedCompareRatio = basicInfo.wbjCountMOM
            this.baseList[1].unFinishedCircleRatio = basicInfo.wbjCountYOY
            this.baseList[1].ratio = Number(basicInfo.bjRate)
            // 事件恢复情况
            this.baseList[2].total = basicInfo.hfCount
            this.baseList[2].finishNum = basicInfo.yhfCount
            this.baseList[2].unFinishedNum = basicInfo.whfCount
            this.baseList[2].finishCompareRatio = basicInfo.yhfCountMOM
            this.baseList[2].finishCircleRatio = basicInfo.yhfCountYOY
            this.baseList[2].unFinishedCompareRatio = basicInfo.whfCountMOM
            this.baseList[2].unFinishedCircleRatio = basicInfo.whfCountYOY
            this.baseList[0].ratio = Number(basicInfo.hfRate)
            // 事件赔付情况
            this.baseList[3].total = basicInfo.pfAmount
            this.baseList[3].finishNum = basicInfo.ypfAmount
            this.baseList[3].unFinishedNum = basicInfo.wpfAmount
            this.baseList[3].finishCompareRatio = basicInfo.ypfAmountMOM
            this.baseList[3].finishCircleRatio = basicInfo.ypfAmountYOY
            this.baseList[3].unFinishedCompareRatio = basicInfo.wpfAmountMOM
            this.baseList[3].unFinishedCircleRatio = basicInfo.wpfAmountYOY
            this.baseList[0].ratio = Number(basicInfo.pfRate)
            // 赔补偿事故类型占比(TOP5)
            this.drawSunEcharts(accidentTypeList)
            // 赔补偿路产类型占比
            this.getTypeRatio(roadCategoryList)
            this.drawBarEcharts(barRes.data)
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
                                    padding: 0 14px;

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