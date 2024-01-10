import * as echarts from 'echarts'

export default {
  lineOption: {
    color: ['#FAC858', '#FA9466', '#2F7EF5'],
    tooltip: {
      trigger: 'item'
    },
    labelLine: {
      show: false
    },
    series: [
      {
        type: 'pie',
        label: {
          show: false,
          position: 'center'
        },
        radius: ['65%', '90%'],
        center: ['40%', '48%'],
        data: []
      }
    ]
  },
  init(el) {
    this.$el = el
  },
  show: function (dataArr, count) {
    let curOption = {}
    curOption = this.lineOption
    let title = {
      top: 'center',
      text: [
        '{value|' + count + '}',
        '{name|' + '清障救援总数' + '}',
      ].join('\n'),
      left: '40%',
      top: '34%',
      textAlign: 'center',
      textStyle: {
        rich: {
          value: {
            color: '#222222',
            fontSize: 22,
            fontWeight: 700,
            marginBottom: 20
          },
          name: {
            color: '#1D2129',
            fontSize: 16,
          },
        },
      },
    }
    curOption.title = title
    curOption.series[0].data = dataArr;
    echarts.init(this.$el).clear()
    echarts.init(this.$el).setOption(curOption);
  },
}
