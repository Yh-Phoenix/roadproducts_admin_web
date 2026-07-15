<template>
  <div class="container">
    <el-dialog :show-close="false" :visible.sync="isShow" :isShow="show" @close="setCloseDialog" top="10vh" class="xVideoDia" append-to-body
      :close-on-click-modal="false" :close-on-press-escape="false">

      <!-- 自定义title -->
      <div slot="title" class="header-title">
        <span class="title-text">视频预览 </span>
        <span class="title-close" @click="setCloseDialog">x</span>
      </div>

      <div class="title_info">

        <div class="left">

          <span style="margin-right: 5px;">
            [{{ rowMap.title }}] {{ rowMap.vehcli }}
          </span>

          <el-select ref="searchSelect" :popper-class="'type_popper'" :filter-method="handleInput" v-model="maintenanceType" placeholder="请选择维护类型" filterable
            clearable v-if="!rowMap.drone">
            <el-option v-for="dict in dict.type.vehicle_clean" :key="dict.value" :label="dict.label" :value="dict.label" />
          </el-select>

          <img @click="sendVehicleMaintenanceRemind" src="../../assets/images/v1.6_home/send.png" alt=""
            style="width: 8;height: 8;margin-left: 10px;cursor: pointer;" v-if="!rowMap.drone">
        </div>

        <div class="right">
          {{ rowMap.typeName }}
        </div>

      </div>

      <!-- 海康视频：单画面播放 + 通道下拉切换（只播第一个，切换时按需取流，避免并发请求） -->
      <div v-if="isShow && videoMap.devicePlatform == 1" class="player-wrap">     
        <div class="controller_box" v-if="channelIdList.length">
          <el-select @change="changeChannelId" v-model="currentChannelId" placeholder="请选择播放通道" filterable>
            <el-option v-for="(t, i) in channelIdList" :key="t.channelId || t" :label="channelLabel(t, i)" :value="t.channelId || t" />
          </el-select>
          <el-button size="mini" type="primary" @click="talkStart" :disabled="!talkUrl" style="margin-left: 8px;">开始对讲</el-button>
          <el-button size="mini" type="danger" @click="talkStop" style="margin-left: 4px;">停止对讲</el-button>
        </div>
           <div id="playWnd_single" class="playWnd-single" ></div>
      </div>
      <div v-else-if="isShow && videoMap.devicePlatform != 1" class="playWnd" style="margin-top: 15px; width: 900px;">
        <FlvVideoPlayer ref="VideoPlayerPY" :devicePlatform="rowMap.devicePlatform" :plate="rowMap.vehcli" :drone="rowMap.drone"
          :vehicleIndexCode="rowMap.vehicleIndexCode" />
      </div>

    </el-dialog>

  </div>
</template>

<script>
import {
  getChannels,
  getPlayStart,
} from "@/api/roadSecurity/index.js";
import { vehicleMaintenanceRemind } from "@/api/home";
const FlvVideoPlayer = () => import("@/components/VideoPreview/FlvVideoPlayer");

// 是否支持MSE（决定JSPlugin播放模式：0-普通模式，1-高级模式）
const MSE_IS_SUPPORT = typeof window !== 'undefined' && !!window.MediaSource;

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
      if (!n) {
        this.destroyPlayers()
        return
      }
      // 用于获取流接口（判断是否中断请求 如果弹窗关闭则中断）
      sessionStorage.setItem('closeVideo', false)
      // 海康视频：每次打开弹窗重新取流播放
      if (this.rowMap && this.rowMap.devicePlatform == 1) {
        this.$nextTick(() => { this.getData() })
      }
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
      channelIdList: [],
      // 当前选中的通道（el-select 绑定）
      currentChannelId: '',
      // 对讲地址（与预览地址一致）
      talkUrl: '',
      // JSPlugin 播放器实例（单画面，只保留一个）
      players: [],
      timer: null,

    };
  },
  created() { },
  mounted() {
    // 监听窗口尺寸变化，JSPlugin 实例随容器自适应
    window.addEventListener('resize', this.handleResize)

    // 只有海康视频才走下面
    if (this.rowMap && this.rowMap.devicePlatform != 1) {
      // 用于获取流接口（判断是否中断请求 如果弹窗关闭则中断）
      sessionStorage.setItem('closeVideo', false)
      return
    }

    // 首次若已显示则播放
    if (this.isShow) {
      this.$nextTick(function () {
        this.getData();
      });
    }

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
          this.$message.success('发送成功')
          this.maintenanceType = ''
        }
      })
    },

    // 阿拉伯数字转中文（1-99），用于通道兜底命名
    toChineseNum(n) {
      const digits = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九']
      if (n <= 0) return String(n)
      if (n < 10) return digits[n]
      if (n < 20) return '十' + (n % 10 === 0 ? '' : digits[n % 10])
      const tens = Math.floor(n / 10)
      const ones = n % 10
      return digits[tens] + '十' + (ones === 0 ? '' : digits[ones])
    },

    // 通道下拉展示文本：有 name 用 name，否则用 通道一/通道二...
    channelLabel(item, index) {
      if (item && item.name) return item.name
      return '通道' + this.toChineseNum(index + 1)
    },

    /**
     * 创建一个 JSPlugin 单画面实例（1x1），绑定到 #playWnd_single
     * 海康 h5player.min.js 已在 index.html 全局引入，window.JSPlugin 即构造函数
     */
    createPlayer() {
      if (typeof window.JSPlugin === 'undefined') {
        this.$message.error('JSPlugin未加载，请检查h5player.min.js是否正确引入')
        console.error('JSPlugin未加载，window.JSPlugin 不存在')
        return null
      }
      // 用绝对路径，避免受路由影响导致decoder/wasm加载失败
      let szBasePath = (process.env.BASE_URL || '/') + 'js/'
      let p = new window.JSPlugin({
        szId: 'playWnd_single',      // 单画面容器id
        szBasePath: szBasePath,      // h5player.min.js 及 decoder 文件所在路径
        iMaxSplit: 1,
        iCurrentSplit: 1,
        openDebug: true,
        oStyle: {
          borderSelect: '#FFCC00',
        }
      })
      p.JS_ArrangeWindow(1)
      // 消息回调
      p.JS_SetWindowControlCallback({
        pluginErrorHandler: function (iWndIndex, iErrorCode, oError) {
          console.error('pluginError:', iErrorCode, oError)
        },
        firstFrameDisplay: function (iWndIndex, iWidth, iHeight) {
          console.log('首帧显示')
        },
        // 对讲错误回调
        talkPluginErrorHandler: function (iErrorCode, oErrorInfo) {
          console.error('对讲错误 talkPluginErrorHandler:', iErrorCode, oErrorInfo)
        },
      })

      // 等真实布局完成（nextTick 之后还要等一帧）再按容器实际尺寸 resize，
      // 避免 JSPlugin 沿用默认 400x300 导致画面被压缩
      this._resizePlayerToContainer(p)

      // 监听容器尺寸变化（弹窗伸缩、窗口大小改变等），自动同步给播放器
      this._observeContainer(p)

      return p
    },

    // 主动按弹窗 body 可用空间 resize 播放器
    _resizePlayerToContainer(player, delay = 0) {
      if (!player || !player.JS_Resize) return
      const doResize = () => {
        const body = document.querySelector('.xVideoDia .el-dialog__body')
        const titleInfo = document.querySelector('.xVideoDia .title_info')
        if (!body) return
        // body 宽度（减去 padding）作为播放宽度
        const w = body.clientWidth - 40  // padding 左右各 20px
        // body 高度减去 title_info 和 margin
        const titleH = titleInfo ? titleInfo.offsetHeight : 0
        const h = body.clientHeight - titleH - 80  // margin-top: 15px 约 30px
        if (w > 0 && h > 0) {
          console.log('JS_Resize:', w, h)
          player.JS_Resize(w, h)
        }
      }
      if (delay > 0) {
        setTimeout(doResize, delay)
      } else {
        requestAnimationFrame(() => requestAnimationFrame(doResize))
      }
    },

    // 用 ResizeObserver 监听弹窗 body 尺寸变化，实时同步给播放器
    _observeContainer(player) {
      if (typeof ResizeObserver === 'undefined') return
      const body = document.querySelector('.xVideoDia .el-dialog__body')
      if (!body) return
      if (this._containerObserver) this._containerObserver.disconnect()
      this._containerObserver = new ResizeObserver(() => {
        this._resizePlayerToContainer(player)
      })
      this._containerObserver.observe(body)
    },

    // 窗口尺寸变化时，JSPlugin 实例随容器自适应
    handleResize() {
      this.players.forEach(p => {
        if (!p) return
        this._resizePlayerToContainer(p)
      })
    },

    // 停止并销毁所有 JSPlugin 播放器实例
    destroyPlayers() {
      if (this._containerObserver) {
        this._containerObserver.disconnect()
        this._containerObserver = null
      }
      this.players.forEach(p => {
        if (!p) return
        try {
          if (p.JS_StopRealPlayAll) {
            // 先停止取流，停止成功后再销毁实例
            p.JS_StopRealPlayAll().then(() => {
              if (p.JS_Destroy) p.JS_Destroy()
            }, e => console.error(e))
          } else if (p.JS_Destroy) {
            p.JS_Destroy()
          }
        } catch (e) {
          console.error(e)
        }
      })
      this.players = []
    },

    /**
     * 获取通道列表，默认播放第一个通道（按需取流，不并发请求）
     * channelIdList 通过接口 getChannels 返回
     */
    async getData() {
      if (!(this.rowMap && this.rowMap.devicePlatform == 1)) return
      // 确保播放容器DOM已渲染完毕
      await this.$nextTick()
      try {
        // 1. 获取通道列表
        let res = await getChannels(this.rowMap.vehcli)
        this.channelIdList = res?.data || []
        if (!this.channelIdList.length) {
          this.$message.warning('未获取到通道信息')
          return
        }

        // 2. 默认选第一个通道
        let first = this.channelIdList[0]
        let channelCode = first.channelId || first
        this.currentChannelId = channelCode

        // 3. 等待容器渲染，清理旧实例后只播第一个
        await this.$nextTick()
        this.destroyPlayers()
        await this.playChannel(channelCode)
      } catch (err) {
        console.error('获取通道列表失败:', err)
      }
    },

    /**
     * 取某个通道的流并用 JSPlugin 播放到第0个窗口
     * - 首次：创建实例后播放
     * - 切换：复用实例，先 JS_Stop(0) 再 JS_Play（避免重建实例导致画面抖动）
     */
    async playChannel(channelCode) {
      if (!channelCode) return
      try {
        let playRes = await getPlayStart({
          vehiclePlate: this.rowMap.vehcli,
          channelCode: channelCode,
          devicePlatform: 1
        })
        if (playRes.code == 200 && playRes.data) {
          // playRes.data 形如：wss://211.142.13.13:6014/proxy/172.16.20.21:559/openUrl/{token}
          // 海康流媒体网关的 WebSocket 取流地址，JSPlugin 原生支持，直接透传给 JS_Play，
          // 不做任何代理改写（wss 走 WebSocket 直连，旧的 /hls 代理仅适用于 video.js 播 m3u8）
          let playURL = playRes.data
          // 保存对讲地址（与预览地址一致）
          this.talkUrl = playURL
          let mode = MSE_IS_SUPPORT ? 0 : 1   // 支持MSE用普通模式，否则高级模式

          let player = this.players[0]
          if (!player) {
            player = this.createPlayer()
            if (!player) return
            this.players.push(player)
            // 新建实例后再补一次 resize，覆盖默认 400x300
            this._resizePlayerToContainer(player)
          }

          // 播放动作（停止成功/失败都继续播，兼容首次无流可停的场景）
          let doPlay = () => {
            player.JS_Play(playURL, { playURL, mode, keepDecoder: 0 }, 0).then(
              () => {
                console.log('通道[' + channelCode + ']播放成功')
                // JSPlugin 播放后内部 canvas 可能重置尺寸，延迟再 resize 一次
                this._resizePlayerToContainer(player, 500)
                // 开启声音（需在首帧显示后，延迟确保解码已就绪）
                setTimeout(() => {
                  if (player.JS_OpenSound) {
                    player.JS_OpenSound(0).then(
                      () => console.log('声音已开启'),
                      e => console.error('开启声音失败:', e)
                    )
                  }
                }, 500)
              },
              e => console.error('通道[' + channelCode + ']播放失败:', e)
            )
          }
          if (player.JS_Stop) {
            player.JS_Stop(0).then(doPlay, doPlay)
          } else {
            doPlay()
          }
        }
      } catch (err) {
        console.error('获取通道[' + channelCode + ']播放地址失败:', err)
      }
    },

    // 通道下拉切换
    changeChannelId(channelCode) {
      this.playChannel(channelCode)
    },

    // 开始对讲
    talkStart() {
      const player = this.players[0]
      if (!player || !this.talkUrl) return
      player.JS_StartTalk(this.talkUrl, {}).then(
        () => { console.log('talkStart success') },
        e => { console.error('talkStart failed:', e) }
      )
    },

    // 停止对讲
    talkStop() {
      const player = this.players[0]
      if (!player) return
      player.JS_StopTalk().then(
        () => { console.log('talkStop success') },
        e => { console.error('talkStop failed:', e) }
      )
    },

    setCloseDialog() {
      this.$emit("update:show", false);
      this.$set(this, 'isShow', false)
      sessionStorage.setItem('closeVideo', true)
      this.talkUrl = ''
      // 停止并销毁所有播放器实例
      this.destroyPlayers()
    },
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.handleResize)
    this.destroyPlayers()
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
      background-image: url("../../assets/images/v1.6_home/video_kuang.png");
      background-size: 100% 100%;
      background-repeat: no-repeat;
      height: 80vh;
      display: flex;
      flex-direction: column;

    .el-dialog__header {
      padding-top: 30px;
      padding-bottom: 0;

      .header-title {
        display: flex;
        align-items: center;
        justify-content: space-between;

        .title-text {
          font-size: 16px;
          color: #ffffff;
          font-weight: bold;
        }

        .title-close {
          border-radius: 50%;
          border: 1px solid #2f7ef5;
          color: #2f7ef5;
          padding: 0 5px;
          text-align: center;
          cursor: pointer;
        }
      }
    }

    .el-dialog__body {
      padding: 10px 20px;
      color: #a8c0e1;
      display: flex;
      flex-direction: column;
      flex: 1;
      min-height: 0;
      overflow: hidden;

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
          background-image: url("../../assets/images/v1.6_home/type_name.png");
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
          border-bottom: 1px solid rgba(255, 255, 255, 0.2);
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

  // 单画面播放容器，撑满弹窗 body 剩余空间
  .player-wrap {
    position: relative;
    margin: 15px auto 0;
    width: 100%;
    flex: 1;
    min-height: 0;
    background: #000;
  }

  // JSPlugin 单画面挂载点，撑满 .player-wrap
  .playWnd-single {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
  }

  // 通道下拉，悬浮在画面右上角
  .controller_box {
    margin-bottom:10px;
    z-index: 10;
  }
}
</style>
