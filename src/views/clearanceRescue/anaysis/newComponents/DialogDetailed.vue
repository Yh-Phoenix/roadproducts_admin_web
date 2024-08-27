<template>
    <div class="dialog_detailed">
        <ParamsCom :hasDelayRescue="false" :handerQuery="queryFn"></ParamsCom>

        <div class="content">

            <el-row :gutter="24">
                <el-col :span="3">
                    <div class="title">
                        清障救援形式
                    </div>

                    <div class="type_list">
                        <ul>
                            <li class="second_title">合计</li>
                        </ul>
                        <ul>
                            <li class="second_title">自主救援</li>
                            <li>正常清障救援</li>
                            <li>出发空驶</li>
                            <li>正常+空驶小计</li>
                            <li>延后救援</li>
                            <li>总计</li>

                        </ul>
                        <ul>
                            <li class="second_title">社会救援</li>
                            <li>正常清障救援</li>
                            <li>出发空驶</li>
                            <li>总计</li>
                        </ul>

                    </div>

                </el-col>
            </el-row>

        </div>
    </div>
</template>

<script>
import ParamsCom from "./paramsCom"
export default {
    components: { ParamsCom },
    data() {
        return {

        };
    },

    mounted() {

    },

    methods: {
        queryFn() { },
    },
};
</script>

<style lang="scss" scoped>
.dialog_detailed {


    .content {

        .title {
            font-family: Source Han Sans, Source Han Sans;
            font-weight: 700;
            font-size: 14px;
            color: #333333;
            line-height: 22px;
            text-align: left;
            font-style: normal;
            text-transform: none;
            padding-left: 8px;
            position: relative;

            &::before {
                display: inline-block;
                content: '';
                position: absolute;
                left: 0;
                top: 0;
                transform: translateY(20%);
                width: 4px;
                height: 14px;
                background: #2F7EF5;
                border-radius: 25px 25px 25px 25px;
            }
        }

        .type_list {
            ul {
                list-style: none;
                padding: 0;
                background-color: #F6F7F8;


                li {
                    list-style: none;
                    padding: 15px 10px 10px 25px;
                    font-family: Source Han Sans, Source Han Sans;
                    font-weight: 400;
                    font-size: 14px;
                    color: #999999;
                    text-align: left;
                    font-style: normal;
                    text-transform: none;

                    &.second_title {
                        padding-left: 10px;
                        font-family: Source Han Sans, Source Han Sans;
                        font-weight: 400;
                        font-size: 14px;
                        color: #333333;
                        text-align: left;
                        font-style: normal;
                        text-transform: none;

                    }
                }
            }
        }

    }

}
</style>