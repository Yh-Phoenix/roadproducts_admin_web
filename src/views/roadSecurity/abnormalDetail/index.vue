<template>
    <div>
        <div class="content_box">
            <div id="main" style="width: 600px; height: 300px;"></div>
        </div>
        <h2 style="text-align: center;">巡查异常情况统计表</h2>
        <el-table :data="tableData" style="width: 100%" :span-method="objectSpanMethod">
            <el-table-column prop="companyName" label="单位名称" align="center">
            </el-table-column>
            <el-table-column prop="deptName" label="部门名称" align="center">
            </el-table-column>
            <el-table-column prop="abnormalSource" label="异常巡查来源" align="center">
            </el-table-column>
            <el-table-column prop="patrolDate" label="巡查时间" align="center">
            </el-table-column>
            <el-table-column prop="roadName" label="巡查路段" align="center">
            </el-table-column>
            <el-table-column  label="巡查人员及车辆" align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.patrolPerson }}<br/>{{ scope.row.patrolVehicle }}</span>
                </template>
            </el-table-column>
            <el-table-column prop="discoveryAbnormalTime" label="发现异常时间" align="center">
            </el-table-column>
            <el-table-column prop="patrolType" label="异常类型" align="center">
            </el-table-column>
            <el-table-column prop="abnormalDesc" label="异常情况说明" align="center">
            </el-table-column>
            <el-table-column  label="关联工单" align="center">
                <template slot-scope="scope">
                    <div>调度任务<span class="click_item" @click="enterDd(scope.row)">{{ scope.row.orderCount ||0 }}</span>条<br/>赔补偿工单<span class="click_item" @click="enterPbc(scope.row)">{{ scope.row.claimCount ||0 }}</span>条</div>
                </template>
            </el-table-column>
            <el-table-column  label="操作" align="center">
                <template slot-scope="scope">
                    <span class="click_item" @click="enterDetail(scope.row)">详情</span>
                </template>
            </el-table-column>
        </el-table>
    </div>

</template>
<script>
import * as echarts from 'echarts';
import {TotalAbnormalList} from '@/api/roadSecurity/anaysis.js'
import moment from 'moment';
export default {
    data() {
        return {
            tableData: [],//表格数据
            // 查询条件
            formInline: {
                timeType: 'MONTH',
                statDateStr: moment(new Date()).format('yyyy-MM'),
            },
            title:"",//弹窗标题
            dialogVisible:false,//弹窗出现判断条件
        }
    },
    methods: {
        // 同一条工单合并数据
        objectSpanMethod({ row, column, rowIndex, columnIndex }){},
        // 表格表头样式
        headerStyle({ row, column, rowIndex, columnIndex }) {
            if (rowIndex === 0 && columnIndex === 1) return 'border-bottom:none;'
            if (rowIndex === 1 && columnIndex === 2) return 'border-top:1px solid #dfe6ec;border-bottom:none;'
            if (rowIndex === 1 && columnIndex === 1) return 'border-top:1px solid #dfe6ec;border-bottom:none;'
            if (rowIndex === 2 && columnIndex === 1) return 'border-top:1px solid #dfe6ec;border-bottom:none;'
            if (rowIndex === 2 && columnIndex === 2) return 'border-top:1px solid #dfe6ec;border-bottom:none;'
            if (rowIndex === 2 && columnIndex === 3) return 'border-top:1px solid #dfe6ec;border-bottom:none;'
            if (rowIndex === 2 && columnIndex === 5) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 3 && columnIndex === 5) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 3 && columnIndex === 3) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 3 && columnIndex === 1) return 'border-top:1px solid #dfe6ec;'
        },
        // 获取数据
        async getData(){
            const res = await TotalAbnormalList({...this.formInline})
            this.tableData = res.data
        },
        enterDd(e){
            if(!e.orderId) return
            this.$router.push(`/orderList/datails?id=${e.orderId}`)
        },
        enterPbc(e){
            if(!e.claimId) return
            this.$router.push(`/compensationManagement/details?id=${e.claimId}&type=info`)
        },
        enterDetail(e){
            this.$router.push(`/roadSecurity/roadSecurityDetails?id=${e.id}&type=info`)
        }
    },
    mounted() {
                let chartDom = document.getElementById('main');
                let myChart = echarts.init(chartDom);
                let option = {
                title: {
                    text: '异常情况趋势图',
                    left:'40%'
                },
                legend: {
                    data: ['Email', 'Union Ads', 'Video Ads', 'Direct', 'Search Engine'],
                    top:'10%'
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '3%',
                    containLabel: true
                },
                xAxis: {
                    type: 'category',
                    boundaryGap: false,
                    data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
                },
                yAxis: {
                    type: 'value'
                },
                series: [
                    {
                    name: 'Email',
                    type: 'line',
                    stack: 'Total',
                    data: [120, 132, 101, 134, 90, 230, 210]
                    },
                    {
                    name: 'Union Ads',
                    type: 'line',
                    stack: 'Total',
                    data: [220, 182, 191, 234, 290, 330, 310]
                    },
                    {
                    name: 'Video Ads',
                    type: 'line',
                    stack: 'Total',
                    data: [150, 232, 201, 154, 190, 330, 410]
                    },
                    {
                    name: 'Direct',
                    type: 'line',
                    stack: 'Total',
                    data: [320, 332, 301, 334, 390, 330, 320]
                    },
                    {
                    name: 'Search Engine',
                    type: 'line',
                    stack: 'Total',
                    data: [820, 932, 901, 934, 1290, 1330, 1320]
                    }
                ]
                };

                option && myChart.setOption(option);
                this.getData()
        },
}
</script>
<style lang="scss" scoped>
.header_title{
    text-align: center;
}
.content_box{
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
}
.click_item{
    color:cornflowerblue;
    cursor: pointer;
}
</style>