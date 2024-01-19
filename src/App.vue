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
import pushMessageList from '@/components/PushMessage/list'
import { mapMutations } from "vuex";
export default {
  metaInfo() {
    return {
      title: this.$store.state.settings.dynamicTitle && this.$store.state.settings.title,
      titleTemplate: title => {
        return title ? `${title} - ${process.env.VUE_APP_TITLE}` : process.env.VUE_APP_TITLE
      }
    }
  },
  name: "App",
  components: { ThemePicker, pushMessage, pushMessageList },
  data() {
    return {
      notifyInstance: [],
      listNotifyInstance: null
    }
  },
  watch: {

    isShowPushMessage: {
      handler(n, o) {
        // 如果n.isShow：true 就显示弹窗
        if (n && n.isShow) {
          this.notificationFn()
        } else if (n && !n.isShow) {
          this.closeNotifyInstance(n)
        }
      },
      immediate: true,  //刷新加载 立马触发一次handler
      deep: true  // 可以深度检测到 obj 对象的属性值的变化

    },

    // changePushMessageList: {
    //   handler(n) {

    //     if (n.length == 0) {

    //       this.listNotifyInstance && this.listNotifyInstance.close()
    //       return
    //     }

    //     this.showPushMessage()

    //     console.log(n.length);


    //   },
    //   immediate: true,  //刷新加载 立马触发一次handler
    //   deep: true  // 可以深度检测到 obj 对象的属性值的变化
    // }





  },
  computed: {

    isShowPushMessage() {
      return this.$store.state.user.isPushMessage
    },

    changePushMessageList() {
      return this.$store.state.user.pushMessageList
    },

  },
  methods: {
    ...mapMutations(['setIsPushMessage']),

    showPushMessage() {
      const h = this.$createElement
      this.listNotifyInstance = this.$notify({
        title: '',
        duration: 0,
        position: 'bottom-right',
        dangerouslyUseHTMLString: true,
        showClose: true,
        customClass: 'push_message_notify',
        message: h('pushMessageList', { // 使用自定义组件
          ref: 'pushMessageList',
          props: {
            pushMessage: this.$store.state.user.pushMessageList
          },
        }),
      })


    },

    // 展示新增文件消息组件  会重复加 没有清掉上一次
    notificationFn() {
      const h = this.$createElement
      let notifyObj = this.$notify({
        title: '',
        duration: 0,
        position: 'bottom-right',
        dangerouslyUseHTMLString: true,
        showClose: false,
        customClass: 'push_message_notify',
        message: h('pushMessage', { // 使用自定义组件
          ref: 'pushMessage',
          props: {
            pushMessage: this.$store.state.user.currentPushMessageData
          },
        }),
      })

      notifyObj.messageId = this.$store.state.user.currentPushMessageData.data.businessId
      this.notifyInstance.push(notifyObj)


    },

    // 关闭弹窗
    closeNotifyInstance(newData) {

      // 关闭弹窗
      this.notifyInstance.map(t => {
        if (t.messageId == newData.id) {
          t.close()
          // 将当前操作的弹窗数据赋空 避免监听事件再次触发
          this.setIsPushMessage({})
        }
      })

      // 关闭弹窗后把对应的弹窗去掉
      this.notifyInstance = this.notifyInstance.filter(t => t.messageId != newData.id)



    },
  },






  created() {
    let token = Cookies.get('Admin-Token')
    // let url = `wss://sxlc.yicheyilu.com:1181/prod-api/ws-connect?Authorization=Bearer ${token}`
    if (token) {
      // 初始化推送消息websocket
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
