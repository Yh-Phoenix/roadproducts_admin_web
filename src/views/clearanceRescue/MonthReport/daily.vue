<template>
    <div class="daily">
        <div class="parmas">
            <p>单位名称：运城公司</p>
            <el-form ref="formInline" :inline="true" :model="formInline" class="demo-form-inline">
                <el-form-item label="年份" prop="">
                    <el-date-picker v-model="year" type="year" value-format="yyyy" placeholder="请选择"
                        @change="yearChange">
                    </el-date-picker>
                </el-form-item>
                <el-form-item label="月份" prop="">
                    <el-select v-model="month" placeholder="请选择月份" clearable>
                        <el-option v-for="item in newMouthList" :key="item.id" :label="item.month" :value="item.id">
                        </el-option>
                    </el-select>
                </el-form-item>

                <el-form-item label="清障单位" prop="deptId">
                    <el-cascader clearable @change="deptChange" v-model="formInline.deptId" placeholder="请选择"
                        popper-class="cascader" ref="cascader" :options="DWList"
                        :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                        expand-trigger="hover"></el-cascader>
                </el-form-item>

                <el-form-item>
                    <el-button type="primary" @click="getData">查询</el-button>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="reset('formInline')">重置</el-button>
                </el-form-item>

                <el-form-item style="float: right;">
                    <el-button type="primary" @click="handDateStatExport">导出</el-button>
                </el-form-item>

            </el-form>
        </div>

        <vxe-grid :loading="table.loading" :span-method="handleSpanMethod" stripe border resizable auto-resize
            max-height="730" :columns="columns" :data="table.datas">

        </vxe-grid>

        <div style="margin-top: 25px;justify-content: space-between;display: flex; justify-content: space-between;">
            <div class="quantity_amount_chart"
                style="width: 49.5%; height: 300px;border: 1px rgba(0,0,0,.1) solid;padding: 20px;">
            </div>
            <div class="quantity_amount_chart2"
                style="width: 49.5%;height: 300px;border: 1px rgba(0,0,0,.1) solid;padding: 20px;">
            </div>
        </div>


        <el-row style="margin: 20px 0;">
            时间：
            <el-date-picker value-format="yyyy-MM-dd" :picker-options="pickerOptions" style="width: 150px;"
                v-model="beginTime" type="date" placeholder="开始日期">
            </el-date-picker>
            <span style="margin: 0 8px;">至</span>
            <el-date-picker value-format="yyyy-MM-dd" :picker-options="pickerOptions" style="width: 150px;"
                v-model="endTime" type="date" placeholder="结束日期">
            </el-date-picker>

            <div style="float: right;">
                <el-button type="primary" @click="dateStatListExport">导出</el-button>
            </div>

        </el-row>

        <vxe-grid :pager-config="table2.page" @page-change="handlePageChange2" @sort-change="handleSortChange"
            :loading="table2.loading" stripe border resizable auto-resize max-height="730" :columns="columns2"
            :data="table.datas2">
            <template #clearanceTypeDesc="{ row }">
                <div class="qzlx_type" :class="'qzlx_type' + row.clearanceType">
                    {{ row.clearanceTypeDesc }}</div>
            </template>





            <template #departureTime="{ row }">
                <span :style="{ color: row.departureTime > 10 ? '#f00f0f' : '' }">{{ row.departureTime }}</span>
            </template>

            <template #arrivalTime="{ row }">
                <span :style="{ color: row.arrivalTime > 40 ? '#f00f0f' : '' }">{{ row.arrivalTime }}</span>

            </template>

            <template #reviewTime="{ row }">
                <span :style="{ color: row.reviewTime > 24 ? '#f00f0f' : '' }">{{ row.reviewTime }}</span>

            </template>

            <template #option="{ row }">
                <el-button type="text" @click="handleDetail(row)">详情</el-button>
            </template>

        </vxe-grid>


    </div>
</template>

<script>
import { getDepartmentTree } from '@/api/common.js'
import {
    dateStat,
    quantityAndAmountStat,
    efficiencyStat,
    dateStatList,
} from '@/api/clearanceRescue/anaysis.js'

import moment from 'moment'
import lineBarCharTwo from '../../echartsComponents/lineBarCharTwo'
import lineBarChart from '../../echartsComponents/lineBarChart'

export default {
    data() {
        return {
            // 清障类型列表
            typeList: [
                {
                    label: '事故',
                    id: 1
                },
                {
                    label: '故障',
                    id: 2
                },
                {
                    label: '其他',
                    id: 3
                },

            ],
            pickerOptions: {
                disabledDate: (time) => {

                    // 返回 true 表示禁用该日期，false 表示可选
                    return (this.month && Number(this.month) != time.getMonth() + 1) || time.getFullYear() != this.year; // 根据上面选择的年份月份限制可选
                }
            },
            // 创建时间-开始
            beginTime: undefined,
            // 创建时间-结束
            endTime: undefined,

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

            table2: {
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
                    title: '年份',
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
            ],
            columns2: [
                { type: 'seq', width: 50, title: "序号", align: "center", fixed: "left", },
                {
                    title: "清障单位",
                    field: "deptName",
                    align: "center",
                    fixed: "left",
                    width: 220,
                    sortable: true
                },
                {
                    title: "工单创建时间",
                    field: "createTime",
                    align: "center",
                    width: 150,
                    sortable: true
                },
                {
                    title: "清障类型",
                    slots: { default: 'clearanceTypeDesc' },
                    align: "center",
                    width: 120,
                    sortable: true
                },

                {
                    title: "清障位置",
                    field: "roadName",
                    align: "center",
                    width: 200,
                },
                {
                    title: "清障人员",
                    field: "clearancePerson",
                    align: "center",
                    width: 180,
                },
                {
                    title: "清障车信息",
                    field: "clearanceVehicle",
                    // slots: { default: 'wreckerNumber' },
                    align: "center",
                    width: 160,
                },


                {
                    title: "被清理车辆",
                    // slots: { default: "rescuedWreckerNumber" },
                    field: "resourceVehicleType",
                    align: "center",
                    width: 120,
                },


                {
                    title: "出车时间(分钟)",
                    // field: "departureTime",
                    slots: { default: "departureTime" },
                    align: "center",
                    width: 150,
                    sortable: true
                },

                {
                    title: "到达时间(分钟)",
                    // field: "arrivalTime",
                    slots: { default: "arrivalTime" },
                    align: "center",
                    width: 150,
                    sortable: true
                },

                {
                    title: "是否空驶",
                    field: "isEmptyDriving",
                    align: "center",
                    width: 100,
                    sortable: true
                },
                {
                    title: "作业时间(分钟)",
                    field: "operationTime",
                    align: "center",
                    width: 100,
                    sortable: true
                },

                {
                    title: "审核时间(小时)",
                    // field: "reviewTime",
                    slots: { default: "reviewTime" },
                    align: "center",
                    width: 100,
                    sortable: true
                },

                {
                    title: "拖行/超出里程(km)",
                    field: "exceededMileage",
                    align: "center",
                    width: 100,
                },

                {
                    title: "清障费用(元)",
                    field: "clearanceCost",
                    align: "center",
                    width: 90,
                    sortable: true
                },


                {
                    title: "操作",
                    slots: { default: "option" },
                    align: "center",
                    fixed: "right",
                    width: 200
                },
            ],
            // 新的月份
            newMouthList: []

        };
    },

    mounted() {

        // 获取部门列表 先写死大同公司
        getDepartmentTree({ ancestors: 10040, isFilter: true }).then(res1 => {
            this.DWList = res1.data;
        })

        this.getData()
        this.getPastMonths(this.year)
    },

    methods: {
        // 获取月份方法
        getPastMonths(year) {
            let currentDate = new Date();
            let currentYear = currentDate.getFullYear();
            if (year > currentYear) {
                this.newMouthList = []
            } else if (year == currentYear) {
                let currentMonth = currentDate.getMonth()
                this.newMouthList = this.monthList.slice(0,currentMonth)
            } else {
                this.newMouthList = this.monthList
            }
        },

        handlePageChange2({ currentPage, pageSize }) {
            this.table2.page.currentPage = currentPage;
            this.table2.page.pageSize = pageSize;
            this.getQueryList();
        },

        handlePageChange({ currentPage, pageSize }) {
            this.table.page.currentPage = currentPage;
            this.table.page.pageSize = pageSize;
            this.getDateStat();
        },

        handleSortChange(sortInfo) {
            const { field, order } = sortInfo;
            // 调用接口，传递排序条件 field 和 order
            // 示例：假设接口地址为 '/api/getData'，使用 axios 进行请求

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
                ...this.formInline,
                companyId: 10040,
                orderByColumn: field,
                isAsc: order,
            }

            this.getQueryList(parmas)

        },

        handDateStatExport() {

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
                ...this.formInline,
                companyId: 10040
            }

            this.download('/statistics/qz/dateStatExport', {
                ...parmas
            }, `日期统计信息.xlsx`)

        },

        dateStatListExport() {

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
                ...this.formInline,
                companyId: 10040
            }

            if (this.beginTime || this.endTime) {
                parmas.timeType = 'CUSTOM'
            }

            this.download('/statistics/qz/dateStatListExport', {
                ...parmas, endTime: this.endTime && this.endTime + ' 00:00:00', beginTime: this.beginTime && this.beginTime + ' 00:00:00'
            }, `清障救援信息.xlsx`)

        },


        // 跳详情
        handleDetail(data) {
            this.$router.push({
                path: '/clearanceRescue/clearanceDetails',
                query: {
                    id: data.id,
                }
            })
        },

        // 日期统计表格
        async getDateStat(parmas2) {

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
                ...this.formInline,
                companyId: 10040,
                pageNum: this.table.page.currentPage,
                pageSize: this.table.page.pageSize,
            }


            let { data } = await dateStat(parmas2 || parmas)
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


        // 金额统计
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


        // 效率统计
        async getEfficiencyStat(parmas) {
            let { data } = await efficiencyStat(parmas)
            let xData = []
            let avgWorkTime = []
            let within10MinutesSetOut = []
            let within40MinutesReach = []
            data.map(t => {
                xData.push(t.date)
                avgWorkTime.push(t.avgWorkTime)
                within10MinutesSetOut.push(t.within10MinutesSetOut.replace(/%/, ""))
                within40MinutesReach.push(t.within40MinutesReach.replace(/%/, ""))
            })




            var colors = ["#37A2DA", "#ff3a3a"];

            let option = {
                title: {
                    text: '清障救援效率统计', // 主标题文本
                    left: 'left', // 标题水平居中
                    textStyle: {
                        fontSize: 18, // 主标题文本样式
                        color: '#333' // 主标题文本颜色
                    },
                },
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                        type: 'line',
                    },

                    // formatter: '{a}: {c}',
                    textStyle: {
                        color: '#fafafa',
                    },
                    borderColor: 'transparent',
                    backgroundColor: 'rgba(0, 0, 0, 0.5)',
                    extraCssText: 'backdrop-filter: blur(6px);',
                },
                backgroundColor: "#ffffff",
                grid: {
                    top: '20%',
                    left: '2%',
                    right: '2.5%',
                    bottom: '0%',
                    containLabel: true,
                },
                legend: {
                    data: ['平均作业时间', '10分钟出发率', '40分钟到达率'],
                    textStyle: {
                        align: 'right',
                    },
                    right: 'center',
                    left: 'center',
                    top: '2%',
                    icon: 'diamond',
                },
                xAxis: [
                    {
                        type: 'category',
                        axisTick: {
                            alignWithLabel: true
                        },
                        data: xData
                    }
                ],
                yAxis: [

                    {
                        name: '分钟',
                        type: 'value',
                        position: 'left',
                        minInterval: 1,

                    },
                    {
                        name: '%',
                        type: 'value',
                        // min: 20,
                        // max: 100,
                        position: 'right',
                        minInterval: 1,

                    }
                ],
                series: [
                    {
                        name: '平均作业时间',
                        type: 'bar',
                        smooth: true,
                        barMaxWidth: 20,
                        yAxisIndex: 0,
                        data: avgWorkTime
                    },
                    {
                        name: '10分钟出发率',
                        type: 'line',
                        smooth: true,
                        symbol: 'circle',
                        symbolSize: 10,
                        yAxisIndex: 1,
                        data: within10MinutesSetOut
                    },
                    {
                        name: '40分钟到达率',
                        type: 'line',
                        smooth: true,
                        symbol: 'circle',
                        symbolSize: 10,
                        yAxisIndex: 1,
                        data: within40MinutesReach
                    },

                ]
            };




            let el2 = document.querySelector('.quantity_amount_chart2')

            lineBarChart.init(el2)
            lineBarChart.edit(option)

        },

        // 救援信息列表
        async getQueryList(parmas = {}) {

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


            let parmas2 = {
                ...parmas,
                ...this.formInline,
                companyId: 10040,
                pageNum: this.table2.page.currentPage,
                pageSize: this.table2.page.pageSize,
            }

            if (this.beginTime || this.endTime) {
                parmas2.timeType = 'CUSTOM'
            }
            let res = await dateStatList({ ...parmas2, endTime: this.endTime && this.endTime + ' 00:00:00', beginTime: this.beginTime && this.beginTime + ' 00:00:00' })

            res.rows.map(t => {
                if (t.clearanceType) {
                    t.clearanceTypeDesc = t.clearanceType
                    t.clearanceType = this.typeList.find(item => item.label == t.clearanceType).id
                }

            })

            this.table.datas2 = res.rows
            this.table2.page.total = res.total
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
            this.getPastMonths(this.year)
        },
        async getData() {
            this.table.loading = true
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
                ...this.formInline,
                companyId: 10040,

            }

            this.columns = [
                {
                    title: this.month ? '月份' : '年份',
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

            this.getDateStat(parmas)
            this.getQuantityAndAmountStat(parmas)
            this.getEfficiencyStat(parmas)
            this.getQueryList(parmas)


            this.table.loading = false

        },
        reset(formName) {
            this.$refs[formName].resetFields();
            this.year = moment(new Date()).format('yyyy')
            this.month = undefined
            this.beginTime = undefined
            this.endTime = undefined
        },
    },
};
</script>


<style lang="scss" scoped>
.daily {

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

}
</style>