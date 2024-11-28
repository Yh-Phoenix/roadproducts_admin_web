<template>
    <div class="push_message_list">
        <pushMessage></pushMessage>
        <!-- <pushMessage v-for="t in list" :key="t.businessId" :pushMessage="t"></pushMessage> -->
    </div>
</template>

<script>
import { mapMutations } from "vuex";
import pushMessage from '@/components/PushMessage'
import store from "@/store";
export default {
    watch: {

        // isShowPushMessage: {
        //     handler(n, o) {
        //         console.log('弹窗显示或者关闭的对象===>', n);
        //         // 如果n.isShow：true 就显示弹窗
        //         if (n && n.isShow) {
        //             this.notificationFn()
        //         } else if (n && !n.isShow) {
        //             this.closeNotifyInstance(n)
        //         }
        //     },
        //     immediate: true,  //刷新加载 立马触发一次handler
        //     deep: true  // 可以深度检测到 obj 对象的属性值的变化

        // },


    },
    components: { pushMessage },

    computed: {

        isShowPushMessage() {
            return store.state.user.isPushMessage
        },

        list() {
            return store.state.user.pushMessageList
        }
    },

    data() {
        return {
            notifyInstance: [],
        };
    },

    mounted() {

    },

    methods: {
        ...mapMutations(['setIsPushMessage']),

        // 展示新增文件消息组件  会重复加 没有清掉上一次
        // notificationFn() {
        //     console.log('当前弹窗的数据', store.state.user.currentPushMessageData);
        //     const h = this.$createElement
        //     setTimeout(() => {
        //         let notifyObj = this.$notify({
        //             title: '',
        //             duration: 0,
        //             position: 'bottom-right',
        //             dangerouslyUseHTMLString: true,
        //             showClose: false,
        //             customClass: 'push_message_notify',
        //             message: h('pushMessage', { // 使用自定义组件
        //                 ref: 'pushMessage',
        //                 props: {
        //                     pushMessage: store.state.user.currentPushMessageData
        //                 },
        //             }),
        //         })

        //         notifyObj.messageId = store.state.user.currentPushMessageData.data.businessId
        //         this.notifyInstance.push(notifyObj)
        //     }, 500);



        // },

        // 关闭弹窗
        // closeNotifyInstance(newData) {

        //     // 关闭弹窗
        //     this.notifyInstance.map(t => {
        //         if (t.messageId == newData.id) {
        //             t.close()
        //             // 将当前操作的弹窗数据赋空 避免监听事件再次触发
        //             this.setIsPushMessage({})   
        //         }
        //     })

        //     // 关闭弹窗后把对应的弹窗去掉
        //     this.notifyInstance = this.notifyInstance.filter(t => t.messageId != newData.id)



        // },
    },
};
</script>

<style>
.push_message_notify_list.el-notification {
    padding: 0;
    border-radius: 0;
    width: 400px;
    /* background-color: rgba(255,255,255, 0.1); */
    /* max-height: 70vh; */
    /* overflow: auto; */

}

.push_message_notify_list.el-notification .el-notification__group {
    margin: 0;
}

.push_message_notify_list.el-notification .el-notification__group .el-notification__content {
    margin: 0;
    background-color: rgba(255,255,255, 0.1);

}
</style>

<style lang="scss" scoped>
.push_message_list {
    display: flex;
    flex-direction: column;
    // justify-content: flex-end;
    width: 100%;
    max-height: 45vh;
    overflow-y: auto;
    overflow-x: hidden;

    .push-message {
        background-color: #fff;
        margin-top: 10px;

        &:first-child {
            margin-top: 0;
        }
    }

}
</style>