
import * as echarts from 'echarts'

export default {
    option: {
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            }
        },
        legend: {
            position: 'top',
            top: '0'
        },
        grid: {
            top: '10%',
            left: '3%',
            right: '3%',
            bottom: '15%',
            containLabel: true
        },
        xAxis: [
            {
                type: 'category',
                data: [
                    '1月',
                    '2月',
                    '3月',
                    '4月',
                    '5月',
                    '6月'
                ],
                axisPointer: {
                    type: 'shadow'
                },
                axisTick: false,
                axisLine: {
                    lineStyle: {
                        color: '#eee'
                    }
                },
                axisLabel: {
                    color: '#aaa'
                }
            }
        ],
        yAxis: [
            // 双y轴
            {
                type: 'value',
                name: '分钟',
                splitLine: {
                    show: true,
                    lineStyle: {
                        color: 'rgba(52,78,130,0.2)',
                        width: 1,
                        type: 'dashed'
                    }
                }
            },
            {
                type: 'value',
                name: '%',
                splitLine: {
                    show: false
                }
            }
        ],
        series: [
            // {
            //     name: '纳税金额',
            //     type: 'bar',
            //     barWidth: 14,
            //     data: [30000, 20000, 11600, 22200, 44400, 28000],
            //     itemStyle: {

            //         color: '#00A7E7'
            //     }
            // },
            // {
            //     name: '注册资本',
            //     type: 'bar',
            //     barWidth: 14,
            //     itemStyle: {

            //         color: '#8EC21F'
            //     },
            //     data: [10000, 20000, 10000, 10000, 50000, 17000]
            // },
            // {
            //     name: '现存企业',
            //     type: 'line',
            //     color: 'rgba(255, 154, 63, 1)',
            //     yAxisIndex: 1,
            //     data: [30000, 30000, 40000, 30000, 28000, 32000]
            // },
            // {
            //     name: '平均作业',
            //     type: 'line',
            //     color: '#fc0',
            //     yAxisIndex: 1,

            //     data: [22222, 11111, 40000, 30000, 28000, 32000]
            // }
        ]
    },
    init(el) {
        this.$el = el
    },
    show() {
        echarts.init(this.$el).clear()
        echarts.init(this.$el).setOption(this.option);
    },

    // 传过来一个对象 和option一样的替换掉
    setNewOption(optionData) {
        // 根据传进来的series 决定生成多少条折线图和柱状图
        this.option = { ...this.option, ...optionData }
    },
}




