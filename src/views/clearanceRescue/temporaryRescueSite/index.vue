<template>
    <div class="temporary_rescue">
        <div class="params">
            <el-row :gutter="24">
                <el-col :span="20">
                    <el-form :inline="true" ref="formInline" :model="formInline">
                        <el-row>
                            <el-col :span="4">
                                <el-form-item label="" prop="year">
                                    <el-select v-model="formInline.year" clearable placeholder="请选择年份"
                                        @change="companyChange">
                                        <el-option v-for="item in dateList" :key="item" :label="item"
                                            :value="item"></el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>
                            <el-col :span="4">
                                <el-form-item label="" prop="name">
                                    <el-input v-model="formInline.name" placeholder="请输入节假日名称" clearable />
                                </el-form-item>
                            </el-col>
                        </el-row>
                    </el-form>
                </el-col>

                <el-col :span="4">
                    <el-button @click="getData()" type="primary">查询</el-button>
                    <el-button @click="resetForm('formInline')">重置</el-button>
                    <!-- <el-button style="float: right;" @click="handleExport" type="primary">导出</el-button> -->
                </el-col>
            </el-row>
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
    name: 'TemporaryRescueSite',
    data() {
        return {
            formInline: {
                // year:moment(new Date()).format('yyyy')
                year:'2026'
            },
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
            // 日期集合 
            dateList: [2023,2024,2025,2026],
        };
    },

    activated() {
        !this.table.loading && this.getData()
    },

    created() {
        this.getDptData()
    },

    mounted() {
        // this.dateList
        this.getData()
    },

    methods: {
        // 导出
        handleExport() {
            const param = {
                ...this.formInline,
            };
            this.download('/roadProducts/rescuePointHoliday/exportHoliday', {
                ...param
            }, `假期列表.xlsx`)
        },
        // 重置
        resetForm(formName) {
            this.$nextTick(() => {
                this.$refs[formName].resetFields()
                this.getData()
            })
        },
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

        async handleDetail(row) {
           const res =  await this.getConfigKey("dept.zd.dataScope")
           const arr = res.data.split(',')
            //中队
            if(arr.includes(String(this.$store.state.user.userInfo.dept.type))){
                this.$router.push({
                path: '/clearanceRescue/temporaryRescueSite/deptList',
                query: {
                    id: row.id,
                    // deptId: this.$store.state.user.userInfo.companyId,
                    deptName:this.$store.state.user.userInfo.companyName,
                    name:row.name,
                    year:this.formInline.year,
                    // status:row.status
                }
            })
            }else{
            this.$router.push({
                path: '/clearanceRescue/temporaryRescueSite/companyList',
                query: {
                    id: row.id,
                    name:row.name,
                    year:this.formInline.year
                }
            })
            }

        },

        async getData() {
            this.table.loading = true
            let params = {
                ...this.formInline
            }
            let { data } = await listHoliday(params)
            this.table.datas = data?.map(t => {
                t.dateStr = moment(t.startDate).format('YYYY-MM-DD') + ' 至 ' + moment(t.endDate).format('YYYY-MM-DD')
                // if (!this.dateList.includes(t.year)) {
                //     this.dateList.push(t.year)
                // }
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