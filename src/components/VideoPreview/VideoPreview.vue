<template>
  <div class="container">
    <el-dialog :show-close="false" :visible.sync="isShow" :isShow="show" @close="setCloseDialog" top="10vh"
      class="xVideoDia" append-to-body :close-on-click-modal="false" :close-on-press-escape="false">



      <!-- 自定义title -->
      <div slot="title" class="header-title">
        <span class="title-text">视频预览 </span>
        <span class="title-close" @click="setCloseDialog">x</span>
      </div>

      <div class="title_info">

        <div class="left" >

          <span style="margin-right: 5px;">
            [{{ rowMap.title }}] {{ rowMap.vehcli }}
          </span>

          <el-select ref="searchSelect" :popper-class="'type_popper'" :filter-method="handleInput"
            v-model="maintenanceType" placeholder="请选择维护类型" filterable clearable v-if="!rowMap.drone">
            <el-option v-for="dict in dict.type.vehicle_clean" :key="dict.value" :label="dict.label"
              :value="dict.label" />
          </el-select>

          <img @click="sendVehicleMaintenanceRemind" src="../../assets/images/v1.6_home/send.png" alt=""
            style="width: 8;height: 8;margin-left: 10px;cursor: pointer;" v-if="!rowMap.drone">
        </div>

        <div class="right">
          {{ rowMap.typeName }}
        </div>

      </div>

      <div v-if="isShow && videoMap.devicePlatform == 1" id="playWnd" class="playWnd"
        style="position: absolute; z-index: 998;">
      </div>
      <div v-else-if="isShow && videoMap.devicePlatform != 1" class="playWnd" style="margin-top: 15px; width: 900px;
    ">
        <FlvVideoPlayer ref="VideoPlayerPY" :devicePlatform="rowMap.devicePlatform" :plate="rowMap.vehcli" :drone="rowMap.drone" :vehicleIndexCode="rowMap.vehicleIndexCode"/>
      </div>

    </el-dialog>


  </div>
</template>

<script>
// import "./js/jsencrypt.min.js";
// import "./js/jquery-3.7.1.min.js"
// import "./js/web-control_1.2.5.min.js";
//声明公用变量
var oWebControl;
var initCount = 0;
var pubKey = "";
var video_w = 900;
var video_h = 600;
import {
  getChannels,
  getFindUrl
} from "@/api/roadSecurity/index.js";
import { vehicleMaintenanceRemind } from "@/api/home";
const FlvVideoPlayer = () => import("@/components/VideoPreview/FlvVideoPlayer");
export default {
  dicts: ['vehicle_clean'],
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
    type: {
      type: Number,
      default: 0
    },
    width: {
      type: Number,
      default: 900
    },
    height: {
      type: Number,
      default: 600
    },
  },



  // 自定义指令
  directive: {
    isLength: {
      bind: function (el, binding, vnode) {
        console.log(el);
        const input = el.getElementsByTagName("input")[0];
        if (input) {
          input.setAttribute("maxlength", binding.value);
        }
      },
    }
  },

  watch: {

    show(n) {
      this.isShow = n;
      // 如果关闭了弹窗 对应的插件弹窗也需要隐藏
      if (!n) {
        // oWebControl.JS_HideWnd();

        oWebControl = undefined
        return
      }
      // 用于获取流接口（判断是否中断请求 如果弹窗关闭则中断）
      sessionStorage.setItem('closeVideo', false)
    },
    videoMap: {
      handler(newName, oldName) {
        this.rowMap = newName;
      },
      immediate: true,
    },
  },
  components: { FlvVideoPlayer },
  data() {
    return {
      // 维护类型
      maintenanceType: undefined,
      isShowLoading: false,
      isShow: this.show,
      rowMap: this.videoMap,
      indexCodeList: [],
      timer: null,

    };
  },
  created() { },
  mounted() {
    
    // 只有海康视频才走下面
    if (this.rowMap && this.rowMap.devicePlatform != 1) {
      // 用于获取流接口（判断是否中断请求 如果弹窗关闭则中断）
      sessionStorage.setItem('closeVideo', false)
      return
    }

    this.$nextTick(function () {
      video_w = this.width
      video_h = this.height
      let that = this;
      that.getData();
      this.timer = setTimeout(() => {
        $(window).resize(function () {
          if (oWebControl != null) {
            oWebControl.JS_Resize(video_w, video_h);
            that.setWndCover();
          }
        });
        $(window).scroll(function () {
          if (oWebControl != null) {
            oWebControl.JS_Resize(video_w, video_h);
            that.setWndCover();
          }
        });
        // console.log(this.indexCodeList)
      }, 80);
    });

  },
  methods: {
    // 处理输入框内容 
    handleInput(str) {

      // 限制长度
      this.maintenanceType = str.length > 20 ? str.substr(0, 20) : str
      this.$refs.searchSelect.$data.selectedLabel = this.maintenanceType

    },

    // 发送方法
    sendVehicleMaintenanceRemind() {
      let user = this.$store.getters.userInfo
      // console.log(user);

      if (!this.maintenanceType) {
        this.$message.warning('请选择维护类型')
        return
      }

      let param = {
        licensePlate: this.rowMap.vehcli,
        id: this.rowMap.id,
        vehicleType: this.rowMap.type == 1 ? 'XC' : 'QZ',
        userIds: String(user.userId),
        userNames: String(user.userName),
        project: this.maintenanceType
      }


      vehicleMaintenanceRemind(param).then(res => {
        if (res.code == 200) {
          // this.$message.success(res.msg)
          this.$message.success('发送成功')
          this.maintenanceType = ''
        }
        // }else if (res.code==500) {
        //     this.$message.error(res.msg)
        // }
      })
    },




    // clickSend() {
    //   // 先关闭视频弹窗
    //   this.setCloseDialog()
    //   // 然后再发送弹窗
    //   window.icon_click('send')
    // },

    async getData() {
      // console.log(this.rowMap);
      let obj = {
        patrolNub: this.rowMap?.vehcli,
        // patrolNub: "晋A12345",
        // pageNo: "1",
        // pageSize: "99",
      };





      // 获取监控点的indexCode
      let res = await getChannels(this.rowMap.vehcli);

      // console.log(res);
      // let ls = res?.data?.list;
      this.indexCodeList = res?.data?.map(t => t.channelId);

      // 根据设备编号获取流
      // let res3 = await getFindUrl(this.indexCodeList[0].indexCode)
      // console.log(res3);
      this.initPlugin(() => this.setOpenVideo(this.indexCodeList));
      // this.initPlugin(()=>this.setOpenVideo([{indexCode:'dcf38a43648d405fbe48bc314a680c51'}]));

      // if (this.rowMap?.startTimeStamp) this.setOpenVideo2(ls);
      // else this.setOpenVideo(ls);
    },
    // 预览方法
    setOpenVideo(ls) {
      if (ls.length <= 0) {
        return
      }


      // 迭代监控点列表
      ls.forEach((cameraIndexCode, index) => {
        let streamMode = 0; // 主子码流标识：0-主码流，1-子码流
        let ezvizDirect = 0; // 主子码流标识：0-主码流，1-子码流
        let transMode = 1; // 传输协议：0-UDP，1-TCP
        let cascade = 1; // 传输协议：0-UDP，1-TCP
        let gpuMode = 0; // 是否启用GPU硬解，0-不启用，1-启用
        let wndId = index; // 播放窗口序号，根据索引设置

        oWebControl.JS_RequestInterface({
          funcName: "startPreview",
          argument: JSON.stringify({
            cameraIndexCode: cameraIndexCode.trim(), // 监控点编号，去除多余空格
            streamMode: streamMode, // 主子码流标识
            transMode: transMode, // 传输协议
            gpuMode: gpuMode, // 是否开启GPU硬解
            wndId: wndId + 1, // 窗口序号
            ezvizDirect: ezvizDirect, // 可指定播放窗口
            cascade: cascade, // 可指定播放窗口
          }),
        });
      })

      return
      // console.log("实时");
      let cameraIndexCode = ls[0]; //获取输入的监控点编号值，必填

      // let cameraIndexCode = 'f8ffd62203bf4fc5af230261d273a855'; //获取输入的监控点编号值，必填
      let streamMode = 0; //主子码流标识：0-主码流，1-子码流
      let ezvizDirect = 0; //主子码流标识：0-主码流，1-子码流
      let transMode = 1; //传输协议：0-UDP，1-TCP
      let cascade = 1; //传输协议：0-UDP，1-TCP
      let gpuMode = 0; //是否启用GPU硬解，0-不启用，1-启用
      let wndId = -1; //播放窗口序号（在2x2以上布局下可指定播放窗口）
      // cameraIndexCode = cameraIndexCode.replace(/(^\s*)/g, "");
      // cameraIndexCode = cameraIndexCode.replace(/(\s*$)/g, "");

      oWebControl.JS_RequestInterface({
        funcName: "startPreview",
        argument: JSON.stringify({
          cameraIndexCode: cameraIndexCode, //监控点编号
          streamMode: streamMode, //主子码流标识
          transMode: transMode, //传输协议
          gpuMode: gpuMode, //是否开启GPU硬解
          wndId: wndId, //可指定播放窗口
          ezvizDirect: ezvizDirect, //可指定播放窗口
          cascade: cascade, //可指定播放窗口
        }),
      });
    },

    // 回放方法
    setOpenVideo2(ls) {
      console.log("回显");
      let cameraIndexCode = ls?.[0].indexCode; //获取输入的监控点编号值，必填
      // let cameraIndexCode = 'f8ffd62203bf4fc5af230261d273a855'; //获取输入的监控点编号值，必填
      // let streamMode = 0; //主子码流标识：0-主码流，1-子码流
      let ezvizDirect = 0; //主子码流标识：0-主码流，1-子码流
      let transMode = 1; //传输协议：0-UDP，1-TCP
      let cascade = 0; //传输协议：0-UDP，1-TCP
      let gpuMode = 0; //是否启用GPU硬解，0-不启用，1-启用
      let wndId = -1; //播放窗口序号（在2x2以上布局下可指定播放窗口）
      let startTimeStamp = this.rowMap?.startTimeStamp;
      let endTimeStamp = this.rowMap?.endTimeStamp;
      let playTimeStamp = this.rowMap?.playTimeStamp;
      let recordLocation = 1;

      oWebControl.JS_RequestInterface({
        funcName: "startPreview",
        argument: JSON.stringify({
          cameraIndexCode: cameraIndexCode, //监控点编号
          // streamMode: streamMode, //主子码流标识
          transMode: transMode, //传输协议
          gpuMode: gpuMode, //是否开启GPU硬解
          wndId: wndId, //可指定播放窗口
          ezvizDirect: ezvizDirect, //可指定播放窗口
          cascade: cascade, //可指定播放窗口
          startTimeStamp: startTimeStamp,
          endTimeStamp: endTimeStamp,
          playTimeStamp: playTimeStamp,
          recordLocation: recordLocation,
        }),
      });
    },
    setWndCover() {
      var iWidth = $(window).width();
      var iHeight = $(window).height();
      var oDivRect = $("#playWnd")?.get(0)?.getBoundingClientRect();

      var iCoverLeft = oDivRect.left < 0 ? Math.abs(oDivRect.left) : 0;
      var iCoverTop = oDivRect.top < 0 ? Math.abs(oDivRect.top) : 0;
      var iCoverRight =
        oDivRect.right - iWidth > 0 ? Math.round(oDivRect.right - iWidth) : 0;
      var iCoverBottom =
        oDivRect.bottom - iHeight > 0
          ? Math.round(oDivRect.bottom - iHeight)
          : 0;

      iCoverLeft = iCoverLeft > video_w ? video_w : iCoverLeft;
      iCoverTop = iCoverTop > video_h ? video_h : iCoverTop;
      iCoverRight = iCoverRight > video_w ? video_w : iCoverRight;
      iCoverBottom = iCoverBottom > video_h ? video_h : iCoverBottom;

      oWebControl.JS_RepairPartWindow(0, 0, video_w + 1, video_h); // 多1个像素点防止还原后边界缺失一个像素条
      if (iCoverLeft != 0) {
        oWebControl.JS_CuttingPartWindow(0, 0, iCoverLeft, video_h);
      }
      if (iCoverTop != 0) {
        oWebControl.JS_CuttingPartWindow(0, 0, video_w + 1, iCoverTop); // 多剪掉一个像素条，防止出现剪掉一部分窗口后出现一个像素条
      }
      if (iCoverRight != 0) {
        oWebControl.JS_CuttingPartWindow(
          video_w - iCoverRight,
          0,
          iCoverRight,
          video_h
        );
      }
      if (iCoverBottom != 0) {
        oWebControl.JS_CuttingPartWindow(
          0,
          video_h - iCoverBottom,
          video_w,
          iCoverBottom
        );
      }
    },
    setVideoOpen() {
      var cameraIndexCode = ""; //获取输入的监控点编号值，必填
      var streamMode = 0; //主子码流标识：0-主码流，1-子码流
      var transMode = 1; //传输协议：0-UDP，1-TCP
      var gpuMode = 0; //是否启用GPU硬解，0-不启用，1-启用
      var wndId = -1; //播放窗口序号（在2x2以上布局下可指定播放窗口）

      cameraIndexCode = cameraIndexCode.replace(/(^\s*)/g, "");
      cameraIndexCode = cameraIndexCode.replace(/(\s*$)/g, "");

      oWebControl.JS_RequestInterface({
        funcName: "startPreview",
        argument: JSON.stringify({
          cameraIndexCode: cameraIndexCode, //监控点编号
          streamMode: streamMode, //主子码流标识
          transMode: transMode, //传输协议
          gpuMode: gpuMode, //是否开启GPU硬解
          wndId: wndId, //可指定播放窗口
        }),
      });
    },
    initPlugin(callback) {
      let that = this;
      oWebControl = new WebControl({
        szPluginContainer: "playWnd", // 指定容器id
        iServicePortStart: 15900, // 指定起止端口号，建议使用该值
        iServicePortEnd: 15900,
        szClassId: "23BF3B0A-2C56-4D97-9C03-0CB103AA8F11", // 用于IE10使用ActiveX的clsid
        cbConnectSuccess: function () {
          // 创建WebControl实例成功
          oWebControl
            .JS_StartService("window", {
              // WebControl实例创建成功后需要启动服务
              dllPath: "./VideoPluginConnect.dll", // 值"./VideoPluginConnect.dll"写死
            })
            .then(
              function () {
                // 启动插件服务成功
                oWebControl.JS_SetWindowControlCallback({
                  // 设置消息回调
                  cbIntegrationCallBack: that.cbIntegrationCallBack,
                });

                oWebControl.JS_CreateWnd("playWnd", video_w, video_h).then(function () {
                  //JS_CreateWnd创建视频播放窗口，宽高可设定
                  that.init(callback); // 创建播放实例成功后初始化
                });
              },
              function () {
                // 启动插件服务失败
                console.log('启动插件服务失败');
              }
            );
        },
        cbConnectError: function () {
          // 创建WebControl实例失败
          oWebControl = null;
          $("#playWnd").html("插件未启动，正在尝试启动，请稍候...");
          WebControl.JS_WakeUp("VideoWebPlugin://"); // 程序未启动时执行error函数，采用wakeup来启动程序
          initCount++;
          if (initCount < 3) {
            setTimeout(function () {
              that.initPlugin();
            }, 3000);
          } else {
            $("#playWnd").html("插件启动失败，请检查插件是否安装！");
          }
        },
        cbConnectClose: function (bNormalClose) {
          // 异常断开：bNormalClose = false
          // JS_Disconnect正常断开：bNormalClose = true
          oWebControl = null;
          $("#playWnd").html("插件未启动，正在尝试启动，请稍候...");
          WebControl.JS_WakeUp("VideoWebPlugin://");
          initCount++;
          if (initCount < 3) {
            setTimeout(function () {
              that.initPlugin();
            }, 3000);
          } else {
            $("#playWnd").html("插件启动失败，请检查插件是否安装！");
          }
        },
      });
    },
    // 推送消息
    cbIntegrationCallBack(oData) {
      // showCBInfo(JSON.stringify(oData.responseMsg));
      console.log(oData.responseMsg);

      // 改变视频布局时
      if (oData.responseMsg.msg.layout == "2x2") {

        new Promise((res, rej) => {
          // 停止当前播放的视频
          this.indexCodeList.forEach((cameraIndexCode, index) => {
            let wndId = index + 1; // 假设窗口序号从 1 开始
            oWebControl.JS_RequestInterface({
              funcName: "stopPreview",
              argument: JSON.stringify({
                cameraIndexCode: cameraIndexCode.trim(), // 监控点编号
                wndId: wndId, // 窗口序号
              }),
            });

            if (index == this.indexCodeList.length - 1) {
              res()
            }

          });
        }).then(res => {
          // 重新播放视频
          this.indexCodeList.forEach((cameraIndexCode, index) => {
            let streamMode = 0; // 主子码流标识：0-主码流，1-子码流
            let ezvizDirect = 0; // 主子码流标识：0-主码流，1-子码流
            let transMode = 1; // 传输协议：0-UDP，1-TCP
            let cascade = 1; // 传输协议：0-UDP，1-TCP
            let gpuMode = 0; // 是否启用GPU硬解，0-不启用，1-启用
            let wndId = index; // 播放窗口序号，根据索引设置

            oWebControl.JS_RequestInterface({
              funcName: "startPreview",
              argument: JSON.stringify({
                cameraIndexCode: cameraIndexCode.trim(), // 监控点编号，去除多余空格
                streamMode: streamMode, // 主子码流标识
                transMode: transMode, // 传输协议
                gpuMode: gpuMode, // 是否开启GPU硬解
                wndId: wndId + 1, // 窗口序号
                ezvizDirect: ezvizDirect, // 可指定播放窗口
                cascade: cascade, // 可指定播放窗口
              }),
            });
          })
        })



      }
    },
    // 初始化
    init(callback) {
      let that = this;
      this.getPubKey(function () {

        ////////////////////////////////// 请自行修改以下变量值	////////////////////////////////////
        var appkey = "24262347"; //综合安防管理平台提供的appkey，必填
        var secret = "n7FX9C2iFO3sJtNnZxXe"; //综合安防管理平台提供的secret，必填
        // var secret = that.setEncrypt("mOzzYGJZBuhOwhw2394r"); //综合安防管理平台提供的secret，必填
        var ip = "211.142.13.13"; //综合安防管理平台IP地址，必填
        var playMode = 0; //初始播放模式：0-预览，1-回放
        var port = 50443; //综合安防管理平台端口，若启用HTTPS协议，默认443
        var snapDir = "D:\\Snap"; //抓图存储路径
        var videoDir = "D:\\Video"; //紧急录像或录像剪辑存储路径
        var layout = "1x1"; //playMode指定模式的布局
        var language = "zh_CN";
        var reconnectDuration = 5;
        var toolBarButtonIDs =
          "2048,2049,2050,2304,2306,2305,2307,2308,2309,4096,4608,4097,4099,4098,4609,4100";
        var reconnectTimes = 5;
        var enableHTTPS = 1; //是否启用HTTPS协议与综合安防管理平台交互，这里总是填1
        // var encryptedFields = "secret"; //加密字段，默认加密领域为secret
        var showToolbar = 1; //是否显示工具栏，0-不显示，非0-显示
        var showSmart = 0; //是否显示智能信息（如配置移动侦测后画面上的线框），0-不显示，非0-显示
        var buttonIDs =
          "0,16,256,257,258,259,260,512,513,514,515,516,517,768,769"; //自定义工具条按钮
        ////////////////////////////////// 请自行修改以上变量值	////////////////////////////////////
        oWebControl
          .JS_RequestInterface({
            argument: {
              appkey: "24262347",
              ip: "211.142.13.13",
              port: 50443,
              secret: "n7FX9C2iFO3sJtNnZxXe",
              enableHTTPS: 1,
              language: "zh_CN",
              layout: "1x1",
              playMode: that.type,
              reconnectDuration: 5,
              reconnectTimes: 5,
              showSmart: 0,
              showToolbar: 1,
              toolBarButtonIDs:
                "2048,2049,2050,2304,2306,2305,2307,2308,2309,4096,4608,4097,4099,4098,4609,4100",
              snapDir: "D:/snap",
              videoDir: "D:/video",
            },
            funcName: "init",
          })
          .then(function (oData) {
            oWebControl.JS_Resize(video_w, video_h); // 初始化后resize一次，规避firefox下首次显示窗口后插件窗口未与DIV窗口重合问题
            if (callback) {
              callback()
            }
          });
      });
    },
    //获取公钥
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
    //RSA加密
    setEncrypt(value) {
      var encrypt = new JSEncrypt();
      encrypt.setPublicKey(pubKey);
      return encrypt.encrypt(value);
    },
    beforeClose() {
    },
    setCloseDialog() {
      this.$emit("update:show", false);
      // this.isShow = false
      this.$set(this, 'isShow', false)
      sessionStorage.setItem('closeVideo', true)
      oWebControl?.JS_RequestInterface({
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
  },
  beforeDestroy() {
    if (oWebControl) {
      oWebControl.JS_HideWnd(); // 先让窗口隐藏，规避可能的插件窗口滞后于浏览器消失问题
      oWebControl.JS_Disconnect().then(
        function () {
          // 断开与插件服务连接成功
        },
        function () {
          // 断开与插件服务连接失败
        }
      );
      oWebControl = null;
    }
  },
};
</script>

<style>
.type_popper.el-select-dropdown.el-popper {
  top: 10px !important;
}


.type_popper.el-select-dropdown.el-popper .popper__arrow {
  top: 102% !important;
  transform: rotate(180deg);
}
</style>

<style scoped lang="scss">
.xVideoDia::v-deep.el-dialog__wrapper {
  background-color: rgba(255, 255, 255, 0.1) !important;

  .el-dialog {
    background-color: rgba(255, 255, 255, 0);
    background-image: url('../../assets/images/v1.6_home/video_kuang.png');
    background-size: 100% 100%;
    background-repeat: no-repeat;

    .el-dialog__header {
      // height: 0;
      // padding: 0;
      padding-top: 30px;
      padding-bottom: 0;

      .header-title {
        display: flex;
        align-items: center;
        justify-content: space-between;

        .title-text {
          font-size: 16px;
          color: #FFFFFF;
          font-weight: bold;
        }

        .title-close {
          border-radius: 50%;
          border: 1px solid #2F7EF5;
          color: #2F7EF5;
          padding: 0 5px;
          text-align: center;
          cursor: pointer;
        }
      }


    }

    .el-dialog__body {
      padding: 10px 20px;
      color: #a8c0e1;

      .title_info {
        color: #fff;
        display: flex;
        justify-content: space-between;
        align-items: center;

        .left {
          display: flex;
          align-items: center;
        }

        .right {
          border-radius: 999px;
          background-image: url('../../assets/images/v1.6_home/type_name.png');
          background-size: 100% 100%;
          background-repeat: no-repeat;
          padding: 4px 12px;
          font-size: 12px;
          height: 24px;
        }
      }

      .el_body_content {
        .dialog_title {
          display: flex;
          justify-content: space-between;
          font-size: 16px;
          border-bottom: 1px solid rgba(255, 255, 255, .2);
          padding-bottom: 8px;


        }

        .item_list {
          display: flex;
          align-items: center;
          padding: 15px;
          font-size: 15px;

          .item_right {
            flex: 1;
            margin-left: 8px;
            color: #d3d6da;
            font-weight: 500;
          }
        }
      }

      .el-input__inner {
        background-color: #0d336a;
        color: #fff;
        border-color: rgba(47, 126, 245, 1);

        &::placeholder {
          color: #fff;
        }
      }
    }

    .el-dialog__footer {
      display: flex;
      justify-content: center;

      .dialog-footer {
        display: flex;

        .dialog-footer_btn {
          color: #fff;
          border-radius: 999px;
          padding: 3px 15px;
          border: 3px solid #1c53a2;
          cursor: pointer;
        }

        .black_btn {
          margin-right: 8px;
        }
      }

    }
  }

}

.container {

  .playWnd {
    margin: 0;
    width: 900px;
    height: 600px;

  }
}
</style>
