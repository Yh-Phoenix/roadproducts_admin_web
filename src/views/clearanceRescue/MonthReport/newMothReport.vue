<!-- 新月报-改于24-08-02 -->
<template>
    <div>
        <el-table :data="table.datas" style="width: 100%;">
            <el-table-column prop="deptName" label="单位名称" align="center">
            </el-table-column>

            <el-table-column label="调度任务数" align="center" label-class-name="no_border">
                <el-table-column prop="orderTotal" label="" align="center">
                </el-table-column>
                <el-table-column prop="gzOrderCount" label="其中故障调度任务数" align="center" label-class-name="top_border">
                </el-table-column>
                <el-table-column prop="sgOrderCount" label="其中事故调度任务数" align="center" label-class-name="top_border">
                </el-table-column>
            </el-table-column>

            <el-table-column label="总体清障救援任务数/10分钟出发率/40分钟到达率/平均作业时间" align="center" label-class-name="no_border">
                <el-table-column prop="overallStatus" label="" align="center">
                </el-table-column>
                <el-table-column label="其中故障服务情况" align="center" label-class-name="top_border">
                    <el-table-column label="任务数/完成率" align="center" label-class-name="no_border">
                        <el-table-column prop="" label="" align="center">
                            <template slot-scope="scope">
                              {{ scope.row.gzCount }} / {{ scope.row.gzCompletedRate }}
                            </template>
                        </el-table-column>
                        <el-table-column prop="companyName" label="已完成/未完成任务数" align="center"
                            label-class-name="top_border">
                        </el-table-column>
                    </el-table-column>
                    <el-table-column prop="companyName" label="10分钟出发率" align="center">
                    </el-table-column>
                    <el-table-column prop="companyName" label="40分钟到达率" align="center">
                    </el-table-column>
                    <el-table-column prop="companyName" label="平均清障救援时长（分钟）" align="center">
                    </el-table-column>
                </el-table-column>
                <el-table-column label="其中事故处置情况" align="center" label-class-name="top_border">
                    <el-table-column label="任务数/完成率" align="center" label-class-name="no_border">
                        <el-table-column prop="" label="" align="center">
                        </el-table-column>
                        <el-table-column prop="companyName" label="已完成/未完成任务数" align="center"
                            label-class-name="top_border">
                        </el-table-column>
                    </el-table-column>
                    <el-table-column prop="companyName" label="10分钟出发率" align="center">
                    </el-table-column>
                    <el-table-column prop="companyName" label="40分钟到达率" align="center">
                    </el-table-column>
                    <el-table-column prop="companyName" label="平均清障救援时长（分钟）" align="center">
                    </el-table-column>
                </el-table-column>
            </el-table-column>

        </el-table>
    </div>
</template>

<script>
import {
    monthTotalStat,
} from '@/api/clearanceRescue/anaysis'
export default {

    data() {
        return {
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
        };
    },

    mounted() {
        this.getData()
    },

    methods: {

        async getData() {
            let params = {
                timeType: 'YEAR'
            }
            let { data } = await monthTotalStat(params)
            this.table.datas = data
            console.log(data);
        }

    },
};
</script>

<style lang="scss" scoped>
::v-deep .el-table--border th.el-table__cell.no_border {
    border-bottom: none !important;
}

::v-deep .el-table--border th.el-table__cell.top_border {
    border-top: 1px solid #dfe6ec !important;
}
</style>