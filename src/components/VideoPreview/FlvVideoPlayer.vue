<template>
  <div  v-if="url!=null" class="VideoPlayer">
    <video ref="videoElement" controls autoplay class="videoElement"></video>
  </div>
  <div v-else>
    <span>无信号</span>
  </div>
</template>
 
<script>
import flvjs from 'flv.js';
import { videoStart_py,videoStop_py } from "@/api/roadSecurity/index";
 
export default {
  name: 'VideoPlayer',
  props: {
    plate: {
      type: String,
      default: null,
    },
  },
  data(){
    return {
      url:null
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
        async vedioStart(plate){
          let res = await videoStart_py(plate)
          this.url = res.data
          if(this.url==null){
            return;
            // this.url = 'https://zhdd.sxsihe.com:10002/sms/34020000002020000001/flv/hls/34020000002000000201_34020000002000000201.flv'
          }
          if (flvjs.isSupported()) {
                const videoElement = this.$refs.videoElement;
                const flvPlayer = flvjs.createPlayer({
                  type: 'flv',
                  url: this.url
                });
                flvPlayer.attachMediaElement(videoElement);
                flvPlayer.load();
                flvPlayer.play();
          }
        },
        async vedioStop(){
          await videoStop_py(this.plate)
        }
      },
  beforeDestroy() {
    if (this.flvPlayer) {
      this.vedioStop(this.plate);
      this.flvPlayer.destroy();
    }
  }
};
</script>

<style>
.VideoPlayer {
  position:relative;
  width:100%;
  height:0;
  padding-bottom:40%; 
}

.videoElement {
  position:absolute;
  left:1%;
  top:0;
  width:98%;
  height:575px;
  object-fit: fill;
}

</style>