<template>
    <div v-loading="loading">
        <div style="display: flex;justify-content: flex-end;">
            <el-button type="primary" @click="exportDoc">导出</el-button>
        </div>
        <div class="content_box">
            <div id="main" style="width: 800px; height: 300px;"></div>
        </div>
        <!-- <h2 style="text-align: center;">巡查异常情况统计表</h2> -->
        <el-table :data="tableData" style="width: 100%" :span-method="objectSpanMethod" border>
            <el-table-column prop="companyName" label="单位名称" align="center">
            </el-table-column>
            <el-table-column prop="deptName" label="部门名称" align="center">
            </el-table-column>
            <el-table-column prop="patrolType" label="异常巡查来源" align="center">
            </el-table-column>
            <el-table-column prop="patrolDate" label="巡查时间" align="center">
            </el-table-column>
            <el-table-column prop="roadName" label="巡查路段" align="center">
            </el-table-column>
            <el-table-column label="巡查人员及车辆" align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.patrolPerson }}<br />{{ scope.row.patrolVehicle }}</span>
                </template>
            </el-table-column>
            <el-table-column prop="abnormalTime" label="发现异常时间" align="center">
            </el-table-column>
            <el-table-column prop="abnormalType" label="异常类型" align="center">
            </el-table-column>
            <el-table-column prop="abnormalDesc" label="异常情况说明" align="center">
            </el-table-column>
            <el-table-column label="关联工单" align="center">
                <template slot-scope="scope">
                    <div>调度任务<span class="click_item" @click="enterDd(scope.row)">{{ scope.row.orderCount || 0
                            }}</span>条<br />赔补偿工单<span class="click_item" @click="enterPbc(scope.row)">{{
        scope.row.claimCount ||0 }}</span>条</div>
                </template>
            </el-table-column>
            <el-table-column label="操作" align="center">
                <template slot-scope="scope">
                    <span class="click_item" @click="enterDetail(scope.row)">详情</span>
                </template>
            </el-table-column>
        </el-table>
    </div>

</template>
<script>
import * as echarts from 'echarts';
import { TotalAbnormalList, monthAbnormalTrendStat } from '@/api/roadSecurity/anaysis.js'
import moment from 'moment';
export default {
    data() {
        return {
            loading: false,
            tableData: [],//表格数据
            // 查询条件
            formInline: {
                timeType: 'SEVEN_DAYS',
                statDateStr: moment(new Date()).format('yyyy-MM'),
            },
            title: "",//弹窗标题
            dialogVisible: false,//弹窗出现判断条件
            spanArr: [],
            pos: 0
        }
    },
    methods: {
        exportDoc(){
            this.download(`/statistics/xc/monthTotalAbnormalListExport`, {
                ...this.formInline
                }, '巡查异常情况明细.xlsx')
        },
        getSpanArr(data) {
            // data就是我们从后台拿到的数据
            for (var i = 0; i < data.length; i++) {
                if (i === 0) {
                    this.spanArr.push(1);
                    this.pos = 0;
                } else {
                    // 判断当前元素与上一个元素是否相同
                    if (data[i].id === data[i - 1].id) {
                        this.spanArr[this.pos] += 1;
                        this.spanArr.push(0);
                    } else {
                        this.spanArr.push(1);
                        this.pos = i;
                    }
                }
                console.log(this.spanArr);
            }
        },
        // 同一条工单合并数据
        objectSpanMethod({ row, column, rowIndex, columnIndex }) {
            if (columnIndex === 0 || columnIndex === 1 || columnIndex === 2 || columnIndex === 3 || columnIndex ===  4 || columnIndex === 5) {
                const _row = this.spanArr[rowIndex];
                const _col = _row > 0 ? 1 : 0;
                console.log(`rowspan:${_row} colspan:${_col}`);
                return {
                    // [0,0] 表示这一行不显示， [2,1]表示行的合并数
                    rowspan: _row,
                    colspan: _col
                };
            }
        },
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
        async getData() {
            this.loading = true
            // 列表数据
            const res = await TotalAbnormalList({ ...this.formInline })
            this.tableData = res.data
            // echarts图表数据
            const tableRres = await monthAbnormalTrendStat({ ...this.formInline })
            this.tableEcharts(tableRres.data)
            this.loading = false
            this.getSpanArr(this.tableData)
        },
        // echarts图表画图
        tableEcharts(e) {
            let lineX = []//x轴
            let routineY = [] //常规巡查
            let speciallyY = [] //专项巡查
            let flexibleY = [] //机动巡查
            e.map((item) => {
                lineX.push(item.companyName)
                routineY.push(item.cgCount)
                speciallyY.push(item.zxCount)
                flexibleY.push(item.jdCount)
            })
            let chartDom = document.getElementById('main');
            let myChart = echarts.init(chartDom);
            let option = {
                title: {
                    text: '异常情况趋势图',
                    left: '40%'
                },
                legend: {
                    data: ['常规巡查', '专项巡查', '机动巡查'],
                    top: '10%'
                },
                grid: {
                    left: '10%',
                    right: '10%',
                    bottom: '3%',
                    containLabel: true
                },
                xAxis: {
                    type: 'category',
                    axisLabel: {
                        interval: 0, // 0 表示强制显示所有标签
                        // 其他属性设置
                    },
                    boundaryGap: false,
                    data: lineX
                },
                yAxis: {
                    type: 'value',
                    name: '（项）'
                },
                series: [
                    {
                        name: '常规巡查',
                        type: 'line',
                        stack: '常规巡查',
                        // 设置线条样式
                        lineStyle: {
                            color: '#729EEF', // 设置线条颜色为蓝色
                            width: 2, // 设置线条宽度
                            type: 'solid' // 设置线条样式为实线
                        },
                        data: routineY
                    },
                    {
                        name: '专项巡查',
                        type: 'line',
                        stack: '专项巡查',
                        // 设置线条样式
                        lineStyle: {
                            color: '#93CED5', // 设置线条颜色为蓝色
                            width: 2, // 设置线条宽度
                            type: 'solid' // 设置线条样式为实线
                        },
                        data: speciallyY
                    },
                    {
                        name: '机动巡查',
                        type: 'line',
                        stack: '机动巡查',
                        // 设置线条样式
                        lineStyle: {
                            color: '#99C79B', // 设置线条颜色为蓝色
                            width: 2, // 设置线条宽度
                            type: 'solid' // 设置线条样式为实线
                        },
                        data: flexibleY
                    }
                ]
            };

            option && myChart.setOption(option);
        },
        enterDd(e) {
            if (!e.orderId) return
            this.$router.push(`/orderList/datails?id=${e.orderId}`)
        },
        enterPbc(e) {
            if (!e.claimId) return
            this.$router.push(`/compensationManagement/details?id=${e.claimId}&type=info`)
        },
        enterDetail(e) {
            this.$router.push(`/roadSecurity/roadSecurityDetails?id=${e.id}&type=info`)
        }
    },
    mounted() {
        this.getData()
    },
}
</script>
<style lang="scss" scoped>
.header_title {
    text-align: center;
}

.content_box {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.click_item {
    color: cornflowerblue;
    cursor: pointer;
}
</style>