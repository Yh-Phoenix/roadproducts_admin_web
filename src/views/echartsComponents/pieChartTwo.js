import * as echarts from 'echarts'

export default {
  lineOption: {
    color: ['#0090ff', '#06d3c4', '#ffbc32', '#2ccc44', '#ff3976', '#6173d6', '#914ce5', '#ff7708'],
    tooltip: {
      trigger: 'item'
    },

    series: [
      {
        type: 'pie',
        radius: ['45%', '70%'],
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
    ]
  },
  init(el) {
    this.$el = el
  },
  show: function (dataArr, type, count) {
    let curOption = {}
    curOption = this.lineOption
    let legend = {
      type: 'scroll',
      orient: 'vertical',
      right: '20px',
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
    let title = {
      text: '总数',
      subtext: count?count:0,
      textStyle: {
        fontSize: 12,
        color: '#333',
      },
      subtextStyle: {
        fontSize: 16,
        color: '#333'
      },
      textAlign: 'center',
      left: '32%',
      top: '38%'
    }
    curOption.title = title
    // if (type == 2) {
    //   curOption.title = title
    // }
    curOption.legend = legend
    curOption.series[0].data = dataArr;
    echarts.init(this.$el).clear()
    echarts.init(this.$el).setOption(curOption);
  },
}
