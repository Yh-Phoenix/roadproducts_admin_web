<template>
    <div style="z-index: 9999;" v-loading="loading">
        <el-table :data="tableData" style="width: 100%;">
            <el-table-column align="center" type="index" label="序号">
            </el-table-column>
            <el-table-column align="center" prop="deptName" label="中队">
            </el-table-column>
            <!-- 平均作业时间 -->
            <el-table-column align="center" prop="avgZyTime" label="平均作业时长"
                v-if="ListData.type == 'average' && !ListData.parmas.clearanceType">
            </el-table-column>
            <!-- 10分钟出发率 -->
            <el-table-column align="center" prop="cfRate" label="10分钟出发率"
                v-if="ListData.type == 'start' && !ListData.parmas.clearanceType">
            </el-table-column>
            <!-- 40分钟到达率  -->
            <el-table-column align="center" prop="ddRate" label="40分钟到达率"
                v-if="ListData.type == 'arrive' && !ListData.parmas.clearanceType">
            </el-table-column>
            <!-- 工单数 -->
            <el-table-column align="center" prop="totalCount" label="工单数"
                v-if="ListData.type == 'average' && !ListData.parmas.clearanceType">
            </el-table-column>
            <el-table-column align="center" label="详情"
                v-if="ListData.type == 'average' && !ListData.parmas.clearanceType">
                <template slot-scope="scope">
                    <div class="lookUp" @click="enterQuery(scope.row)">查看</div>
                </template>

            </el-table-column>
        </el-table>
    </div>

</template>

<script>
import { efficiencyAverTime, efficiencyStart, efficiencyArrive } from "@/api/clearanceRescue/anaysis.js";
export default {
    props: {
        ListData: {
            type: Object,
            default: {}
        },
    },
    data() {
        return {
            tableData: [],
            dialogVisible: false,
            loading: false
        }
    },
    mounted() {
        console.log(this.ListData,'@')
        this.lookUpData(this.ListData)
    },
    methods: {
        getFirstDayOfYear() {
            const date = new Date();
            date.setMonth(0);
            date.setDate(1);
            date.setHours(0, 0, 0, 0);
            return this.formatDate(date);
        },

        getLastDayOfYear() {
            const date = new Date();
            date.setMonth(11);
            date.setDate(31);
            date.setHours(23, 59, 59, 999);
            return this.formatDate(date);
        },
        getFirstDayOfMonth() {
            const date = new Date();
            date.setDate(1);
            date.setHours(0, 0, 0, 0);
            return this.formatDate(date);
        },

        getLastDayOfMonth() {
            const date = new Date();
            date.setMonth(date.getMonth() + 1);
            date.setDate(0);
            date.setHours(23, 59, 59, 999);
            return this.formatDate(date);
        },
        formatDate(date) {
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            const hours = String(date.getHours()).padStart(2, '0');
            const minutes = String(date.getMinutes()).padStart(2, '0');
            const seconds = String(date.getSeconds()).padStart(2, '0');
            return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
        },
        enterQuery(row) {
            let  companyId = this.ListData.companyId
            if(this.ListData.parmas.companyId){
                companyId = this.ListData.parmas.companyId
            }
            let startTime = null
            let lastTime = null
            const currentDate = new Date();
            const { timeType, beginTime, endTime } = this.ListData.parmas
            if (timeType == 'MONTH') {
                startTime = this.getFirstDayOfMonth()
                lastTime = this.getLastDayOfMonth()
            } else if (timeType == 'YEAR') {
                startTime = this.getFirstDayOfYear()
                lastTime = this.getLastDayOfYear()
            } else {
                startTime = beginTime
                lastTime = endTime
            }
            this.$router.push(`/clearanceRescue/query?companyId=${companyId}&orgId=${row.deptId}&beginTime=${startTime}&endTime=${lastTime}&status=6`)
        },
        async lookUpData(e) {
            let obj = {...e.parmas}
            if(!e.parmas.companyId){
                obj.companyId = e.companyId
            }else{
                 obj.deptId = e.companyId
            }
            this.loading = true
            switch (e.type) {
                case 'average':
                    const { data } = await efficiencyAverTime(obj)
                    this.tableData = data
                    break;
                case 'start':
                    const startRes = await efficiencyStart(obj)
                    this.tableData = startRes.data
                    break;
                case 'arrive':
                    const arriveRes = await efficiencyArrive(obj)
                    this.tableData = arriveRes.data
                    break;
                default:
                    break;
            }
            this.loading = false
        },
    }
}
</script>

<style scoped lang="scss">
.lookUp {
    color: rgba(70, 166, 255);
    cursor: pointer;
}
</style>