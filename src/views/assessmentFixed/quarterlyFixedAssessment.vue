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
                            <el-date-picker :clearable="false" v-model="formInline.year" type="year" value-format="yyyy"
                                placeholder="请选择年份">
                            </el-date-picker>
                        </el-form-item>
                    </el-col>

                    <el-col :span="4">
                        <el-form-item label="" prop="month">
                            <el-select v-model="formInline.month" placeholder="请选择季度">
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
            <div class="title">集团</div>
            <vxe-grid ref="table" highlight-hover-row stripe border max-height="700" :loading="table.loading"
                :columns="columns" :data="table.datas" class="mytable-scrollbar">
                <template #option="{ row }">
                    <el-row>
                        <el-button type="text" @click="handleDetails(row)">查看</el-button>
                        <el-button type="text" @click="handleExport(row)">导出</el-button>
                    </el-row>
                </template>
            </vxe-grid>
        </section>
        <section>
            <div class="title">各单位考核统计</div>
            <vxe-grid ref="table" highlight-hover-row stripe border max-height="700" :loading="table.loading"
                :columns="columns" :data="table.datas2" class="mytable-scrollbar">
                <template #option="{ row }">
                    <el-row>
                        <el-button type="text" @click="handleDetails(row)">查看</el-button>
                        <el-button type="text" @click="handleExport(row)">导出</el-button>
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
import moment from 'moment'
export default {
    name: 'MonthAssessment',
    data() {
        return {
                  env:process.env.NODE_ENV,
            formInline: {
                // 月份
                month: null,
                // 年份
                year: moment().subtract(1, 'months').format('YYYY'),
            },
            quarterlyName: '',
            monthList: [
                {
                    month: '第一季度',
                    id: '01'
                },
                {
                    month: '第二季度',
                    id: '04'
                },
                {
                    month: '第三季度',
                    id: '07'
                },
                {
                    month: '第四季度',
                    id: '10'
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
                datas2: [],
            },
            columns: [
                { type: 'seq', width: 50, title: "序号", align: "center", fixed: "left", },
                {
                    title: "单位名称",
                    field: "deptName",
                    align: "center",
                    width: 350
                },
                {
                    title: "标题",
                    field: "title",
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

    async mounted() {
        // 选择当前季度
        let currentMonth = new Date().getMonth() + 1
        // 默认是第一季度
        this.formInline.month = '01'
        this.monthList.map((t, index) => {
            if (currentMonth >= Number(t.id)) {
                this.formInline.month = index == 0 ? this.monthList[this.monthList.length - 1].id : this.monthList[index - 1].id
            }
        })

        await this.getDptData()
        await this.getData()
    },

    methods: {

        handleDetails(row) {
            this.$router.push({
                path: '/assessment/assessmentDetails',
                query: {
                    time: row.time,
                    deptName: row.deptName,
                    deptId: row.deptId,
                    quarterlyName: this.quarterlyName,
                    timeType: 'QUARTER',
                    type:'static'
                }
            })
        },
        async handleExport(row) {
            this.download('/statistics/assessment/statExport', {
                timeType: 'QUARTER',
                statDateStr: row.time,
                companyId: row.deptId
            }, `${row.deptName}${row.title}_${new Date().getTime()}.xlsx`)
        },
        resetForm(formName) {
            this.$refs[formName].resetFields();
            this.getData()
        },
        async getDptData() {
            const res = await getDeptListByUser();
            res.data = res.data.filter(i=>i.orgType == 1 || i.orgType == 2)
            this.depList = res.data;
        },

        async getData() {
            this.table.loading = true
            this.quarterlyName = this.monthList.find(t => t.id == this.formInline.month).month
            this.table.datas = [
                {
                    deptName: this.env === 'production'?'山西交控':'测试数据',
                    title: `${this.formInline.year ? this.formInline.year : new Date().getFullYear()}年${this.quarterlyName}${this.env === 'production'?'山西交控集团公司考核统计表':'测试数据'}`,
                    time: (this.formInline.year ? this.formInline.year : new Date().getFullYear()) + (this.formInline.month ? '-' + this.formInline.month : '')
                }
            ]
            this.table.datas2 = this.formInline.companyId ? this.depList.filter(t => t.deptId == this.formInline.companyId) : this.depList
            // 单独过滤路桥昔榆公司
            this.table.datas2 = this.table.datas2.filter(i => i.deptId != 10297)
            this.table.datas2 = this.table.datas2.map(t => {
                t.title = `${this.formInline.year ? this.formInline.year : new Date().getFullYear()}年${this.quarterlyName}考核统计表`
                t.time = (this.formInline.year ? this.formInline.year : new Date().getFullYear()) + (this.formInline.month ? '-' + this.formInline.month : '')
                return t
            })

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

    .title {
        padding: 12px;
        position: relative;
        font-weight: 700;

        &::before {
            display: block;
            content: '';
            width: 3px;
            height: 30%;
            position: absolute;
            left: 0;
            top: 50%;
            transform: translateY(-50%);
            background-color: #0087ff;
        }
    }


    section {
        margin-bottom: 50px;
    }
}
</style>
