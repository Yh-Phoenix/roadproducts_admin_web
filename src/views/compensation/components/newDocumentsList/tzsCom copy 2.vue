<template>
    <div class="tzs-com">
        <el-col :span="12" style="display: flex;justify-content: end;position: absolute;right: 30px;top: 0px;">
            <el-button v-print="print" style="margin-left: 10px" size="small" type="warning"
                icon="el-icon-printer">打印文书</el-button>
        </el-col>

        <div id="print-tzs">

            <div class="row" style="margin-bottom: 50px;">
                <div class="right">
                    编号：<div class="border_b">{{ data && data.caseNumber }}</div>
                </div>
            </div>

            <div class="row">

                <div class="left">
                    赔偿义务人：<div class="border_b">{{ data && data.caseNumber }}</div>
                </div>

                <div class="right">
                    地 &nbsp;址：<div class="border_b">{{ data && data.caseNumber }}</div>
                </div>


            </div>

            <div class="row">

                <div class="left">
                    联系电话：<div class="border_b">{{ data && data.caseNumber }}</div>
                </div>

                <div class="right">
                    身份证号：<div class="border_b">{{ data && data.caseNumber }}</div>
                </div>


            </div>



            <div class="footer">

                <div class="right">
                    <div class="span-list" style="width: 60%;display: flex;justify-content: space-around;">
                        <span>印章：</span>

                    </div>
                </div>

                <div class="right">
                    <div class="span-list"
                        style="width: 30%;margin-top: 15px; display: flex;justify-content: space-around;">
                        <span>年</span>
                        <span>月</span>
                        <span>日</span>
                    </div>


                </div>

            </div>



        </div>
    </div>
</template>

<script>
import moment from 'moment';
export default {

    props: ['data'],
    data() {
        return {
            print: {
                id: 'print-tzs',
                popTitle: '高速公路路产赔（补）偿通知书', // 打印配置页上方标题
                extraHead: "", //最上方的头部文字，附加在head标签上的额外标签,使用逗号分隔
                preview: "", // 是否启动预览模式，默认是false（开启预览模式，可以先预览后打印）
                previewTitle: "", // 打印预览的标题（开启预览模式后出现）,
                previewPrintBtnLabel: "", // 打印预览的标题的下方按钮文本，点击可进入打印（开启预览模式后出现）
                zIndex: "", // 预览的窗口的z-index，默认是 20002（此值要高一些，这涉及到预览模式是否显示在最上面）
                previewBeforeOpenCallback() { }, //预览窗口打开之前的callback（开启预览模式调用）
                previewOpenCallback() { }, // 预览窗口打开之后的callback（开启预览模式调用）
                beforeOpenCallback() { }, // 开启打印前的回调事件
                openCallback() { }, // 调用打印之后的回调事件
                closeCallback() { }, //关闭打印的回调事件（无法确定点击的是确认还是取消）
                url: "",
                standard: "",
                extraCss: "",

            },
        };
    },

    computed: {
        // currentYear() {
        //     let date = this.data.date ? this.data.date.slice(0, 4) : ''
        //     return date;
        // },

    },


    mounted() {
        console.log(this.data);
    },
}
</script>




<style lang="scss" scoped>
.border_b {
    min-width: 100px;
    box-sizing: border-box;
    display: inline-block;
    border-bottom: 1px solid black;
    padding: 0 3px;
    text-align: center;
}

.tzs-com {
    width: 80%;
    margin: 0 auto;
    font-size: 16px;

    #print-tzs {

        .row {
            width: 80%;
            margin: 20px auto;


            &:after {
                content: "";
                display: table;
                clear: both;
            }


            .right {
                float: right;
                // display: flex;
                // justify-content: end;
                line-height: 1;
            }

            .left {
                float: left;
                // display: flex;
                // justify-content: start;
                line-height: 1;

            }
        }


        .information-involved {
            margin-bottom: 50px;
        }


    }


}


@media print {
    .border_b {
        min-width: 100px;
        box-sizing: border-box;
        display: inline-block;
        border-bottom: 1px solid black;
        padding: 0 3px;
        text-align: center;
    }

    #print-tzs {
        width: 220mm;
        /* A4 纸张宽度 */
        height: 297mm;
        /* A4 纸张高度 */
        margin: 0 auto;
        transform: scale(1) translateX(3%);

        flex-wrap: wrap;

        .no-print {
            display: none;
        }

        @page {
            size: auto A4 landscape;
            /* auto is the initial value */
            margin: 3mm;
            /* this affects the margin in the printer settings */
        }

        .right {
            // float: right;
            display: flex;
            justify-content: end;
            line-height: 1.5;
        }

        .left {
            // float: left;
            display: flex;
            justify-content: start;
            line-height: 1.5;

        }

        .information-involved {
            margin-bottom: 50px;
        }

        .col-center {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            padding: 8px 0;
            box-sizing: border-box;

            span {
                line-height: 20px;
            }
        }
    }
}
</style>