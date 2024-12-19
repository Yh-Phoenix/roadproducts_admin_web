<template>
    <div class="app-container">
        <div class="params">
            <el-row>
                <el-form :inline="true" ref="ruleForm" :model="formInline">

                    <el-col :span="4">
                        <el-form-item label="" prop="companyId">
                            <el-select v-model="formInline.companyId" clearable placeholder="请选择运营公司">
                                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                    :value="item.deptId"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>


                    <el-col :span="4">
                        <el-form-item label="" prop="year">
                            <el-date-picker v-model="formInline.year" type="year" value-format="yyyy"
                                placeholder="请选择年份" @change="yearChange">
                            </el-date-picker>
                        </el-form-item>
                    </el-col>

                    <el-col :span="4">
                        <el-form-item label="" prop="month">
                            <el-select v-model="formInline.month" placeholder="请选择月份">
                                <el-option v-for="item in monthList" :key="item.id" :label="item.month"
                                    :value="item.id">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>

                    <el-col :span="4">
                        <el-button type="primary" @click="getData">查询</el-button>
                        <el-button @click="resetForm('ruleForm')">重置</el-button>
                    </el-col>
                </el-form>
            </el-row>
        </div>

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
import {
    getDeptListByUser,
} from "@/api/common.js";
import { abnormalDataList } from '@/api/roadSecurity/abnormalList.js'
import moment from 'moment'
export default {

    data() {
        return {
            formInline: {
                // 月份
                month: null,
                // 年份
                year: moment(new Date()).format('yyyy'),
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
            depList: [],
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
        this.getDptData()
        this.getData()
    },

    methods: {

        yearChange() {
            this.month = null
        },
        handleDetails() {
            this.$router.push({
                path: '/assessment/quarterlyAssessmentDetails'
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
        resetForm(formName) {
            this.$refs[formName].resetFields();
            this.getData()
        },
        async getDptData() {
            const res = await getDeptListByUser();
            this.depList = res.data;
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
