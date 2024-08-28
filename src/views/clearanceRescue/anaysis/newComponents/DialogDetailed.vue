<template>
    <div class="dialog_detailed">
        <ParamsCom :hasDelayRescue="currentDialogType == 2 ? true : false" :handerQuery="queryFn"></ParamsCom>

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
                                <td v-if="!['总计', '合计'].includes(t.companyName)">{{ index }}</td>
                                <td :colspan="['总计', '合计'].includes(t.companyName) ? 2 : 1">{{ t.companyName }}</td>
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

            <div class="charts_list" style="margin-top: 15px;">

                <span class="h_title">自主救援</span>
                <div class="zz_chart" ref="zzChart" style="height: 400px; width: 100%;">

                </div>

                <span class="h_title">社会救援</span>
                <div class="sh_chart" style="height: 400px; width: 100%;">

                </div>

            </div>

        </div>
    </div>
</template>

<script>
import ParamsCom from "./paramsCom"
import { basicInfoAnalysis, efficiencyInfo } from "@/api/clearanceRescue/anaysis.js";
import * as echarts from 'echarts'
import tChartOption from "@/views/echartsComponents/lineBarCharThree";
export default {
    components: { ParamsCom },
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
                        this.formInline.isAbnormal = undefined
                        break;
                    case 'zz_zc':
                        // 自主救援-正常
                        this.formInline.rescueType = 1
                        this.formInline.isDelayedRescue = 0
                        this.formInline.isAbnormal = 0
                        break;
                    case 'zz_cfks':
                        // 自主救援-出发空驶
                        this.formInline.rescueType = 1
                        this.formInline.isDelayedRescue = undefined
                        this.formInline.isAbnormal = 1
                        break;
                    case 'zz_zcxj':
                        // 自主救援-正常+空驶小计
                        this.formInline.rescueType = 1
                        this.formInline.isDelayedRescue = 0
                        this.formInline.isAbnormal = 1
                        break;
                    case 'zz_yhjy':
                        // 自主救援-延后救援
                        this.formInline.rescueType = 1
                        this.formInline.isDelayedRescue = 1
                        this.formInline.isAbnormal = undefined
                        break;
                    case 'zz_zj':
                        // 自主救援-总计
                        this.formInline.rescueType = 1
                        this.formInline.isDelayedRescue = undefined
                        this.formInline.isAbnormal = undefined
                        break;
                    case 'sh_zc':
                        // 社会救援-正常
                        this.formInline.rescueType = 2
                        this.formInline.isDelayedRescue = undefined
                        this.formInline.isAbnormal = 0
                        break;
                    case 'sh_cfks':
                        // 社会救援-出发空驶
                        this.formInline.rescueType = 2
                        this.formInline.isDelayedRescue = undefined
                        this.formInline.isAbnormal = 1
                        break;
                    case 'sh_zj':
                        // 社会救援-总计
                        this.formInline.rescueType = 2
                        this.formInline.isDelayedRescue = undefined
                        this.formInline.isAbnormal = undefined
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
                console.log(newValue);
                this.currentDialogType = newValue
                this.getData()
            },
        },


    },
    data() {
        return {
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
                isDelayRescue: '0',
                timeType: 'MONTH'
            },
            tableData: [],
            currentDialogType: 1
        };
    },

    mounted() {

    },

    methods: {


        handleDetail() { },
        queryFn(data) {
            this.getData(data)
        },
        // 质效详情
        async getEfficiencyInfo(parmas) {
            let data = await efficiencyInfo(parmas)
            let dataArr = [
                {
                    "name": "大同公司",
                    "data": 0,
                    "ext1": 0,
                    "ext2": 0,
                    "orderNum": 1
                },
                {
                    "name": "朔州公司",
                    "data": 0,
                    "ext1": 0,
                    "ext2": 0,
                    "orderNum": 2
                },
                {
                    "name": "忻州公司",
                    "data": 107,
                    "ext1": "63108.00",
                    "ext2": null,
                    "orderNum": 3
                },
                {
                    "name": "吕梁北公司",
                    "data": 0,
                    "ext1": 0,
                    "ext2": 0,
                    "orderNum": 4
                },
                {
                    "name": "吕梁南公司",
                    "data": 0,
                    "ext1": 0,
                    "ext2": 0,
                    "orderNum": 5
                },
                {
                    "name": "中部公司",
                    "data": 0,
                    "ext1": 0,
                    "ext2": 0,
                    "orderNum": 6
                },
                {
                    "name": "太旧公司",
                    "data": 12,
                    "ext1": "8844.00",
                    "ext2": null,
                    "orderNum": 7
                },
                {
                    "name": "临汾北公司",
                    "data": 0,
                    "ext1": 0,
                    "ext2": 0,
                    "orderNum": 8
                },
                {
                    "name": "临汾南公司",
                    "data": 0,
                    "ext1": 0,
                    "ext2": 0,
                    "orderNum": 9
                },
                {
                    "name": "长治公司",
                    "data": 0,
                    "ext1": 0,
                    "ext2": 0,
                    "orderNum": 10
                },
                {
                    "name": "晋城公司",
                    "data": 0,
                    "ext1": 0,
                    "ext2": 0,
                    "orderNum": 11
                },
                {
                    "name": "运城公司",
                    "data": 0,
                    "ext1": 0,
                    "ext2": 0,
                    "orderNum": 12
                },
                {
                    "name": "路桥股份榆和公司",
                    "data": 0,
                    "ext1": 0,
                    "ext2": 0,
                    "orderNum": 13
                },
                {
                    "name": "路桥股份平榆公司",
                    "data": 0,
                    "ext1": 0,
                    "ext2": 0,
                    "orderNum": 14
                },
                {
                    "name": "路桥太佳东公司",
                    "data": 0,
                    "ext1": 0,
                    "ext2": 0,
                    "orderNum": 15
                },
                {
                    "name": "路桥运营分公司",
                    "data": 0,
                    "ext1": 0,
                    "ext2": 0,
                    "orderNum": 16
                },
                {
                    "name": "路桥阳蟒公司",
                    "data": 0,
                    "ext1": 0,
                    "ext2": 0,
                    "orderNum": 17
                },
                {
                    "name": "路桥隰吉（离隰）公司  ",
                    "data": 0,
                    "ext1": 0,
                    "ext2": 0,
                    "orderNum": 18
                },
                {
                    "name": "交投晋焦公司",
                    "data": 0,
                    "ext1": 0,
                    "ext2": 0,
                    "orderNum": 20
                },
                {
                    "name": "路桥昔榆公司",
                    "data": 0,
                    "ext1": 0,
                    "ext2": 0,
                    "orderNum": 20
                },
                {
                    "name": "交投忻阜公司",
                    "data": 0,
                    "ext1": 0,
                    "ext2": 0,
                    "orderNum": 21
                },
                {
                    "name": "交投长晋公司",
                    "data": 0,
                    "ext1": 0,
                    "ext2": 0,
                    "orderNum": 22
                },
                {
                    "name": "交投高新公司",
                    "data": 0,
                    "ext1": 0,
                    "ext2": 0,
                    "orderNum": 23
                },
                {
                    "name": "交投太长公司",
                    "data": 0,
                    "ext1": 0,
                    "ext2": 0,
                    "orderNum": 24
                },
                {
                    "name": "交投黎霍公司",
                    "data": 0,
                    "ext1": 0,
                    "ext2": 0,
                    "orderNum": 25
                },
                {
                    "name": "高速朔神公司",
                    "data": 0,
                    "ext1": 0,
                    "ext2": 0,
                    "orderNum": 26
                },
                {
                    "name": "高速大成公司",
                    "data": 0,
                    "ext1": 0,
                    "ext2": 0,
                    "orderNum": 27
                },
                {
                    "name": "高速吕环公司",
                    "data": 0,
                    "ext1": 0,
                    "ext2": 0,
                    "orderNum": 28
                }
            ]
            let x = dataArr?.map(e => e.name)
            let y1 = dataArr?.map(e => e.ext1 || 0)
            let y2 = dataArr?.map(e => e.ext2 || 0)

            let option = {
                xAxis: [
                    {
                        type: 'category',
                        data: [
                            '1月',
                            '2月',
                            '3月',
                            '4月',
                            '5月',
                            '6月'
                        ],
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
                        name: '纳税金额',
                        type: 'bar',
                        barWidth: 14,
                        data: [30000, 20000, 11600, 22200, 44400, 28000],
                        itemStyle: {

                            color: '#00A7E7'
                        }
                    },
                    {
                        name: '注册资本',
                        type: 'bar',
                        barWidth: 14,
                        itemStyle: {

                            color: '#8EC21F'
                        },
                        data: [10000, 20000, 10000, 10000, 50000, 17000]
                    },
                    {
                        name: '现存企业',
                        type: 'line',
                        color: 'rgba(255, 154, 63, 1)',
                        yAxisIndex: 1,
                        data: [30000, 30000, 40000, 30000, 28000, 32000]
                    },
                    {
                        name: '平均作业',
                        type: 'line',
                        color: '#fc0',
                        yAxisIndex: 1,

                        data: [22222, 11111, 40000, 30000, 28000, 32000]
                    }
                ]
            }


            tChartOption.init(this.$refs["zzChart"])
            tChartOption.setNewOption(option);
            tChartOption.show()
        },
        // 基础数据详情
        async getBasicInfoAnalysis(parmas) {
            this.loading = true
            let { data } = await basicInfoAnalysis(parmas)
            this.tableData = data
            let count = 1
            // 如果不是总计、小计 就给他加一个序列号
            this.tableData.map((t, i) => {
                if (!['总计', '小计'].includes(t.companyName)) {
                    t.index = i + 1
                    count++
                }
            })
            this.loading = false

        },

        getData(data = {}) {
            let parmas = { ...this.formInline, ...data }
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

}
</style>