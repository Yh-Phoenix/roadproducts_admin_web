<!-- 监控平台和平榆公司获取流播放 -->
<template>
  <div class="VideoPlayer">
    <div v-if="url == null">无信号</div>
    <video v-else ref="videoElement" controls autoplay class="videoElement"></video>
  </div>
</template>

<script>
import flvjs from 'flv.js';
import { getChannels, getPlayStart } from "@/api/roadSecurity/index";

export default {
  name: 'VideoPlayer',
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
      url: null,
    }
  },
  watch: {
    plate: {
      handler(newName, oldName) {
        this.vedioStart(newName)
      },
      immediate: true,
    },
  },
  mounted() {
  },
  methods: {
    async vedioStart(plate) {

      let channelCode = undefined
      // 监控平台  监控平台的得先获取通道编号
      if (this.devicePlatform == 3) {
        let res2 = await getChannels(plate)
        channelCode = res2.data[0]
      }

      let res = await getPlayStart({ vehiclePlate: plate, channelCode })

      this.url = res.data




      if (!this.url) {
        return;
        // this.url = 'https://zhdd.sxsihe.com:10002/sms/34020000002020000001/flv/hls/34020000002000000201_34020000002000000201.flv'
      }

      this.$nextTick(()=>{
      if (flvjs.isSupported()) {
         this.playVideo()
      }
    })

    },

    playVideo() {
      const videoElement = this.$refs.videoElement;
      if (!videoElement) {
        return
      }
      const flvPlayer = flvjs.createPlayer({
        type: 'flv',
        url: this.url,
        enableStashBuffer: false,
          referrerPolicy: 'Unsafe URL',
          enableWorker: true, // 启用 Web Worker
          enableStashBuffer: true, // 启用缓存策略
          lazyLoad: true,
          hasAudio:true
      });
      flvPlayer.attachMediaElement(videoElement);
      flvPlayer.load();
      flvPlayer.play();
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
  height: 0;
  padding-bottom: 40%;
}

.videoElement {
  position: absolute;
  left: 1%;
  top: 0;
  width: 98%;
  height: 575px;
  object-fit: fill;
}
</style>