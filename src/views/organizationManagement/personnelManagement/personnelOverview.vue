<!-- 人员管理/人员概况 -->
<template>
    <div class="personnel-overview">

        <el-tabs v-model="activeName">
            <el-tab-pane label="人员数量" name="numbers">
                <div class="card-cont">

                    <div class="table-card">
                        <vxe-grid border :header-cell-style="{ background: '#eef6fa', color: '#000' }" highlight-hover-row
                            auto-resize max-height="600" :loading="table.loading" :columns="columns" :data="table.datas">
                        </vxe-grid>
                    </div>


                    <div class="table-card">
                        <el-select v-model="companyType" clearable placeholder="请选择公司类型">
                            <el-option v-for="item in companyTypeList" :key="item.dictValue" :label="item.dictLabel"
                                :value="item.dictValue"></el-option>
                        </el-select>

                        <el-button style="margin: 20px 10px;" type="primary" @click="onSubmit()">查询</el-button>



                        <vxe-grid border :header-cell-style="{ background: '#eef6fa', color: '#000' }" highlight-hover-row
                            auto-resize  :loading="loading" :columns="columns2" :data="tableData">
                        </vxe-grid>

                    </div>


                </div>
            </el-tab-pane>

            <el-tab-pane lazy label="统计分析" name="statistics">
                <statiscalAnalysis :type="1" />
            </el-tab-pane>
        </el-tabs>
    </div>
</template>


<script>
import {
    reqAllRoadInfo,
    getStatPerson
} from "@/api/organizationManagement";
import { getDictList } from "@/api/common.js";
import statiscalAnalysis from '../statisticalAnalysis/index.vue'

export default {
    components: { statiscalAnalysis },
    data() {
        return {
            activeName: 'numbers',
            tableData: [],
            loading: false,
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

            // 公司类型选中
            companyType: "",
            // 公司类型列表
            companyTypeList: "",
            columns: [
                {
                    title: "公司类型",
                    field: "companyType",
                    align: "center",
                },
                {
                    title: "清障人数",
                    field: "qzCount",
                    align: "center",
                },
                {
                    title: "巡查人数",
                    field: "xcCount",
                    align: "center",
                },
                // {
                //     title: "巡查清障重叠人数",
                //     field: "overlapCount",
                //     align: "center",
                // },
                // {
                //     title: "巡查及清障人员总数",
                //     field: "intersectionCount",
                //     align: "center",
                // },
                {
                    title: "大队长人数",
                    field: "ddzCount",
                    align: "center",
                },
                {
                    title: "副大队长人数",
                    field: "fddzCount",
                    align: "center",
                },
                {
                    title: "大队内勤人员人数",
                    field: "ddnqCount",
                    align: "center",
                },
                {
                    title: "中队长人数",
                    field: "zdzCount",
                    align: "center",
                },
                {
                    title: "副中队长人数",
                    field: "fzdzCount",
                    align: "center",
                },
                {
                    title: "中队内勤人数",
                    field: "zdnqCount",
                    align: "center",
                },
                {
                    title: "中队长 (清障)人数",
                    field: "qzZZCount",
                    align: "center",
                },
                {
                    title: "副中队长 (清障)人数",
                    field: "qzFZZCount",
                    align: "center",
                },

            ],

            columns2: [
                {
                    title: "公司名",
                    field: "companyName",
                    align: "center",
                },
                {
                    title: "清障人数",
                    field: "qzCount",
                    align: "center",
                },
                {
                    title: "巡查人数",
                    field: "xcCount",
                    align: "center",
                },
                // {
                //     title: "巡查清障重叠人数",
                //     field: "overlapCount",
                //     align: "center",
                // },
                // {
                //     title: "巡查及清障人员总数",
                //     field: "intersectionCount",
                //     align: "center",
                // },
                {
                    title: "大队长人数",
                    field: "ddzCount",
                    align: "center",
                },
                {
                    title: "副大队长人数",
                    field: "fddzCount",
                    align: "center",
                },
                {
                    title: "大队内勤人员人数",
                    field: "ddnqCount",
                    align: "center",
                },
                {
                    title: "中队长人数",
                    field: "zdzCount",
                    align: "center",
                },
                {
                    title: "副中队长人数",
                    field: "fzdzCount",
                    align: "center",
                },
                {
                    title: "中队内勤人数",
                    field: "zdnqCount",
                    align: "center",
                },
                {
                    title: "中队长 (清障)人数",
                    field: "qzZZCount",
                    align: "center",
                },
                {
                    title: "副中队长 (清障)人数",
                    field: "qzFZZCount",
                    align: "center",
                },

            ],

        };
    },
    created() {
        this.getData();
    },
    methods: {
        async getData() {
            this.table.loading = true;
            this.loading = true
            const res4 = await getStatPerson();
            this.tableData = res4.data || [];

            this.tableData.map((t) => {

           

                if (!t.companyName) {
                    this.table.datas.push(t);
                }



            });
            this.tableData = this.tableData.filter((t) => {
                if (t.companyType=='总计') {
                    t.companyName = '总计'
                }

                return t.companyName;
            });

            this.table.datas = this.table.datas.reverse()
        

            this.table.loading = false;
            this.loading = false


            // 获取公司列表
            let { rows } = await getDictList({ dictType: "company_type" });
            this.companyTypeList = rows;
        },

        async onSubmit() {
            this.loading = true

            const res4 = await getStatPerson({ companyType: this.companyType });
            this.tableData = res4.data || [];
            this.tableData = this.tableData.filter((t) => {
                return t.companyName;
            });
            this.loading = false

        }
    },
}
</script>

<style lang="scss" scoped>
::v-deep .el-tabs__nav-wrap {
    background: #FFF;
    padding: 15px;
}

.personnel-overview {
    padding: 25px;
    background-color: #ecf0f4;


    .card-cont {

        .table-card {
            padding: 15px;
            background-color: #fff;
            margin-bottom: 15px;
            
        }
    }


}
</style>