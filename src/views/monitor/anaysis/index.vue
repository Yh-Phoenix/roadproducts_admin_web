<!-- 系统管理/日志管理/日志统计 -->
<template>
    <div class="monitor-anaysis">

        <div class="query-items">
            <ParamsCard @parentQueryFn="getData"></ParamsCard>
        </div>

        <div class="card-list">
            <ChartCard :title="'退回统计'">
                <div id="rynltjEcharts" style="height: 240px; width: 100%"></div>
            </ChartCard>
        </div>
    </div>
</template>


<script>
import { getJournalStatistics } from "@/api/monitor/anaysis";
import * as echarts from 'echarts';
import ChartCard from '@/components/ChartCard'
import ParamsCard from '@/components/ParamsCard';


export default {
    data() {
        return {
            // echart节点对象
            echartsDom: ''
        };
    },
    components: { ChartCard, ParamsCard },
    mounted() {
        this.getData()
    },

    methods: {
        // 传的值是筛选类型 只做筛选
        getData(propsObj) {
            let obj = {};
            // 时间类型(默认查月)
            obj.timeType = 'MONTH'

            // 自定义就都传
            if (propsObj && propsObj.timeType == 'CUSTOM') {
                obj.timeType = propsObj.timeType
                obj.startTime = propsObj.startTime
                obj.endTime = propsObj.endTime
            } else if (propsObj && propsObj.timeType != 'CUSTOM') {
                obj.timeType = propsObj.timeType
            }

            getJournalStatistics(obj).then(res => {
                // console.log(res);
                let dataArr = res.data.map(t => {
                    return { value: t.data, name: t.name+' '+t.ext1+'%' }
                })
                this.echartsDom = echarts.init(document.getElementById('rynltjEcharts'));
                this.echartsDom.setOption({
                    tooltip: {
                        trigger: 'item'
                    },
                    legend: {
                        right: '100px',
                        top: '70px',
                        // left: 'center'
                        orient: 'vertical',
                        icon: 'circle',
                    },
                    color: ['#00A2FF', '#FFDB5C', '#FF9F7F', '#fba5ff', '#5470c6', 'pink'],
                    series: [
                        {
                            type: 'pie',
                            radius: ['40%', '55%'],
                            avoidLabelOverlap: false,
                            left: '-55%',
                            label: {
                                show: false,
                                position: 'center'
                            },
                            emphasis: {
                                label: {
                                    show: true,
                                    fontSize: 16,
                                    fontWeight: 'bold'
                                }
                            },
                            labelLine: {
                                show: false
                            },
                            data: dataArr
                        }
                    ],

                })
            })
        },
    },

}
</script>

<style lang="scss" scoped>
.monitor-anaysis {
    min-height: 100vh;
    padding: 25px;
    background-color: #ecf0f4;

    .query-items {
        padding: 15px;
        background-color: #fff;
    }

    .card-list {
        margin-top: 15px;
    }
}
</style>

