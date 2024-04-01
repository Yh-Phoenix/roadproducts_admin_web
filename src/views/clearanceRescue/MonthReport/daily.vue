<template>
    <div class="daily">
        <div class="parmas">
            <p>单位名称：运城公司</p>
            <el-form :inline="true" :model="formInline" class="demo-form-inline">
                <el-form-item label="年份" prop="">
                    <el-date-picker clearable v-model="year" type="year" value-format="yyyy" placeholder="请选择"
                        @change="yearChange">
                    </el-date-picker>
                </el-form-item>
                <el-form-item label="月份" prop="">
                    <el-select v-model="month" placeholder="请选择月份" clearable>
                        <el-option v-for="item in monthList" :key="item.id" :label="item.month" :value="item.id">
                        </el-option>
                    </el-select>
                </el-form-item>

                <el-form-item label="清障单位" prop="orgId">
                    <el-cascader @change="deptChange" v-model="formInline.orgId" placeholder="请选择" popper-class="cascader"
                        ref="cascader" :options="DWList" :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                        expand-trigger="hover"></el-cascader>
                </el-form-item>

                <el-form-item>
                    <el-button type="primary" @click="getData">查询</el-button>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="reset">重置</el-button>
                </el-form-item>
            </el-form>
        </div>

        <vxe-grid :span-method="handleSpanMethod" stripe border resizable auto-resize max-height="730" :columns="columns"
            :data="table.datas">
            <template #clearanceTypeDesc="{ row }">
                <div class="qzlx_type" :class="'qzlx_type' + row.clearanceType">{{ row.clearanceTypeDesc }}</div>
            </template>

            <template #rescueVehicleList="{ row }">
                {{ row.rescueVehicleList.length > 0 ? row.rescueVehicleList.map(t => t.rescuedWreckerNumber).join(',') : ''
                }}
            </template>

            <template #operation="{ row }">
                <el-button type="text" @click="handleDetails(row)">查看</el-button>
                <el-button type="text" @click="handleProcessOrder(row)">处理工单</el-button>
            </template>

        </vxe-grid>

        <div style="margin-top: 25px;justify-content: space-between;display: flex; justify-content: space-between;">
            <div class="quantity_amount_chart"
                style="width: 49.5%; height: 300px;border: 1px rgba(0,0,0,.1) solid;padding: 20px;">
            </div>
            <div class="quantity_amount_chart2"
                style="width: 49.5%;height: 300px;border: 1px rgba(0,0,0,.1) solid;padding: 20px;">
            </div>
        </div>


        <el-row style="margin-top: 20px;">
            时间：
            <el-date-picker style="width: 150px;" v-model="xcdate[0]" type="date" placeholder="开始日期">
            </el-date-picker>
            <span style="margin: 0 8px;">至</span>
            <el-date-picker style="width: 150px;" v-model="xcdate[1]" type="date" placeholder="结束日期">
            </el-date-picker>
        </el-row>


    </div>
</template>

<script>
import { getDepartmentTree } from '@/api/common.js'
import {
    dateStat,
    quantityAndAmountStat,
    efficiencyStat,
} from '@/api/clearanceRescue/anaysis.js'
import moment from 'moment'
import lineBarCharTwo from '../../echartsComponents/lineBarCharTwo'
import lineBarChart from '../../echartsComponents/lineBarChart'

export default {

    data() {
        return {
            xcdate: [],
            formInline: {},
            year: moment(new Date()).format('yyyy'),
            month: undefined, // moment(new Date()).format('MM')
            DWList: [],
            monthList: [
                {
                    month: '一月',
                    id: '01'
                },
                {
                    month: '二月',
                    id: '02'
                },
                {
                    month: '三月',
                    id: '03'
                },
                {
                    month: '四月',
                    id: '04'
                },
                {
                    month: '五月',
                    id: '05'
                },
                {
                    month: '六月',
                    id: '06'
                },
                {
                    month: '七月',
                    id: '07'
                },
                {
                    month: '八月',
                    id: '08'
                },
                {
                    month: '九月',
                    id: '09'
                },
                {
                    month: '十月',
                    id: '10'
                },
                {
                    month: '十一月',
                    id: '11'
                },
                {
                    month: '十二月',
                    id: '12'
                },
            ],
            // 表格配置
            table: {
                loading: false,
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
                datas2: [],
            },
            columns: [
                {
                    title: '月份',
                    field: "date",
                    align: "center",
                },
                {
                    title: '公司名称',
                    field: "deptName",
                    align: "center",
                },
                {
                    title: '清障数量(次)',
                    field: "totalCount",
                    align: "center",
                },
                {
                    title: '清障救援金额(元)',
                    field: "totalAmount",
                    align: "center",
                },
                {
                    title: '10分钟出发率',
                    field: "within10MinutesSetOut",
                    align: "center",
                },
                {
                    title: '40分钟到达率',
                    field: "within40MinutesReach",
                    align: "center",
                },
                {
                    title: '平均作业时间(分钟)',
                    field: "avgWorkTime",
                    align: "center",
                },
            ]
        };
    },

    mounted() {
        getDepartmentTree({ ancestors: 10040, isFilter: true }).then(res1 => {
            this.DWList = res1.data;
        })

        this.getData()
    },

    methods: {

        async getDateStat(parmas) {
            let { data } = await dateStat(parmas)
            // let obj = {
            //     avgWorkTime: "0",
            //     date: "合计",
            //     deptName: "运城公司",
            //     totalAmount: "5701.00",
            //     totalCount: 4,
            //     within10MinutesSetOut: "0.00%",
            //     within40MinutesReach: "25.00%",
            // }
            // data.map(t => {

            // })

            this.table.datas = data

        },


        async getQuantityAndAmountStat(parmas) {
            let { data } = await quantityAndAmountStat(parmas)
            let quantity = []
            let amountStat = []
            let xData = []
            data.map(t => {
                quantity.push(t.totalCount)
                amountStat.push(t.totalAmount)
                xData.push(t.date)
            })
            let el = document.querySelector('.quantity_amount_chart')

            let yData = [
                {
                    name: '清障数量',
                    data: quantity
                },
                {
                    name: '清障金额',
                    data: amountStat
                },
            ]
            lineBarCharTwo.init(el)
            lineBarCharTwo.setData(xData, yData)
            lineBarCharTwo.show()

        },


        async getEfficiencyStat(parmas) {
            let { data } = await efficiencyStat(parmas)
            this.table.datas2 = data


            var colors = ["#37A2DA", "#ff3a3a"];

            let option = {
                backgroundColor: "#ffffff",
                grid: {
                    top: '20%',
                    left: '2%',
                    right: '2.5%',
                    bottom: '0%',
                    containLabel: true,
                },
                title: {
                    // text: `{a|年度利润图}`,
                    textStyle: {
                        rich: {
                            a: {
                                fontSize: 16,
                                fontWeight: 600,
                            },
                        },
                    },
                    top: '2%',
                    left: '2%',
                },
                legend: {
                    data: ['净利润', '净利润率', '净利润率2'],
                    textStyle: {
                        align: 'right',
                    },
                    right: '2%',
                    top: '2%',
                    icon: 'diamond',
                },
                xAxis: [
                    {
                        type: 'category',
                        axisTick: {
                            alignWithLabel: true
                        },
                        data: ['2016', '2017', '2018', '2019', '2020', '2021']
                    }
                ],
                yAxis: [

                    {
                        type: 'value',
                        position: 'left',
                        max: 5000,
                        axisLabel: {
                            formatter: '{value}'
                        }
                    },
                    {
                        type: 'value',
                        // min: 20,
                        // max: 100,
                        position: 'right',
                        axisLabel: {
                            formatter: '{value} %'
                        }
                    }
                ],
                series: [
                    {
                        name: '净利润',
                        type: 'bar',
                        smooth: true,
                        barMaxWidth: 20,
                        yAxisIndex: 0,
                        data: [414.47, 724.71, 799.84, 958.88, 1601.25, 2278.1]
                    },
                    {
                        name: '净利润率2',
                        type: 'line',
                        smooth: true,
                        symbol: 'circle',
                        symbolSize: 10,
                        yAxisIndex: 1,
                        data: [0, 30.5, 0, 25.4, 33.2, 40.6]
                    },
                    {
                        name: '净利润率',
                        type: 'line',
                        smooth: true,
                        symbol: 'circle',
                        symbolSize: 10,
                        yAxisIndex: 1,
                        data: [27.3, 30.5, 25.6, 25.4, 33.2, 40.6]
                    },

                ]
            };




            let el2 = document.querySelector('.quantity_amount_chart2')

            lineBarChart.init(el2)
            lineBarChart.edit(option)

        },





        // 合并单元格
        handleSpanMethod({ rowIndex, columnIndex, row, column }) {
            if (row.date == '合计') {
                return { rowspan: 2, colspan: 1 };
            }
        },

        // 部门改变
        deptChange(e) {
            if (this.$refs.cascader) {
                this.$refs.cascader.dropDownVisible = false
            }
        },

        // 年份改变
        yearChange() {
            this.month = undefined
        },
        async getData() {
            this.loading = true
            if (this.month) {
                this.formInline.timeType = 'MONTH'
                this.formInline.statDateStr = (this.year || moment(new Date()).format('yyyy')) + '-' + this.month
            } else if (this.year) {
                this.formInline.timeType = 'YEAR'
                this.formInline.statDateStr = this.year
            } else {
                this.formInline.timeType = undefined
                this.formInline.statDateStr = undefined
            }
            let parmas = {
                ...this.formInline
            }

            this.getDateStat(parmas)
            this.getQuantityAndAmountStat(parmas)
            this.getEfficiencyStat(parmas)


            this.loading = false
        },
        reset() { },
    },
};
</script>