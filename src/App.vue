<template>
  <div id="app">
    <router-view />
    <theme-picker />
    <BottomDialog v-if="changeIsShow && IsUser"/>
  </div>
</template>

<script>
import ThemePicker from "@/components/ThemePicker";
import Cookies from "js-cookie";
import pushMessage from '@/components/PushMessage'
import pushMessageList from '@/components/PushMessage/list'
import appealList from '@/components/PushMessage/appeal/list'
import codelList from '@/components/PushMessage/paymentCode/list'
import BottomDialog from '@/components/BottomDialog'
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
  components: { ThemePicker, pushMessage, pushMessageList, appealList, codelList,BottomDialog },
  data() {
    return {
      notifyInstance: [],
      listNotifyInstance: null,
      appealListNotifyInstance: null,
      codeListNotifyInstance: null,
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
    },

    // 异议申诉列表
    showAppealList: {
      handler(n) {
        n && this.showAppealListNotify()
        !n && this.appealListNotifyInstance && this.appealListNotifyInstance.close()
      },
      immediate: true,  //刷新加载 立马触发一次handler
      deep: true  // 可以深度检测到 obj 对象的属性值的变化
    },

    showCodeList: {
      handler(n) {
        n && this.showCodeListNotify()
        !n && this.codeListNotifyInstance && this.codeListNotifyInstance.close()
      },
      immediate: true,  //刷新加载 立马触发一次handler
      deep: true  // 可以深度检测到 obj 对象的属性值的变化
    },


  },
  computed: {
    changeIsShow(){
      return this.$store.state.user.isShow
    },  
    // isShowPushMessage() {
    //   return this.$store.state.user.isPushMessage
    // },

    changePushMessageList() {
      return this.$store.state.user.pushMessageList
    },
    IsUser(){
      return this.$store.state.user.token
    },
    // 消息列表是否展示
    isShoList() {
      return this.$store.state.user.isShowMessageList
    },

    // 异议申诉列表是否展示
    showAppealList() {
      return this.$store.state.websocketState.showAppealList
    },

    // 缴款码列表是否展示
    showCodeList() {
      return this.$store.state.websocketState.showCodeList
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
        queryType: 1
      })
      

      data.rows.map(t => {
        //缴款码-4 系统-2 文档-1
        if (t.businessType == 'XT') {
          t.type = 2
        } else if (t.businessType == "NEW_FILE") {
          t.type = 1
        } else if (t.businessType == 'LP_PUSH_PAYMENT_CODE') {
          t.type = 4
        }else if(t.businessType == 'LP_ACCEPTANCE_CODE'){
          t.type = 5
        }else if(t.businessType == 'SL_DSH'){
          t.type = 6
        }else if(t.businessType == 'QZ_BL_DSH' || t.businessType == 'QZ_CF_DSH' || t.businessType == 'QZ_DD_DSH'){
          t.type = 7
        }else if(t.businessType == 'XC_BL_DSH'){
          t.type = 8
        }else if(t.businessType == 'QZ_JYD_TH_JL'){
          t.type = 9
        }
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


    // 展示异议申诉列表
    showAppealListNotify() {
      const h = this.$createElement
      this.appealListNotifyInstance = this.$notify({
        title: '',
        duration: 0,
        position: 'bottom-right',
        dangerouslyUseHTMLString: true,
        showClose: false,
        customClass: 'push_message_notify_list',
        message: h('appealList', { // 使用自定义组件
          ref: 'appealList',
        }),
      })

    },

    // 展示缴款码
    showCodeListNotify() {
      // 弃用  已加到消息文件列表中
      const h = this.$createElement
      this.codeListNotifyInstance = this.$notify({
        title: '',
        duration: 0,
        position: 'bottom-right',
        dangerouslyUseHTMLString: true,
        showClose: false,
        customClass: 'push_message_notify_list',
        message: h('codelList', { // 使用自定义组件
          ref: 'codelList',
        }),
      })

    },

    getUnreadAppeal() { },

  },






  async created() {

    if (localStorage.getItem('passwordNotModified')) {
      this.$message.warning('已三个月未修改密码，请重新修改密码！')
      this.$router.replace({ path: "/setpassword" });
      return
    }

    let token = Cookies.get('Admin-Token')
    // let url = `wss://sxlc.yicheyilu.com:1181/prod-api/ws-connect?Authorization=Bearer ${token}`
    if (token) {
      await this.getConfigKey("sys.websocket.url").then(response => {
        sessionStorage.setItem('webSocketUrl', response.data || '')
        window.reconnectionNum = 0
        // 初始化推送消息websocket
        if (!window.isInitWebSocket) {//判断是否已经初始化了
          window.isInitWebSocket = true
          this.$initWebSocket()
        } else {
          window.isInitWebSocket = undefined
        }
      });
      await this.getUnreadMessages()
      // 获取未读的异议申诉回复数量
      await this.$store.dispatch('GetToAppeal')

      await this.getConfigKey("sys.user.passwordComplexity").then(response => {
        sessionStorage.setItem('passwordComplexity', response.data || '')
      });

    }

  },

  beforeDestroy() {
    window.isInitWebSocket = undefined
    window.webSocket.onclose()
  },
  destroyed() {
    window.isInitWebSocket = undefined
    window.webSocket.onclose()
  },

};
</script>
<style scoped>
#app .theme-picker {
  display: none;
}
</style>
<style>
/*滚动条整体部分*/
.mytable-scrollbar ::-webkit-scrollbar {
  z-index: 9999;
  width: 14px;
  height: 14px;
}

/*滚动条的轨道*/
.mytable-scrollbar ::-webkit-scrollbar-track {
  background-color: #FFFFFF;
}

/*滚动条里面的小方块，能向上向下移动*/
.mytable-scrollbar ::-webkit-scrollbar-thumb {
  width: 10px;
  height: 10px;
  background-color: #bfbfbf;
  border-radius: 5px;
  border: 1px solid #F1F1F1;
  box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
}

.mytable-scrollbar ::-webkit-scrollbar-thumb:hover {
  background-color: #A8A8A8;
}

.mytable-scrollbar ::-webkit-scrollbar-thumb:active {

  background-color: #787878;
}

/*边角，即两个滚动条的交汇处*/
.mytable-scrollbar ::-webkit-scrollbar-corner {
  background-color: #FFFFFF;
}
</style>
