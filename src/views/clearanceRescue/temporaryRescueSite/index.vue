<template>
    <div class="temporary_rescue">
        <div class="params">
            <el-form :inline="true" ref="ruleForm" :model="formInline">
                <el-form-item label="" prop="companyId">
                    <el-select v-model="formInline.companyId" clearable placeholder="请选择运营公司" @change="companyChange">
                        <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                            :value="item.deptId"></el-option>
                    </el-select>
                </el-form-item>
            </el-form>
        </div>

        <vxe-grid ref="table" highlight-hover-row stripe border max-height="700" :loading="table.loading"
            :columns="columns" :data="table.datas">

            <template #option="{ row }">
                <el-button type="text" @click="handleDetail(row)">查看</el-button>
            </template>
        </vxe-grid>
    </div>
</template>

<script>
import {
    getDeptListByUser,
} from "@/api/common.js";
import { listHoliday } from "./api.js"
import moment from 'moment'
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
                { type: 'seq', width: 80, title: "序号", align: "center", fixed: "left", },
                {
                    title: "年份",
                    field: "year",
                    align: "center",
                },
                {
                    title: "节假日",
                    field: "name",
                    align: "center",
                },
                {
                    title: "日期",
                    field: "dateStr",
                    align: "center",
                },
                {
                    title: "操作",
                    slots: { default: "option" },
                    align: "center",
                    width: 200,
                },
            ],
        };
    },

    created() {
        this.getDptData()
    },

    mounted() {

        this.getData()
    },

    methods: {
        // 公司选择
        async companyChange(e) {
            // if (!e) {
            //     this.formInline.companyId = undefined
            //     this.formInline.orgId = undefined
            //     this.DWList = []
            //     return
            // }
            // const res1 = await getDepartmentTree({ ancestors: e, isFilter: true })
            // this.cascaderKey++
            // this.DWList = res1.data;
        },
        // 获取公司
        async getDptData() {
            const res = await getDeptListByUser();
            this.depList = res.data;
        },

        handleDetail(row) {
            this.$router.push({
                path:'/clearanceRescue/temporaryRescueSite/companyList',
                query:{
                    id:row.id
                }
            })

        },

        async getData() {
            this.table.loading = true
            let { data } = await listHoliday()
            this.table.datas = data?.map(t=>{
             t.dateStr = moment(t.startDate).format('YYYY-MM-DD') + ' 至 ' + moment(t.endDate).format('YYYY-MM-DD')
             return t
            })

            this.table.loading = false
        },
    },
};
</script>


<style lang="scss" scoped>
.temporary_rescue {
    padding: 15px 25px;
}
</style>