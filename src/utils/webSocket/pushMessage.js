import Cookies from "js-cookie";
import store from "@/store";
import { getMessageNoticeNum } from '@/api/common'

//创建websocket连接
export const connectSocket = () => {

    /*建立连接*/
    pushMessageWebSocket.onopen = evt => {
        // console.log("webSocket连接成功");

        let json = JSON.stringify({ type: 'ping' });

        // 清除上一次的定时器
        if (store.state.user.sendTimer) {
            clearInterval(store.state.user.sendTimer)
            // 清除完重置vuex存储的定时器标识
            store.commit('setSendTimer', null)
        }

        // 定时给服务器发送消息 避免断开
        store.commit('setSendTimer', setInterval(() => {
            pushMessageWebSocket.send(json)
        }, 15000))

    };

    /*连接关闭*/
    pushMessageWebSocket.onclose = evt => {
        clearInterval(store.state.user.sendTimer)
        store.commit('setSendTimer', null)
        if (evt && evt.code != 1000) {
            // console.log("webSocket连接异常关闭,evt=>", evt);
            // 重连超过三次就不继续连接
            if (window.reconnectionNum > 3) {
                return
            }
            reconnection()
            return
        }
        // console.log("webSocket连接关闭,evt=>", evt);

    };

    /*接收服务器推送消息*/
    pushMessageWebSocket.onmessage = evt => {
        // let data = typeof evt.data == 'string' ? data = evt.data : data = JSON.parse(evt.data);
        // console.log(evt);

        let data = JSON.parse(evt.data) || evt.data
        // 1:文档新增  2:消息新增
        if (data.type == 1 || data.type == 2) {
            data.data.isShow = true
            data.data.id = data.data.businessId
            data.data.type = data.type
            console.log(store.state.user);

            // 如果发布人是当前账号就不推送弹窗
            if (data.data.fromUser.userId == store.state.user.userInfo.userId) {
                return
            }

            // data.id = Date.now()
            store.commit('setIsPushMessage', { id: data.data.businessId, isShow: true })
            store.commit('setCurrentData', data)
            // 加到列表中
            store.commit('addPushMessageList', data.data)
            // 打开弹窗
            store.commit('changeIsShowMessageList', true)



            // 获取消息条数 
            getMessageNoticeNum({ businessType: 'NEW_FILE,XT' }).then(res => {
                // 更新右上角小铃铛未读消息
                store.commit('modifyMessageNoticeNum', res.data)
            })

        }

        // 3-申诉异议推送 2024-11-26新增
        if (data.type==3) {
            // store.commit('模块名/mutations方法', data) 
            store.commit('websocketState/changeShowAppealList', true)
            store.commit('websocketState/addAppealList', data)
        }


    };
    /*连接发生错误时*/
    pushMessageWebSocket.onerror = (evt, e) => {
        // console.log('连接发生错误时=>', evt);
    }


    // Listen for possible errors
    // 监听可能发生的错误
    pushMessageWebSocket.addEventListener("error", function (event) {
        // console.log("WebSocket error: ", event);
    });


}

// 初始化
export const initWebSocket = (host = '') => {

    // let currentOrigin = location.origin == 'http://localhost:8088' || location.origin == 'https://sxlc.yicheyilu.com:1181' ? 'wss://sxlc.yicheyilu.com:1181' : 'wss://luchanxcx.sxjkszjt.com:9090'

    // 开发环境没有域名了 暂时改成ws协议
    let currentOrigin = process.env.NODE_ENV == 'development' ? 'ws://1.71.13.234:1181' : location.origin.replace(/https?/g, 'wss')

    // let currentOrigin = location.origin == 'https://luchanxcx.sxjkszjt.com:9090' ? 'wss://luchanxcx.sxjkszjt.com:9090' : 'wss://sxlc.yicheyilu.com:1181'
    let token = Cookies.get('Admin-Token')
    let url = `${currentOrigin}/prod-api/ws-connect?Authorization=Bearer ${token}`

    // const env = process.env.NODE_ENV
    // const wsUrl = env === 'development' ? process.env.VUE_APP_BASE_API_WEBSOCKET : `ws://${window.document.location.host}`

    // console.log(url);
    // 清空定时器
    store.commit('setSendTimer', null)

    window.pushMessageWebSocket = new WebSocket(host || url,);
    connectSocket()
}


// 异常断开连接方法
const reconnection = () => {
    window.reconnectionNum += 1

    if (window.pushMessageWebSocket) {
        pushMessageWebSocket.onclose()
        window.pushMessageWebSocket == undefined
    }

    let timeout = 5000
    // let timeoutObj = null
    // timeoutObj = setTimeout(function () {
    //     initWebSocket() //这里重新创建 websocket 对象并赋值
    //     timeoutObj = null
    // }, timeout)

    console.log('重连中');
    setTimeout(function () {
        initWebSocket() //这里重新创建 websocket 对象并赋值
    }, timeout)
}