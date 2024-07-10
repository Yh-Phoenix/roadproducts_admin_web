<!-- 月统计表 -->
<template>
    <div class="container">
        <el-button @click="$router.go(-1)">返回</el-button>
        <h1 style="text-align: center;">集团辖区高速公路路产赔偿情况统计表</h1>
        <div style="margin: 10px 0;font-size: 14px;font-weight: 700;">单位名称: &nbsp;{{ CompanyName }}</div>
        <el-form :inline="true" :model="formInline" class="demo-form-inline">
            <!-- <el-form-item label="单位名称" prop="companyDesc">
                <el-select v-if="formInline.companyId!=0" v-model="formInline.companyId" placeholder="请选择单位名称" disabled>
                    <el-option v-for="item in deplist" :key="item.deptId" :label="item.deptName" :value="item.deptId">
                    </el-option>
                </el-select>
                <el-input v-else  v-model="CompanyName" disabled></el-input>
            </el-form-item> -->
            <el-form-item label="年份" prop="companyDesc">
                <el-date-picker v-model="year" type="year" value-format="yyyy" placeholder="请选择" @change="yearChange">
                </el-date-picker>
            </el-form-item>
            <el-form-item label="月份" prop="companyDesc">
                <el-date-picker :clearable="false" :editable="false" v-model="month" type="month" value-format="yyyy-MM"
                    placeholder="请选择" :picker-options="pickerOptions">
                </el-date-picker>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" @click="getData">查询</el-button>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" @click="exportData">导出</el-button>
            </el-form-item>
        </el-form>
        <!-- 表格数据 -->
        <div style="width: 100%;">
            <vxe-grid highlight-hover-row border stripe :auto-resize="true" max-height="600" :loading="table.loading"
                :columns="columns" :data="table.datas" :row-class-name="rowClassName">
            </vxe-grid>

            <!-- <el-table :data="table.datas" style="width: 100%;">
                <el-table-column prop="companyName" label="单位名称" align="center">
                </el-table-column>

                <el-table-column label="调度任务数" align="center" label-class-name="no_border">
                    <el-table-column prop="companyName" label="" align="center" >
                    </el-table-column>
                    <el-table-column prop="companyName" label="其中故障调度任务数" align="center" label-class-name="top_border">
                    </el-table-column>
                    <el-table-column prop="companyName" label="其中事故调度任务数" align="center" label-class-name="top_border">
                    </el-table-column>
                </el-table-column>

                <el-table-column label="总体清障救援任务数/10分钟出发率/40分钟到达率/平均作业时间" align="center" label-class-name="no_border">
                    <el-table-column prop="companyName" label="" align="center">
                    </el-table-column>
                    <el-table-column label="其中故障服务情况" align="center" label-class-name="top_border">
                        <el-table-column label="任务数/完成率" align="center" label-class-name="no_border">
                            <el-table-column prop="" label="" align="center">
                            </el-table-column>
                            <el-table-column prop="companyName" label="已完成/未完成任务数" align="center" label-class-name="top_border">
                            </el-table-column>
                        </el-table-column>
                        <el-table-column prop="companyName" label="10分钟出发率" align="center">
                        </el-table-column>
                        <el-table-column prop="companyName" label="40分钟到达率" align="center">
                        </el-table-column>
                        <el-table-column prop="companyName" label="平均清障救援时长（分钟）" align="center">
                        </el-table-column>
                    </el-table-column>
                    <el-table-column label="其中事故处置情况" align="center" label-class-name="top_border">
                        <el-table-column label="任务数/完成率" align="center" label-class-name="no_border">
                            <el-table-column prop="" label="" align="center">
                            </el-table-column>
                            <el-table-column prop="companyName" label="已完成/未完成任务数" align="center" label-class-name="top_border">
                            </el-table-column>
                        </el-table-column>
                        <el-table-column prop="companyName" label="10分钟出发率" align="center">
                        </el-table-column>
                        <el-table-column prop="companyName" label="40分钟到达率" align="center">
                        </el-table-column>
                        <el-table-column prop="companyName" label="平均清障救援时长（分钟）" align="center">
                        </el-table-column>
                    </el-table-column>
                </el-table-column>

            </el-table> -->

        </div>
        <!-- 下面的文字叙述 -->
        <div style="width:100%">
            <p v-for="(item, index) in docNarrative" :key="index + new Date()"
                style="font-size: 14px; font-weight: 700;">{{
            item }}</p>
        </div>
    </div>
</template>
<script>
import { monthTotalStat } from "@/api/clearanceRescue/anaysis.js";
import { getDeptListByUser } from '@/api/common.js'
import moment from "moment";
export default {
    data() {
        let that = this
        return {
            // 文字叙述
            docNarrative: null,
            // 单位名称
            CompanyName: '',
            // 部门列表
            deplist: [],
            formInline: {
                companyId: null,
                "isReport": true,
                timeType: null,
                statDateStr: null
            },
            year: moment(new Date().getTime() - (30 * 24 * 60 * 60 * 1000)).format('yyyy'),
            month: moment(new Date().getTime() - (30 * 24 * 60 * 60 * 1000)).format('yyyy-MM'),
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
            },
            columns: [
                { field: "companyName", title: "单位名称", align: "center" },
                {
                    title: "当月清障情况",
                    align: "center",
                    children: [
                        { field: "thisTotalCount", title: "清障数量", align: "center" },
                        { field: "thisTotalAmount", title: "清障救援金额", align: "center" },
                        { field: "thisWithin10MinutesSetOut", title: "10分钟出发率", align: "center" },
                        { field: "thisWithin40MinutesReach", title: "40分钟到达率", align: "center" },
                        { field: "thisAvgWorkTime", title: "平均作业时间", align: "center" },
                    ],
                },
                {
                    title: "截至至当月累计清障情况",
                    align: "center",
                    children: [
                        { field: "sumTotalCount", title: "清障数量", align: "center" },
                        { field: "sumTotalAmount", title: "清障救援金额", align: "center" },
                        { field: "sumWithin10MinutesSetOut", title: "10分钟出发率", align: "center" },
                        { field: "sumWithin40MinutesReach", title: "40分钟到达率", align: "center" },
                        { field: "sumAvgWorkTime", title: "平均作业时间", align: "center" },
                    ],
                },


            ],
            // 限制月份选择器
            pickerOptions: {
                disabledDate(time) {
                    if (that.year) {
                        const currentYear = new Date(that.year).getFullYear();
                        const selectedYear = time.getFullYear();
                        return selectedYear !== currentYear; // 只能选择当前年份的月份
                    }
                }
            },
        }
    },
    mounted() {
        getDeptListByUser().then(res => {
            this.deplist = res.data
        })
        const { companyId, date, companyName, companyFullName = '' } = this.$route.query
        this.formInline.companyId = Number(companyId)
        this.year = date.split('-')[0]
        this.month = date
        this.CompanyName = companyFullName || companyName
        this.getData()
    },
    methods: {
        // 行样式
        rowClassName({ row }) {
            if (row.companyDesc == '[合计]') {
                return 'row-green'; // 返回样式类名
            } else {
                return ''
            }
        },
        async getData() {
            this.table.loading = true
            if (this.month) {
                this.formInline.timeType = 'MONTH'
                this.formInline.statDateStr = this.month
            } else if (this.year) {
                this.formInline.timeType = 'YEAR'
                this.formInline.statDateStr = this.year
            } else {
                this.formInline.timeType = null
                this.formInline.statDateStr = null
            }
            const param = { ...this.formInline }
            const res = await monthTotalStat(param)
            // let obj = {
            //     companyDesc: '[合计]',
            //     thisClaimCnt: 0,
            //     thisHandleCnt: 0,
            //     thisUnHandleCnt: 0,
            //     thisHandleRate: 0,
            //     thisTotalAmount: 0,
            //     thisReceivedAmount: 0,
            //     thisUnReceivedAmount: 0,
            //     sumClaimCnt: 0,
            //     sumHandleCnt: 0,
            //     sumUnHandleCnt: 0,
            //     sumHandleRate: 0,
            //     sumTotalAmount: 0,
            //     sumReceivedAmount: 0,
            //     sumUnReceivedAmount: 0,
            //     sumRate: 0
            // }
            // res.data.map((item) => {
            //     obj.thisClaimCnt += Number(item.thisClaimCnt)
            //     obj.thisHandleCnt += Number(item.thisHandleCnt)
            //     obj.thisUnHandleCnt += Number(item.thisUnHandleCnt)
            //     // obj.thisHandleRate += Number(item.thisHandleRate)
            //     obj.thisTotalAmount += Number(item.thisTotalAmount)
            //     obj.thisReceivedAmount += Number(item.thisReceivedAmount)
            //     obj.thisUnReceivedAmount += Number(item.thisUnReceivedAmount)
            //     obj.sumClaimCnt += Number(item.sumClaimCnt)
            //     obj.sumHandleCnt += Number(item.sumHandleCnt)
            //     obj.sumUnHandleCnt += Number(item.sumUnHandleCnt)
            //     // obj.sumHandleRate += Number(item.sumHandleRate)
            //     obj.sumTotalAmount += Number(item.sumTotalAmount)
            //     obj.sumReceivedAmount += Number(item.sumReceivedAmount)
            //     obj.sumUnReceivedAmount += Number(item.sumUnReceivedAmount)
            //     // obj.sumRate += Number(item.sumRate)

            // })


            // let arr = ['thisClaimCnt',
            //     'thisHandleCnt',
            //     'thisUnHandleCnt',
            //     'sumClaimCnt',
            //     'sumHandleCnt',
            //     'sumUnHandleCnt',
            //     'companyDesc']

            // for (const key in obj) {
            //     if (arr.indexOf(key) == -1) {
            //         obj[key] = obj[key].toFixed(2)

            //     }
            // }

            // res.data.push(obj)
            this.table.datas = res.data
            // this.docNarrative = res.data.content.split('\n')
            this.table.loading = false
        },
        // 年份改变
        yearChange() {
            this.month = null
        },
        // 导出数据
        exportData() {
            this.download('/statistics/qz/monthTotalStatExport', {
                ...this.formInline
            }, `清障救援情况统计表.xlsx`)
        }
    }
}
</script>
<style scoped lang="scss">

::v-deep .el-table--border th.el-table__cell.no_border {
    border-bottom: none !important;
}
::v-deep .el-table--border th.el-table__cell.top_border {
    border-top: 1px solid #dfe6ec !important;
}


.container {
    padding: 20px;
}

::v-deep .row-green {
    //   background-color: #187;
    color: red;
}
</style>