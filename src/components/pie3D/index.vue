<!--  3d饼图 组件 -->
<template>
    <div>
      <div ref="myChart" :style="echartStyle"></div>
    </div>
  </template>
   
  <script>
import * as echarts from 'echarts';

  export default {
    props: {
      // 样式
      echartStyle: {
        type: Object,
        default() {
          return {};
        },
      },
      // 标题文本
      titleText: {
        type: String,
        default: "",
      },
      // 提示框键名
      tooltipFormatter: {
        type: String,
        default: "",
      },
      // 扇形区域名称
      opinion: {
        type: Array,
        default() {
          return [];
        },
      },
      // 提示框标题
      seriesName: {
        type: String,
        default: "",
      },
      // 扇形区域数据
      opinionData: {
        type: Array,
        default() {
          return [];
        },
      },
    },
    data() {
      return {
        charts:''
      };
    },
    mounted() {
      this.$nextTick(function () {
        this.drawPie("myChart");
      });
    },
    methods: {
      // 监听扇形图点击
      eConsole(param) {
        // 向父组件传值
        this.$emit("currentEchartData", param.name);
      },
      reset() {
        this.opinionData.length = 0;
      },
      // 绘制饼状图
      drawPie(id) {
        console.log(this.$refs[id]);
        // 解决在同一页面多次引用封装好的echarts组件导致只显示一个echarts组件
        this.charts = echarts.init(this.$refs[id]);
        this.charts.on("click", this.eConsole);
        this.charts.setOption({
          title: {
            text: this.titleText, // 标题文本
            left: "center",
            top: "30px",
          },
          tooltip: {
            trigger: "item",
            formatter: "{a}<br/>{b}:{c} ({d}%)",
          },
          legend: {
            bottom: 20,
            left: "center",
            data: this.opinion, // 扇形区域名称
          },
          series: [
            {
              name: this.seriesName, // 提示框标题
              type: "pie",
              radius: "65%",
              center: ["50%", "50%"],
              color: ["#5470C6", "#9EDF7F"],
              selectedMode: "single",
              avoidLabelOverlap: false,
              data: this.opinionData, // 扇形区域数据
              itemStyle: {
                emphasis: {
                  shadowBlur: 10,
                  shadowOffsetX: 0,
                  shadowColor: "rgba(0, 0, 0, 0.5)",
                },
                
              },
            },
          ],
        });
        // 自适应大小
        window.addEventListener("resize", this.charts.resize);
      },
    },
  };
  </script>
   
  <style lang="scss" scoped>
  #myChart {
    width: 100%;
    height: 100%;
  }
  </style>
  