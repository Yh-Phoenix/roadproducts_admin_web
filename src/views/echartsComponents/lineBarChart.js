import * as echarts from 'echarts'

export default {
    legend: {
        data: ['工单数', '总金额']
    },
    lineOption: {
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'cross',
            }
        },
        grid: {
            left: '2%',
            right: '2%',
            bottom: '2%',
            top: '10%',
            containLabel: true
        },
        xAxis: [
            {
                type: 'category',
                data: [],
                axisLabel: {
                    rotate: 40,
                },
                triggerEvent: true  // 注意这里
            }
        ],
        yAxis: [
            {
                type: 'value',
                name: '次'
            },
            {
                type: 'value',
                name: '元',
            }
        ],
        series: [
            {
                name: '工单数',
                type: 'bar',
                tooltip: {
                    valueFormatter: function (value) {
                        return value + ' 次';
                    }
                },
                barWidth: 20,
                itemStyle: {
                    color: '#2F7EF5'
                },
                data: []
            },
            {
                name: '总金额',
                type: 'line',
                yAxisIndex: 1,
                tooltip: {
                    valueFormatter: function (value) {
                        return value + ' 元';
                    }
                },
                itemStyle: {
                    color: '#FF7D00'
                },
                data: []
            }
        ],
    },
    init(el) {
        this.$el = el
    },
    show: function (dataArr, params) {
        let x, y1, y2 = []
        x = dataArr?.map(e => e.name)
        y1 = dataArr?.map(e => e.ext1 || 0)
        y2 = dataArr?.map(e => e.ext2 || 0)
        let curOption = {}
        curOption = this.lineOption
        curOption.xAxis[0].data = x;
        curOption.series[0].data = y1;
        curOption.series[1].data = y2;
        echarts.init(this.$el).clear()
        echarts.init(this.$el).setOption(curOption);
    },
    edit: function (dataArr) {
        let y = []
        let curOption = {}
        curOption = JSON.parse(JSON.stringify(this.lineOption))
        curOption.yAxis = [
            {
                type: 'value',
            },
            {
                type: 'value',
            }
        ];


        if (dataArr) {
            curOption = dataArr
        }

        echarts.init(this.$el).clear()
        echarts.init(this.$el).setOption(curOption);
    }
}
