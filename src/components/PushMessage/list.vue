<template>
    <div class="push_message_list">

    </div>
</template>

<script>
import { mapMutations } from "vuex";
import pushMessage from '@/components/PushMessage'

export default {
    watch: {
        isShowPushMessage: {
            handler(n, o) {
                // 如果n.isShow：true 就显示弹窗
                if (n && n.isShow) {
                    this.notificationFn()
                } else if (n && !n.isShow) {
                    this.closeNotifyInstance(n)
                }
            },
            immediate: true,  //刷新加载 立马触发一次handler
            deep: true  // 可以深度检测到 obj 对象的属性值的变化

        },


    },
    components: { pushMessage },

    computed: {

        isShowPushMessage() {
            return this.$store.state.user.isPushMessage
        },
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
        notificationFn() {
            const h = this.$createElement
            let notifyObj = this.$notify({
                title: '',
                duration: 0,
                position: 'bottom-right',
                dangerouslyUseHTMLString: true,
                showClose: false,
                customClass: 'push_message_notify',
                message: h('pushMessage', { // 使用自定义组件
                    ref: 'pushMessage',
                    props: {
                        pushMessage: this.$store.state.user.currentPushMessageData
                    },
                }),
            })

            notifyObj.messageId = this.$store.state.user.currentPushMessageData.data.businessId
            this.notifyInstance.push(notifyObj)


        },

        // 关闭弹窗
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
};
</script>

<style lang="scss" scoped></style>