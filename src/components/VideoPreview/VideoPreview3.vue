<template>
  <div class="container"  ref="playWndBox">
    <el-dialog
      title="视频预览"
      :visible.sync="isShow"
      :isShow="show"
      @close="setCloseDialog"
      top="30vh"
      class="xVideoDia"
      append-to-body
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <div class="right">
        <!-- 视频数据站位 -->
        <div
          id="playWnd"
          class="playWnd"
          :style="{ height: playWndHeight + 'px', width: playWndWidth + 'px' }"
        ></div>
      </div>
    </el-dialog>
  </div>
</template>
<script>
// 申明公用变量 摄像头实例对景象，为了便利援用 界说在全局
import { reqFindCameraPage } from "@/api/roadSecurity/index.js";

let oWebControl = null;
var initCount = 0;
var pubKey = "";
var bNormalClose = false
export default {
  props: {
    show: {
      type: Boolean,
      default: false,
    },
    videoMap: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  watch: {
    show() {
      this.isShow = this.show;
    },
    videoMap: {
      handler(newName, oldName) {
        this.rowMap = newName;
      },
      immediate: true,
    },
  },
  data() {
    return {
      playWndHeight: 600, // 视频盒子的高度
      playWndWidth:  900, // 视频盒子的宽度
      isShowLoading: false,
      isShow: this.show,
      rowMap: this.videoMap,
    };
  },
  mounted() {
    this.playWndHeight =600 ; // 初次加载时的到父容器的高度
    this.playWndWidth =  900; // 初次加载时的到父容器的宽度
    this.$nextTick(() => {
      // 初始化摄像头
      this.initPlugin();
   
    // 监听resize变乱，使插件窗口尺寸追随DIV窗口变更
    window.addEventListener("resize", () => {
      if (oWebControl != null) {
        if (this.$refs.playWndBox)
          oWebControl.JS_Resize(
            this.$refs.playWndBox.clientWidth,
            this.$refs.playWndBox.clientHeight
          );
      }
    });
    this.getData()
  });
  },
  methods: {

    setCloseDialog() {
      this.$emit("update:show", false);
      oWebControl.JS_RequestInterface({
        funcName: "stopAllPreview",
      });
      if (oWebControl) {
        oWebControl.JS_HideWnd(); // 先让窗口隐藏，规避可能的插件窗口滞后于浏览器消失问题
        oWebControl.JS_Disconnect().then(
          function () {
            // 断开与插件服务连接成功
            // console.log(`1----------------`)
          },
          function () {
            // 断开与插件服务连接失败
            // console.log(`2----------------`)
          }
        );
      }
      oWebControl = null;
    },

    // 创立播放实例
    initPlugin() {
      let that = this;
      oWebControl = new window.WebControl({
        szPluginContainer: "playWnd", // 指定容器id
        iServicePortStart: 15900, // 指定起止端标语，倡议应用该值
        iServicePortEnd: 15909,
        szClassId: "23BF3B0A-2C56-4D97-9C03-0CB103AA8F11", // 用于IE10应用ActiveX的clsid
        cbConnectSuccess: () => {
          // 创立WebControl实例胜利
          oWebControl
            .JS_StartService("window", {
              // WebControl实例创立胜利后须要启动效劳
              dllPath: "./VideoPluginConnect.dll", // 值"./VideoPluginConnect.dll"写逝世
            })
            .then(
              function () {
                // 启动插件效劳胜利
                oWebControl.JS_SetWindowControlCallback({
                  // 设置新闻回调
                  cbIntegrationCallBack: that.cbIntegrationCallBack,
                });
                oWebControl.JS_CreateWnd("playWnd", 0, 0).then(function () {
                  //JS_CreateWnd创立视频播放窗口，宽高可设定 默许设置为0 打消初始化闪利剑成绩
                  that.init();
                  // 创立播放实例胜利后初始化
                });
              },
              function () {
                // 启动插件效劳掉败
              }
            );
        },
        cbConnectError: function () {
          // 创立WebControl实例掉败
          oWebControl = null;
          that.$message.warning("插件未启动，正在实验启动，请稍候...");
          window.WebControl.JS_WakeUp("VideoWebPlugin://");
          // 顺序未启动时履行error函数，采取wakeup来启动顺序
          initCount++;
          if (initCount < 3) {
            setTimeout(function () {
              that.initPlugin();
            }, 3000);
          } else {
            that.$message.warning("插件启动掉败，请检讨插件能否装置！");
          }
        },
        cbConnectClose: () => {
          // 异样断开：
          bNormalClose = false;
          // JS_Disconnect畸形断开：
          bNormalClose = true;
          console.log("cbConnectClose");
          oWebControl = null;
        },
      });
    },
    // 初始化
    init() {
      let that = this;
      this.getPubKey(() => {
        var appkey = "23178514"; //综合安防治理平台供给的appkey，必填
        var secret = this.setEncrypt("QFnaLQaWelnfC52E3LA1"); //综合安防治理平台供给的secret，必填
        var ip = "59.49.106.171"; //综合安防治理平台IP地点，必填
        var playMode = 0; //初始播放形式：0-预览，1-回放
        var port = 50443; //综合安防治理平大驾口，若启用HTTPS协定，默许443
        var snapDir = "D:\\Snap"; //抓图存储门路
        var videoDir = "D:\\Video"; //紧迫录像或录像剪辑存储门路
        var layout = "1x1"; //playMode指定形式的规划
        var enableHTTPS = 1; //能否启用HTTPS协定与综合安防治理平台交互，这里老是填1
        var encryptedFields = "secret"; //加密字段，默许加密范畴为secret
        var showToolbar = 1; //能否表现东西栏，0-不表现，非0-表现
        var showSmart = 1; //能否表现智能信息（如设置挪动侦测后画面上的线框），0-不表现，非0-表现
        var buttonIDs =
          "0,16,256,257,258,259,260,512,513,514,515,516,517,768,769"; //自界说东西条按钮 //
        var toolBarButtonIDs = "2049,2304"; // 东西栏上自界说按钮
        oWebControl
          .JS_RequestInterface({
            funcName: "init",
            argument: JSON.stringify({
              appkey: appkey, //API网关供给的appkey
              secret: secret, //API网关供给的secret
              ip: ip, //API网关IP地点
              playMode: playMode, //播放形式（决议表现预览仍是回放界面）
              port: port, //端口
              snapDir: snapDir, //抓图存储门路
              videoDir: videoDir, //紧迫录像或录像剪辑存储门路
              layout: layout, //规划
              enableHTTPS: enableHTTPS, //能否启用HTTPS协定
              encryptedFields: encryptedFields, //加密字段
              showToolbar: showToolbar, //能否表现东西栏
              showSmart: showSmart, //能否表现智能信息
              buttonIDs, //自界说东西条按钮
            }),
          })
          .then(function (oData) {
            console.log(oData);
            oWebControl.JS_Resize(that.playWndWidth, that.playWndHeight); // 初始化后resize一次，躲避firefox下初次表现窗口后插件窗口未与DIV窗口重合成绩
            // 一出去就暗藏
            oWebControl.JS_HideWnd(); // 先让窗口暗藏，躲避可能的插件窗口滞后于阅读器消散成绩
          });
      });
    },
    // 获取公钥
    getPubKey(callback) {
      oWebControl
        .JS_RequestInterface({
          funcName: "getRSAPubKey",
          argument: JSON.stringify({
            keyLength: 1024,
          }),
        })
        .then(function (oData) {
          console.log(oData);
          if (oData.responseMsg.data) {
            pubKey = oData.responseMsg.data;
            callback();
          }
        });
    },
    // RSA 加密
    setEncrypt(value) {
      var encrypt = new window.JSEncrypt();
      encrypt.setPublicKey(pubKey);
      return encrypt.encrypt(value);
    },
    // 回调的新闻
    cbIntegrationCallBack(oData) {
      let { responseMsg: type, responseMsg: msg } = oData;
      if (type === "error") {
        console.log(
          type,
          msg,
          this.dateFormat(new Date(), "yyyy-MM-dd hh:mm:ss")
        );
      } else {
        console.log(
          type,
          msg,
          this.dateFormat(new Date(), "yyyy-MM-dd hh:mm:ss")
        );
      }
    },

    async getData() {
      // console.log(this.rowMap);
      let obj = {
        patrolNub: this.rowMap?.vehcli,
        // patrolNub: "晋A12345",
        pageNo: "1",
        pageSize: "99",
      };
      let res = await reqFindCameraPage(obj);
      let ls = res?.data?.list;
      this.startPreview(ls?.[0].indexCode)
    },

    // 预览
    startPreview(cameraCode) {
      // 点击查问后表现
      oWebControl.JS_ShowWnd();
      
      var cameraIndexCode = cameraCode; //获取输入的监控点编号值，必填
      console.log(cameraCode);
      var streamMode = 0; //奴才码流标识：0-主码流，1-子码流
      var transMode = 1; //传输协定：0-UDP，1-TCP
      var gpuMode = 0; //能否启用GPU硬解，0-不启用，1-启用
      var wndId = -1; //播放窗口序号（在2x2以上规划下可指定播放窗口）
      cameraIndexCode = cameraIndexCode.replace(/(^\s*)/g, "");
      cameraIndexCode = cameraIndexCode.replace(/(\s*$)/g, "");
      oWebControl.JS_RequestInterface({
        funcName: "startPreview",
        argument: JSON.stringify({
          cameraIndexCode: cameraIndexCode,
          //监控点编号
          streamMode: streamMode,
          //奴才码流标识
          transMode: transMode,
          //传输协定
          gpuMode: gpuMode,
          //能否开启GPU硬解
          wndId: wndId, //可指定播放窗口
        }),
      });
    },
    // 结束全体预览
    stopAllPreview() {
      oWebControl.JS_RequestInterface({
        funcName: "stopAllPreview",
      });
    },
    // 格局化时光
    dateFormat(oDate, fmt) {
      var o = {
        "M+": oDate.getMonth() + 1, //月份
        "d+": oDate.getDate(), //日
        "h+": oDate.getHours(), //小时
        "m+": oDate.getMinutes(), //分
        "s+": oDate.getSeconds(), //秒
        "q+": Math.floor((oDate.getMonth() + 3) / 3), //季度
        S: oDate.getMilliseconds(), //毫秒
      };
      if (/(y+)/.test(fmt)) {
        fmt = fmt.replace(
          RegExp.$1,
          (oDate.getFullYear() + "").substr(4 - RegExp.$1.length)
        );
      }
      for (var k in o) {
        if (new RegExp("(" + k + ")").test(fmt)) {
          fmt = fmt.replace(
            RegExp.$1,
            RegExp.$1.length == 1
              ? o[k]
              : ("00" + o[k]).substr(("" + o[k]).length)
          );
        }
      }
      return fmt;
    },
  },

  destroyed() {
    // 组件烧毁后
    if (oWebControl != null) {
      oWebControl.JS_HideWnd(); // 先让窗口暗藏，躲避可能的插件窗口滞后于阅读器消散成绩
      oWebControl.JS_RequestInterface({ funcName: "destroyWnd" }); // 烧毁以后播放的视频
      oWebControl.JS_Disconnect(); // 断开与插件效劳衔接
    }
  },
};
</script>

<style scoped lang="scss">
.playWnd {
  margin: 0;
  width: 900px;
  height: 600px;
}
</style>
