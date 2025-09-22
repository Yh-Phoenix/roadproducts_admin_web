<template>
    <div>
        <el-table :data="tableData" style="width: 100%">
            <el-table-column align="center" type="index" label="排名">
            </el-table-column>
            <el-table-column align="center" prop="deptName" label="中队">
            </el-table-column>
            <el-table-column align="center" prop="totalCount" label="标准巡查次数">
            </el-table-column>
            <el-table-column align="center" prop="patrolCount" label="实际巡查次数">
            </el-table-column>
            <el-table-column align="center" prop="rate" label="巡查率">
            </el-table-column>
            <el-table-column align="center" label="详情">
                <template slot-scope="scope">
                    <div class="lookUp" @click="lookUpData(scope.row)">查看</div>
                </template>

            </el-table-column>
        </el-table>

        <!-- 巡查率图表 -->
        <el-dialog title="巡查次数" :visible.sync="dialogVisible" :modal="false" width="60%">
            <div style="width: 100%;height: 400px;" id="mileage_echart1"></div>
        </el-dialog>
    </div>

</template>

<script>
import { getXCratioData,getAllTime } from '@/api/roadSecurity/anaysis'
import * as echarts from 'echarts'
export default {
    props: {
        ListData: {
            type: Object,
            default: {}
        },
        Header: {
            type: Array,
            default: []
        },
        selectParam: {
            type: Object,
            default: {}
        },
    },
    data() {
        return {
            tableData: [],
            dialogVisible: false
        }
    },
    mounted() {
        let obj = {}
        if (this.Header.includes("公司")) {
            obj.companyId = this.ListData.companyId
        } else if (this.Header.includes("中队")) {
            obj.deptId = this.ListData.companyId
        }
        obj.timeType = this.selectParam.timeType
        obj.statDateStr =  this.selectParam.statDateStr
        if (this.selectParam.timeType == 'CUSTOM') {
            obj.beginTime = this.selectParam.beginTime
            obj.endTime = this.selectParam.endTime
        }
        getXCratioData(obj).then(res => {
            res.data = res.data.sort((a, b) => b.rate - a.rate)
            this.tableData = res.data
        })

    },
    methods: {
        async lookUpData(e) {
            let obj = {}
            // if (this.Header.includes("公司")) {
            //     obj.companyId = this.ListData.companyId
            // } else if (this.Header.includes("中队")) {
            //     obj.deptId = this.ListData.companyId
            // }
            
            obj.deptId = e.deptId
            obj.timeType = this.selectParam.timeType
            obj.statDateStr =  this.selectParam.statDateStr
            if (this.selectParam.timeType == 'CUSTOM') {
                obj.beginTime = this.selectParam.beginTime
                obj.endTime = this.selectParam.endTime
            }
            const res = await getAllTime(obj)
            this.dialogVisible = true
            this.$nextTick(()=>{
                this.drawBarEcharts(res.data)
            })
        },
        // 柱状图
        drawBarEcharts(data) {
            let barX = []
            let barCg = []
            if (data && data.length > 0) {
                data.map((item) => {
                    barX.push(item.date)
                    barCg.push(item.patrolCount)
                })
            }
            let chartDom = document.getElementById('mileage_echart1');
            let myChart = echarts.init(chartDom);
            const rawData = [barCg];
            const grid = {
                left: 100,
                right: 100,
                top: 60,
                bottom: 50
            };
            const series = [
                '巡查次数',
            ].map((name, sid) => {
                return {
                    name,
                    type: 'bar',
                    stack: 'total',
                    barWidth: '20%',
                    itemStyle: {
                        color: '#333333' // 设置柱子的颜色
                    },
                    data: rawData[sid]
                };
            });
            let option = {
                legend: {
                    selectedMode: false
                },
                tooltip: {
                    formatter: '{a}: {c}'
                },
                grid,
                yAxis: {
                    type: 'value'
                },
                xAxis: {
                    type: 'category',
                    data: barX
                },
                series
            };

            option && myChart.setOption(option);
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