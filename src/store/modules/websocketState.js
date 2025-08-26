// 申诉列表组件指向地址 /components/PushMessage/appealList
import { getToken } from '@/utils/auth'
import { uuid } from '@/utils/utils'
import { toAppeal } from '@/api/clearanceRescue/index'
// 2024-11-26  用来存储websocket-推送异议申诉数据
const websocketState = {
    state: {
        token: getToken(),
        name: 'websocketState',
        // 异议申诉列表
        appealList: [], //  [{desc:string,type:3}]
        // 是否展示异议申诉列表
        showAppealList: false,
        // 数量
        appealNum: 0,

        // 缴款码列表
        codeList: [],
        // 是否展示缴款码列表
        showCodeList: false,

    },

    mutations: {
        addAppealList(state, data) {
            // 因为只需要展示一条  所以先赋空  
            state.appealList = [] //如后期需要多条展示可去掉这行代码
            state.appealList.unshift({ ...data, id: uuid() + Date.now() })
        },
        changeShowAppealList(state, flag) {
            state.showAppealList = flag
        },

        // 改变数量
        changeAppealNum(state, num) {
            state.appealNum = num
        },

        addCodeList(state, data) {
            // 因为只需要展示一条  所以先赋空  
            // state.codeList = [] //如后期需要多条展示可去掉这行代码
            state.codeList.unshift({ ...data, id: uuid() + Date.now() })
        },
        changeShowCodeList(state, flag) {
            state.showCodeList = flag
        },

    },

    actions: {
        // 获取清障救援获取待申诉数量
        GetToAppeal({ commit }) {
            return new Promise((resolve, reject) => {
                toAppeal().then(res => {
                    // 没有数量就不走下面
                    if (res.data <= 0) {
                        resolve(res)
                        return
                    }
                    commit('changeAppealNum', res.data)
                    commit('addAppealList', {
                        type: 3,
                        desc: `有${res.data}条异议申述需要回复，请点击跳转列表进行回复。`
                    })
                    commit('changeShowAppealList', true)

                    resolve(res)
                }).catch(err => {
                    reject(err)
                })
            })
        },
    }
}

export default websocketState
