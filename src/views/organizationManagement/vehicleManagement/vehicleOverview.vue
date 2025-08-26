<template>
    <div class="vehicle-overview">


        <el-tabs v-model="activeName">
            <el-tab-pane label="车辆设备数量" name="numbers">
                <div class="card-cont">
                    <div class="table-card">

                        <el-table :data="table.datas" border :loading="table.loading" row-key="companyId"
                            :header-cell-style="{ background: '#eef6fa', color: '#000' }" class="mytable-scrollbar">
                            <el-table-column prop="companyType" label="公司类型" align="center" />
                            <el-table-column label="巡查车辆情况" align="center">
                                <el-table-column prop="onLinePatrolVehiclesCnt" label="在用数量(辆)" align="center" />
                                <el-table-column prop="offLinePatrolVehiclesCnt" label="维修维保数量(辆)" align="center" />
                                <el-table-column prop="xcDeactivateCount" label="停用数量(辆)" align="center" />
                                <el-table-column prop="patrolVehiclesCnt" label="巡查车辆总计(辆)" align="center" />
                            </el-table-column>
                            <el-table-column label="清障车辆情况" align="center">
                                <el-table-column prop="onLineWreckerVehiclesCnt" label="在用数量(辆)" align="center" />
                                <el-table-column prop="offLineWreckerVehiclesCnt" label="维修维保数量(辆)" align="center" />
                                <el-table-column prop="qzDeactivateCount" label="停用数量(辆)" align="center" />
                                <el-table-column prop="wreckerVehiclesCnt" label="清障车辆总计(辆)" align="center" />
                            </el-table-column>
                        </el-table>
                    </div>

                    <div class="table-card" style="padding: 20px">
                        <el-select v-model="companyType" clearable placeholder="请选择公司类型">
                            <el-option v-for="item in companyTypeList" :key="item.dictValue" :label="item.dictLabel"
                                :value="item.dictValue"></el-option>
                        </el-select>

                        <el-button style="margin: 15px" type="primary" @click="onSubmit()">查询</el-button>
                        <el-table :data="tableData" border :loading="loading" row-key="companyId"
                            :header-cell-style="{ background: '#eef6fa', color: '#000' }" class="mytable-scrollbar">
                            <el-table-column prop="companyDesc" label="公司名称" />
                            <el-table-column label="巡查车辆情况" align="center">
                                <el-table-column prop="onLinePatrolVehiclesCnt" label="在用数量(辆)" />
                                <el-table-column prop="offLinePatrolVehiclesCnt" label="维修维保数量(辆)" />
                                <el-table-column prop="xcDeactivateCount" label="停用数量(辆)" />
                                <el-table-column prop="patrolVehiclesCnt" label="巡查车辆总计(辆)" />
                            </el-table-column>
                            <el-table-column label="清障车辆情况" align="center">
                                <el-table-column prop="onLineWreckerVehiclesCnt" label="在用数量(辆)" />
                                <el-table-column prop="offLineWreckerVehiclesCnt" label="维修维保数量(辆)" />
                                <el-table-column prop="qzDeactivateCount" label="停用数量(辆)" />
                                <el-table-column prop="wreckerVehiclesCnt" label="清障车辆总计(辆)" />
                            </el-table-column>
                        </el-table>
                    </div>

                </div>
            </el-tab-pane>

            <el-tab-pane lazy label="统计分析" name="statistics">
                <statiscalAnalysis :type="2" />
            </el-tab-pane>
        </el-tabs>

    </div>
</template>

<script>
import { getDictList } from "@/api/common.js";

import {
    reqVehicleTotalInfos,
} from "@/api/organizationManagement";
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
        };
    },

    created() {
        this.getData();
    },
    methods: {
        async getData() {
            this.table.loading = true;
            this.loading = true
            const res4 = await reqVehicleTotalInfos();
            this.tableData = res4.data || [];

            this.tableData.map((t) => {
                if (!t.companyDesc) {
                    this.table.datas.push(t);
                }
            });
            this.tableData = this.tableData.filter((t) => {
                return t.companyDesc;
            });

            this.table.loading = false;
            this.loading = false


            // 获取公司列表
            let { rows } = await getDictList({ dictType: "company_type" });
            this.companyTypeList = rows;
        },

        async onSubmit() {
            this.loading = true

            const res4 = await reqVehicleTotalInfos({ companyType: this.companyType });
            this.tableData = res4.data || [];
            this.tableData = this.tableData.filter((t) => {
                return t.companyDesc;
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

.vehicle-overview {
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