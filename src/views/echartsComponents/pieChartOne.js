import * as echarts from 'echarts';

export default {
  lineOption: {
    animation: false,
    series: [{
      type: 'pie',
      radius: ['100%', '80%'],
      label: {
        normal: {
          position: "center",
        }
      },
      data: [{
        value: 0,
        name: "",
        itemStyle: {
          normal: {
            color: '#1ABC9C'
          }
        }
      },
      {
        value: 0,
        name: "",
        label: {
          normal: {
            show: false
          }
        },
        itemStyle: {
          normal: {
            color: "#E4E4E4"
          }
        }
      }
      ]
    },

    ]
  },
  init(el) {
    this.$el = el
  },
  show: function (dataArr) {
    this.lineOption.title = [{
      // text: dataArr.type == 1 ? '{a|' + dataArr.num + '}{c|}' : '{a|' + dataArr.num + '}{c|%}',
      text: '{a|' + dataArr.num + '}{c|%}',
      x: 'center',
      y: 'center',
      textStyle: {
        rich: {
          a: {
            fontSize: 18,
            fontFamily: 'Arial',
            color: '#333',
          },

          c: {
            fontSize: 18,
            fontFamily: 'Arial',
            color: '#333',
          }
        }
      }
    }]
    let curOption = {}
    curOption = this.lineOption
    curOption.series[0].data[0].value = dataArr.type == 1 ? 100 : dataArr.num;
    curOption.series[0].data[0].itemStyle.normal.color = dataArr.color;
    curOption.series[0].data[1].value = dataArr.type == 1 ? 0 : 100 - dataArr.num;
    echarts.init(this.$el).clear()
    echarts.init(this.$el).setOption(curOption);
  },
}
