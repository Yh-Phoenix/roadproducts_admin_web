import Cookies from "js-cookie";
import store from "@/store";
import { Notification } from 'element-ui';
import vue from 'vue'

//创建websocket连接
export const connectSocket = (host = '') => {
    let token = Cookies.get('Admin-Token')
    let url = `wss://sxlc.yicheyilu.com:1181/prod-api/ws-connect?Authorization=Bearer ${token}`
    window.webSocket = new WebSocket(host || url);
    /*建立连接*/
    webSocket.onopen = evt => {
        // console.log("webSocket连接成功");

        let data = { message: '连接中' }
        let json = JSON.stringify({});

        // 清除上一次的定时器
        if (store.state.user.sendTimer) {
            clearInterval(store.state.user.sendTimer)
            store.commit('setPushMessage', null)
        }

        store.commit('setPushMessage', setInterval(() => {
            webSocket.send(json)
        }, 15000))

    };
    /*连接关闭*/
    webSocket.onclose = evt => {
        clearInterval(store.state.user.sendTimer)
        store.commit('setPushMessage', null)
        console.log("webSocket连接关闭");

    };
    /*接收服务器推送消息*/
    webSocket.onmessage = evt => {
        // let data = typeof evt.data == 'string' ? data = evt.data : data = JSON.parse(evt.data);
        console.log(evt);

        let data = JSON.parse(evt.data) || evt.data
        // console.log(data)

        if (data.type == 1) {
            store.commit('setPushMessage', data)
            store.commit('setIsPushMessage', true)
            // console.log(store.state.user.pushMessage);
      
        }


    };
    /*连接发生错误时*/
    webSocket.onerror = (evt, e) => {
        console.log('连接发生错误时=>', evt);
    }



}