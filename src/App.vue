<template>
  <div id="app">
    <router-view />
    <theme-picker />
  </div>
</template> 

<script>
import ThemePicker from "@/components/ThemePicker";
import Cookies from "js-cookie";
import pushMessage from '@/components/PushMessage'
// import { mapState } from "vuex";
export default {
  name: "App",
  components: { ThemePicker, pushMessage },
  data() {
    return {
      notifyInstance: undefined
    }
  },
  watch: {
    isShowPushMessage: {
      handler(n) {
        // console.log(n);
        n ? this.notificationFn() : this.closeNotifyInstance()

      },
      immediate: true,  //刷新加载 立马触发一次handler
      deep: true  // 可以深度检测到 obj 对象的属性值的变化

    },

  },
  computed: {
    // ...mapState(['isPushMessage']),

    isShowPushMessage() {
      return this.$store.state.user.isPushMessage
    }
  },
  methods: {
    // 展示新增文件消息组件
    notificationFn() {
      const h = this.$createElement

      this.notifyInstance = this.$notify({
        title: '',
        duration: 5000,
        position: 'bottom-right',
        dangerouslyUseHTMLString: true,
        showClose:false,
        customClass:'push_message_notify',
        message: h('pushMessage', { // 使用自定义组件
          ref: 'pushMessage',
          props: {
            // progress: this.progress,
            // ...this.hiveData,
          },
        }),
      })


    },

    // 关闭弹窗
    closeNotifyInstance() {

      if (!this.notifyInstance) {
        return
      }

      this.notifyInstance.close()
    },
  },




  metaInfo() {
    return {
      title: this.$store.state.settings.dynamicTitle && this.$store.state.settings.title,
      titleTemplate: title => {
        return title ? `${title} - ${process.env.VUE_APP_TITLE}` : process.env.VUE_APP_TITLE
      }
    }
  },

  created() {
    let token = Cookies.get('Admin-Token')
    // let url = `wss://sxlc.yicheyilu.com:1181/prod-api/ws-connect?Authorization=Bearer ${token}`
    if (token) {
      this.$connectSocket();
    }

  },
  beforeDestroy() {
    window.webSocket.onclose()
  },
  destroyed() {
    window.webSocket.onclose()
  },

};
</script>
<style scoped>
#app .theme-picker {
  display: none;
}
</style>
