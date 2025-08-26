<template>
    <div class="push-message">
        <div class="top">
            <div class="top_left">
                <svg style="transform: rotate(-30deg);margin-right: 5px;" t="1705312120959" class="icon"
                    viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="7330" width="22"
                    height="18">
                    <path
                        d="M512 960c49.6 0 88-38.4 88-88H424c0 49.6 38.4 88 88 88z m288.8-286.4V444.8c0-137.6-97.6-252.8-224.8-283.2v-28.8c0-32-17.6-60.8-48-67.2-44-10.4-80 23.2-80 66.4v30.4C320.8 192 223.2 307.2 223.2 444.8v228.8L136 763.2v44.8h752v-44.8l-87.2-89.6z"
                        p-id="7331" data-spm-anchor-id="a313x.search_index.0.i6.61dc3a81NEpDnd" class="selected"
                        fill="#ffffff"></path>
                </svg>
                <span>消息提醒（{{ messageNum }}）</span>
            </div>
            <div class="top_right">
                <span class="close_all_btn" @click="allRead">全部已读</span>
                <span class="close_btn" @click="close">一</span>
            </div>
        </div>
        <transition-group class="message_content_list" name="fade" tag="div">
            <div class="bottom_content" v-for="t in list" :key="t.id">

                <div class="bottom_top">
                    <div class="left_content" @click="goDetails(t)">
                        <svg style="transform: rotate(-30deg);margin-right: 3px;" t="1705312120959" class="icon"
                            viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="7330"
                            width="22" height="18">
                            <path
                                d="M512 960c49.6 0 88-38.4 88-88H424c0 49.6 38.4 88 88 88z m288.8-286.4V444.8c0-137.6-97.6-252.8-224.8-283.2v-28.8c0-32-17.6-60.8-48-67.2-44-10.4-80 23.2-80 66.4v30.4C320.8 192 223.2 307.2 223.2 444.8v228.8L136 763.2v44.8h752v-44.8l-87.2-89.6z"
                                p-id="7331" data-spm-anchor-id="a313x.search_index.0.i6.61dc3a81NEpDnd" class="selected"
                                fill="#2e74ee"></path>
                        </svg>
                        <span>{{ t.message || t.content }} </span>
                    </div>

                    <div class="right_iocn" @click="close(1, t.id)">
                        <svg t="1705312756261" class="icon" viewBox="0 0 1024 1024" version="1.1"
                            xmlns="http://www.w3.org/2000/svg" p-id="9320" width="14" height="14">
                            <path
                                d="M533.333333 85.333333c-247.426667 0-448 200.573333-448 448s200.573333 448 448 448 448-200.573333 448-448-200.573333-448-448-448z m0 853.333334c-223.86 0-405.333333-181.473333-405.333333-405.333334s181.473333-405.333333 405.333333-405.333333 405.333333 181.473333 405.333334 405.333333-181.473333 405.333333-405.333334 405.333334z m-64-234.666667a21.266667 21.266667 0 0 1-15.086666-6.246667l-149.333334-149.333333a21.333333 21.333333 0 0 1 30.173334-30.173333L469.333333 652.5l262.246667-262.253333a21.333333 21.333333 0 1 1 30.173333 30.173333l-277.333333 277.333333A21.266667 21.266667 0 0 1 469.333333 704z"
                                fill="#000" p-id="9321"></path>
                        </svg>
                    </div>
                </div>

                <div class="bottom_bottom">
                    <div>发送人:{{ t.content ? t.senderName : (t.fromUser && t.fromUser.nickname) ? t.fromUser.nickname :
                    '' }}</div>
                    <div>系统提醒:{{ t.sendTime || t.updateTime || t.createTime }}</div>
                </div>

            </div>
        </transition-group>

    </div>
</template>

<script>
import store from "@/store";
import router from "@/router";
import { mapState } from "vuex";
import { getMessageNoticeNum, setMessageNoticeState, setMessageAllRead } from '@/api/common'
import {getHolidayName} from '../../views/clearanceRescue/temporaryRescueSite/api'
export default {
    props: ['pushMessage'],
    data() {
        return {
            transitionName: 'transitionLeft',
            // messageNum: 0
        };
    },


    computed: {

        pushMessageData() {
            return this.pushMessage
        },
        list() {
            return store.state.user.pushMessageList
        },
        messageNum() {
            return store.state.user.pushMessageList.length
        }

    },

    mounted() {
        // this.getMessageNum()
    },

    methods: {

        async allRead() {
            let data = await setMessageAllRead()
            if (data.code == 200) {
                // 清空消息
                store.commit('setPushMessageList', [])
                store.commit('changeIsShowMessageList', false)
                this.$message.success('已全部已读')
            }

        },

        // 获取消息条数
        // async getMessageNum() {
        //     let { data } = await getMessageNoticeNum({ businessType: 'NEW_FILE' })
        //     this.messageNum = data
        // },

        close(type = 0, id = '') {
            if (type == 1) {
                // 消息已读
                setMessageNoticeState(id)
                // 重置未读消息
                // this.getMessageNum()


                // 获取消息条数 
                getMessageNoticeNum({ businessType: 'NEW_FILE,XT' }).then(res => {
                    // 更新右上角小铃铛未读消息
                    store.commit('modifyMessageNoticeNum', res.data)
                })

                // 删除某个
                store.commit('delPushMessageList', id)

                return
            }


            // 关闭列表弹窗
            store.commit('changeIsShowMessageList', false)
            // console.log(store.state.user.isShowMessageList);

        },
        async goDetails(data) {   
            // 文档文件新增
            if (data.type == 1) {
                router.push('/documentManage/lawList')
                // 重置未读消息
                // this.getMessageNum()
            }

            // 消息新增
            if (data.type == 2) {
                router.push(`/allMessage/allMessage?id=${data.id}`)
            }

           

            if (data.type == 4) {
                router.push({
                    name: `PaymentView`,
                    params: {
                        id: data.businessId,
                    },
                    query: {
                        id: data.businessId,
                    }
                })

            }
            if(data.type ==5){
                router.push({
                    name: `AcceptanceView`,
                    params: {
                        id: data.businessId,
                    },
                    query: {
                        id: data.businessId,
                    }
                })
            }
            if(data.type ==6){
                router.push({
                    path: `/roadRelatedConstuction/roadConstructionDetails`,
                    query: {
                        id: data.businessId,
                        type:'edit'
                    }
                })
            }
            if(data.type ==7){
                router.push({
                    path: `/clearanceRescue/clearanceDetails`,
                    query: {
                        id: data.businessId,
                        type:'overTimeAudit'
                    }
                })
            }
            if(data.type ==8){
                router.push({
                    path: `/roadSecurity/roadSecurityQuery`,
                    query: {
                        mendDataReviewStatus: 1,
                        partolType:data.remark
                    }
                })
            }
            if(data.type ==9 && !data.remark){
                // 切割节假日id和部门id
                let arr = data.businessId.split('_')
                const res = await getHolidayName(arr[0])
                router.push({
                path: '/clearanceRescue/temporaryRescueSite/deptList',
                query: {
                    id: arr[0],
                    // deptId: arr[1],
                    name: res.data.name,
                    year: res.data.year,
                }
            })
            }
            if(data.type ==9 && data.remark == 1){
                // 切割节假日id和部门id
                let arr = data.businessId.split('_')
                const res = await getHolidayName(arr[0])
                router.push({
                path: '/clearanceRescue/temporaryRescueSite/companyList',
                query: {
                    id: arr[0],
                    // deptId: arr[1],
                    name: res.data.name,
                    year: res.data.year,
                }
            })
            }
            // 读完消息后去掉
            store.commit('delPushMessageList', data.id)

            // 关闭列表弹窗
            store.commit('changeIsShowMessageList', false)

            // 消息已读
            setMessageNoticeState(data.id).then(res => {
                if (res.code == 200) {
                    // 获取消息条数 
                    getMessageNoticeNum({ businessType: 'NEW_FILE,XT' }).then(res => {
                        // 更新右上角小铃铛未读消息
                        store.commit('modifyMessageNoticeNum', res.data)
                    })
                }
            })




        },
    },
};
</script>


<style>
.push_message_notify.el-notification {
    padding: 0;
    border-radius: 0;
    width: 400px;
    min-height: 140px;

}

.push_message_notify.el-notification .el-notification__group {
    margin: 0;
}

.push_message_notify.el-notification .el-notification__group .el-notification__content {
    margin: 0;
}
</style>

<style lang="scss" scoped>
.bottom_content {
    transition: all 0.4s ease-out;
}

.fade-enter-active,
.fade-leave-active {
    transform: translateX(0);
}

.fade-enter,
.fade-leave-to

/* .fade-leave-active below version 2.1.8 */
    {
    transform: translateX(100%);

}




.push-message {
    width: 400px;
    min-height: 140px;
    overflow-y: auto;
    overflow-x: hidden;

    .top {
        background-color: #2e74ee;
        height: 50px;
        width: 394px;
        display: flex;
        padding: 10px;
        justify-content: space-between;
        align-items: center;
        font-weight: bold;
        color: #fff;
        box-sizing: border-box;
        position: fixed;
        z-index: 1;

        .top_left {
            display: flex;
            align-items: center;
        }

        .top_right {


            .close_all_btn {
                margin-right: 25px;
                cursor: pointer;
            }

            .close_btn {
                font-size: 20px;
                cursor: pointer;
            }
        }
    }


    .message_content_list {
        margin-top: 50px;
    }

    .bottom_content {
        padding: 15px 15px 8px;
        box-sizing: border-box;
        color: #000;

        .bottom_top {
            display: flex;
            justify-content: space-between;
            align-items: center;
            cursor: pointer;

            .left_content {
                display: flex;
                align-items: center;
                flex: 1;

                span {
                    flex: 1;

                }

            }

            .right_iocn {
                padding: 0 3px;
            }

        }

        .bottom_bottom {
            padding-left: 20px;
            display: flex;
            justify-content: space-between;
            margin-top: 3px;
        }
    }

}
</style>