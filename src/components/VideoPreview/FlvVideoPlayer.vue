<!-- 监控平台和平榆公司获取流播放 -->
<template>
  <div class="VideoPlayer" v-loading="loading">
    <div v-if="!loading && url == null">无信号</div>
    <!-- <video v-else ref="videoElement" controls muted class="videoElement"></video> -->
    <JessibucaPlayer v-else-if="!loading && url" class="video" ref="player" :videoUrl="url"
      @videoClose="onVideoClose" />

    <div class="controller_box" v-if="this.devicePlatform == 3 && url">
      <el-select @change="changeChannelId" style="margin-bottom: 15px;" ref="searchSelect" v-model="videoMap.channelId"
        placeholder="请选择播放通道" filterable>
        <el-option v-for="t in channelIdList" :key="t.channelId" :label="t.name" :value="t.channelId" />
      </el-select>
      <Controller :videoMap="videoMap" />

    </div>
  </div>
</template>

<script>
import flvjs from 'flv.js';
import { getChannels, getPlayStart } from "@/api/roadSecurity/index";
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
    }
  },
  watch: {
    plate: {
      handler(newName, oldName) {
        this.videoMap = {
          licensePlate: newName
        }
        this.currentPlate = newName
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
      let res = await getPlayStart({ vehiclePlate: this.currentPlate, channelCode: e })

      this.url = res.data
      // this.url = "https://www.sxjkyjzh.com:8777/rtp/14010200492000000549_14100000041320000001.live.flv"
      this.loading = false



      if (!this.url) {
        return;
      }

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

      let res = await getPlayStart({ vehiclePlate: plate, channelCode })
      this.url = res.data
      // this.url = "https://www.sxjkyjzh.com:8777/rtp/14010200492000000549_14100000041320000002.live.flv"




      this.loading = false



      // if (!this.url) {
      //   return;
      //   // this.url = 'https://zhdd.sxsihe.com:10002/sms/34020000002020000001/flv/hls/34020000002000000201_34020000002000000201.flv'
      // }

      // flv.js插件播放
      // this.$nextTick(() => {
      //   if (flvjs.isSupported()) {
      //     this.playVideo()
      //   }
      // })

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
  left: 105%;
  top: 0;
}
</style>