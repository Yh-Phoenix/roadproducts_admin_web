<template>
  <div class="clearance_anaysis" v-loding="loading">

    <paramsCom :handerQuery="queryFn"></paramsCom>

    <div class="card">
      <HeaderTitle title="清障救援基本情况">

        <div class="details_btn">
          查看详情
        </div>
      </HeaderTitle>
      <div class="card_item_list">

        <div class="card_item" v-for="t in 4" :key="t">

          <div class="item_title">
            调度任务
          </div>

          <el-row style="margin-top: 8px;height:calc(100% - 20px);">
            <el-col :span="8" class="item_col">
              <div class="item_label">
                任务总数
              </div>
              <div class="item_label_num">
                <b>100</b> 个
              </div>

            </el-col>

            <el-col :span="8" class="item_col">
              <div class="item_label">
                故障任务数
              </div>
              <div class="item_label_num">
                <b>78</b> 个
              </div>

              <div class="item_label_percentage">
                <span>同比：</span>
                <div class="text_red">
                  <span>93.21%</span>
                  <span>↓</span>
                </div>
              </div>

              <div class="item_label_percentage">
                <span>环比：</span>
                <div class="text_green">
                  <span>93.21%</span>
                  <span>↓</span>
                </div>
              </div>


            </el-col>

            <el-col :span="8" class="item_col">
              <div class="item_label">
                事故任务数
              </div>
              <div class="item_label_num">
                <b>100</b> 个
              </div>
              <div class="item_label_percentage">
                <span>同比：</span>
                <div class="text_red">
                  <span>93.21%</span>
                  <span>↓</span>
                </div>
              </div>

              <div class="item_label_percentage">
                <span>环比：</span>
                <div class="text_green">
                  <span>93.21%</span>
                  <span>↓</span>
                </div>
              </div>
            </el-col>
          </el-row>


        </div>



      </div>
    </div>

    <el-row :gutter="24" style="display: flex;height: auto;">
      <el-col :span="16" style="flex: 1 1 66.66%;display: flex;flex-direction: column;">
        <div class="card">
          <HeaderTitle title="清障救援服务质效情况">
            <div class="details_btn">
              查看详情
            </div>
          </HeaderTitle>

          <el-row :gutter="24" class="card_item_list">

            <el-col :span="16">
              <div class="card_item">



                <div class="item_title">
                  自主救援
                </div>


                <el-row style="margin-top: 8px;height:calc(100% - 20px);">
                  <el-col :span="6" class="item_col item_col2">
                    <div class="item_label">
                      十分钟出发率
                    </div>
                    <el-progress style="margin: 5px 8px;" :color="'#195afc'" :stroke-width="7" :width="60" type="circle"
                      :percentage="60"></el-progress>

                    <div class="item_label_percentage">
                      <span>同比：</span>
                      <div class="text_red">
                        <span>93.21%</span>
                        <span>↓</span>
                      </div>
                    </div>

                    <div class="item_label_percentage">
                      <span>环比：</span>
                      <div class="text_green">
                        <span>93.21%</span>
                        <span>↓</span>
                      </div>
                    </div>

                  </el-col>

                  <el-col :span="6" class="item_col item_col2">
                    <div class="item_label">
                      40分钟到达率
                    </div>
                    <el-progress style="margin: 5px 8px;" :color="'#16c6c1'" :stroke-width="7" :width="60" type="circle"
                      :percentage="80"></el-progress>

                    <div class="item_label_percentage">
                      <span>同比：</span>
                      <div class="text_red">
                        <span>93.21%</span>
                        <span>↓</span>
                      </div>
                    </div>

                    <div class="item_label_percentage">
                      <span>环比：</span>
                      <div class="text_green">
                        <span>93.21%</span>
                        <span>↓</span>
                      </div>
                    </div>


                  </el-col>

                  <el-col :span="6" class="item_col item_col2">
                    <div class="item_label">
                      事故任务数
                    </div>
                    <div class="item_label_num">
                      <b>100</b> 个
                    </div>
                    <div class="item_label_percentage">
                      <span>同比：</span>
                      <div class="text_red">
                        <span>93.21%</span>
                        <span>↓</span>
                      </div>
                    </div>

                    <div class="item_label_percentage">
                      <span>环比：</span>
                      <div class="text_green">
                        <span>93.21%</span>
                        <span>↓</span>
                      </div>
                    </div>
                  </el-col>

                  <el-col :span="6" class="item_col item_col2">
                    <div class="item_label">
                      事故任务数
                    </div>
                    <div class="item_label_num">
                      <b>100</b> 个
                    </div>
                    <div class="item_label_percentage">
                      <span>同比：</span>
                      <div class="text_red">
                        <span>93.21%</span>
                        <span>↓</span>
                      </div>
                    </div>

                    <div class="item_label_percentage">
                      <span>环比：</span>
                      <div class="text_green">
                        <span>93.21%</span>
                        <span>↓</span>
                      </div>
                    </div>
                  </el-col>
                </el-row>


              </div>
            </el-col>

            <el-col :span="8">
              <div class="card_item" style="height: 100%;">

                <div class="item_title">
                  社会救援
                </div>

                <el-row style="margin-top: 8px;height:calc(100% - 20px);">
                  <el-col :span="12" class="item_col item_col2">
                    <div class="item_label">
                      任务总数
                    </div>
                    <div class="item_label_num">
                      <b>100</b> 个
                    </div>
                    <div class="item_label_percentage">
                      <span>同比：</span>
                      <div class="text_red">
                        <span>93.21%</span>
                        <span>↓</span>
                      </div>
                    </div>

                    <div class="item_label_percentage">
                      <span>环比：</span>
                      <div class="text_green">
                        <span>93.21%</span>
                        <span>↓</span>
                      </div>
                    </div>
                  </el-col>

                  <el-col :span="12" class="item_col item_col2">
                    <div class="item_label">
                      故障任务数
                    </div>
                    <div class="item_label_num">
                      <b>78</b> 个
                    </div>

                    <div class="item_label_percentage">
                      <span>同比：</span>
                      <div class="text_red">
                        <span>93.21%</span>
                        <span>↓</span>
                      </div>
                    </div>

                    <div class="item_label_percentage">
                      <span>环比：</span>
                      <div class="text_green">
                        <span>93.21%</span>
                        <span>↓</span>
                      </div>
                    </div>


                  </el-col>


                </el-row>


              </div>
            </el-col>

          </el-row>




        </div>

        <div class="card" style="flex: 1;display: flex;flex-direction: column;">
          <HeaderTitle title="清障救援趋势分析" />
          <div ref="tjChart" id="tjChart" style="margin-top:10px;flex: 1;"></div>
        </div>
      </el-col>

      <el-col :span="8" style="flex: 1 1 33.33%">
        <div class="card">
          <div class="c_header">
            <HeaderTitle title="各公司清障救援情况排名" />
            <div class="tabs">
              <div @click="handleTabs(1)" :class="['tab', qzjytabs == 1 ? 'tab_s' : '']">工单数</div>
              <div @click="handleTabs(2)" :class="['tab', qzjytabs == 2 ? 'tab_s' : '']">总金额</div>
            </div>
          </div>
          <AnaysisTable style="height:645px" :tableHeader="companyRankHeader" :tableData="companyRank" />
        </div>
      </el-col>

    </el-row>

  </div>

</template>

<script>
import HeaderTitle from '@/components/HeaderTitle'
import { getDeptList, getDeptListByUser, getDepartmentTree } from "@/api/common.js";
import { statAnalysis, trendAnalysis } from "@/api/clearanceRescue/anaysis.js";
import AnaysisTable from '@/components/AnaysisTable'
import tChartOption from "@/views/echartsComponents/lineBarChart";
import paramsCom from "./newComponents/paramsCom"
export default {
  components: { HeaderTitle, AnaysisTable,paramsCom },
  data() {
    return {
      loading: false,
      formInline: {
        isDelayRescue: '2',
        timeType: 'MONTH'
      },
      isPower: false,
      // 清障救援基本情况
      basicInformationList: [
        {
          id: 'dd',
          title: '调度任务',
        }
      ],
      qzjytabs: 1, //各公司清障救援情况排名 1总次数 2总金额
      companyRank: [],//各公司清障救援情况排名
      companyRankArr: [],
      companyRankHeader: ['排名', '公司', '工单数(个)'],
    };
  },

  mounted() {

    this.getData()


  },

  methods: {

    // 条件查询方法
    queryFn(data){
      console.log(data);
      this.getData()
    },

    // 清障救援趋势分析折线柱状图
    setTrendAnalysis() {
      const el = document.getElementById('tjChart')
      tChartOption.init(this.$refs["tjChart"]);
      let data = [
        {
          "name": "大同公司",
          "data": 0,
          "ext1": 0,
          "ext2": 0,
          "orderNum": 1
        },
        {
          "name": "朔州公司",
          "data": 0,
          "ext1": 0,
          "ext2": 0,
          "orderNum": 2
        },
        {
          "name": "忻州公司",
          "data": 107,
          "ext1": "63108.00",
          "ext2": null,
          "orderNum": 3
        },
        {
          "name": "吕梁北公司",
          "data": 0,
          "ext1": 0,
          "ext2": 0,
          "orderNum": 4
        },
        {
          "name": "吕梁南公司",
          "data": 0,
          "ext1": 0,
          "ext2": 0,
          "orderNum": 5
        },
        {
          "name": "中部公司",
          "data": 0,
          "ext1": 0,
          "ext2": 0,
          "orderNum": 6
        },
        {
          "name": "太旧公司",
          "data": 12,
          "ext1": "8844.00",
          "ext2": null,
          "orderNum": 7
        },
        {
          "name": "临汾北公司",
          "data": 0,
          "ext1": 0,
          "ext2": 0,
          "orderNum": 8
        },
        {
          "name": "临汾南公司",
          "data": 0,
          "ext1": 0,
          "ext2": 0,
          "orderNum": 9
        },
        {
          "name": "长治公司",
          "data": 0,
          "ext1": 0,
          "ext2": 0,
          "orderNum": 10
        },
        {
          "name": "晋城公司",
          "data": 0,
          "ext1": 0,
          "ext2": 0,
          "orderNum": 11
        },
        {
          "name": "运城公司",
          "data": 0,
          "ext1": 0,
          "ext2": 0,
          "orderNum": 12
        },
        {
          "name": "路桥股份榆和公司",
          "data": 0,
          "ext1": 0,
          "ext2": 0,
          "orderNum": 13
        },
        {
          "name": "路桥股份平榆公司",
          "data": 0,
          "ext1": 0,
          "ext2": 0,
          "orderNum": 14
        },
        {
          "name": "路桥太佳东公司",
          "data": 0,
          "ext1": 0,
          "ext2": 0,
          "orderNum": 15
        },
        {
          "name": "路桥运营分公司",
          "data": 0,
          "ext1": 0,
          "ext2": 0,
          "orderNum": 16
        },
        {
          "name": "路桥阳蟒公司",
          "data": 0,
          "ext1": 0,
          "ext2": 0,
          "orderNum": 17
        },
        {
          "name": "路桥隰吉（离隰）公司  ",
          "data": 0,
          "ext1": 0,
          "ext2": 0,
          "orderNum": 18
        },
        {
          "name": "交投晋焦公司",
          "data": 0,
          "ext1": 0,
          "ext2": 0,
          "orderNum": 20
        },
        {
          "name": "路桥昔榆公司",
          "data": 0,
          "ext1": 0,
          "ext2": 0,
          "orderNum": 20
        },
        {
          "name": "交投忻阜公司",
          "data": 0,
          "ext1": 0,
          "ext2": 0,
          "orderNum": 21
        },
        {
          "name": "交投长晋公司",
          "data": 0,
          "ext1": 0,
          "ext2": 0,
          "orderNum": 22
        },
        {
          "name": "交投高新公司",
          "data": 0,
          "ext1": 0,
          "ext2": 0,
          "orderNum": 23
        },
        {
          "name": "交投太长公司",
          "data": 0,
          "ext1": 0,
          "ext2": 0,
          "orderNum": 24
        },
        {
          "name": "交投黎霍公司",
          "data": 0,
          "ext1": 0,
          "ext2": 0,
          "orderNum": 25
        },
        {
          "name": "高速朔神公司",
          "data": 0,
          "ext1": 0,
          "ext2": 0,
          "orderNum": 26
        },
        {
          "name": "高速大成公司",
          "data": 0,
          "ext1": 0,
          "ext2": 0,
          "orderNum": 27
        },
        {
          "name": "高速吕环公司",
          "data": 0,
          "ext1": 0,
          "ext2": 0,
          "orderNum": 28
        }
      ]
      tChartOption.show(data);
    },

    // 公司排名改变
    handleTabs(type) {
      this.qzjytabs = type
      if (type == 1) {
        this.companyRankHeader.splice(2, 1, '工单数(个)')
        this.companyRank = this.companyRankArr.map(e => {
          return {
            name: e.name,
            value: e.data
          }
        }).sort((a, b) => { return b.value - a.value })
      } else {
        this.companyRankHeader.splice(2, 1, '总金额')
        this.companyRank = this.companyRankArr.map(e => {
          return {
            name: e.name,
            value: e.ext1
          }
        }).sort((a, b) => { return b.value - a.value })
      }
    },


    async getData() {
      this.loading = true
      let params = this.formInline
      this.setTrendAnalysis()
      let data = await statAnalysis(params)
      console.log(data);
      this.loading = false

    },
  },
};
</script>

<style lang="scss" scoped>
.clearance_anaysis {
  padding: 15px;
  background-color: #f8f8f8;
  min-height: 100vh;




  .card {
    background-color: #fff;
    margin-top: 15px;
    position: relative;

    .details_btn {
      position: absolute;
      right: 0;
      top: 0;
      padding: 8px 15px;
      font-family: Source Han Sans, Source Han Sans;
      font-weight: 400;
      font-size: 14px;
      color: #2F7EF5;
      line-height: 20px;
      text-align: left;
      font-style: normal;
      text-transform: none;
      cursor: pointer;
    }

    .c_header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 15px;
      margin-right: 16px;

      .tabs {
        width: 124px;
        height: 30px;
        background: #F2F3F8;
        display: flex;
        display: flex;
        align-items: center;

        .tab {
          text-align: center;
          flex: 1;
          font-size: 14px;
          color: #4E5969;
          cursor: pointer;
        }

        .tab_s {
          margin: 0 2px;
          height: 26px;
          line-height: 26px;
          text-align: center;
          background: #FFFFFF;
          font-weight: 600;
          color: #1664FF;
        }
      }
    }

    .card_item_list {
      padding: 15px;
      // height: 170px;
      box-sizing: border-box;
      font-size: 14px;
      display: flex;

      .card_item {
        flex: 1;
        margin-right: 15px;
        padding: 15px;
        // height: 140px;
        box-sizing: border-box;
        border-radius: 4px 4px 4px 4px;
        border: 1px solid #E4E4E4;

        &:last-child {
          margin-right: 0;
        }

        .item_col {
          padding: 0 10px;
          height: 100%;

          &:nth-child(2) {
            border-left: 1px solid #E4E4E4;
            border-right: 1px solid #E4E4E4;
          }

          &.item_col2:nth-child(2) {
            border: none
          }

          .item_label_percentage {
            display: flex;

            .text_red {
              color: #FF2E2E;
              font-size: 14px;
            }

            .text_green {
              color: #1AB74A;
              font-size: 14px;
            }
          }
        }

        .item_title {
          font-family: Source Han Sans, Source Han Sans;
          font-weight: 700;
          font-size: 14px;
          color: #333333;
          line-height: 20px;
          text-align: left;
          font-style: normal;
          text-transform: none;
        }

        .item_label {
          font-family: Source Han Sans, Source Han Sans;
          font-weight: 400;
          font-size: 14px;
          color: #222222;
          line-height: 20px;
          text-align: left;
          font-style: normal;
          text-transform: none;
        }

        .item_label_num {
          font-family: Source Han Sans, Source Han Sans;
          font-weight: 400;
          font-size: 14px;
          color: #999999;
          line-height: 20px;
          text-align: left;
          font-style: normal;
          text-transform: none;

          b {
            font-family: Source Han Sans, Source Han Sans;
            font-weight: 700;
            font-size: 20px;
            color: #222222;
            line-height: 29px;
            text-align: left;
            font-style: normal;
            text-transform: none;
          }
        }

        .item_label_percentage {
          font-family: Source Han Sans, Source Han Sans;
          font-weight: 400;
          font-size: 12px;
          color: #999999;
          line-height: 17px;
          text-align: left;
          font-style: normal;
          text-transform: none;
        }
      }
    }
  }

}
</style>