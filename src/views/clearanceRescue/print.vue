<!-- 清障命令 -->
<template>
  <div class="app-container" v-if="info">
    <el-button v-print="print" type="primary">打印</el-button>
    <el-button @click="goback">返回</el-button>
    <div id="printWrap">
      <h2>清障命令</h2>
      <div class="title">
        <div>签发人:{{ info.signer }}</div>
        <div>{{ info.singDate }}</div>
        <div>No:{{ info.workNumber }}</div>
      </div>
      <div class="th1">
        <span class="left">清障车号</span>
        <span>{{ info.wreckerNumber }}</span>
        <span class="left">司&emsp;机</span>
        <span>{{ info.driver }}</span>
        <span class="left">清障员</span>
        <span>{{ info.personnel }}</span>
      </div>
      <div class="th1">
        <span class="left" style="flex:2.5">清障路段</span>
        <span style="flex:5.5">{{ info.section }}</span>
        <span class="left" style="flex:3">命令由来</span>
        <span style="flex:5.5">{{ info.sourceValue }}</span>
      </div>
      <div class="th1">
        <!-- <span class="left" style="flex:2.5"></span> -->
        <span class="left" style="flex:8">{{ info.rescuedWreckerNumber }}被清车辆</span>
        <span class="left" style="flex:3">出车时间</span>
        <span style="flex:5.5">{{ info.departureDate }}</span>
      </div>
      <div class="th1 th2">
        <span class="left" style="flex:1">车号</span>
        <span class="left" style="flex:3">{{ info.wreckerNumber }}</span>
        <div style="flex:4;border-right: 1px solid #000;">
          <div style="height: 40px;display: flex;border-bottom: 1px solid #000;">
            <span style="height: 40px;flex: 1;">方向</span>
            <span style="height: 40px;flex: 3;">{{ info.direction }}</span>
          </div>
          <div style="height: 40px;display: flex;">
            <span style="height: 40px;flex: 1;">车型</span>
            <span style="height: 40px;flex: 3;"> {{ info.rescueVehicleList.map(t=>t.vehicleTypeName).join(',') }}</span>
          </div>
        </div>
        <span class="left" style="flex:3">出车里程指数</span>
        <span style="flex:5.5">{{ info.departureMileage }}</span>
      </div>
      <div class="line">
        <div class="xuxian"></div>
        <div class="text">装</div>
        <div class="dxian"></div>
        <div class="text">订</div>
        <div class="dxian"></div>
        <div class="text">线</div>
        <div class="xuxian"></div>
      </div>
      <h2 style="margin-top: 40px">清障命令</h2>
      <div class="title">
        <div>签发人:{{ info.signer }}</div>
        <div>{{ info.singDate }}</div>
        <div>No:{{ info.workNumber }}</div>
      </div>
      <div class="th1">
        <span class="left">清障车号</span>
        <span>{{ info.wreckerNumber }}</span>
        <span class="left">司&emsp;机</span>
        <span>{{ info.driver }}</span>
        <span class="left">清障员</span>
        <span>{{ info.personnel }}</span>
      </div>
      <div class="th1">
        <span class="left">清障路段</span>
        <span>{{ info.section }}</span>
        <span style="flex:11">{{ info.rescuedWreckerNumber||'被清车辆' }}</span>
      </div>
      <div class="th1">
        <span class="left">命令由来</span>
        <span>{{ info.sourceValue }}</span>
        <span class="left">车号</span>
        <span>{{ info.wreckerNumber }}</span>
        <div style="flex:5.5;">
          <div style="height: 20px;line-height: 20px;display: flex;border-bottom: 1px solid #000;">
            <span style="height: 20px;line-height: 20px;flex: 2.5;line-height: 20px;">方向</span>
            <span style="height:20px;line-height: 20px;flex: 3;">{{ info.direction }}</span>
          </div>
          <div style="height: 20px;line-height: 20px;display: flex;">
            <span style="height: 20px;line-height: 20px;flex: 2.5;">车型</span>
            <span style="height: 20px;line-height: 20px;flex: 3;"> {{ info.rescueVehicleList.map(t=>t.vehicleTypeName).join(',') }}</span>
          </div>
        </div>
      </div>
      <div class="th1">
        <span class="left">出车时间</span>
        <span>{{ info.departureDate }}</span>
        <span class="left">出车里程指数</span>
        <span>{{ info.departureMileage }}</span>
        <span class="left">清障注意事项</span>
        <span>{{ info.note }}</span>
      </div>
      <div class="th1">
        <span class="left">收车时间</span>
        <span>{{ info.collectionDate }}</span>
        <span class="left">收车里程指数</span>
        <span>{{ info.collectionMileage }}</span>
        <span class="left">加油</span>
        <span>{{ info.refuel }}</span>
      </div>
      <div class="th1 th4">
        <div class="text">
          <div>清</div>
          <div>障</div>
          <div>记</div>
          <div>事</div>
        </div>
        <div class="text2">
          {{ info.record }}
        </div>
      </div>
      <div class="th1" style="border-bottom: 1px solid #000;">
        <span class="left">清障人员签名</span>
        <span style="flex:14;"></span>
      </div>
      <div class="th1" style="margin-top:60px">
        <span class="left" style="flex:2.5">司机姓名</span>
        <span style="flex:5.5">{{ info.rescueVehicleList.map(t=>t.rescuedName).join(',') }}</span>
        <span class="left" style="flex:3">电话</span>
        <span style="flex:5.5">{{ info.rescueVehicleList.map(t=>t.rescuedPhone).join(',') }}</span>
      </div>
      <div class="th1">
        <span class="left" style="flex:2.5">车牌号</span>
        <span style="flex:5.5">{{ info.rescueVehicleList.map(t=>t.rescuedWreckerNumber).join(',') }}</span>
        <!-- <span class="left" style="flex:3">发票号</span> -->
        <!-- <span style="flex:5.5">{{ info.invoiceNum }}</span> -->
      </div>
      <div class="th1">
        <span style="flex:8">到达照片</span>
        <span style="flex:8.5">现场作业照片</span>
      </div>
      <div class="th1 th10">
        <div class="imgx" style="flex:8;border-right: 1px solid #000;">
          <img :src="imgUrl + info.ddimg" style="height:auto;max-width: 200px;object-fit: cover;" alt="">
        </div>
        <div class="imgx" style="flex:8.5;">
          <img :src="imgUrl + info.xcimg" style="height:auto;max-width: 200px;object-fit: cover;" alt="">
        </div>
      </div>
      <div class="th1">
        <span style="flex:8">被清车辆拖至目的地照片</span>
        <span style="flex:8.5">收费凭证照片</span>
      </div>
      <div class="th1 th10" style="border-bottom: 1px solid #000;">
        <div class="imgx" style="flex:8;border-right: 1px solid #000;">
          <img :src="imgUrl + info.jsimg" style="height:auto;max-width: 200px;object-fit: cover;" alt="">
        </div>
        <div class="imgx" style="flex:8.5;">
          <img :src="imgUrl + info.invoicePic" style="height:auto;max-width: 200px;object-fit: cover;" alt="">
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getInfo } from '@/api/clearanceRescue/index.js'
export default {
  data() {
    return {
      imgUrl: process.env.VUE_APP_BASE_API,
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
      info: ''
    };
  },
  mounted() {
    this.getData();
  },
  methods: {
    goback() {
      this.$router.go(-1)
    },
    async getData() {
      const id = this.$route.query.id;
      if (!id) return;
      const res = await getInfo(id);
      this.info = res.data
      this.info.ddimg = this.info.nodeList.filter(e => e.rStatus == 2)[0]?.fileList[0]?.fileUrl
      this.info.xcimg = this.info.nodeList.filter(e => e.rStatus == 3)[0]?.fileList[0]?.fileUrl
      this.info.jsimg = this.info.nodeList.filter(e => e.rStatus == 4)[0]?.fileList[0]?.fileUrl
      console.log(this.info)
    },
  },
};
</script>

<style lang="scss" scoped>
#printWrap {
  // margin-top: -200px;
  // transform: scale(0.8);

  h2 {
    font-weight: bold;
    margin-top: 34px;
  }

  box-sizing: border-box;
  width: 595px;
  // height: 842px;
  margin: 0 auto;
  padding: 20px;
  text-align: center;
  font-size: 12px;
  line-height: 1.5;
  // margin-top: -180px;

  .title {
    padding: 0 20px;
    display: flex;
    justify-content: space-between;
    margin-bottom: 4px;
  }

  .th1 {
    border: 1px solid #000;
    border-bottom: none;
    display: flex;

    span {
      flex: 3;
      border-right: 1px solid #000;
      height: 40px;
      line-height: 40px;

      &:last-child {
        border: none;
      }
    }

    .left {
      flex: 2.5;
    }
  }

  .th10 {
    height: 250px;

    .imgx {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 250px;
    }
  }

  .th2 {
    min-height: 80px;
    border-bottom: 1px solid #000;

    span {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 80px;

      &:nth-child(1) {
        flex: 1;
        display: flex;
        flex-direction: column;
      }

      &:nth-child(2) {
        flex: 4;
      }

      &:nth-child(3) {
        flex: 1;
      }

      &:nth-child(4) {
        flex: 3;
      }
    }
  }

  .th3 {
    span {
      &:nth-child(1) {
        flex: 1;
      }

      &:nth-child(2) {
        flex: 4;
      }
    }
  }

  .th4 {
    display: flex;
    min-height: 400px;

    .text {
      flex: 2.5;
      display: flex;
      flex-direction: column;
      justify-content: center;
      border-right: 1px solid #000;

      div {
        margin: 6px 0;
      }
    }

    .text2 {
      flex: 14;
    }
  }


  .th6 {
    .name {
      flex: 2;
    }

    .text {
      flex: 3;
    }
  }

  .th7 {
    min-height: 80px;
    border-bottom: 1px solid #000;

    span {
      height: 80px;
    }

    .name {
      flex: 2;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .text {
      flex: 8;
    }
  }

  .line {
    margin: 40px 0;
    display: flex;
    justify-content: center;
    width: 100%;
    font-size: 12px;
    font-weight: bold;

    .xuxian {
      width: 140px;
      border-bottom: 2px dotted #000;
      margin-bottom: 4px;
    }

    .dxian {
      width: 60px;
      border-bottom: 2px dotted #000;
      margin-bottom: 4px;
    }

    .text {
      padding: 0 2px;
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
  }
}
</style>