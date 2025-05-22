<template>
    <div class="address_book">

        <div class="params">
            <el-form :inline="true" ref="ruleForm" :model="formInline">
                <el-row>
                    <el-col :span="21">
                        <el-row>
                            <el-col :span="3">
                                <el-form-item label="" prop="companyId">
                                    <el-select v-model="formInline.companyId" clearable placeholder="请选择单位名称">
                                        <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                            :value="item.deptId"></el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>
                        </el-row>
                    </el-col>

                    <el-col :span="3">
                        <el-button type="primary" @click="getData">查询</el-button>
                        <el-button @click="resetForm('ruleForm')">重置</el-button>

                    </el-col>
                </el-row>

            </el-form>
        </div>

        <vxe-grid highlight-hover-row stripe border max-height="700" @page-change="handlePageChange"
            :pager-config="table.page" :loading="table.loading" :columns="columns" :data="table.datas">
        </vxe-grid>
    </div>
</template>

<script>
import { listDutyUser } from '../api/index'
import { getDeptListByUser } from "@/api/common.js";
export default {

    data() {
        return {
            formInline: {},
            depList: [],
            // 表格配置
            table: {
                loading: true,
                page: {
                    total: 0,
                    currentPage: 1,
                    pageSize: 10,
                    align: "right",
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
                { type: 'seq', width: 70, title: "序号", align: "center", },
                {
                    title: "公司名称",
                    field: "companyName",
                    align: "center",
                },
                {
                    title: "部门名称",
                    field: "deptName",
                    align: "center",
                },
                {
                    title: "部门负责人",
                    field: "deptHead",
                    align: "center",
                },
                {
                    title: "负责人电话",
                    field: "deptHeadPhone",
                    align: "center",
                },
                {
                    title: "值班人",
                    field: "dutyUserName",
                    align: "center",
                },
                {
                    title: "值班人电话",
                    field: "dutyUserPhone",
                    align: "center",
                },
                {
                    title: "办公驻地",
                    field: "deptLocation",
                    align: "center",
                },
            ]
        };
    },

    mounted() {
        this.getData()
        this.getDptData()
    },

    methods: {
        resetForm(formName) {
            this.$refs[formName].resetFields();
            this.getData();
        },
        async getDptData() {
            const res = await getDeptListByUser();
            this.depList = res.data;
        },
        handlePageChange({ currentPage, pageSize }) {
            this.table.page.currentPage = currentPage;
            this.table.page.pageSize = pageSize;
            this.getData();
        },
        async getData() {
            this.table.loading = true

            let params = {
                ...this.formInline,
                pageSize: this.table.page.pageSize,
                pageNum: this.table.page.currentPage
            }
            let res = await listDutyUser(params)
            this.table.datas = res.rows;
            this.table.page.total = res.total;
            this.table.loading = false;
        },
    },
};
</script>