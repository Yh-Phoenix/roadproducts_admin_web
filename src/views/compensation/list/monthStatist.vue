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
import {truncateDecimal} from '@/utils/utils.js'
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
            const res = await getmonthTotalStat(param)

            let list = [
    {
        "companyDesc": "大同公司",
        "companyId": 10030,
        "thisClaimCnt": 13,
        "thisHandleCnt": 11,
        "thisUnHandleCnt": 2,
        "thisHandleRate": "84.62",
        "thisTotalAmount": "30.136000",
        "thisReceivedAmount": "25.199000",
        "thisUnReceivedAmount": "4.937000",
        "thisRate": "83.62",
        "sumClaimCnt": 49,
        "sumHandleCnt": 45,
        "sumUnHandleCnt": 4,
        "sumHandleRate": "91.84",
        "sumTotalAmount": "73.196200",
        "sumReceivedAmount": "51.999600",
        "sumUnReceivedAmount": "21.196600",
        "sumRate": "71.04"
    },
    {
        "companyDesc": "朔州公司",
        "companyId": 10031,
        "thisClaimCnt": 15,
        "thisHandleCnt": 15,
        "thisUnHandleCnt": 0,
        "thisHandleRate": "100.00",
        "thisTotalAmount": "11.075400",
        "thisReceivedAmount": "11.075400",
        "thisUnReceivedAmount": "0.000000",
        "thisRate": "100.00",
        "sumClaimCnt": 46,
        "sumHandleCnt": 45,
        "sumUnHandleCnt": 1,
        "sumHandleRate": "97.83",
        "sumTotalAmount": "30.806400",
        "sumReceivedAmount": "29.129400",
        "sumUnReceivedAmount": "1.677000",
        "sumRate": "94.56"
    },
    {
        "companyDesc": "忻州公司",
        "companyId": 10008,
        "thisClaimCnt": 47,
        "thisHandleCnt": 45,
        "thisUnHandleCnt": 2,
        "thisHandleRate": "95.74",
        "thisTotalAmount": "83.660800",
        "thisReceivedAmount": "64.316300",
        "thisUnReceivedAmount": "19.256000",
        "thisRate": "76.88",
        "sumClaimCnt": 133,
        "sumHandleCnt": 128,
        "sumUnHandleCnt": 5,
        "sumHandleRate": "96.24",
        "sumTotalAmount": "131.060500",
        "sumReceivedAmount": "110.826000",
        "sumUnReceivedAmount": "20.146000",
        "sumRate": "84.56"
    },
    {
        "companyDesc": "吕梁北公司",
        "companyId": 10032,
        "thisClaimCnt": 8,
        "thisHandleCnt": 8,
        "thisUnHandleCnt": 0,
        "thisHandleRate": "100.00",
        "thisTotalAmount": "5.659000",
        "thisReceivedAmount": "5.659000",
        "thisUnReceivedAmount": "0.000000",
        "thisRate": "100.00",
        "sumClaimCnt": 24,
        "sumHandleCnt": 24,
        "sumUnHandleCnt": 0,
        "sumHandleRate": "100.00",
        "sumTotalAmount": "22.799000",
        "sumReceivedAmount": "22.799000",
        "sumUnReceivedAmount": "0.000000",
        "sumRate": "100.00"
    },
    {
        "companyDesc": "吕梁南公司",
        "companyId": 10033,
        "thisClaimCnt": 14,
        "thisHandleCnt": 14,
        "thisUnHandleCnt": 0,
        "thisHandleRate": "100.00",
        "thisTotalAmount": "19.630600",
        "thisReceivedAmount": "19.630600",
        "thisUnReceivedAmount": "0.000000",
        "thisRate": "100.00",
        "sumClaimCnt": 38,
        "sumHandleCnt": 38,
        "sumUnHandleCnt": 0,
        "sumHandleRate": "100.00",
        "sumTotalAmount": "34.916600",
        "sumReceivedAmount": "34.916600",
        "sumUnReceivedAmount": "0.000000",
        "sumRate": "100.00"
    },
    {
        "companyDesc": "中部公司",
        "companyId": 10002,
        "thisClaimCnt": 26,
        "thisHandleCnt": 24,
        "thisUnHandleCnt": 2,
        "thisHandleRate": "92.31",
        "thisTotalAmount": "30.113300",
        "thisReceivedAmount": "29.471300",
        "thisUnReceivedAmount": "0.245000",
        "thisRate": "97.87",
        "sumClaimCnt": 74,
        "sumHandleCnt": 70,
        "sumUnHandleCnt": 4,
        "sumHandleRate": "94.59",
        "sumTotalAmount": "84.067200",
        "sumReceivedAmount": "80.435200",
        "sumUnReceivedAmount": "3.235000",
        "sumRate": "95.68"
    },
    {
        "companyDesc": "太旧公司",
        "companyId": 10034,
        "thisClaimCnt": 29,
        "thisHandleCnt": 21,
        "thisUnHandleCnt": 8,
        "thisHandleRate": "72.41",
        "thisTotalAmount": "33.002100",
        "thisReceivedAmount": "29.520100",
        "thisUnReceivedAmount": "3.000000",
        "thisRate": "89.45",
        "sumClaimCnt": 76,
        "sumHandleCnt": 63,
        "sumUnHandleCnt": 13,
        "sumHandleRate": "82.89",
        "sumTotalAmount": "84.157900",
        "sumReceivedAmount": "61.008800",
        "sumUnReceivedAmount": "20.157100",
        "sumRate": "72.49"
    },
    {
        "companyDesc": "临汾北公司",
        "companyId": 10035,
        "thisClaimCnt": 15,
        "thisHandleCnt": 15,
        "thisUnHandleCnt": 0,
        "thisHandleRate": "100.00",
        "thisTotalAmount": "14.216100",
        "thisReceivedAmount": "14.216100",
        "thisUnReceivedAmount": "0.000000",
        "thisRate": "100.00",
        "sumClaimCnt": 35,
        "sumHandleCnt": 35,
        "sumUnHandleCnt": 0,
        "sumHandleRate": "100.00",
        "sumTotalAmount": "25.671100",
        "sumReceivedAmount": "25.671100",
        "sumUnReceivedAmount": "0.000000",
        "sumRate": "100.00"
    },
    {
        "companyDesc": "临汾南公司",
        "companyId": 10036,
        "thisClaimCnt": 12,
        "thisHandleCnt": 11,
        "thisUnHandleCnt": 1,
        "thisHandleRate": "91.67",
        "thisTotalAmount": "17.137900",
        "thisReceivedAmount": "16.324300",
        "thisUnReceivedAmount": "0.813600",
        "thisRate": "95.25",
        "sumClaimCnt": 33,
        "sumHandleCnt": 32,
        "sumUnHandleCnt": 1,
        "sumHandleRate": "96.97",
        "sumTotalAmount": "25.446800",
        "sumReceivedAmount": "24.633200",
        "sumUnReceivedAmount": "0.813600",
        "sumRate": "96.80"
    },
    {
        "companyDesc": "长治公司",
        "companyId": 203,
        "thisClaimCnt": 1,
        "thisHandleCnt": 1,
        "thisUnHandleCnt": 0,
        "thisHandleRate": "100.00",
        "thisTotalAmount": "3.525000",
        "thisReceivedAmount": "3.525000",
        "thisUnReceivedAmount": "0.000000",
        "thisRate": "100.00",
        "sumClaimCnt": 11,
        "sumHandleCnt": 11,
        "sumUnHandleCnt": 0,
        "sumHandleRate": "100.00",
        "sumTotalAmount": "14.122000",
        "sumReceivedAmount": "14.122000",
        "sumUnReceivedAmount": "0.000000",
        "sumRate": "100.00"
    },
    {
        "companyDesc": "晋城公司",
        "companyId": 10038,
        "thisClaimCnt": 15,
        "thisHandleCnt": 15,
        "thisUnHandleCnt": 0,
        "thisHandleRate": "100.00",
        "thisTotalAmount": "11.949900",
        "thisReceivedAmount": "11.949900",
        "thisUnReceivedAmount": "0.000000",
        "thisRate": "100.00",
        "sumClaimCnt": 42,
        "sumHandleCnt": 42,
        "sumUnHandleCnt": 0,
        "sumHandleRate": "100.00",
        "sumTotalAmount": "21.978200",
        "sumReceivedAmount": "21.978200",
        "sumUnReceivedAmount": "0.000000",
        "sumRate": "100.00"
    },
    {
        "companyDesc": "运城公司",
        "companyId": 10040,
        "thisClaimCnt": 35,
        "thisHandleCnt": 33,
        "thisUnHandleCnt": 2,
        "thisHandleRate": "94.29",
        "thisTotalAmount": "32.333300",
        "thisReceivedAmount": "27.832300",
        "thisUnReceivedAmount": "4.501000",
        "thisRate": "86.08",
        "sumClaimCnt": 120,
        "sumHandleCnt": 111,
        "sumUnHandleCnt": 9,
        "sumHandleRate": "92.50",
        "sumTotalAmount": "114.698900",
        "sumReceivedAmount": "96.097900",
        "sumUnReceivedAmount": "9.728000",
        "sumRate": "83.78"
    },
    {
        "companyDesc": "路桥股份榆和公司",
        "companyId": 10191,
        "thisClaimCnt": 4,
        "thisHandleCnt": 4,
        "thisUnHandleCnt": 0,
        "thisHandleRate": "100.00",
        "thisTotalAmount": "4.133000",
        "thisReceivedAmount": "4.133000",
        "thisUnReceivedAmount": "0.000000",
        "thisRate": "100.00",
        "sumClaimCnt": 19,
        "sumHandleCnt": 19,
        "sumUnHandleCnt": 0,
        "sumHandleRate": "100.00",
        "sumTotalAmount": "18.225800",
        "sumReceivedAmount": "18.225800",
        "sumUnReceivedAmount": "0.000000",
        "sumRate": "100.00"
    },
    {
        "companyDesc": "路桥股份平榆公司",
        "companyId": 10216,
        "thisClaimCnt": 2,
        "thisHandleCnt": 2,
        "thisUnHandleCnt": 0,
        "thisHandleRate": "100.00",
        "thisTotalAmount": "1.384500",
        "thisReceivedAmount": "1.384500",
        "thisUnReceivedAmount": "0.000000",
        "thisRate": "100.00",
        "sumClaimCnt": 23,
        "sumHandleCnt": 23,
        "sumUnHandleCnt": 0,
        "sumHandleRate": "100.00",
        "sumTotalAmount": "19.840100",
        "sumReceivedAmount": "19.840100",
        "sumUnReceivedAmount": "0.000000",
        "sumRate": "100.00"
    },
    {
        "companyDesc": "路桥太佳东公司",
        "companyId": 10193,
        "thisClaimCnt": 4,
        "thisHandleCnt": 3,
        "thisUnHandleCnt": 1,
        "thisHandleRate": "75.00",
        "thisTotalAmount": "1.562000",
        "thisReceivedAmount": "1.562000",
        "thisUnReceivedAmount": "0.000000",
        "thisRate": "100.00",
        "sumClaimCnt": 17,
        "sumHandleCnt": 13,
        "sumUnHandleCnt": 4,
        "sumHandleRate": "76.47",
        "sumTotalAmount": "6.845500",
        "sumReceivedAmount": "6.781000",
        "sumUnReceivedAmount": "0.064500",
        "sumRate": "99.06"
    },
    {
        "companyDesc": "路桥运营分公司",
        "companyId": 10202,
        "thisClaimCnt": 1,
        "thisHandleCnt": 1,
        "thisUnHandleCnt": 0,
        "thisHandleRate": "100.00",
        "thisTotalAmount": "1.938600",
        "thisReceivedAmount": "1.938600",
        "thisUnReceivedAmount": "0.000000",
        "thisRate": "100.00",
        "sumClaimCnt": 3,
        "sumHandleCnt": 3,
        "sumUnHandleCnt": 0,
        "sumHandleRate": "100.00",
        "sumTotalAmount": "2.585600",
        "sumReceivedAmount": "2.585600",
        "sumUnReceivedAmount": "0.000000",
        "sumRate": "100.00"
    },
    {
        "companyDesc": "路桥阳蟒公司",
        "companyId": 10200,
        "thisClaimCnt": 1,
        "thisHandleCnt": 1,
        "thisUnHandleCnt": 0,
        "thisHandleRate": "100.00",
        "thisTotalAmount": "2.517200",
        "thisReceivedAmount": "2.517200",
        "thisUnReceivedAmount": "0.000000",
        "thisRate": "100.00",
        "sumClaimCnt": 4,
        "sumHandleCnt": 4,
        "sumUnHandleCnt": 0,
        "sumHandleRate": "100.00",
        "sumTotalAmount": "5.119200",
        "sumReceivedAmount": "5.119200",
        "sumUnReceivedAmount": "0.000000",
        "sumRate": "100.00"
    },
    {
        "companyDesc": "路桥隰吉公司",
        "companyId": 10197,
        "thisClaimCnt": 0,
        "thisHandleCnt": 0,
        "thisUnHandleCnt": 0,
        "thisHandleRate": "0",
        "thisTotalAmount": "0.000000",
        "thisReceivedAmount": "0.000000",
        "thisUnReceivedAmount": "0.000000",
        "thisRate": "0",
        "sumClaimCnt": 2,
        "sumHandleCnt": 2,
        "sumUnHandleCnt": 0,
        "sumHandleRate": "100.00",
        "sumTotalAmount": "4.323800",
        "sumReceivedAmount": "4.323800",
        "sumUnReceivedAmount": "0.000000",
        "sumRate": "100.00"
    },
    {
        "companyDesc": "交投晋焦公司",
        "companyId": 10207,
        "thisClaimCnt": 4,
        "thisHandleCnt": 4,
        "thisUnHandleCnt": 0,
        "thisHandleRate": "100.00",
        "thisTotalAmount": "1.374100",
        "thisReceivedAmount": "1.374100",
        "thisUnReceivedAmount": "0.000000",
        "thisRate": "100.00",
        "sumClaimCnt": 11,
        "sumHandleCnt": 11,
        "sumUnHandleCnt": 0,
        "sumHandleRate": "100.00",
        "sumTotalAmount": "2.437600",
        "sumReceivedAmount": "2.437600",
        "sumUnReceivedAmount": "0.000000",
        "sumRate": "100.00"
    },
    {
        "companyDesc": "交投忻阜公司",
        "companyId": 10209,
        "thisClaimCnt": 2,
        "thisHandleCnt": 2,
        "thisUnHandleCnt": 0,
        "thisHandleRate": "100.00",
        "thisTotalAmount": "1.015500",
        "thisReceivedAmount": "1.015500",
        "thisUnReceivedAmount": "0.000000",
        "thisRate": "100.00",
        "sumClaimCnt": 11,
        "sumHandleCnt": 11,
        "sumUnHandleCnt": 0,
        "sumHandleRate": "100.00",
        "sumTotalAmount": "3.013900",
        "sumReceivedAmount": "3.013900",
        "sumUnReceivedAmount": "0.000000",
        "sumRate": "100.00"
    },
    {
        "companyDesc": "交投长晋公司",
        "companyId": 10205,
        "thisClaimCnt": 15,
        "thisHandleCnt": 7,
        "thisUnHandleCnt": 8,
        "thisHandleRate": "46.67",
        "thisTotalAmount": "8.971000",
        "thisReceivedAmount": "8.469000",
        "thisUnReceivedAmount": "0.502000",
        "thisRate": "94.40",
        "sumClaimCnt": 35,
        "sumHandleCnt": 24,
        "sumUnHandleCnt": 11,
        "sumHandleRate": "68.57",
        "sumTotalAmount": "18.061000",
        "sumReceivedAmount": "13.767000",
        "sumUnReceivedAmount": "2.567500",
        "sumRate": "76.23"
    },
    {
        "companyDesc": "交投高新公司",
        "companyId": 10214,
        "thisClaimCnt": 4,
        "thisHandleCnt": 4,
        "thisUnHandleCnt": 0,
        "thisHandleRate": "100.00",
        "thisTotalAmount": "1.928500",
        "thisReceivedAmount": "1.928500",
        "thisUnReceivedAmount": "0.000000",
        "thisRate": "100.00",
        "sumClaimCnt": 10,
        "sumHandleCnt": 10,
        "sumUnHandleCnt": 0,
        "sumHandleRate": "100.00",
        "sumTotalAmount": "5.413100",
        "sumReceivedAmount": "5.413100",
        "sumUnReceivedAmount": "0.000000",
        "sumRate": "100.00"
    },
    {
        "companyDesc": "交投太长公司",
        "companyId": 10149,
        "thisClaimCnt": 14,
        "thisHandleCnt": 14,
        "thisUnHandleCnt": 0,
        "thisHandleRate": "100.00",
        "thisTotalAmount": "8.579900",
        "thisReceivedAmount": "8.579900",
        "thisUnReceivedAmount": "0.000000",
        "thisRate": "100.00",
        "sumClaimCnt": 38,
        "sumHandleCnt": 37,
        "sumUnHandleCnt": 1,
        "sumHandleRate": "97.37",
        "sumTotalAmount": "24.197900",
        "sumReceivedAmount": "23.680900",
        "sumUnReceivedAmount": "0.000000",
        "sumRate": "97.86"
    },
    {
        "companyDesc": "交投黎霍公司",
        "companyId": 10283,
        "thisClaimCnt": 0,
        "thisHandleCnt": 0,
        "thisUnHandleCnt": 0,
        "thisHandleRate": "0",
        "thisTotalAmount": "0.000000",
        "thisReceivedAmount": "0.000000",
        "thisUnReceivedAmount": "0.000000",
        "thisRate": "0",
        "sumClaimCnt": 2,
        "sumHandleCnt": 2,
        "sumUnHandleCnt": 0,
        "sumHandleRate": "100.00",
        "sumTotalAmount": "1.065000",
        "sumReceivedAmount": "1.065000",
        "sumUnReceivedAmount": "0.000000",
        "sumRate": "100.00"
    },
    {
        "companyDesc": "高速朔神公司",
        "companyId": 10247,
        "thisClaimCnt": 1,
        "thisHandleCnt": 1,
        "thisUnHandleCnt": 0,
        "thisHandleRate": "100.00",
        "thisTotalAmount": "0.113200",
        "thisReceivedAmount": "0.113200",
        "thisUnReceivedAmount": "0.000000",
        "thisRate": "100.00",
        "sumClaimCnt": 1,
        "sumHandleCnt": 1,
        "sumUnHandleCnt": 0,
        "sumHandleRate": "100.00",
        "sumTotalAmount": "0.113200",
        "sumReceivedAmount": "0.113200",
        "sumUnReceivedAmount": "0.000000",
        "sumRate": "100.00"
    },
    {
        "companyDesc": "高速大成公司",
        "companyId": 10189,
        "thisClaimCnt": 0,
        "thisHandleCnt": 0,
        "thisUnHandleCnt": 0,
        "thisHandleRate": "0",
        "thisTotalAmount": "0.000000",
        "thisReceivedAmount": "0.000000",
        "thisUnReceivedAmount": "0.000000",
        "thisRate": "0",
        "sumClaimCnt": 5,
        "sumHandleCnt": 5,
        "sumUnHandleCnt": 0,
        "sumHandleRate": "100.00",
        "sumTotalAmount": "7.876600",
        "sumReceivedAmount": "7.876600",
        "sumUnReceivedAmount": "0.000000",
        "sumRate": "100.00"
    },
    {
        "companyDesc": "高速吕环公司",
        "companyId": 10248,
        "thisClaimCnt": 2,
        "thisHandleCnt": 1,
        "thisUnHandleCnt": 1,
        "thisHandleRate": "50.00",
        "thisTotalAmount": "8.500500",
        "thisReceivedAmount": "1.232000",
        "thisUnReceivedAmount": "7.268500",
        "thisRate": "14.49",
        "sumClaimCnt": 7,
        "sumHandleCnt": 6,
        "sumUnHandleCnt": 1,
        "sumHandleRate": "85.71",
        "sumTotalAmount": "11.851500",
        "sumReceivedAmount": "4.583000",
        "sumUnReceivedAmount": "7.268500",
        "sumRate": "38.67"
    }
]

res.data.list = list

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
                obj.thisClaimCnt += Number(item.thisClaimCnt)
                obj.thisHandleCnt += Number(item.thisHandleCnt)
                obj.thisUnHandleCnt += Number(item.thisUnHandleCnt)
                // obj.thisHandleRate += Number(item.thisHandleRate)
                obj.thisTotalAmount += Number(item.thisTotalAmount)
                obj.thisReceivedAmount += Number(item.thisReceivedAmount)
                obj.thisUnReceivedAmount += Number(item.thisUnReceivedAmount)
                obj.sumClaimCnt += Number(item.sumClaimCnt)
                obj.sumHandleCnt += Number(item.sumHandleCnt)
                obj.sumUnHandleCnt += Number(item.sumUnHandleCnt)
                // obj.sumHandleRate += Number(item.sumHandleRate)
                obj.sumTotalAmount += Number(item.sumTotalAmount)
                obj.sumReceivedAmount += Number(item.sumReceivedAmount)
                obj.sumUnReceivedAmount += Number(item.sumUnReceivedAmount)
                // obj.sumRate += Number(item.sumRate)

            })


            // 总计 当月路赔情况 办结率
            obj.thisHandleRate = (obj.thisClaimCnt ? (obj.thisHandleCnt / obj.thisClaimCnt) * 100 : 0).toFixed(2)
            // 总计 截止至当月累计情况 办结率
            obj.sumHandleRate = (obj.sumClaimCnt ? (obj.sumUnHandleCnt / obj.sumClaimCnt) * 100 : 0).toFixed(2)
            // 总计 截止至当月累计情况 赔付率
            obj.sumRate = (obj.sumTotalAmount ? (obj.sumReceivedAmount / obj.sumTotalAmount) * 100 : 0).toFixed(2)

          
            // 不需要保留后6位小数点的
            let arr = ['thisClaimCnt',
                'thisHandleCnt',
                'thisUnHandleCnt',
                'sumClaimCnt',
                'sumHandleCnt',
                'sumUnHandleCnt',
                'companyDesc','thisHandleRate', 'sumHandleRate','sumRate']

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