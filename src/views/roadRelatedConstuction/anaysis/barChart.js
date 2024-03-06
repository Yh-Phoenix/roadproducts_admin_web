import * as echarts from 'echarts'

export default {
    barOption: {
        tooltip: {
            trigger: 'axis',
            formatter: function (params) {
                let tooltipContent = '';
                // 自定义 tooltip 显示的顺序
                tooltipContent += params[1].marker + params[1].seriesName + ': ' + params[1].value + '<br/>'; // 第二个系列
                tooltipContent += params[0].marker + params[0].seriesName + ': ' + params[0].value + '<br/>'; // 第一个系列
                return tooltipContent;
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            top: '12%',
            containLabel: true
        },
        legend: {
            type: 'plain',//plain:普通图例；scroll:可滚动翻页的图例。当图例数量较多时使。
            show: true,
            orient: 'horizontal',//图例列表的布局朝向(horizontal、vertical)
            right: '20',
            top: '0',
            icon: 'circle',
            textStyle: {
                color: '#4E5969'
            }
        },
        xAxis: {},
        yAxis: {
        interval: 1, // 设置 Y 轴步长为 1，即固定为整数
        },
        series: [
            {
                name: '办理中',
                type: 'bar',
                stack: 'one',
                barWidth: 30,
                itemStyle: {
                    color: '#165DFF'
                }
            },
            {
                name: '已办理',
                type: 'bar',
                stack: 'one',
                barWidth: 30,
                itemStyle: {
                    color: '#14C9C9'
                }
            }
        ]
    },
    init(el) {
        this.$el = el
    },
    show: function (data) {
        let curOption = {}
        curOption = this.barOption
        curOption.xAxis.data = data.x
        curOption.series[0].data = data.arr1;
        curOption.series[1].data = data.arr2;
        echarts.init(this.$el).clear()
        echarts.init(this.$el).setOption(curOption);
    }
}
