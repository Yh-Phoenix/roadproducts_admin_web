<template>
    <div class="dialog_detailed">
        <ParamsCom ref="paramsCom"  :isDetail="currentDialogType == 2 ? true : false" :handerQuery="queryFn">
            <el-button size="small" type="info" plain v-if="isShowTable" @click="blackChart">返回</el-button>
        </ParamsCom>

        <div class="content" v-loading="loading">

            <el-row :gutter="24" v-if="currentDialogType == 1">
                <el-col :span="3">
                    <div class="title">
                        清障救援形式
                    </div>

                    <div class="type_list">
                        <ul v-for="item in typeList" :key="item.id">
                            <li @click="() => item.isTitle ? activeType = item.id : ''" class="second_title"
                                :class="{ 'active_li': item.id == activeType && item.isTitle }">{{
            item.secondTitle }}</li>
                            <li @click="activeType = t.id" v-for="t in item.children" :key="t.id"
                                :class="{ 'active_li': t.id == activeType }">
                                {{ t.label }}</li>
                        </ul>
                        <!-- <ul>
                            <li class="second_title">自主救援</li>
                            <li>正常清障救援</li>
                            <li>出发空驶</li>
                            <li>正常+空驶小计</li>
                            <li>延后救援</li>
                            <li>总计</li>

                        </ul>
                        <ul>
                            <li class="second_title">社会救援</li>
                            <li>正常清障救援</li>
                            <li>出发空驶</li>
                            <li>总计</li>
                        </ul> -->

                    </div>

                </el-col>

                <el-col :span="21">
                    <div class="title" style="margin-bottom: 10px;">
                        具体明细
                    </div>



                    <table class="el-table" border="1" cellspacing="0" cellpadding="5"
                        style="border-collapse: collapse; width: 100%; ">
                        <thead>
                            <tr>
                                <th rowspan="2" style="width: 60px;">序号</th>
                                <th rowspan="2">公司名称</th>
                                <th colspan="3">调度任务数(个)</th>
                                <th colspan="4">清障救援工单数(个)</th>
                                <th colspan="3">清障救援金额(元)</th>
                                <th colspan="2">清障救援里程(公里)</th>
                                <th rowspan="2" style="width: 80px;">操作</th>
                            </tr>
                            <tr>
                                <th>任务总数</th>
                                <th>已完结任务数</th>
                                <th>未完结任务数</th>
                                <th>工单总数/挂起时长</th>
                                <th>已完结工单数/挂起时长</th>
                                <th>未完结工单数/挂起时长</th>
                                <th>完结率</th>
                                <th>总金额</th>
                                <th>已收总金额</th>
                                <th>未收总金额</th>
                                <th>清障救援工单里程</th>
                                <th>清障救援拖行里程</th>
                            </tr>
                        </thead>
                        <tbody>
                            <!-- 这里是数据行 -->
                            <tr v-for="(t, i) in tableData" :key="i">
                                <td v-if="!['总计', '还贷性小计', '经营性小计'].includes(t.companyName)">{{ t.index }}</td>
                                <td :colspan="['总计', '还贷性小计', '经营性小计'].includes(t.companyName) ? 2 : 1">{{ t.companyName
                                    }}</td>
                                <td>{{ t.ddCount }}</td>
                                <td>{{ t.ddYwjCount }}</td>
                                <td>{{ t.ddWwjCount }}</td>
                                <td>{{ t.totalCount }} / {{ t.totalDelayTime }}</td>
                                <td>{{ t.completedCount }} / {{ t.completedDelayTime }}</td>
                                <td>{{ t.notCompletedCount }} / {{ t.notCompletedDelayTime }}</td>
                                <td>{{ t.completedRate }}</td>
                                <td>{{ t.totalAmount }}</td>
                                <td>{{ t.receivedAmount }}</td>
                                <td>{{ t.notReceivedAmount }}</td>
                                <td>{{ t.totalMileage }}</td>
                                <td>{{ t.trailerMileage }}</td>
                                <td>
                                    <el-button type="text" @click="handleDetail(t)">详情</el-button>
                                </td>
                            </tr>
                            <!-- 更多数据行 -->
                        </tbody>
                    </table>
                </el-col>
            </el-row>

            <div class="charts_list" style="margin-top: 15px;" v-if="currentDialogType == 2">
            <el-tabs @tab-click="changeTab" v-model="tabValue">
                <el-tab-pane label="作业时长" name="0"></el-tab-pane>
                <el-tab-pane label="出发率" name="1"></el-tab-pane>
                <el-tab-pane label="到达率" name="2"></el-tab-pane>
            </el-tabs>
            <div v-if="tabValue == 0">
                <HeaderTitle :title="'平均作业时长'"></HeaderTitle>
                <AnaysisTable :tableHeader="companyRankHeader" :tableData="companyRank" :isClear="true"></AnaysisTable>
            </div>
            <div v-else-if="tabValue == 1">
                <HeaderTitle :title="'10分钟出发率'"></HeaderTitle>
                <AnaysisTable :tableHeader="['排名', '公司', '10分钟出发率','详情']" :tableData="startRank" :isClear="true"></AnaysisTable>
            </div>
            <div v-else>
                                <HeaderTitle :title="'40分钟到达率'"></HeaderTitle>
                <AnaysisTable :tableHeader="['排名', '公司', '40分钟到达率','详情']" :tableData="arriveRank" :isClear="true"></AnaysisTable>
            </div>
                <!-- <div v-if="tableType == 'zz' || !isShowTable">
                    <span class="h_title">自主救援</span>
                    <div class="zz_chart" ref="zzChart" style="height: 400px; width: 100%;">

                    </div>
                </div>

                <div v-if="tableType == 'sh' || !isShowTable">

                    <span class="h_title">社会救援</span>
                    <div class="sh_chart" ref="shChart" style="height: 400px; width: 100%;">
                    </div>

                </div>

                <vxe-grid v-if="isShowTable" ref="table" highlight-hover-row stripe border max-height="700"
                    @page-change="handlePageChange" :pager-config="table.page" :loading="table.loading"
                    :columns="columns" :data="table.datas" class="mytable-scrollbar">

                    <template #clearanceTypeDesc="{ row }">
                        <div class="qzlx_type" :class="'qzlx_type' + (row.clearanceType == '事故' ? 1 : 2)">{{
            row.clearanceType
                            }}
                        </div>
                    </template>

                    <template #option="{ row }">
                        <el-button type="text" @click="handleDetail1(row)">详情</el-button>
                    </template>



                </vxe-grid> -->

            </div>

        </div>
    </div>
</template>

<script>
import ParamsCom from "./paramsCom"
import { basicInfoAnalysis, efficiencyInfo, monthTotalList,efficiencyAverTime,efficiencyStart,efficiencyArrive } from "@/api/clearanceRescue/anaysis.js";
import * as echarts from 'echarts'
import tChartOption from "@/views/echartsComponents/lineBarCharThree";
import AnaysisTable from '@/components/AnaysisTable'
import HeaderTitle from '@/components/HeaderTitle';
import moment from "moment";
import { deepClone } from '@/utils/utils'
export default {
    components: { ParamsCom,AnaysisTable,HeaderTitle },
    props: {
        // 基本情况详情弹窗-1 质效服务详情-2
        dialogType: {
            type: Number
        }
    },

    watch: {
        activeType: {
            handler(n, o) {
                if (n == o) {
                    return
                }

                switch (n) {
                    case 'all':
                        this.formInline.rescueType = undefined
                        this.formInline.isDelayedRescue = undefined
                        this.formInline.isEmptyDriving = undefined
                        break;
                    case 'zz_zc':
                        // 自主救援-正常
                        this.formInline.rescueType = 1
                        this.formInline.isDelayedRescue = 0
                        this.formInline.isEmptyDriving = 0
                        break;
                    case 'zz_cfks':
                        // 自主救援-出发空驶
                        this.formInline.rescueType = 1
                        this.formInline.isDelayedRescue = undefined
                        this.formInline.isEmptyDriving = 1
                        break;
                    case 'zz_zcxj':
                        // 自主救援-正常+空驶小计
                        this.formInline.rescueType = 1
                        this.formInline.isDelayedRescue = 0
                        this.formInline.isEmptyDriving = 1
                        break;
                    case 'zz_yhjy':
                        // 自主救援-延后救援
                        this.formInline.rescueType = 1
                        this.formInline.isDelayedRescue = 1
                        this.formInline.isEmptyDriving = undefined
                        break;
                    case 'zz_zj':
                        // 自主救援-总计
                        this.formInline.rescueType = 1
                        this.formInline.isDelayedRescue = undefined
                        this.formInline.isEmptyDriving = undefined
                        break;
                    case 'sh_zc':
                        // 社会救援-正常
                        this.formInline.rescueType = 2
                        this.formInline.isDelayedRescue = undefined
                        this.formInline.isEmptyDriving = 0
                        break;
                    case 'sh_cfks':
                        // 社会救援-出发空驶
                        this.formInline.rescueType = 2
                        this.formInline.isDelayedRescue = undefined
                        this.formInline.isEmptyDriving = 1
                        break;
                    case 'sh_zj':
                        // 社会救援-总计
                        this.formInline.rescueType = 2
                        this.formInline.isDelayedRescue = undefined
                        this.formInline.isEmptyDriving = undefined
                        break;
                    default:
                        break;
                }

                this.getData()

            },
            deep: true,

        },

        dialogType: {
            deep: true,
            immediate: true,
            handler(newValue, oldValue) {
                this.currentDialogType = newValue
                this.resetForm()
                this.getData()
            },
        },


    },
    data() {
        return {
            tabValue:'0',
            companyRankHeader:['排名', '公司', '平均作业时长','详情'],
            companyRank:[],
            startRank:[],
            arriveRank:[],
            loading: false,
            // 左边类型选择
            typeList: [
                {
                    secondTitle: '合计',
                    id: 'all',
                    // 用来判断是否是标题 区分 合计、自主救援和社会救援
                    isTitle: true,
                    children: []
                },
                {
                    secondTitle: '自主救援',
                    id: 'zz',

                    children: [
                        {
                            label: '正常清障救援',
                            id: 'zz_zc',
                        },
                        {
                            label: '出发空驶',
                            id: 'zz_cfks',
                        },
                        {
                            label: '正常+空驶小计',
                            id: 'zz_zcxj',
                        },
                        {
                            label: '延后救援',
                            id: 'zz_yhjy',
                        },
                        {
                            label: '总计',
                            id: 'zz_zj',
                        },
                    ]
                },
                {
                    secondTitle: '社会救援',
                    id: 'sh',
                    children: [
                        {
                            label: '正常清障救援',
                            id: 'sh_zc',
                        },
                        {
                            label: '出发空驶',
                            id: 'sh_cfks',
                        },
                        {
                            label: '总计',
                            id: 'sh_zj',
                        },
                    ]
                },
            ],
            activeType: 'all',
            formInline: {
                // 默认值
                isDelayedRescue: undefined,
                timeType: 'MONTH'
            },
            tableData: [],
            currentDialogType: 1,
            // 表格配置
            table: {
                loading: true,
                page: {
                    total: 0,
                    currentPage: 1,
                    pageSize: 10,
                    align: "left",
                    pageSizes: [10, 20, 50],
                    layouts: [
                        "Sizes",
                        "PrevJump",
                        "PrevPage",
                        "Number",
                        "NextPage",
                        "NextJump",
                        "FullJump",
                        "Total",
                    ],
                    perfect: true,
                },
                datas: [],
            },
            columns: [
                { type: 'seq', width: 50, title: "序号", align: "center", fixed: "left", },
                {
                    title: "单位名称",
                    field: "companyName",
                    align: "center",
                    fixed: "left",
                    width: 150,
                },
                {
                    title: "部门名称",
                    field: "deptName",
                    align: "center",
                    fixed: "left",
                    width: 120,
                },
                {
                    title: "清障类型",
                    slots: { default: 'clearanceTypeDesc' },
                    align: "center",
                    width: 120,
                },

                {
                    title: "清障救援位置",
                    field: "location",
                    align: "center",
                    width: 200,
                },
                {
                    title: "清障人员及车辆",
                    field: "clearanceVehicleInfo",
                    align: "center",
                    width: 180,
                },
                {
                    title: "被救援车",
                    field: "rescuedVehicleInfo",
                    align: "center",
                    width: 120,
                },

                {
                    title: "清障救援工单签发时长",
                    field: "issuingTimeStr",
                    align: "center",
                },
                {
                    title: "清障车辆出车时长",
                    field: "departureTimeStr",
                    align: "center",
                },

                {
                    title: "清障服务用时/事故清障时长",
                    field: "workingTimeStr",
                    align: "center",
                },
                {
                    title: "工单审核时间/耗时",
                    field: "approvalTimeStr",
                    align: "center",
                },

                {
                    title: "操作",
                    slots: { default: "option" },
                    align: "center",
                    fixed: "right",
                    width: 200
                },
            ],

            // 图表点击的日期
            currentDate: undefined,
            // 是否通过点击图表显示表格
            isShowTable: false,
            // 显示的是哪个表格  zz-自主救援  sh-社会救援
            tableType: ''
        };
    },

    mounted() {
    },

    methods: {
        changeTab(e,i){
            
            this.tabValue = e.name
        },
        // 重置
        resetForm() {
            // this.$refs.paramsCom.resetForm()
            this.formInline = {
                isDelayedRescue: undefined,
                timeType: 'MONTH'
            }
            // 更换弹窗类型需要重置
            this.isShowTable = false
            this.tableType = ''

            this.$nextTick(() => {
                this.$refs.paramsCom.resetForm('formInline')
            })
        },

        blackChart() {
            this.tableType = ''
            this.isShowTable = false
            this.getData()
        },
        handleDetail(data) {
            this.$router.push({
                path: '/clearanceRescue/query',
                query: {
                    companyId: data.companyId,
                    label: 'qzmx',
                    clearanceType: this.clearanceType
                }
            })
        },
        handleDetail1(data) {
            this.$router.push({
                path: '/clearanceRescue/clearanceDetails',
                query: {
                    id: data.id,
                }
            })
        },
        // 页码改变
        handlePageChange({ currentPage, pageSize }) {
            this.table.page.currentPage = currentPage;
            this.table.page.pageSize = pageSize;
            this.getMonthTotalStat(this.currentDate);
        },

        // 获取表格数据
        async getMonthTotalStat(date) {
            let parmas = deepClone(this.formInline)
            switch (this.formInline.timeType) {
                case 'MONTH':
                    let YY = moment(new Date()).format('YYYY')
                    let MM = moment(new Date()).format('MM')
                    let DD = date >= 10 ? date : '0' + date
                    parmas.beginTime = YY + '-' + MM + '-' + DD + ' 00:00:00'
                    parmas.endTime = YY + '-' + MM + '-' + DD + ' 23:59:59'
                    break;
                case 'YEAR':
                    let YY2 = moment(new Date()).format('YYYY')
                    let MM2 = date >= 10 ? date : '0' + date
                    //    传最后一个参数获取该月有多少天
                    let DD2 = new Date(YY2, date, 0).getDate()
                    parmas.beginTime = YY2 + '-' + MM2 + '-01 00:00:00'
                    parmas.endTime = YY2 + '-' + MM2 + '-' + DD2 + ' 23:59:59'
                    break;
                case 'CUSTOM':

                    parmas.beginTime = this.formInline.createBeginTime
                    parmas.endTime = this.formInline.createEndTime
                    break;

                default:

                    break;
            }
            parmas.timeType = 'CUSTOM'
            parmas.rescueType = this.tableType == 'zz' ? 1 : this.tableType == 'sh' ? 2 : undefined
            parmas.pageNum = this.table.page.currentPage
            parmas.pageSize = this.table.page.pageSize
            delete parmas.createBeginTime
            delete parmas.createEndTime
            this.table.loading = true
            let data = await monthTotalList(parmas)
            this.table.datas = data.rows
            this.table.page.total = data.total
            this.table.loading = false
        },

        // 设置自主救援图表
        setZZChart(data) {
            if (this.isShowTable && this.tableType == 'sh') {
                return
            }
            let xArr = []
            let y1Arr = []
            let y2Arr = []
            let y3Arr = []
            let y4Arr = []

            data?.map(t => {
                xArr.push(t.name)
                y1Arr.push(t.zzAvgOperTime)
                y2Arr.push(t.zzAvgApproveTime)
                y3Arr.push(t.zz10MinuteDepartureRate)
                y4Arr.push(t.zz40MinuteReachRate)
            })
            let option = {
                xAxis: [
                    {
                        type: 'category',
                        data: xArr,
                        axisPointer: {
                            type: 'shadow'
                        },
                        axisTick: false,
                        axisLine: {
                            lineStyle: {
                                color: '#eee'
                            }
                        },
                        axisLabel: {
                            color: '#aaa'
                        }
                    }
                ],
                yAxis: [
                    {
                        type: 'value',
                        name: '分钟',
                        splitLine: {
                            show: true,
                            lineStyle: {
                                color: 'rgba(52,78,130,0.2)',
                                width: 1,
                                type: 'dashed'
                            }
                        }
                    },
                    {
                        type: 'value',
                        name: '%',
                        splitLine: {
                            show: false
                        }
                    }
                ],
                series: [
                    {
                        name: '平均作业时长',
                        type: 'bar',
                        barWidth: 14,
                        data: y1Arr,
                        itemStyle: {

                            color: '#2F7EF5'
                        }
                    },
                    {
                        name: '平均审核时长',
                        type: 'bar',
                        barWidth: 14,
                        itemStyle: {

                            color: '#FFAE60'
                        },
                        data: y2Arr
                    },
                    {
                        name: '10分钟出发率',
                        type: 'line',
                        color: '#A844FF',
                        yAxisIndex: 1,
                        data: y3Arr
                    },
                    {
                        name: '40分钟到达率',
                        type: 'line',
                        color: '#75C388',
                        yAxisIndex: 1,

                        data: y4Arr
                    }
                ]
            }


            tChartOption.init(this.$refs["zzChart"])
            tChartOption.setNewOption(option);
            tChartOption.show()

            // 解绑之前的 click 事件
            echarts.init(this.$refs["zzChart"]).off('click');
            echarts.init(this.$refs["zzChart"]).on('click', function (e) {
                this.currentDate = e.name
                this.isShowTable = true
                this.tableType = 'zz'
                this.getMonthTotalStat(this.currentDate)
                this.getEfficiencyInfo(this.formInline)
            }.bind(this))
        },
        // 设置社会救援图表
        setSHChart(data) {
            if (this.isShowTable && this.tableType == 'zz') {
                return
            }
            let xArr = []
            let y1Arr = []
            let y2Arr = []

            data?.map(t => {
                xArr.push(t.name)
                y1Arr.push(t.shAvgOperTime)
                y2Arr.push(t.shAvgApproveTime)
            })
            let option = {
                xAxis: [
                    {
                        type: 'category',
                        data: xArr,
                        axisPointer: {
                            type: 'shadow'
                        },
                        axisTick: false,
                        axisLine: {
                            lineStyle: {
                                color: '#eee'
                            }
                        },
                        axisLabel: {
                            color: '#aaa'
                        }
                    }
                ],
                yAxis: [
                    {
                        type: 'value',
                        name: '分钟',
                        splitLine: {
                            show: true,
                            lineStyle: {
                                color: 'rgba(52,78,130,0.2)',
                                width: 1,
                                type: 'dashed'
                            }
                        }
                    },
                    {
                        type: 'value',
                        name: '%',
                        splitLine: {
                            show: false
                        }
                    }
                ],
                series: [
                    {
                        name: '平均作业时长',
                        type: 'bar',
                        barWidth: 14,
                        data: y1Arr,
                        itemStyle: {

                            color: '#2F7EF5'
                        }
                    },
                    {
                        name: '平均审核时长',
                        type: 'bar',
                        barWidth: 14,
                        itemStyle: {

                            color: '#FFAE60'
                        },
                        data: y2Arr
                    },
                ]
            }


            tChartOption.init(this.$refs["shChart"])
            tChartOption.setNewOption(option);
            tChartOption.show()

            // 解绑之前的 click 事件
            echarts.init(this.$refs["shChart"]).off('click');
            echarts.init(this.$refs["shChart"]).on('click', function (e) {
                this.currentDate = e.name
                this.isShowTable = true
                this.tableType = 'sh'
                this.getMonthTotalStat(this.currentDate)
                this.getEfficiencyInfo(this.formInline)
            }.bind(this))

        },
        // 查询组件返回的参数
        queryFn(data) {
            this.formInline = { ...this.formInline, ...data }
            this.getData()
        },
        // 质效详情
        async getEfficiencyInfo(parmas) {
            if (parmas.timeType && parmas.timeType == "CUSTOM") {
                parmas.beginTime = parmas.beginTime || parmas.createBeginTime
                parmas.endTime = parmas.endTime || parmas.createEndTime
                delete parmas.createBeginTime
                delete parmas.createEndTime
            }
            this.loading = true
            // 平均作业时长
            let { data } = await efficiencyAverTime(parmas)
            let arr = []
            if(!parmas.clearanceType){
                
                data.map((item)=>{
                arr.push({name:item.deptName,value:item.avgZyTime,type:'average',parmas,companyId:item.deptId})
            })
            }else if(parmas.clearanceType == 1){
                
                data.map((item)=>{
                arr.push({name:item.deptName,value:item.sgAvgZyTime,type:'average',parmas,companyId:item.deptId})
            })
            }else{
                
                data.map((item)=>{
                arr.push({name:item.deptName,value:item.gzAvgZyTime,type:'average',parmas,companyId:item.deptId})
            })
            }
            this.companyRank =  arr
            // 10分钟出发率
            const startRes = await efficiencyStart(parmas)
             let startArr = []
            if(!parmas.clearanceType){
                startRes.data.map((item)=>{
                    startArr.push({name:item.deptName,value:item.cfRate,type:'start',parmas,companyId:item.deptId})
                })
            }else if(parmas.clearanceType == 1){
                 startRes.data.map((item)=>{
                    startArr.push({name:item.deptName,value:item.sgCfRate,type:'start',parmas,companyId:item.deptId})
                })
            }else{
                 startRes.data.map((item)=>{
                    startArr.push({name:item.deptName,value:item.gzCfRate,type:'start',parmas,companyId:item.deptId})
                })
            }
            startArr.sort((a,b)=>b.value - a.value)
            this.startRank =  startArr
            // 40分钟到达率
            const arriveRes = await efficiencyArrive(parmas)
             let arriveArr = []
            if(!parmas.clearanceType){
                arriveRes.data.map((item)=>{
                    arriveArr.push({name:item.deptName,value:item.ddRate,type:'arrive',parmas,companyId:item.deptId})
                })
            }else if(parmas.clearanceType == 1){
                arriveRes.data.map((item)=>{
                    arriveArr.push({name:item.deptName,value:item.sgDdRate,type:'arrive',parmas,companyId:item.deptId})
                })
            }else{
                arriveRes.data.map((item)=>{
                    arriveArr.push({name:item.deptName,value:item.gzDdRate,type:'arrive',parmas,companyId:item.deptId})
                })
            }
            arriveArr.sort((a,b)=>b.value - a.value)
            this.arriveRank =  arriveArr


            this.loading = false
        },
        // 基础数据详情
        async getBasicInfoAnalysis(parmas) {
            this.loading = true
            let parmasData = { ...parmas }
            parmasData.beginTime =  parmasData.beginTime || parmasData.createBeginTime
            parmasData.endTime = parmasData.endTime || parmasData.createEndTime
            delete parmasData.createBeginTime
            delete parmasData.createEndTime
            let { data } = await basicInfoAnalysis(parmasData)
            this.tableData = data
            let count = 1
            // 如果不是总计、小计 就给他加一个序列号
            this.tableData.map((t, i) => {
                if (!['总计', '还贷性小计', '经营性小计'].includes(t.companyName)) {
                    t.index = i + 1
                    count++
                }
            })
            this.loading = false

        },

        getData() {
            let parmas = deepClone(this.formInline)
            
            this.currentDialogType == 1 ? this.getBasicInfoAnalysis(parmas) : this.currentDialogType == 2 ? this.getEfficiencyInfo(parmas) : ''
        }
    },
};
</script>

<style lang="scss" scoped>
.dialog_detailed {
    /* 表格样式 */
    .el-table {
        width: 100%;
        border-collapse: collapse;
        font-family: Arial, sans-serif;
        border-collapse: collapse;
        /* 合并单元格边框 */
        border: 1px solid #E4E4E4;
        /* 设置边框样式和颜色 */
    }

    /* 内容居中样式 */
    .center {
        text-align: center;
    }

    /* 表头样式 */
    .el-table th {
        padding: 14px;
        text-align: center;
        font-weight: bold;
        border-bottom: 1px solid #ebeef5;
        background-color: #f5f7fa;
    }

    // /* 表格内容样式 */
    .el-table td {
        padding: 14px;
        text-align: center;

    }



    .content {
        .qzlx_type {
            color: #fff;
            border-radius: 255px 255px 255px 255px;
            padding: 4px 12px;
            display: inline-block;

            &.qzlx_typenull {
                background-color: #66b1ff;
            }

            &.qzlx_type1 {
                background-color: #d01d1d;
            }

            &.qzlx_type2 {
                background-color: #ff7d00;
            }

            &.qzlx_type3 {
                background-color: #67c23a;
            }

        }


        .h_title {
            font-family: Source Han Sans, Source Han Sans;
            font-weight: 700;
            font-size: 16px;
            color: #333333;
            line-height: 20px;
            text-align: left;
            font-style: normal;
            text-transform: none;
            padding-left: 15px;
        }

        .title {
            font-family: Source Han Sans, Source Han Sans;
            font-weight: 700;
            font-size: 14px;
            color: #333333;
            line-height: 22px;
            text-align: left;
            font-style: normal;
            text-transform: none;
            padding-left: 8px;
            position: relative;

            &::before {
                display: inline-block;
                content: '';
                position: absolute;
                left: 0;
                top: 0;
                transform: translateY(20%);
                width: 4px;
                height: 14px;
                background: #2F7EF5;
                border-radius: 25px 25px 25px 25px;
            }
        }

        .type_list {
            ul {
                list-style: none;
                margin: 6px 0;
                padding: 0;
                background-color: #F6F7F8;


                li {
                    list-style: none;
                    cursor: pointer;
                    padding: 15px 10px 10px 25px;
                    font-family: Source Han Sans, Source Han Sans;
                    font-weight: 400;
                    font-size: 14px;
                    color: #999999;
                    text-align: left;
                    font-style: normal;
                    text-transform: none;

                    &.second_title {
                        padding-left: 10px;
                        font-family: Source Han Sans, Source Han Sans;
                        font-weight: 400;
                        font-size: 14px;
                        color: #333333;
                        text-align: left;
                        font-style: normal;
                        text-transform: none;

                    }


                    &.active_li {
                        color: #2F7EF5;
                        background: #E4EEFF;
                        box-shadow: 0px 2px 4px 0px rgba(47, 126, 245, 0.3);
                        border-radius: 2px 2px 2px 2px;
                    }

                }
            }
        }

    }
    .charts_list{
        max-height: 600px;
        overflow-y: scroll;
    }
}
</style>