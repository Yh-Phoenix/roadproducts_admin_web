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

      <!-- 海康视频：每个通道一个独立的JSPlugin实例，用grid网格排列（2通道=二宫格） -->
      <div v-if="isShow && videoMap.devicePlatform == 1" class="player-grid" :style="gridStyle">
        <div v-for="(ch, i) in channelIdList" :key="i" :id="'playWnd_' + i" class="player-cell"></div>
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

// 是否支持MSE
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

  computed: {
    // 根据通道数计算grid网格布局
    gridStyle() {
      let { cols, rows } = this.calcLayout(this.channelIdList.length)
      return {
        display: 'grid',
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gridTemplateRows: `repeat(${rows}, 1fr)`,
        gap: '2px',
        width: '100%',
        height: 'calc(80vh - 140px)',
        minHeight: '400px',
        maxHeight: '650px',
        background: '#000'
      }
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
      // 多个独立的JSPlugin播放器实例（每通道一个）
      players: [],
      timer: null,

    };
  },
  created() { },
  mounted() {
    // 监听窗口尺寸变化，让所有JSPlugin实例随容器自适应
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

    // 根据通道数计算网格行列数：2通道=1行2列(二宫格)
    calcLayout(count) {
      if (count <= 1) return { cols: 1, rows: 1 }
      if (count === 2) return { cols: 2, rows: 1 }
      if (count <= 4) return { cols: 2, rows: 2 }
      if (count <= 9) return { cols: 3, rows: 3 }
      return { cols: 4, rows: 4 }
    },

    /**
     * 为单个通道创建一个独立的JSPlugin实例（1x1单画面）
     */
    createPlayer(index) {
      if (typeof JSPlugin === 'undefined') {
        this.$message.error('JSPlugin未加载，请检查h5player.min.js是否正确引入')
        console.error('JSPlugin未加载，window.JSPlugin 不存在')
        return null
      }
      // 用绝对路径，避免受路由影响导致decoder加载失败
      let szBasePath = (process.env.BASE_URL || '/') + 'js/'
      let p = new JSPlugin({
        szId: 'playWnd_' + index,   // 每个实例对应一个独立的cell容器
        szBasePath: szBasePath,      // h5player.min.js及decoder文件所在路径
        iMaxSplit: 1,
        iCurrentSplit: 1,
        openDebug: true,
        mseWorkerEnable: false,
        bSupporDoubleClickFull: true,
        oStyle: {
          borderSelect: '#FFCC00',
        }
      })

      // 错误回调
      p.JS_SetWindowControlCallback({
        pluginErrorHandler: function (iWndIndex, iErrorCode, oError) {
          console.error('通道' + index + ' pluginError:', iErrorCode, oError);
        },
        firstFrameDisplay: function (iWndIndex, iWidth, iHeight) {
          console.log('通道' + index + ' 首帧显示');
        },
      });

      // 容器尺寸自适应后resize一次
      this.$nextTick(() => {
        if (p) p.JS_Resize()
      })
      return p
    },

    // 窗口尺寸变化时，所有实例随容器自适应
    handleResize() {
      this.players.forEach(p => {
        if (p && p.JS_Resize) p.JS_Resize()
      })
    },

    // 销毁所有播放器实例
    destroyPlayers() {
      this.players.forEach(p => {
        if (p && p.JS_StopRealPlayAll) {
          p.JS_StopRealPlayAll().then(() => { }, e => console.error(e))
        }
      })
      this.players = []
    },

    /**
     * 获取通道列表并为每个通道创建独立实例播放
     * channelIdList 通过接口 getChannels 返回
     */
    async getData() {
      // 确保播放容器DOM已渲染完毕
      await this.$nextTick()
      console.log("请求1")
      try {
        // 1. 获取通道列表（channelIdList通过接口返回）
        let res = await getChannels(this.rowMap.vehcli);
        this.channelIdList = res?.data || [];
        console.log("请求2", this.channelIdList)
        if (!this.channelIdList.length) {
          this.$message.warning('未获取到通道信息')
          return
        }

        // 2. 等待grid网格容器渲染（v-for出N个cell）
        await this.$nextTick()
        // 清理旧实例
        this.destroyPlayers()

        // 3. 每个通道创建一个独立的JSPlugin实例并播放
        for (let i = 0; i < this.channelIdList.length; i++) {
          let channelItem = this.channelIdList[i]
          let channelCode = channelItem.channelId || channelItem

          let p = this.createPlayer(i)
          if (!p) continue
          this.players.push(p)

          try {
            let playRes = await getPlayStart({
              vehiclePlate: this.rowMap.vehcli,
              channelCode: channelCode,
              devicePlatform: 1
            })
            console.log("请求", playRes)

            if (playRes.code == 200 && playRes.data) {
              let playURL = playRes.data
              let mode = MSE_IS_SUPPORT ? 0 : 1  // 支持MSE用普通模式，否则高级模式
              // 单窗口实例，播放到第0个窗口
              p.JS_Play(playURL, { playURL, mode, keepDecoder: 0 }, 0).then(
                () => {
                  console.log('通道[' + channelCode + ']播放成功, 窗口序号:', i)
                },
                e => {
                  console.error('通道[' + channelCode + ']播放失败:', e)
                }
              )
            }
          } catch (err) {
            console.error('获取通道[' + channelCode + ']播放地址失败:', err)
          }
        }
      } catch (err) {
        console.error('获取通道列表失败:', err)
      }
    },

    setCloseDialog() {
      this.$emit("update:show", false);
      this.$set(this, 'isShow', false)
      sessionStorage.setItem('closeVideo', true)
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

  // 每个播放器单元格
  .player-cell {
    background: #000;
    position: relative;
    overflow: hidden;
  }
}
</style>
