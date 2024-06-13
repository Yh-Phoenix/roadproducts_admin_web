<template>
  <div class="cgxc">
    <el-button v-print="print" type="primary">打印</el-button>
    <el-button @click="$router.go(-1)">返回</el-button>
    <div id="printWrap">
      <div class="content_info">
        <div class="title">
          路网运行保障日常巡查记录
        </div>
        <div class="secondary_title">
          <div class="title_item">
            <span class="font_bold">值班负责人:</span> {{ detailInfo.signer }}
          </div>
          <div class="title_item">
            <!-- 拿的巡查日期 -->
            {{ patrolDate }}
          </div>
          <div class="title_item">
            <span style="font-weight: bold;">NO:</span> {{ businessNo }}
          </div>
        </div>

        <table border="1" cellspacing="0px" align="center">

          <!-- 分为6列 -->
          <tr>
            <td class="font_bold">巡查车号</td>
            <td colspan="2">{{ detailInfo.patrolNub }}</td>
            <td class="font_bold">巡查员</td>
            <td colspan="2">{{ detailInfo.patrolUserName }}</td>
          </tr>

          <tr>
            <td class="font_bold">出车时间</td>
            <td colspan="2">{{ detailInfo.startTime }}</td>
            <td class="font_bold">出车里程指数</td>
            <td colspan="2">{{ detailInfo.startMileage }}</td>
          </tr>

          <tr>
            <td class="font_bold">收车时间</td>
            <td colspan="2">{{ detailInfo.endTime }}</td>
            <td class="font_bold">收车里程指数</td>
            <td colspan="2">{{ detailInfo.endMileage }}</td>
          </tr>

          <tr>
            <td class="font_bold">巡查路段</td>
            <td colspan="5">{{ detailInfo.patrolRoadName }} {{ detailInfo.roadDescStr }}</td>
          </tr>

          <tr>
            <td rowspan="10" class="font_bold ">
              <div class="col_text">
                <span>巡</span>
                <span>查</span>
                <span>记</span>
                <span>事</span>
              </div>

            </td>

            <td class="font_bold ">天气</td>
            <td colspan="4" class="text_left">
              {{ detailInfo.weatherName }}
            </td>

          </tr>

          <tr v-for="t in patrolTypeList" :key="t.value" v-show="t.label != '天气'">
            <td class="font_bold ">{{ t.label }}</td>
            <td colspan="4" class="text_left">{{ detailInfo.nodeList.find(item => item.patrolType == t.value) ?
      detailInfo.nodeList.find(item => item.patrolType == t.value).patrolAnomalyDesc : '正常' }}</td>
          </tr>
          <!-- <tr>
            <td class="font_bold ">公路路产</td>
            <td colspan="4" class="text_left">情</td>
          </tr>
          <tr>
            <td class="font_bold ">建筑控制区</td>
            <td colspan="4" class="text_left">情</td>
          </tr>
          <tr>
            <td class="font_bold ">桥梁</td>
            <td colspan="4" class="text_left">情</td>
          </tr>
          <tr>
            <td class="font_bold ">隧道</td>
            <td colspan="4" class="text_left">情</td>
          </tr>
          <tr>
            <td class="font_bold ">施工作业</td>
            <td colspan="4" class="text_left">情</td>
          </tr>
          <tr>
            <td class="font_bold ">交通事故</td>
            <td colspan="4" class="text_left">情</td>
          </tr>
          <tr>
            <td class="font_bold ">交通风险</td>
            <td colspan="4" class="text_left">情</td>
          </tr>
          <tr>
            <td class="font_bold ">其他</td>
            <td colspan="4" class="text_left">情</td>
          </tr> -->


        </table>
      </div>



    </div>
  </div>
</template>

<script>
import moment from 'moment';
import { getRoadNumReport } from '@/api/businessReport/index.js'
export default {
  dicts: ['patrol_type_v1', 'structure_type'],
  props: {
    dataInfo: {
      type: Object,
      default: {}
    }
  },

  data() {
    return {
      print: {
        id: "printWrap",
        popTitle: "", // 打印配置页上方标题
        extraHead: "", //最上方的头部文字，附加在head标签上的额外标签,使用逗号分隔
        preview: "", // 是否启动预览模式，默认是false（开启预览模式，可以先预览后打印）
        previewTitle: "", // 打印预览的标题（开启预览模式后出现）,
        previewPrintBtnLabel: "", // 打印预览的标题的下方按钮文本，点击可进入打印（开启预览模式后出现）
        zIndex: "", // 预览的窗口的z-index，默认是 20002（此值要高一些，这涉及到预览模式是否显示在最上面）
        previewBeforeOpenCallback() { }, //预览窗口打开之前的callback（开启预览模式调用）
        previewOpenCallback() { }, // 预览窗口打开之后的callback（开启预览模式调用）
        beforeOpenCallback() { }, // 开启打印前的回调事件
        openCallback() { }, // 调用打印之后的回调事件
        closeCallback() { }, //关闭打印的回调事件（无法确定点击的是确认还是取消）
        url: "",
        standard: "",
        extraCss: "",
      },
      detailInfo: {},
    };
  },

  computed: {
    patrolDate() {
      return moment(this.detailInfo.patrolDate).format('YYYY年MM月DD日')
    },

    // 编号查询
    businessNo() {
      // 去掉工单id的XC  然后再用正则匹配字母可得到 公司缩写
      let abbreviation = this.detailInfo?.businessId?.substring(2).match(/[a-zA-Z]+/g);
      //  时间
      let time = moment(this.detailInfo.createTime).format('YYMMDD')
      // 第几个工单  用时间去切割开  例："XCSTCS102892024061301".split('20240613') 得到 ['XCSTCS10289', '01']
      let num = this.detailInfo?.businessId?.split(moment(this.detailInfo.createTime).format('YYYYMMDD'))[1]
      let No = abbreviation + '-' + this.detailInfo.orgId + '-' + time + num
      return No
    },

    patrolTypeList() {
      let patrolType = this.detailInfo?.patrolType
      let arr = []
      switch (patrolType) {
        // 常规巡查
        case 0:
          arr = this.dict.type.patrol_type_v1
          break;

        // 专项巡查
        case 2:
          arr = this.dict.type.structure_type
          break;

        default:
          break;
      }

      return arr
    },

  },

  created() {


  },

  mounted() {


    this.detailInfo = JSON.parse(JSON.stringify(this.dataInfo))

    if (this.detailInfo.childList?.[0]?.nodeList?.[0]) {
      let item = this.detailInfo.childList?.[0]?.nodeList?.[0]
      let locationDesc = item.mileageLocationType == 0 ? 'k' + item.locationKm + '+' + item.locationM + 'm' : item.mileageLocationType == 1 ? 'k' + item.locationKm + '+' + item.locationM + 'm' + '--k' + item.endLocationKm + '+' + item.endLocationM + 'm' : item.mileageDesc

      this.detailInfo.roadDescStr = locationDesc + item.roadDirectionDesc + '巡查'
      //  console.log(this.detailInfo.roadDescStr);
    }
    getRoadNumReport({ deptId: this.detailInfo.orgId }).then(res => {
      console.log(res);
      if (res.data[0]) {
        let obj = res.data[0]

        if (obj.bridgeTotalCount > 0) {
           
        }

      }
    })

    console.log(this.detailInfo);
  },

  methods: {

  },
};
</script>

<style scoped lang="scss">
.cgxc {

  #printWrap {
    .content_info {
      width: 800px;
      margin: 0 auto;
      font-size: 16px;

      .font_bold {
        font-weight: bold;
      }

      table {
        width: 100%;

        tr {
          width: 100%;

          td {
            text-align: center;
            border: 1px solid #000;
            box-sizing: border-box;
            padding: 8px 5px;

            &:not([colspan]) {
              width: 16.66%;
            }

            &.text_left {
              text-align: left;
            }

            .col_text {
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;

              span {
                line-height: 4;
              }
            }
          }
        }
      }


      .title {
        text-align: center;
        font-weight: bold;
        font-size: 18px;

      }

      .secondary_title {
        display: flex;
        margin-top: 20px;
        padding: 0 8px;

        .title_item {
          flex: 1;

          &:first-child {
            text-align: left;
          }

          &:nth-child(2) {
            padding-left: 50px;
          }

          &:last-child {
            text-align: right;
          }
        }
      }


    }
  }

}


@media print {
  #printWrap {
    width: 210mm;
    /* A4 纸张宽度 */
    height: 297mm;
    /* A4 纸张高度 */
    margin: 0 auto;
    transform: scale(1);

    .no-print {
      display: none;
    }

    @page {
      size: auto A4 landscape;
      /* auto is the initial value */
      margin: 3mm;
      /* this affects the margin in the printer settings */
    }


    .content_info {
      width: 780px;
      margin: 0 auto;
      font-size: 16px;

      .font_bold {
        font-weight: bold;
      }

      table {
        width: 100%;

        tr {
          width: 100%;

          td {
            text-align: center;
            border: 1px solid #000;
            box-sizing: border-box;
            padding: 8px 5px;

            &:not([colspan]) {
              width: 16.66%;
            }

            &.text_left {
              text-align: left;
            }

            .col_text {
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;

              span {
                line-height: 4;
              }
            }
          }
        }
      }


      .title {
        text-align: center;
        font-weight: bold;
        font-size: 18px;
      }

      .secondary_title {
        display: flex;
        margin-top: 20px;
        padding: 0 8px;

        .title_item {
          flex: 1;

          &:first-child {
            text-align: left;
          }

          &:nth-child(2) {
            padding-left: 50px;
          }

          &:last-child {
            text-align: right;
          }
        }
      }


    }
  }
}
</style>