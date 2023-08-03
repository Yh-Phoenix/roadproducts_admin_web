<template>
  <div class="homepage">
    <div class="home home_left">
      <div class="border1">
        <div class="title">
          <div class="line"></div>
          <div class="title_name">本月巡查任务总里程</div>
        </div>
        <div class="kilometer">
          <span v-format="'#,##0'">{{ qzinfo.xcLcNumTotal }}</span>km
        </div>
        <div class="mileageCompleted">
          <span v-format="'#,##0'">已完成里程：{{ qzinfo.ywcXcLcNum }} km</span>
          <span class="right">环比上月同期：<span class="percentage"><i v-if="qzinfo.hbXcLcNum > 0"
                class="el-icon-caret-top"></i>
              <i v-else class="el-icon-caret-bottom"></i> {{ qzinfo.hbXcLcNum
              }}</span></span>
        </div>
      </div>
      <div class="border1 border2">
        <div class="title">
          <div class="line"></div>
          <div class="title_name">本月路赔情况统计</div>
        </div>
        <div class="content">
          <div class="c_left">
            <div>
              <span>路赔事件次数</span>
              <div class="num">
                <span v-format="'#,##0'">{{ pbcData.totalCount }}</span>次
              </div>
            </div>
            <div style="width: 130px;">
              <div class="banjie">已办结：{{ pbcData.completedRatio }}% </div>
              <el-progress :stroke-width="10" :show-text="false" :percentage="pbcData.completedRatio"></el-progress>
            </div>
          </div>
          <div class="c_left c_right">
            <div>
              <span>路赔补偿总金额 </span>
              <div class="num">
                <span v-format="'#,##0'">{{ pbcData.totalAmount }}</span>元
              </div>
            </div>
            <div>
              <div class="money">
                <span>已收总金额</span>
                <span class="money_num">{{ pbcData.receivedAmount }}</span>
                <span>元</span>
              </div>
              <div class="money">
                <span>未收总金额 </span>
                <span class="money_num">{{ pbcData.unreceivedAmount }}</span>
                <span>元</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="border1 border2">
        <div class="title">
          <div class="line"></div>
          <div class="title_name">本月清障救援情况统计</div>
        </div>
        <div class="content">
          <div class="c_left">
            <div>
              <span>清障救援次数 </span>
              <div class="num" style="margin-top:-3px">
                <span v-format="'#,##0'">{{ qzinfo.rescueNum }}</span>次
              </div>
            </div>
            <div>
              <span>作业里程总计</span>
              <div class="num" style="margin-top:-3px">
                <span v-format="'#,##0'">{{ qzinfo.totalMileage }}</span>km
              </div>
            </div>
            <!-- <div class="mileageCompleted">
              <span class="right" style="margin:0">环比上月同期：<span class="percentage"><i v-if="qzinfo.hbRescueNum > 0"
                    class="el-icon-caret-top"></i> <i v-else class="el-icon-caret-bottom"></i>
                  {{ qzinfo.hbRescueNum }}%</span></span>
            </div> -->
          </div>
          <div class="c_left c_right">
            <div>
              <span>清障救援收入总金额 </span>
              <div class="num">
                <span v-format="'#,##0'">{{ qzinfo.totalAmount }}</span>元
              </div>
            </div>
            <div class="mileageCompleted">
              <span class="right" style="margin:0">环比上月同期：<span class="percentage"><i v-if="qzinfo.hbTotalAmount > 0"
                    class="el-icon-caret-top"></i> <i v-else class="el-icon-caret-bottom"></i>
                  {{ qzinfo.hbTotalAmount }}%</span></span>
            </div>
          </div>
        </div>
      </div>
      <div class="border1 border2">
        <div class="title">
          <div class="line"></div>
          <div class="title_name">本月涉路施工统计</div>
        </div>
        <div class="content">
          <div class="c_left">
            <div>
              <span>涉路施工次数</span>
              <div class="num">
                <span v-format="'#,##0'">{{ slsgData.totalCount }}</span>次
              </div>
            </div>
            <div class="mileageCompleted">
              <span class="right" style="margin:0">环比上月同期：<span class="percentage"><i v-if="slsgData.monthCountRatio > 0"
                    class="el-icon-caret-top"></i> <i v-else class="el-icon-caret-bottom"></i>
                  {{ slsgData.monthCountRatio }}%</span></span>
            </div>
            <!-- <div style="width: 130px;">
              <div class="banjie">已办结：{{ slsgData.totalCount }}% </div>
              <el-progress :stroke-width="10" :show-text="false" :percentage="slsgData.totalCount"></el-progress>
            </div> -->
          </div>
          <div class="c_left c_right">
            <div>
              <span>涉路施工赔补偿总金额</span>
              <div class="num">
                <span v-format="'#,##0'">{{ slsgData.totalAmount }}</span>元
              </div>
            </div>
            <div class="mileageCompleted">
              <span class="right" style="margin:0">环比上月同期：<span class="percentage"><i v-if="slsgData.monthAmountRatio > 0"
                    class="el-icon-caret-top"></i> <i v-else class="el-icon-caret-bottom"></i>
                  {{ slsgData.monthAmountRatio }}%</span></span>
            </div>
            <!-- <div>
              <div class="money">
                <span>已收总金额 </span>
                <span class="money_num" v-format="'#,##0'">{{ slsgData.totalCount }}</span>
                <span>元</span>
              </div>
              <div class="money">
                <span>未收总金额 </span>
                <span class="money_num" v-format="'#,##0'">{{ slsgData.totalCount }}</span>
                <span>元</span>
              </div>
            </div> -->
          </div>
        </div>
      </div>
    </div>
    <div class="home home_middle">
      <div style="width: 650px;height: 800px;" ref="chartsDOM"></div>
    </div>
    <div class="home home_right">
      <div class="border1">
        <div class="title">
          <div class="line"></div>
          <div class="title_name">本月巡查任务统计</div>
        </div>
        <div class="pieList">
          <div class="pie_item">
            <div ref="rws" style="height: 80px; width: 80px"></div>
            <div class="text">已完成任务数</div>
          </div>
          <div class="pie_item">
            <div ref="lds" style="height: 80px; width: 80px"></div>
            <div class="text">已完成路段数</div>
          </div>
          <div class="pie_item">
            <div ref="bms" style="height: 80px; width: 80px"></div>
            <div class="text">已完成公司/部门数</div>
          </div>
        </div>
      </div>
      <div class="border1 border2">
        <div class="title">
          <div class="line"></div>
          <div class="title_name">各公司/各单位赔补偿数量占比</div>
        </div>
        <div ref="pbcChart" style="height: 150px;width: 100%;"></div>
      </div>
      <div class="border1 border2">
        <div class="title">
          <div class="line"></div>
          <div class="title_name">各公司/各单位清障救援任务量占比</div>
        </div>
        <div ref="qzjyChart" style="height: 150px;width: 100%;"></div>
      </div>
      <div class="border1 border2">
        <div class="title">
          <div class="line"></div>
          <div class="title_name">涉路施工类型</div>
        </div>
        <div ref="slsgChart" style="height: 150px;width: 100%;"></div>
      </div>
    </div>
  </div>
</template>
<script>
import pieChartOption from "./echartsComponents/pieChartOne";
import czllChartOption from "./echartsComponents/pieChartTwo";
import sglxChartOption from "./echartsComponents/pieChartTwo";
import qzjyChartOption from "./echartsComponents/pieChartTwo";
import * as echarts from 'echarts'
import axios from 'axios'
import { getClaim, getRoadConstruct, getStatCity, getCount } from '@/api/home.js'
import moment from 'moment';
export default {
  data() {
    return {
      qzinfo: {},
      pbcData: {},
      slsgData: {},
      MAP_URL: "https://geo.datav.aliyun.com",
      cityCode: "140000",//城市的code编码在第二部分数据来源中获得
      mapChart: null,//地图实例
      mapChartInterval: null,//定时器
      clickcolor: '#0084FF',
      mapData: [//地图区域部分的数据
        {
          code: '140100',
          name: "太原市"
        },
        {
          code: '140200',
          name: "大同市"
        },
        {
          code: '140600',
          name: "朔州市",
        },
        {
          code: '140900',
          name: "忻州市",
        },
        {
          code: '140300',
          name: "阳泉市",
        },
        {
          code: '141100',
          name: "吕梁市",
        },
        {
          code: '140700',
          name: "晋中市",
        },
        {
          code: '140400',
          name: "长治市",
        },
        {
          code: '140500',
          name: "晋城市",
        },
        {
          code: '141000',
          name: "临汾市",
        },
        {
          code: '140800',
          name: "运城市",
        },
      ]
    }
  },
  mounted() {
    this.getStatCityData()
    this.getData()
    this.getRoadConstructData()
    this.getCountData()
  },
  methods: {
    initMap() {
      let that = this;
      // 初始化统计图对象
      that.mapChart = echarts.init(this.$refs["chartsDOM"]);
      // 显示 loading 动画
      that.mapChart.showLoading();
      // 再得到数据的基础上，进行地图绘制
      axios
        .get("/areaMap/" + this.cityCode + "_full.json") //将所需的城市地图文件下载下来放本地
        .then((res) => {
          // 得到结果后，关闭动画
          that.mapChart.hideLoading();
          // 注册地图(数据放在axios返回对象的data中哦)
          echarts.registerMap("SHANXI", res.data);
          var sanData = [ // 散点数据
            { name: '散点1', value: 19, LngAndLat: [113.759538, 40.369481] },
            { name: '散点2', value: 14, LngAndLat: [112.53333, 37.86667] },
            { name: '散点3', value: 19, LngAndLat: [113.32, 23.379] },
            { name: '散点4', value: 12, LngAndLat: [113.22, 23.479] },
            { name: '散点5', value: 19, LngAndLat: [113.12, 23.579] },
            { name: '散点6', value: 15, LngAndLat: [113.62, 23.179] }
          ];

          var convertData = function (data) { // 处理数据函数
            var res = [];
            for (var i = 0; i < data.length; i++) {
              var geoCoord = data[i].LngAndLat;
              if (geoCoord) {
                res.push({
                  name: data[i].name,
                  value: geoCoord.concat(data[i].value)
                });
              }
            }
            return res;
          };
          let option = {
            tooltip: {
              trigger: 'item',
              backgroundColor: 'rgba(0,0,0,0)',
              borderColor: 'rgba(0,0,0,0)',
              extraCssText: 'box-shadow: 0 0 0 rgba(0, 0, 0, 0);width:100px;height:40px;',
              zIndex: 400,
              formatter: function (params) {
                // 由于是写在最外层的所以需要判断一下当前鼠标是在地图上还是散点上悬浮
                if (params.componentSubType === 'map') {
                  let AreaName = params.name
                  let pbcTotal = params.data.pbcTotal || 0
                  let qzjyTotal = params.data.qzjyTotal || 0
                  let slsgTotal = params.data.slsgTotal || 0
                  var str = `<div style = "width:200px;background-color:#FFFFFF;color:#000;border:2px solid #FF6000">
                              <div style="text-align:center;height:24px;line-height:24px;background:#FF6000;color:#fff">${AreaName}</div>      
                              <div style="padding:0 24px;text-align:left;margin-top:10px"><i class='el-icon-caret-right'></i>清障救援次数：${qzjyTotal}起</div>      
                              <div style="padding:0 24px;text-align:left;"><i class='el-icon-caret-right'></i>路赔事件次数：${pbcTotal}起</div>      
                              <div style="padding:0 24px 10px;text-align:left;"><i class='el-icon-caret-right'></i>涉路施工次数：${slsgTotal}起</div>      
                            </div>`
                  return str
                }
              },
            },
            series: [
              { // 散点配置
                name: '学校',
                type: 'effectScatter',
                coordinateSystem: 'geo',
                data: convertData(sanData),
                symbolSize: function (val) {
                  return val[2];
                },
                showEffectOn: 'emphasis',
                rippleEffect: {
                  brushType: 'stroke'
                },
                hoverAnimation: true,
                label: {
                  show: true,
                  normal: {
                    show: true,
                    formatter: function (params) { //标签内容
                      return params.name;
                    },
                    lineHeight: 20,
                    backgroundColor: 'rgba(255,255,255,.9)',
                    borderColor: '#80cffd',
                    borderWidth: '1',
                    padding: [5, 15, 4],
                    color: '#000000',
                    fontSize: 14,
                    fontWeight: 'normal',
                  },
                  emphasis: {
                    show: true
                  }
                },
                itemStyle: {
                  normal: {
                    color: '#291010'
                  }
                }
              },
              {
                type: "map",
                map: "SHANXI", // 这个是上面注册时的名字哦，registerMap（'这个名字保持一致'）
                aspectScale: 0.85,//地图长度比默认0.75
                zoom: 1.2,
                roam: false, // 是否允许缩放
                // scaleLimit: {//地图缩放
                //   min: 1,
                //   max: 1.2,
                // },
                label: {
                  show: true,
                  normal: {
                    // 地图上每个城市的名字
                    show: true,
                    textStyle: {
                      fontSize: '15px',
                      color: "#333",
                    },
                  },
                  emphasis: {
                    //高亮时的样式设置
                    show: true,
                    textStyle: {
                      color: "#fff",
                      fontSize: 14,
                    },
                  },
                },
                select: { // 地图选中区域样式
                  label: { // 选中区域的label(文字)样式
                    color: '#fff'
                  },
                  itemStyle: {// 选中区域的默认样式
                    // areaColor: '#0084FF'\
                    color: that.clickcolor //设置地图点击后的颜色
                  },
                },
                itemStyle: {
                  // 每个区域的样式
                  normal: {
                    areaColor: "#84C4FF",
                    borderColor: "#0084FF",
                  },
                },
                emphasis: {
                  //高亮状态下的样式
                  itemStyle: {
                    //多边形样式
                    areaColor: "#0084FF",
                  },
                },
                data: this.mapData,
              },
            ],
          };
          // 点击事件
          that.mapChart.on('click', function (params) {
            that.clickcolor = '#0084FF'
            // 取消默认高亮
            that.mapChart.dispatchAction({
              type: "legendUnSelect",
              seriesIndex: 0,
              dataIndex: 0,
            });
          });
          // that.mapChart.on("mousemove", function (params) {
          //   console.log('鼠标移入事件：', params)
          // })
          that.mapChart.setOption(option);
          // 设置默认高亮
          that.mapChart.dispatchAction({
            type: "highlight",
            seriesIndex: 0,
            dataIndex: 0,
          });
        });

    },
    async getData() {
      const res = await getClaim({ yearMonth: moment(new Date).format('YYYY-MM') })
      this.pbcData = res.data
      let arr = res.data.statOrgList.map(e => {
        return {
          value: e.claimCnt,
          name: e.orgDesc
        }
      })
      let total = 0
      total = arr.reduce((t, c) => { return t + c.value }, 0)
      czllChartOption.init(this.$refs["pbcChart"]);
      czllChartOption.show(arr, '', total);
    },
    async getRoadConstructData() {
      const res = await getRoadConstruct({ yearMonth: moment(new Date).format('YYYY-MM') })
      this.slsgData = res.data
      let arr = res.data.statTypeList.map(e => {
        return {
          value: e.totalCount,
          name: e.type
        }
      })
      let total = 0
      total = arr.reduce((t, c) => { return t + c.value }, 0)
      sglxChartOption.init(this.$refs["slsgChart"]);
      sglxChartOption.show(arr, 2, total);
    },
    async getStatCityData() {
      const res = await getStatCity({ yearMonth: moment(new Date).format('YYYY-MM') })
      this.mapData.forEach(e => {
        res.data.forEach(v => {
          if (e.name == v.city) {
            e.pbcTotal = v.pbcTotal
            e.qzjyTotal = v.qzjyTotal
            e.slsgTotal = v.slsgTotal
          }
        })
      })
      this.initMap()
    },
    async getCountData() {
      const res = await getCount({ yearMonth: moment(new Date).format('YYYY-MM') })
      this.qzinfo = res.data
      pieChartOption.init(this.$refs["rws"]);
      pieChartOption.show({
        num: res.data.ywcRwNum ? res.data.ywcRwNum : 0,
        color: "#3ED2B9",
      });
      pieChartOption.init(this.$refs["lds"]);
      pieChartOption.show({
        num: res.data.ywcXjLdNum ? res.data.ywcRwNum : 0,
        color: "#0099FF",
      });
      pieChartOption.init(this.$refs["bms"]);
      pieChartOption.show({
        num: res.data.ywcXjRwGsNum ? res.data.ywcXjRwGsNum : 0,
        color: "#CC66CC",
      });
      let arr = res.data.companyGsGdRatioList.map(e => {
        return {
          value: e.totalCount,
          name: e.company
        }
      })
      let total = 0
      total = arr.reduce((t, c) => { return t + c.value }, 0)
      qzjyChartOption.init(this.$refs["qzjyChart"]);
      qzjyChartOption.show(arr, 2, total);
    }
  }
}
</script>
<style lang="scss" scoped>
.homepage {
  box-sizing: border-box;
  padding: 14px;
  font-family: Microsoft YaHei;
  font-weight: 400;
  display: flex;
  justify-content: space-between;
  height: 100%;
  overflow: auto;

  .home {
    .border1 {
      box-sizing: border-box;
      width: 500px;
      height: 20.5%;
      background: #FFFFFF;
      border: 1px solid #E4E4E4;
      border-radius: 3px;
      margin-bottom: 16px;
      // padding: 16px 27px;
      color: #444444;

      &:last-child {
        margin-bottom: 0;
      }

      .title {
        display: flex;
        align-items: center;
        padding: 16px 27px 6px;

        .line {
          width: 5px;
          height: 14px;
          background: #2E74EE;
          border-radius: 2px;
        }

        .title_name {
          font-size: 16px;
          color: #1D6DD9;
          line-height: 22px;
          margin-left: 6px;
        }
      }

      .kilometer {
        padding: 26px 27px 16px;

        span {
          font-size: 36px;
          margin-right: 6px;
        }
      }

      .mileageCompleted {
        padding: 0 27px;
        font-size: 14px;

        .right {
          margin-left: 30px;

          .percentage {
            color: #EC4141;
          }
        }
      }

    }

    .border2 {
      height: 25%;

      .content {
        display: flex;
        justify-content: space-between;

        .c_left {
          flex: 1;
          box-sizing: border-box;
          height: 120px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          align-items: center;
          margin-top: 20px;
          text-align: center;

          span {
            font-size: 14px;
          }

          .num {
            margin-top: 10px;

            span {
              color: #FD3000;
              font-size: 30px;
              margin-right: 8px;
            }
          }

          .banjie {
            font-size: 14px;
            color: #222222;
            margin-bottom: 10px;
          }
        }

        .c_right {
          text-align: center;
          border-left: 1px solid #E4E4E4;

          .money {
            color: #222222;
            font-size: 14px;
            margin-top: 6px;

            .money_num {
              color: #FF4800;
            }
          }
        }
      }
    }
  }

  .home_right {
    .pieList {
      display: flex;
      padding: 10px 0;
      text-align: center;
      justify-content: space-around;

      .pie_item {
        display: flex;
        flex-direction: column;
        align-items: center;

        .text {
          font-size: 12px;
          color: #333333;
          margin-top: 6px;
        }

      }
    }
  }
}
</style>