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
import { getRoadClaimInfo, getmonthTotalStat } from "@/api/compensation/anaysis.js";
import { getDeptListByUser } from '@/api/common.js'
import moment from "moment";
import { truncateDecimal } from '@/utils/utils.js'
import Big from 'big.js'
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
                { field: "companyDesc", title: "单位名称", align: "center" },
                {
                    title: "当月路赔情况(万元)",
                    align: "center",
                    children: [
                        { field: "thisClaimCnt", title: "事件总数", align: "center" },
                        { field: "thisHandleCnt", title: "已办结数", align: "center" },
                        { field: "thisUnHandleCnt", title: "未办结数", align: "center" },
                        { field: "thisHandleRate", title: "办结率", align: "center" },
                        { field: "thisTotalAmount", title: "应收金额", align: "center" },
                        { field: "thisReceivedAmount", title: "实收金额", align: "center" },
                        {
                            field: "thisUnReceivedAmount",
                            title: "未收金额",
                            align: "center",
                        },
                    ],
                },
                {
                    title: "截止至当月累计情况(万元)",
                    align: "center",
                    children: [
                        { field: "sumClaimCnt", title: "事件总数", align: "center" },
                        { field: "sumHandleCnt", title: "已办结数", align: "center" },
                        { field: "sumUnHandleCnt", title: "未办结数", align: "center" },
                        { field: "sumHandleRate", title: "办结率", align: "center" },
                        { field: "sumTotalAmount", title: "应收金额", align: "center" },
                        { field: "sumReceivedAmount", title: "实收金额", align: "center" },
                        {
                            field: "sumUnReceivedAmount",
                            title: "未收金额",
                            align: "center",
                        },
                        { field: "sumRate", title: "赔付率", align: "center" },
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
        const { companyId, date, companyName, companyFullName = '', companyType = undefined } = this.$route.query
        if (companyType == 1) {
            this.formInline.companyId = Number(companyId)
            this.formInline.ancestors = undefined
        } else if (companyType == 0) {
            this.formInline.companyId = undefined
            this.formInline.ancestors = Number(companyId)
        }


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
            const res = await getmonthTotalStat(param)





            let obj = {
                companyDesc: '[合计]',
                thisClaimCnt: 0,
                thisHandleCnt: 0,
                thisUnHandleCnt: 0,
                thisHandleRate: 0,
                thisTotalAmount: 0,
                thisReceivedAmount: 0,
                thisUnReceivedAmount: 0,
                sumClaimCnt: 0,
                sumHandleCnt: 0,
                sumUnHandleCnt: 0,
                sumHandleRate: 0,
                sumTotalAmount: 0,
                sumReceivedAmount: 0,
                sumUnReceivedAmount: 0,
                sumRate: 0
            }
            res.data.list.map((item) => {
                obj.thisClaimCnt = Number(new Big(obj.thisClaimCnt).plus(item.thisClaimCnt || 0))
                obj.thisHandleCnt = Number(new Big(obj.thisHandleCnt).plus(item.thisHandleCnt || 0))
                obj.thisUnHandleCnt = Number(new Big(obj.thisUnHandleCnt).plus(item.thisUnHandleCnt || 0))
                // obj.thisHandleRate = Number(new Big(obj.thisHandleRate).plus(item.thisHandleRate || 0))
                obj.thisTotalAmount = Number(new Big(obj.thisTotalAmount).plus(item.thisTotalAmount || 0))
                obj.thisReceivedAmount = Number(new Big(obj.thisReceivedAmount).plus(item.thisReceivedAmount || 0))
                obj.thisUnReceivedAmount = Number(new Big(obj.thisUnReceivedAmount).plus(item.thisUnReceivedAmount || 0))
                obj.sumClaimCnt = Number(new Big(obj.sumClaimCnt).plus(item.sumClaimCnt || 0))
                obj.sumHandleCnt = Number(new Big(obj.sumHandleCnt).plus(item.sumHandleCnt || 0))
                obj.sumUnHandleCnt = Number(new Big(obj.sumUnHandleCnt).plus(item.sumUnHandleCnt || 0))
                // obj.sumHandleRate = Number(new Big(obj.sumHandleRate).plus(item.sumHandleRate || 0))
                obj.sumTotalAmount = Number(new Big(obj.sumTotalAmount).plus(item.sumTotalAmount || 0))
                obj.sumReceivedAmount = Number(new Big(obj.sumReceivedAmount).plus(item.sumReceivedAmount || 0))
                obj.sumUnReceivedAmount = Number(new Big(obj.sumUnReceivedAmount).plus(item.sumUnReceivedAmount || 0))
                // obj.sumRate = Number(new Big(obj.sumRate).plus(item.sumRate || 0))

            })


            // 总计 当月路赔情况 办结率
            obj.thisHandleRate = (obj.thisClaimCnt ? (obj.thisHandleCnt / obj.thisClaimCnt) * 100 : 0).toFixed(2)
            // 总计 截止至当月累计情况 办结率
            obj.sumHandleRate = (obj.sumClaimCnt ? (obj.sumHandleCnt / obj.sumClaimCnt) * 100 : 0).toFixed(2)
            // 总计 截止至当月累计情况 赔付率
            obj.sumRate = (obj.sumTotalAmount ? (obj.sumReceivedAmount / obj.sumTotalAmount) * 100 : 0).toFixed(2)


            // 不需要保留后6位小数点的
            let arr = ['thisClaimCnt',
                'thisHandleCnt',
                'thisUnHandleCnt',
                'sumClaimCnt',
                'sumHandleCnt',
                'sumUnHandleCnt',
                'companyDesc', 'thisHandleRate', 'sumHandleRate', 'sumRate']

            for (const key in obj) {
                if (arr.indexOf(key) == -1) {
                    // console.log(obj[key]);
                    obj[key] = truncateDecimal(obj[key])

                }
            }

            res.data.list.push(obj)
            this.table.datas = res.data.list

            this.docNarrative = res.data.content.split('\n')
            this.table.loading = false
        },
        // 年份改变
        yearChange() {
            this.month = null
        },
        // 导出数据
        exportData() {
            this.download('/statistics/lp/monthTotalStatExport', {
                ...this.formInline
            }, `路产赔偿情况统计表.xlsx`)
        }
    }
}
</script>
<style scoped lang="scss">
.container {
    padding: 20px;
}

::v-deep .row-green {
    //   background-color: #187;
    color: red;
}
</style>