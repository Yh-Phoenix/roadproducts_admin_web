<template>
    <div class="my_workbench">
        <div class="params">
            <ParamsCard @parentQueryFn="getData"></ParamsCard>
        </div>

        <div class="content">

            <div class="row_content">
                <div class="card">

                    <div class="card_title">
                        <HeaderTitle :title="'系统公告'">
                        </HeaderTitle>
                        <span class="more_text">更多>>></span>
                    </div>

                    <div class="message_list">

                        <div class="message_content">

                            <div class="message_content_left">
                                <div class="top_message">
                                    <i class="message_icon"></i>
                                    <span
                                        class="message_text">消息内容消息内容消息内容消息内容消息内容消息内容消息内容消息内容消息内容消息内容消息内容消息内容消息内容消息内容</span>
                                </div>
                                <div class="bottom_message_information">
                                    <span>发送人：张三</span>
                                    <span>发送时间：2024-02-09</span>
                                </div>
                            </div>

                            <div class="message_content_right">
                                查看
                            </div>

                        </div>


                        <div class="message_content">

                            <div class="message_content_left">
                                <div class="top_message">
                                    <i class="message_icon"></i>
                                    消息内容
                                </div>
                                <div class="bottom_message_information">
                                    <span>发送人：张三</span>
                                    <span>发送时间：2024-02-09</span>
                                </div>
                            </div>

                            <div class="message_content_right">
                                查看
                            </div>

                        </div>

                        <div class="message_content">

                            <div class="message_content_left">
                                <div class="top_message">
                                    <i class="message_icon"></i>
                                    <span class="message_text">消息内容消息内容</span>
                                </div>
                                <div class="bottom_message_information">
                                    <span>发送人：张三</span>
                                    <span>发送时间：2024-02-09</span>
                                </div>
                            </div>

                            <div class="message_content_right">
                                查看
                            </div>

                        </div>

                        <div class="message_content">

                            <div class="message_content_left">
                                <div class="top_message">
                                    <i class="message_icon"></i>
                                    消息内容
                                </div>
                                <div class="bottom_message_information">
                                    <span>发送人：张三</span>
                                    <span>发送时间：2024-02-09</span>
                                </div>
                            </div>

                            <div class="message_content_right">
                                查看
                            </div>

                        </div>
                        <div class="message_content">

                            <div class="message_content_left">
                                <div class="top_message">
                                    <i class="message_icon"></i>
                                    <span class="message_text">消息内容消息内容</span>
                                </div>
                                <div class="bottom_message_information">
                                    <span>发送人：张三</span>
                                    <span>发送时间：2024-02-09</span>
                                </div>
                            </div>

                            <div class="message_content_right">
                                查看
                            </div>

                        </div>

                    </div>


                </div>
                <div class="card">

                    <div class="card_item">
                        <HeaderTitle :title="'待审核（132）'">
                        </HeaderTitle>

                        <div class="item_content">

                            <div class="item_list">
                                <div class="item">
                                    <p>12</p>
                                    <span>路网巡查</span>
                                </div>
                                <div class="item">
                                    <p>12</p>
                                    <span>路网巡查</span>
                                </div>
                                <div class="item">
                                    <p>12</p>
                                    <span>路网巡查</span>
                                </div>
                                <div class="item">
                                    <p>12</p>
                                    <span>路网巡查</span>
                                </div>
                            </div>

                        </div>

                    </div>

                    <div class="card_item">
                        <HeaderTitle :title="'待审核（132）'">
                        </HeaderTitle>

                        <div class="item_content">

                            <div class="item_list">
                                <div class="item">
                                    <p>12</p>
                                    <span>路网巡查</span>
                                </div>
                                <div class="item">
                                    <p>12</p>
                                    <span>路网巡查</span>
                                </div>
                                <div class="item">
                                    <p>12</p>
                                    <span>路网巡查</span>
                                </div>
                                <div class="item">
                                    <p>12</p>
                                    <span>路网巡查</span>
                                </div>
                            </div>

                        </div>

                    </div>

                </div>
            </div>

            <div class="row_content">
                <div class="card">

                    <div class="card_title">
                        <HeaderTitle :title="'系统公告'">
                        </HeaderTitle>
                        <span class="more_text">更多>>></span>
                    </div>

                    <div class="message_list">

                        <div class="message_content">

                            <div class="message_content_left">
                                <div class="top_message">
                                    <i class="message_icon"></i>
                                    <span
                                        class="message_text">消息内容消息内容消息内容消息内容消息内容消息内容消息内容消息内容消息内容消息内容消息内容消息内容消息内容消息内容
                                        <i class="message_label">法律法规</i>   
                                    </span>
                                </div>
                                <div class="bottom_message_information">
                                    <span>发送人：张三</span>
                                    <span>发送时间：2024-02-09</span>
                                </div>
                            </div>

                            <div class="message_content_right">
                                查看
                            </div>

                        </div>


                        <div class="message_content">

                            <div class="message_content_left">
                                <div class="top_message">
                                    <i class="message_icon"></i>
                                    <span class="message_text">消息内容消息内容 <i class="message_label">法律法规</i> </span>
                                </div>
                                <div class="bottom_message_information">
                                    <span>发送人：张三</span>
                                    <span>发送时间：2024-02-09</span>
                                </div>
                            </div>

                            <div class="message_content_right">
                                查看
                            </div>

                        </div>

                        <div class="message_content">

                            <div class="message_content_left">
                                <div class="top_message">
                                    <i class="message_icon"></i>
                                    <span class="message_text">
                                        消息内容消息内容
                                        <i class="message_label">法律法规</i>
                                    </span>
                                </div>
                                <div class="bottom_message_information">
                                    <span>发送人：张三</span>
                                    <span>发送时间：2024-02-09</span>
                                </div>
                            </div>

                            <div class="message_content_right">
                                查看
                            </div>

                        </div>
                        <div class="message_content">

                            <div class="message_content_left">
                                <div class="top_message">
                                    <i class="message_icon"></i>
                                    <span class="message_text">消息内容消息内容
                                        <i class="message_label">法律法规</i>
                                    </span>
                                </div>
                                <div class="bottom_message_information">
                                    <span>发送人：张三</span>
                                    <span>发送时间：2024-02-09</span>
                                </div>
                            </div>

                            <div class="message_content_right">
                                查看
                            </div>

                        </div>
                        <div class="message_content">

                            <div class="message_content_left">
                                <div class="top_message">
                                    <i class="message_icon"></i>
                                    <span class="message_text">消息内容消息内容
                                        <i class="message_label">法律法规</i>
                                    </span>
                                </div>
                                <div class="bottom_message_information">
                                    <span>发送人：张三</span>
                                    <span>发送时间：2024-02-09</span>
                                </div>
                            </div>

                            <div class="message_content_right">
                                查看
                            </div>

                        </div>

                    </div>


                </div>
                <div class="card">

                </div>
            </div>

        </div>
    </div>
</template>

<script>
import HeaderTitle from '@/components/HeaderTitle';
import ParamsCard from '@/components/ParamsCard';
export default {
    name: 'MyWorkbench',
    components: { ParamsCard, HeaderTitle },

    data() {
        return {

        };
    },

    mounted() {

    },

    methods: {
        getData() {

        }
    },
};
</script>

<style lang="scss" scoped>
.my_workbench {
    // width: 100vw;
    min-height: 100vh;
    padding: 15px;
    box-sizing: border-box;
    background-color: #ecf0f4;

    .params {
        background-color: #fff;
        padding: 15px;
        height: 65px;
        box-sizing: border-box;

        .el-radio {
            margin-right: 10px;
        }
    }

    .content {


        .row_content {
            display: flex;
            flex-wrap: wrap;

            .card {
                flex: 1;
                // width: 49.5%;
                height: 420px;
                background-color: #fff;
                margin-top: 15px;

                &:nth-child(2n) {
                    margin-left: 15px;
                    background-color: #ecf0f4;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                }


                .card_title {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding-right: 15px;
                }


                .message_list {
                    padding: 15px 25px;

                    .message_content {
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        border-bottom: 1px solid #ccc;
                        margin-bottom: 15px;

                        &:last-child {
                            border-bottom: none;
                        }

                        .message_content_left {
                            flex: 0 0 90%;

                            .top_message {
                                width: 100%;

                                color: #000;
                                font-weight: bold;
                                display: flex;
                                align-items: center;

                                .message_icon {
                                    display: inline-block;
                                    width: 14px;
                                    height: 14px;
                                    border-radius: 50%;
                                    background-color: #8eb6ff;
                                    position: relative;
                                    margin-right: 5px;

                                    &::before {
                                        width: 7px;
                                        height: 7px;
                                        display: inline-block;
                                        content: '';
                                        position: absolute;
                                        left: 50%;
                                        top: 50%;
                                        transform: translate(-50%, -50%);
                                        background-color: #3380f5;
                                        border-radius: 50%;
                                    }
                                }

                                .message_text {
                                    max-width: 700px;
                                    overflow: hidden;
                                    white-space: nowrap;
                                    text-overflow: ellipsis;
                                    position: relative;
                                    padding-right: 70px;

                                    .message_label {
                                        font-style: normal;
                                        position: absolute;
                                        z-index: 1;
                                        right: 0px;
                                        top: 1px;
                                        font-size: 12px;
                                        padding: 2px 4px;
                                        background-color: #f5f6ff;
                                        color: #018ff0;

                                    }
                                }
                            }

                            .bottom_message_information {
                                display: flex;
                                margin: 8px 16px;

                                span {
                                    width: 150px;
                                    color: #aaa;
                                    font-size: 14px;
                                }
                            }
                        }

                        .message_content_right {
                            margin-left: 15px;
                            color: #017aeb;
                            font-size: 14px;
                            cursor: pointer;
                            white-space: nowrap;
                        }
                    }
                }



                .card_item {
                    // height: 210px;
                    flex: 1;
                    background-color: #fff;

                    &:last-child {
                        margin-top: 15px;
                    }

                    .item_content {
                        height: calc(80% - 28px);
                        display: flex;
                        justify-content: center;
                        align-items: center;

                        .item_list {
                            display: flex;
                            align-items: center;
                            width: 100%;
                            text-align: center;

                            .item {
                                flex: 1;

                                p {
                                    font-size: 22px;
                                    color: #ff7d00;
                                    font-weight: bold;
                                    cursor: pointer;
                                }
                            }
                        }

                    }
                }

            }
        }


    }
}
</style>