<!-- 监控平台和平榆公司获取流播放 -->
<template>
  <div class="VideoPlayer" v-loading="loading">
    <div v-if="!loading && url == null">无信号</div>
    <!-- <video v-else ref="videoElement" controls muted class="videoElement"></video> -->
    <JessibucaPlayer v-else-if="!loading && url" class="video" ref="player" :videoUrl="url"
      @videoClose="onVideoClose" />

      <!-- v-if="(this.devicePlatform == 3 || this.devicePlatform == 4)&& !drone"  -->
    <div class="controller_box" style="min-width: 145px" v-if="(this.devicePlatform == 3 || this.devicePlatform == 4)&& !drone">
      <el-select @change="changeChannelId" style="margin-bottom: 15px;" ref="searchSelect" v-model="videoMap.channelId"
        placeholder="请选择播放通道" filterable>
        <el-option v-for="t in channelIdList" :key="t.channelId" :label="t.name" :value="t.channelId" />
      </el-select>
      <Controller v-if="(this.devicePlatform == 3 || this.devicePlatform == 4 ) && url" :videoMap="videoMap" />

    </div>
  </div>
</template>

<script>
import flvjs from 'flv.js';
import { getChannels,getSaveChannels,getPlayStart } from "@/api/roadSecurity/index";
import Controller from './controller.vue'
import JessibucaPlayer from './jessibucaPlayer.vue'
export default {
  name: 'VideoPlayer',
  components: {
    Controller,
    JessibucaPlayer
  },
  props: {
    plate: {
      type: String,
      default: null,
    },
    devicePlatform: {
      type: [String, Number],
      default: 2,
    },
    drone: {
      type: Boolean,
      default: false
    },
    vehicleIndexCode:{
      type: String,
      default:''
    }
  },

  data() {
    return {
      loading: false,
      flvPlayer: null,
      url: null,
      // 传给控制云台组件
      videoMap: {
        channelId: '',
        licensePlate: '',
      },
      channelIdList: [],
      currentPlate: '',
      // 当前播放的摄像头 默认云台
      currentPlayIndex: 0,
      timer: null,
      closeVideo: false,
    }
  },
  watch: {
    plate: {
      handler(newName, oldName) {
        // 用于获取流接口（判断是否中断请求 如果弹窗关闭则中断）
        // this.videoMap = {
        //   licensePlate: newName
        // }
        this.videoMap.licensePlate = newName
        this.currentPlate = newName
        this.currentPlayIndex = 0
        this.vedioStart(newName)
      },
      immediate: true,
    },

  },
  mounted() {
  },
  methods: {
    onVideoClose() {
      this.$set(this.url, "");
    },
    // 改变通道
    async changeChannelId(e) {
      this.loading = true
      // 每次调用都先清空延时器
      clearTimeout(this.timer)
      this.timer = null
      // 识别当前选的是哪个通道
      this.channelIdList.map((t, i) => {
        if (t.channelId == e) {
          this.currentPlayIndex = i
          // console.log(this.currentPlayIndex);
        }
      })




      try {
        if(this.devicePlatform != 4){
               await getPlayStart({ vehiclePlate: this.currentPlate, channelCode: e }).then(res => {
          if (res.code == 200) {
            this.url = res.data
            this.loading = false
          } else {
            this.closeVideo = JSON.parse(sessionStorage.getItem('closeVideo'))
            if (this.devicePlatform != 3 || this.closeVideo) {
              return
            }
            // 2秒后重新获取流
            setTimeout(() => {
              // 用一个字段去识别当前播放的通道没有流 避免重复请求
              this.channelIdList[this.currentPlayIndex].unHasVideo = true
              this.$message.warning('正在切换通道')
              this.currentPlayIndex = (this.currentPlayIndex + 1) % this.channelIdList.length
              this.videoMap.channelId = this.channelIdList?.[this.currentPlayIndex]?.channelId
              // 重新获取流
              this.channelIdList && this.channelIdList.length > 0 && this.changeChannelId(this.channelIdList[this.currentPlayIndex].channelId)

            }, 2000);

          }
        })
        }else{
                await getPlayStart({ vehiclePlate: this.currentPlate, channelCode: e,vehicleIndexCode: this.vehicleIndexCode,
      devicePlatform: this.devicePlatform }).then(res => {
          if (res.code == 200) {
            this.url = res.data
            this.loading = false
          } else {
            this.closeVideo = JSON.parse(sessionStorage.getItem('closeVideo'))
            if (this.devicePlatform != 3 || this.closeVideo) {
              return
            }
            // 2秒后重新获取流
            setTimeout(() => {
              // 用一个字段去识别当前播放的通道没有流 避免重复请求
              this.channelIdList[this.currentPlayIndex].unHasVideo = true
              this.$message.warning('正在切换通道')
              this.currentPlayIndex = (this.currentPlayIndex + 1) % this.channelIdList.length
              this.videoMap.channelId = this.channelIdList?.[this.currentPlayIndex]?.channelId
              // 重新获取流
              this.channelIdList && this.channelIdList.length > 0 && this.changeChannelId(this.channelIdList[this.currentPlayIndex].channelId)

            }, 2000);

          }
        })
        }
   
      } catch (err) {
        this.closeVideo = JSON.parse(sessionStorage.getItem('closeVideo'))
        if (this.devicePlatform != 3 || this.closeVideo) {
          return
        }

        // 2秒后重新获取流
        this.timer = setTimeout(() => {
          // 如果已经切换完全部通道还是播放不了就不在继续切换
          if (this.channelIdList[this.currentPlayIndex].unHasVideo) {
            return
          }
          // 用一个字段去识别当前播放的通道没有流 避免重复请求
          this.channelIdList[this.currentPlayIndex].unHasVideo = true
          this.$message.warning('正在切换通道')
          this.currentPlayIndex = (this.currentPlayIndex + 1) % this.channelIdList.length
          // this.videoMap.channelId = this.channelIdList?.[this.currentPlayIndex]?.channelId
          this.$set(this.videoMap, 'channelId', this.channelIdList?.[this.currentPlayIndex]?.channelId)

          // 重新获取流
          this.channelIdList && this.channelIdList.length > 0 && this.changeChannelId(this.channelIdList[this.currentPlayIndex].channelId)

        }, 2000);


      }




      // this.url = res.data
      // this.loading = false



      // if (!this.url) {
      //   return;
      // }

      // this.flvPlayer && this.flvPlayer.destroy();
      // this.$nextTick(() => {
      //   if (flvjs.isSupported()) {
      //     this.playVideo()
      //   }
      // })
    },

    async vedioStart(plate) {

      this.loading = true
      let channelCode = undefined
      // 监控平台  监控平台的得先获取通道编号
      if (this.devicePlatform == 3) {
        let res2 = await getChannels(plate)
        //         let res2 = {
        //           data:[
        //     {
        //         "channelId": "14100000041320000001",
        //         "name": "云台"
        //     },
        //     {
        //         "channelId": "14100000041320000002",
        //         "name": "车内"
        //     },
        //     {
        //         "channelId": "14100000041320000003",
        //         "name": "车前"
        //     },
        //     {
        //         "channelId": "14100000041320000004",
        //         "name": "车后"
        //     }
        // ]
        //         }

        this.channelIdList = res2.data
        channelCode = res2.data?.[0]?.channelId
        // 把通道id传过去
        this.videoMap.channelId = channelCode
      }
      if(this.devicePlatform == 4){
            let res2 = await getSaveChannels(plate,this.vehicleIndexCode, this.devicePlatform)
        //         let res2 = {
        //           data:[
        //     {
        //         "channelId": "14100000041320000001",
        //         "name": "云台"
        //     },
        //     {
        //         "channelId": "14100000041320000002",
        //         "name": "车内"
        //     },
        //     {
        //         "channelId": "14100000041320000003",
        //         "name": "车前"
        //     },
        //     {
        //         "channelId": "14100000041320000004",
        //         "name": "车后"
        //     }
        // ]
        //         }

        this.channelIdList = res2.data
        channelCode = res2.data?.[0]?.channelId
        // 把通道id传过去
        this.videoMap.channelId = channelCode
      }


      // 由于请求是封装过的 有拦截器  如果状态返回500就直接抛出异常了  不会走else  所以需要用try去监听
      try {
        if(this.devicePlatform != 4){
            let res = await getPlayStart({ vehiclePlate: plate, channelCode }).then(res => {
          if (res.code == 200) {
            this.url = res.data
            this.loading = false
          } else {
            this.closeVideo = JSON.parse(sessionStorage.getItem('closeVideo'))
            if (this.devicePlatform != 3 || this.closeVideo) {
              return
            }
              // 2秒后重新获取流
              setTimeout(() => {
                // 用一个字段去识别当前播放的通道没有流 避免重复请求
                this.channelIdList[this.currentPlayIndex].unHasVideo = true
                this.$message.warning('正在切换通道')
                this.currentPlayIndex = (this.currentPlayIndex + 1) % this.channelIdList.length
                // this.videoMap.channelId = this.channelIdList?.[this.currentPlayIndex]?.channelId
                this.$set(this.videoMap, 'channelId', this.channelIdList?.[this.currentPlayIndex]?.channelId)

                // 重新获取流
                this.channelIdList && this.channelIdList.length > 0 && this.changeChannelId(this.channelIdList[this.currentPlayIndex].channelId)


              }, 2000);
          }
        })
        }else{
          let res = await getPlayStart({ vehiclePlate: plate, channelCode, vehicleIndexCode: this.vehicleIndexCode,
      devicePlatform: this.devicePlatform }).then(res => {
          if (res.code == 200) {
            this.url = res.data
            this.loading = false
          } else {
            this.closeVideo = JSON.parse(sessionStorage.getItem('closeVideo'))
            if (this.devicePlatform != 3 || this.closeVideo) {
              return
            }
              // 2秒后重新获取流
              setTimeout(() => {
                // 用一个字段去识别当前播放的通道没有流 避免重复请求
                this.channelIdList[this.currentPlayIndex].unHasVideo = true
                this.$message.warning('正在切换通道')
                this.currentPlayIndex = (this.currentPlayIndex + 1) % this.channelIdList.length
                // this.videoMap.channelId = this.channelIdList?.[this.currentPlayIndex]?.channelId
                this.$set(this.videoMap, 'channelId', this.channelIdList?.[this.currentPlayIndex]?.channelId)

                // 重新获取流
                this.channelIdList && this.channelIdList.length > 0 && this.changeChannelId(this.channelIdList[this.currentPlayIndex].channelId)


              }, 2000);
          }
        })
        }
      
      } catch (err) {
        this.closeVideo = JSON.parse(sessionStorage.getItem('closeVideo'))

        if (this.devicePlatform != 3 || this.closeVideo) {
          return
        }
        // 2秒后重新获取流
        setTimeout(() => {
          // 用一个字段去识别当前播放的通道没有流 避免重复请求
          this.channelIdList[this.currentPlayIndex].unHasVideo = true
          this.$message.warning('正在切换通道')
          // 当前播放通道的索引
          this.currentPlayIndex = (this.currentPlayIndex + 1) % this.channelIdList.length
          // 传给播放器的通道id 用于控制云台
          // this.videoMap.channelId = this.channelIdList?.[this.currentPlayIndex]?.channelId
          this.$set(this.videoMap, 'channelId', this.channelIdList?.[this.currentPlayIndex]?.channelId)

          // 重新获取流
          this.channelIdList && this.channelIdList.length > 0 && this.changeChannelId(this.channelIdList[this.currentPlayIndex].channelId)

        }, 2000);
      }
    },

    playVideo() {
      const videoElement = this.$refs.videoElement;
      if (!videoElement) {
        return
      }
      this.flvPlayer = flvjs.createPlayer({
        type: 'flv',
        url: this.url,
        enableStashBuffer: false,
        referrerPolicy: 'Unsafe URL',
        enableWorker: true, // 启用 Web Worker
        enableStashBuffer: true, // 启用缓存策略
        lazyLoad: true,
        // hasAudio:false
        // isLive: true, 
      });
      this.flvPlayer.attachMediaElement(videoElement);
      this.flvPlayer.load();
      this.flvPlayer.play();
    },

    async vedioStop() {
      await videoStop_py(this.plate)
    }
  },

  beforeDestroy() {
    if (this.flvPlayer) {
      // this.vedioStop(this.plate);
      this.flvPlayer.destroy();
    }
  }
};
</script>

<style>
.VideoPlayer {
  position: relative;
  width: 100%;
  height: 570px;
}

.videoElement {
  position: absolute;
  left: 1%;
  top: 0;
  width: 98%;
  height: 575px;
  object-fit: fill;
}

.controller_box {
  position: absolute;
  right: 10px;
  top: 10px;
  z-index: 10;
}
</style>