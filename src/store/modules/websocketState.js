// 申诉列表组件指向地址 /components/PushMessage/appealList
import { getToken } from '@/utils/auth'
// 2024-11-26  用来存储websocket-推送异议申诉数据
const websocketState = {
    state: {
        token: getToken(),
        name: 'websocketState',
        // 异议申诉列表
        appealList: [], //  [{desc:string,type:3}]
        // 是否展示异议申诉列表
        showAppealList: false,

    },

    mutations: {
        addAppealList(state, data) {
            // 因为只需要展示一条  所以先赋空  
            state.appealList = [] //如后期需要多条展示可去掉这行代码
            state.appealList.unshift(data)
        },
        changeShowAppealList(state, flag) {
            state.showAppealList = flag
        },

    },

    actions: {

    }
}

export default websocketState
