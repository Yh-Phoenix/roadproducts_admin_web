import * as echarts from 'echarts'

export default {
  pieOption: {
    legend: {
      type: 'plain',//plain:普通图例；scroll:可滚动翻页的图例。当图例数量较多时使。
      show: true,
      orient: 'vertical',//图例列表的布局朝向(horizontal、vertical)
      right: '20',
      top: 'center',
      icon: 'circle',
      // 图例的公用文本样式
      textStyle: {
        color: '#4E5969'
      }
    },
    series: [
      {
        type: 'pie',
        labelLine: {
          show: true,
          length: 20,
          length2: 10,
          lineStyle: {
            width: 2
          }
        },
        label: {
          formatter: (params) => {
            return `${params.name}\n${params.value}(${params.data.progress}%)`
          },
          textStyle: {
            color: '#1D2129', // 标签文字颜色
            fontSize: 14, // 标签文字大小
        }
        },
        center: ['50%', '55%'],
        radius: ["56%", "70%"]
      },
    ],
  },
  init(el) {
    this.$el = el
  },
  show: function (dataArr) {
    let curOption = {}
    curOption = this.pieOption
    curOption.color = dataArr.map(e=>e.color)
    let title = {
      text: "总数",
      subtext: dataArr && dataArr.reduce((prev, cur) => {
        return prev + cur.value;
      }, 0),
      textStyle: {
        color: "#4E5969",
        fontSize: 12,
        fontWeight:400,
        align: "center",
      },
      subtextStyle: {
        fontSize: 32,
        color: '#1D2129'
      },
      x: "center",
      y: "45%",
    }
    curOption.title = title
    curOption.series[0].data = dataArr;
    echarts.init(this.$el).clear()
    echarts.init(this.$el).setOption(curOption);
  }
}
