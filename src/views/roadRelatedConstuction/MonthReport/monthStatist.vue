<!-- 月统计表 -->
<template>
    <div class="container">
        <el-button @click="$router.go(-1)">返回</el-button>
        <h1 style="text-align: center;">集团辖区高速公路涉路施工月情况统计表</h1>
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
                <el-date-picker :clearable="false"  :editable="false"   v-model="month" type="month" value-format="yyyy-MM" placeholder="请选择"
                    :picker-options="pickerOptions">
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
            <p v-for="(item, index) in docNarrative" :key="index + new Date()" style="font-size: 14px; font-weight: 700;">{{
                item }}</p>
        </div>
    </div>
</template>
<script>
import { monthTotalStat } from "@/api/roadRelatedConstuction/anaysis.js";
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
            // columns: [
            //     { field: "companyName", title: "公司名称", align: "center" },
            //     { field: "projectName", title: "项目名称", align: "center" },
            //     { field: "type", title: "项目类型", align: "center" },
            //     { field: "shb", title: "涉路施工初步审核表", align: "center" },
            //     { field: "sgfa", title: "施工方案", align: "center" },
            //     { field: "yjya", title: "应急预案", align: "center" },
            //     { field: "apbg", title: "安评报告", align: "center" },
            //     { field: "pbcxy", title: "赔补偿协议", align: "center" },
            //     { field: "zxyj", title: "专家咨询意见", align: "center" },
            //     { field: "servicesAmount", title: "涉路施工协调服务费(万元)", align: "center" },
            //     { field: "compAmount", title: "路产赔补偿费(万元)", align: "center" },
            //     { field: "occupyCompAmount", title: "公路资源站(利)用补偿费(万元)", align: "center" },
            //     { field: "lossCompAmount", title: "通行费损失补偿(万元)", align: "center" },
            //     { field: "createTime", title: "办理时间", align: "center" },
            //     { field: "license", title: "行政许可决定书", align: "center" },
            // ],

            columns: [
                { field: "companyName", title: "公司名称", align: "center" },
                { field: "totalCount", title: "项目总数", align: "center" },
                { field: "completedCount", title: "已办理项目", align: "center" },
                { field: "inProcessCount", title: "办理中项目", align: "center" },
                {
                    title: "当月涉路施工情况",
                    align: "center",
                    children: [
                        { field: "serviceAmount", title: "涉路施工协调服务费(万元)", align: "center" },
                        { field: "claimAmount", title: "路产赔补偿费(万元)", align: "center" },
                        { field: "occupyClaimAmount", title: "公路资源站(利)用补偿费(万元)", align: "center" },
                        { field: "tollClaimAmount", title: "通行费损失补偿(万元)", align: "center" },
                        { field: "totalAmount", title: "总收入(万元)", align: "center" },
                    ]
                },
                {
                    title: "截止至当月累计涉路施工情况",
                    align: "center",
                    children: [
                        { field: "sumServiceAmount", title: "涉路施工协调服务费(万元)", align: "center" },
                        { field: "sumClaimAmount", title: "路产赔补偿费(万元)", align: "center" },
                        { field: "sumOccupyClaimAmount", title: "公路资源站(利)用补偿费(万元)", align: "center" },
                        { field: "sumTollClaimAmount", title: "通行费损失补偿(万元)", align: "center" },
                        { field: "sumTotalAmount", title: "总收入(万元)", align: "center" },
                    ]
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

            let arr = [
                'shb',
                'sgfa',
                'yjya',
                'apbg',
                'pbcxy',
                'zxyj',
                'license',
            ]

            res.data.map(t => {
                arr.map(item => {
                    t[item] = t[item] ? '✔' : ''
                })
            })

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
            this.download('/statistics/sl/monthTotalStatExport', {
                ...this.formInline
            }, `涉路施工情况统计表.xlsx`)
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