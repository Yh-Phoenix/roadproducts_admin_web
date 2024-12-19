<template>
    <div class="app-container">
        <el-row style="padding: 0 0 15px;">
            <el-button @click="$router.go(-1)">返回</el-button>
        </el-row>
        <section>
            <el-row style="padding: 0 0 8px;font-size: 20px;">集团</el-row>
            <vxe-grid ref="table" highlight-hover-row stripe border max-height="700" @page-change="handlePageChange"
                :pager-config="table.page" :loading="table.loading" :columns="columns" :data="table.datas"
                class="mytable-scrollbar">
                <template #option="{ row }">
                    <el-row>
                        <el-button type="text" @click="handleDetails">查看</el-button>
                        <el-button type="text" @click="handleExport">导出</el-button>
                    </el-row>
                </template>
            </vxe-grid>
        </section>
        <section>
            <el-row style="padding: 0 0 8px;font-size: 20px;">各单位考核统计</el-row>
            <vxe-grid ref="table" highlight-hover-row stripe border max-height="700" @page-change="handlePageChange"
                :pager-config="table.page" :loading="table.loading" :columns="columns" :data="table.datas"
                class="mytable-scrollbar">
                <template #option="{ row }">
                    <el-row>
                        <el-button type="text" @click="handleDetails">查看</el-button>
                        <el-button type="text" @click="handleExport">导出</el-button>
                    </el-row>
                </template>
            </vxe-grid>
        </section>
    </div>
</template>

<script>
import { abnormalDataList } from '@/api/roadSecurity/abnormalList.js'
import moment from 'moment'
export default {

    data() {
        return {
            formInline: {
            },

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
                    width: 350
                },
                {
                    title: "标题",
                    field: "orgName",
                    align: "center",
                },
                {
                    title: "月度考核统计表",
                    slots: { default: "option" },
                    align: "center",
                    width: 250
                },
            ],
        };
    },

    mounted() {
        this.getData()
    },

    methods: {

        yearChange() {
            this.month = null
        },
        handleDetails() {
            this.$router.push({
                path: '/assessment/monthAssessmentDetails'
            })
        },
        async handleExport() {
            this.download('/statistics/xc/abnormalDataListExport', {
                ...this.formInline,
                pageNum: this.table.page.currentPage,
                pageSize: this.table.page.pageSize
            }, `巡查异常数据列表_${new Date().getTime()}.xlsx`)
        },
        handlePageChange({ currentPage, pageSize }) {
            this.table.page.currentPage = currentPage
            this.table.page.pageSize = pageSize
            this.getData()
        },

        async getData() {
            this.table.loading = true
            let res = await abnormalDataList({ ...this.formInline, pageNum: this.table.page.currentPage, pageSize: this.table.page.pageSize })
            this.table.datas = res.rows
            this.table.page.total = res.total
            this.table.loading = false
        },
    },
};
</script>


<style lang="scss" scoped>
.app-container {
    background-color: #fff;
    min-height: 100vh;
    box-sizing: border-box;

    section {
        min-height: 300px;
    }
}
</style>
