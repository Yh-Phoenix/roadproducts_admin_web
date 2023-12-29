import * as echarts from 'echarts'

export default {
  lineOption: {
    color: ['#0090ff', '#06d3c4', '#ffbc32', '#2ccc44', '#ff3976', '#6173d6', '#914ce5', '#ff7708'],
    tooltip: {
      trigger: 'item',
    },
    title: {
      text: '总收入',
      subtext: '0' + '元',
      textStyle: {
        fontSize: 12,
        color: '#333',
      },
      subtextStyle: {
        fontSize: 14,
        color: '#333'
      },
      textAlign: 'center',
      left: '31%',
      top: '40%'
    },
    series: [
      {
        type: 'pie',
        radius: ['50%', '70%'],
        center: ['33%', '50%'],
        avoidLabelOverlap: false,
        // itemStyle: {
        //   borderWidth: 1,
        //   borderColor: '#fff'
        // },
        // label: {
        //   show: false,
        // },
        emphasis: {
          label: {
            show: true,
            fontSize: 12
          }
        },
        // labelLine: {
        //   show: false
        // },
        itemStyle: {
          borderWidth: 3,
          borderColor: '#fff'
        },
        data: []
      }
    ],
    
  },
  init(el) {
    this.$el = el
  },
  show: function (dataArr, type,price) {
    let curOption = {}
    curOption = this.lineOption
    let legend = {
      type: 'scroll',
      orient: 'vertical',
      right: '3%',
      top: 'center',
      // itemGap: 30,
      // selectedMode: false,
      icon: 'pin',
      data: dataArr.map(e => e.name),
      formatter: (name) => {
        let total = 0
        let target = 0
        for (let i = 0, l = dataArr.length; i < l; i++) {
          total += dataArr[i].value
          if (dataArr[i].name == name) {
            target = dataArr[i].value
          }
        }
        let arr = [
          '{name|' + name + '  ' +
          '}{percentage|' + (total == 0 ? 0 : (target / total) * 100).toFixed(2) + '%}'
        ]
        return arr.join('\n')
      },
      textStyle: {
        rich: {
          // uname: {
          //     width: 100
          // },
          // unum: {
          //   color: '#C3CAD9',
          //   width: 40,
          //   align: 'right'
          // }
        }
      },
    };
    curOption.legend = legend
    curOption.series[0].data = dataArr;
    curOption.title.subtext = price
    echarts.init(this.$el).clear()
    echarts.init(this.$el).setOption(curOption);
  },
}
