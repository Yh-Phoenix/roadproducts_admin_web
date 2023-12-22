export default {
    state: {
        menuTop: 0, // 右击菜单数据
        menuLeft: 0,
        menuShow: false,
        messageNoticeNum: 0, //未读消息条数
    },
    mutations: {
        showContextMenu(state, { top, left }) {
            state.menuShow = true
            state.menuTop = top
            state.menuLeft = left
        },

        hideContextMenu(state) {
            state.menuShow = false
        },

        modifyMessageNoticeNum(state, num) {
            state.messageNoticeNum = num
        }
    },
}