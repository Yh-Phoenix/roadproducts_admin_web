<template>
    <div class="app-container">
        <div class="params">
            <el-row>
                <el-form :inline="true" ref="ruleForm" :model="formInline">

                    <el-col :span="4">
                        <el-form-item label="" prop="companyId">
                            <el-select v-model="formInline.companyId" clearable placeholder="请选择运营公司"
                                @change="companyChange">
                                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                    :value="item.deptId"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="4">
                        <el-form-item label="" prop="deptId">
                            <el-cascader clearable placeholder="请选择部门名称" v-model="formInline.deptId"
                                popper-class="cascader" ref="cascader" :key="cascaderKey" :options="DWList"
                                :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                                expand-trigger="hover"></el-cascader>
                        </el-form-item>
                    </el-col>

                    <el-col :span="4">
                        <el-button type="primary" @click="getData">查询</el-button>
                        <el-button @click="resetForm('ruleForm')">重置</el-button>
                    </el-col>
                </el-form>
            </el-row>
        </div>

        <el-row>
            <div style="float: right;margin: 0 0 10px;">
                <el-button @click="handleExport">导出</el-button>
            </div>
        </el-row>
        <vxe-grid ref="table" highlight-hover-row stripe border max-height="700" @page-change="handlePageChange"
            :pager-config="table.page" :loading="table.loading" :columns="columns" :data="table.datas"
            class="mytable-scrollbar">
        </vxe-grid>
    </div>
</template>

<script>
import {
    getDeptListByUser,
    getDepartmentTree,
} from "@/api/common.js";
import { abnormalDataList } from '@/api/roadSecurity/abnormalList.js'
export default {

    data() {
        return {
            formInline: {},
            cascaderKey: 0,
            DWList: [],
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
                    title: "公司名称",
                    field: "companyName",
                    align: "center",
                },
                {
                    title: "中队名称",
                    field: "orgName",
                    align: "center",
                },
                {
                    title: "工单编号",
                    field: "workOrderNumber",
                    align: "center",
                },
                {
                    title: "开始里程",
                    field: "startMileage",
                    align: "center",
                },
                {
                    title: "结束里程",
                    field: "endMileage",
                    align: "center",
                },
                {
                    title: "里程差",
                    field: "drivingDistance",
                    align: "center",
                },
            ],
        };
    },

    mounted() {
        this.getDptData()
        this.getData()
    },

    methods: {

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
        // 公司选择
        async companyChange(e) {
            if (!e) {
                this.formInline.companyId = undefined
                this.formInline.deptId = undefined
                this.DWList = []
                return
            }
            const res1 = await getDepartmentTree({ ancestors: e, isFilter: true })
            this.cascaderKey++
            this.DWList = res1.data;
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
    box-sizing: border-box
}
</style>
<style>
.cascader .el-cascader-panel .el-radio {
    width: 100%;
    height: 100%;
    z-index: 10;
    position: absolute;
    top: 10px;
    right: 10px;
}

.cascader .el-cascader-panel .el-radio__input {
    visibility: hidden;
}

.cascader .el-cascader-panel .el-cascader-node__postfix {
    top: 10px;
}
</style>