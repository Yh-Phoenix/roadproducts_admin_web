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
import { reqMessageNoticeList } from '@/api/common'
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

    // 单独弹窗 每个弹窗都自主的
    // isShowPushMessage: {
    //   handler(n, o) {
    //     // 如果n.isShow：true 就显示弹窗
    //     if (n && n.isShow) {
    //       this.notificationFn()
    //     } else if (n && !n.isShow) {
    //       this.closeNotifyInstance(n)
    //     }
    //   },
    //   immediate: true,  //刷新加载 立马触发一次handler
    //   deep: true  // 可以深度检测到 obj 对象的属性值的变化

    // },

    // 弹窗列表 所有弹窗都在一个列表内
    changePushMessageList: {
      handler(n) {
        if (n.length == 0 || !n.length) {
          this.changeIsShowMessageList(false)
          return
        }
        // this.changeIsShowMessageList(true)
        this.showPushMessage()

        // console.log(n.length);


      },
      immediate: true,  //刷新加载 立马触发一次handler
      deep: true  // 可以深度检测到 obj 对象的属性值的变化
    },


    // 弹窗列表 所有弹窗都在一个列表内
    isShoList: {
      handler(n) {
        // console.log(n);
        if (!n) {
          // 关闭弹窗
          this.listNotifyInstance && this.listNotifyInstance.close()
          this.listNotifyInstance = null
          return
        }


        // console.log(n.length);


      },
      immediate: true,  //刷新加载 立马触发一次handler
      deep: true  // 可以深度检测到 obj 对象的属性值的变化
    }


  },
  computed: {

    // isShowPushMessage() {
    //   return this.$store.state.user.isPushMessage
    // },

    changePushMessageList() {
      return this.$store.state.user.pushMessageList
    },

    // 消息列表是否展示
    isShoList() {
      return this.$store.state.user.isShowMessageList
    },

  },
  methods: {
    ...mapMutations(['setIsPushMessage', 'setPushMessageList', 'changeIsShowMessageList']),

    // 获取当前未读消息 
    async getUnreadMessages() {
      // 先清空
      this.setPushMessageList([])

      let data = await reqMessageNoticeList({
        pageNum: 1,
        pageSize: 1000,
        isRead: 0,
        businessType: 'NEW_FILE'
      })


      data.rows.map(t => {
        t.type = 1
      })


      this.setPushMessageList(data.rows)

      // 有数据就打开弹窗
      if (data.rows.length > 0) {
        this.changeIsShowMessageList(true)
      }

    },

    // 展示消息列表的父组件
    showPushMessage() {
      if (this.listNotifyInstance) { return }
      //  console.log(this.$store.state.user.pushMessageList);
      const h = this.$createElement
      this.listNotifyInstance = this.$notify({
        title: '',
        duration: 0,
        position: 'bottom-right',
        dangerouslyUseHTMLString: true,
        showClose: false,
        customClass: 'push_message_notify_list',
        message: h('pushMessageList', { // 使用自定义组件
          ref: 'pushMessageList',
          props: {
            pushMessage: this.$store.state.user.pushMessageList
          },
        }),
      })


    },

    // 展示新增文件消息组件  
    // notificationFn() {
    //   const h = this.$createElement
    //   let notifyObj = this.$notify({
    //     title: '',
    //     duration: 0,
    //     position: 'bottom-right',
    //     dangerouslyUseHTMLString: true,
    //     showClose: false,
    //     customClass: 'push_message_notify',
    //     message: h('pushMessage', { // 使用自定义组件
    //       ref: 'pushMessage',
    //       props: {
    //         pushMessage: this.$store.state.user.currentPushMessageData
    //       },
    //     }),
    //   })

    //   notifyObj.messageId = this.$store.state.user.currentPushMessageData.data.businessId
    //   this.notifyInstance.push(notifyObj)


    // },

    // 关闭单个弹窗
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
      this.getUnreadMessages()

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
