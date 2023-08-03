import * as echarts from 'echarts'

export default {
  lineOption: {
    color: ['#00A2FF', '#FA9466'],
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '6%',
      containLabel: true
    },
    tooltip: {
      trigger: 'item',
      formatter: function (parms) {
        var str = parms.marker + "" + parms.data.name + "</br>" +
          "金额：" + parms.data.value + "元</br>" +
          "占比：" + parms.percent + "%";
        return str;
      }
    },
    legend: {
      // orient: 'vertical',  //垂直显示
      // y: 'center',    //延Y轴居中
      // x: 'right', //居右显示
      // textStyle: {
      //   color: '#505050'
      // },
      // top: 'bottom',
      // right: 10,
      // top: 'bottom',
      bottom: 0,
    },
    series: [
      {
        name: '标题',
        type: 'pie',
        center: ['50%', '50%'],
        radius: '50%',
        clockwise: true, //饼图的扇区是否是顺时针排布
        avoidLabelOverlap: false,
        label: {
          formatter: "{b}\n{c}\n{d}%",
          lineHeight: 16,
        },
        itemStyle: {
          borderWidth: 3,
          borderColor: '#fff'
        },
        data: [
          // { value: 80, name: "高速公路竹理公司" },
          // { value: 150, name: "经营性路段公司" },
        ]
      }
    ]
  },
  init(el) {
    this.$el = el
  },
  show: function (dataArr) {
    echarts.init(this.$el).clear()
    let curOption = {}
    curOption = this.lineOption
    curOption.series[0].data = dataArr
    echarts.init(this.$el).setOption(curOption);
  },
}
