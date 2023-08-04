import * as echarts from 'echarts'

export default {
  lineOption: {
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '6%',
      containLabel: true
    },
    xAxis: {
      name: '',
      type: 'category',
      boundaryGap: true,
      axisLine: {
        lineStyle: {
          type: 'solid',
          color: '#999999', //左边线的颜色                        
        }
      },
      axisLabel: {
        textStyle: {
          color: '#999999', //坐标值得具体的颜色                   
        }
      },
      axisTick: { // 去除坐标轴上的刻度线
        show: false
      },
      data: []
    },
    yAxis: {
      type: 'value',
      splitLine: {
        lineStyle: {
          color: "#999999"
        }
      },
      axisTick: { // 去除坐标轴上的刻度线
        show: false
      },
      axisLine: {
        lineStyle: {
          type: 'solid',
          color: '#999999', //左边线的颜色                        
        }
      },
      axisLabel: {
        textStyle: {
          color: '#999999', //坐标值得具体的颜色                   
        }
      },

    },
    series: [
      {
        type: 'bar',
        data: [],
        barWidth: 15,
        itemStyle: {
          normal: {
            //这里是颜色
            color: '#FA9466',
            barBorderRadius: [40, 40, 40, 40],
            label: {
              show: true,
              position: 'top',
              color: '#2F2F2F',
              formatter: function (params) {
                return params.value
              },
            }
          }
        }
      }
    ]
  },
  init(el) {
    this.$el = el
  },
  show: function (dataArr, params) {
    let x = dataArr.map(e => e.name)
    let y = dataArr.map(e => e.value)
    let curOption = {}
    curOption = this.lineOption
    curOption.xAxis.data = x;
    curOption.series[0].data = y;

    // 设置具体数值长条的颜色
    if (params?.color) curOption.series[0].itemStyle.normal.color = params.color ? params.color : '#FA9466';

    echarts.init(this.$el).clear()
    echarts.init(this.$el).setOption(curOption);
  },
}
