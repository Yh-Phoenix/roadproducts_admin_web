import Cookies from "js-cookie";
import store from "@/store";
import { getMessageNoticeNum } from '@/api/common'

//创建websocket连接
export const connectSocket = () => {
    // 初始化ping计数器
    let pingCount = 0;
    const maxPingCount = 10; // 最大ping次数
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
            pingCount++; // 每次发送ping就增加计数
            // 如果发送了10次ping且没有收到响应，则断开并重连
            if (pingCount >= maxPingCount) {
                console.log("10次ping未收到pong，重新连接...");
                window.reconnectionNum = 0
                // 关闭重连
                pushMessageWebSocket.close(); // 关闭连接
                reconnection()
            }
        }, 15000))

    };

    /*连接关闭*/
    pushMessageWebSocket.onclose = evt => {
        clearInterval(store.state.user.sendTimer)
        store.commit('setSendTimer', null)
        // code == 1000 是代码调的关闭方法  不是异常断开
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

        // {
        //     "type": 4,
        //     "desc": "推送缴费码",
        //     "data": {
        //         "businessId": "LPSTCS102892024111902",
        //         "fromUser": null,
        //         "message": "你有一条工单缴款码已接收",
        //         "sendTime": "2024-12-20 17:34:56"
        //     }
        // }

        let data = JSON.parse(evt.data) || evt.data
        

        if (data.type == 'pong' || data.type == 'ping') { //后端反的是ping
            // 收到pong时重置ping计数器
            pingCount = 0;
        }

        // 1:文档新增  2:消息新增
        if (data.type == 1 || data.type == 2 || data.type == 4 || data.type == 5 || data.type == 6) {
            data.data.isShow = true
            data.data.id = data.data.businessId + Date.now()
            data.data.type = data.type
            // console.log(store.state.user);

            // 如果发布人是当前账号就不推送弹窗
            if (data.type !=6 && data.type != 5 && data.type != 4 && data.data.fromUser.userId == store.state.user.userInfo.userId) {
                return
            }
              
            // data.id = Date.now()
            store.commit('setIsPushMessage', { id: data.data.businessId + Date.now(), isShow: true })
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
        if (data.type == 3) {
            store.commit('changeShowAppealList', true)
            store.commit('addAppealList', data)
        }

        // 4-缴款码推送 2024-12-09新增
        // if (data.type==4) {

        //     store.commit('changeShowCodeList', true)
        //     store.commit('addCodeList', data.data)

        // }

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


    // 开发环境没有域名了 暂时改成ws协议
    let currentOrigin2 = process.env.NODE_ENV == 'development' ? 'ws://1.71.13.234:1181' : location.origin.replace(/https?/g, 'wss')

    let currentOrigin = sessionStorage.getItem('webSocketUrl')

    let token = Cookies.get('Admin-Token')
    let url = `${currentOrigin || currentOrigin2}/prod-api/ws-connect?Authorization=Bearer ${token}`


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