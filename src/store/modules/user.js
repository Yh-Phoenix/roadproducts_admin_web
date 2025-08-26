import { login, logout, getInfo } from '@/api/login'
import { getToken, setToken, removeToken } from '@/utils/auth'

const user = {
  state: {
    userInfo: {},
    token: getToken(),
    name: 'user',
    avatar: '',
    roles: [],
    permissions: [],
    // 未读消息
    // messageNoticeNum: 0,

    //<弹窗数据
    // 消息列表是否展示
    isShowMessageList:false,
    // 当前弹窗列表
    pushMessageList: [],
    // 显示或隐藏的弹窗对象（弃用）
    isPushMessage: {},
    // 当前弹窗的数据（弃用）
    currentPushMessageData: null,
    // 轮询发消息 避免断开连接
    sendTimer: null,
    // />


    fileName:'',//弹窗标题
    perviewFile:false,//弹窗控制
    fileUrl:'',//弹窗url路径
    isShow:false,//是否在右下角展示弹窗
  },

  mutations: {

    changeIsShowMessageList(state,flag){
      state.isShowMessageList = flag
      // console.log(state.isShowMessageList);
    },

    // 刚登录时获取全部未读列表 
    setPushMessageList(state, data) {
      state.pushMessageList = data
    },

    // 添加弹窗列表
    addPushMessageList(state, data) {
      state.pushMessageList.unshift(data)
    },

    // 删除列表中的某一条
    delPushMessageList(state, id) {
      state.pushMessageList = state.pushMessageList.filter(t => t.id != id)
    },

    //  当前通知的数据
    setCurrentData(state, data) {
      state.currentPushMessageData = data
    },
    // 轮询的标识符修改
    setSendTimer(state, pload) {
      state.sendTimer = pload
    },
    // 展示或者隐藏弹窗 data:{ id:需要展示或者隐藏的id(currentPushMessageData里拿的businessId),isShow:true | false }
    setIsPushMessage(state, data) {
      state.isPushMessage = data
    },


    // 修改未读消息
    // setMessageNoticeNum(state, num) {
    //   state.messageNoticeNum = num
    // },

    // 修改弹窗展示状态
    setIsperviewFile:(state,bol)=>{
      state.perviewFile = bol
    },
    // 修改附件名字
    setIsfileName:(state,name)=>{
      state.fileName = name
    },
    // 修改附件url
    setIsfileUrl:(state,name)=>{
      state.fileUrl = name
    },
    setIsShow:(state,bol)=>{
      state.isShow = bol
    },




    SET_USERINFO: (state, user) => {
      state.userInfo = user
    },
    SET_TOKEN: (state, token) => {
      state.token = token
    },
    SET_NAME: (state, name) => {
      state.name = name
    },
    SET_AVATAR: (state, avatar) => {
      state.avatar = avatar
    },
    SET_ROLES: (state, roles) => {
      state.roles = roles
    },
    SET_PERMISSIONS: (state, permissions) => {
      state.permissions = permissions
    }
  },

  actions: {
    // 登录
    Login({ commit }, userInfo) {
      const username = userInfo.username.trim()
      const password = userInfo.password
      const code = userInfo.code
      const uuid = userInfo.uuid
      return new Promise((resolve, reject) => {
        login(username, password, code, uuid).then(res => {
          setToken(res.token)
          commit('SET_TOKEN', res.token)
          resolve()
        }).catch(error => {
          reject(error)
        })
      })
    },

    // 获取用户信息
    GetInfo({ commit, state }) {
      return new Promise((resolve, reject) => {
        getInfo().then(res => {
          const user = res.user
          const avatar = (user.avatar == "" || user.avatar == null) ? require("@/assets/images/avatar.png") : process.env.VUE_APP_BASE_API + user.avatar;
          commit('SET_USERINFO', user)
          if (res.roles && res.roles.length > 0) { // 验证返回的roles是否是一个非空数组
            commit('SET_ROLES', res.roles)
            commit('SET_PERMISSIONS', res.permissions)
          } else {
            commit('SET_ROLES', ['ROLE_DEFAULT'])
          }
          commit('SET_NAME', user.userName)
          commit('SET_AVATAR', avatar)
          resolve(res)
        }).catch(error => {
          reject(error)
        })
      })
    },

    // 退出系统
    LogOut({ commit, state }) {
      return new Promise((resolve, reject) => {
        logout(state.token).then(() => {
          commit('SET_TOKEN', '')
          commit('SET_ROLES', [])
          commit('SET_PERMISSIONS', [])
          removeToken()
          resolve()
        }).catch(error => {
          reject(error)
        })
      })
    },

    // 前端 登出
    FedLogOut({ commit }) {
      return new Promise(resolve => {
        commit('SET_TOKEN', '')
        removeToken()
        resolve()
      })
    }
  }
}

export default user
