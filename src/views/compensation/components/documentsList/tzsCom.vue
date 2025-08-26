<template>
    <div class="tzs-com">
        <el-col :span="12" style="display: flex;justify-content: end;position: absolute;right: 30px;top: 0px;">
            <el-button v-print="print" style="margin-left: 10px" size="small" type="warning"
                icon="el-icon-printer">打印文书</el-button>
        </el-col>

        <div id="print-tzs" class="clearfix">

            <div class="right">
                编号（{{ data.caseYear }}）年（{{ data.caseNumber }}）号
            </div>

            <div class="information-involved clearfix" v-for="(t, i) in data.inners" :key="i">

                <div class="left">
                    当事人：{{ t.dsr.name || '' }}
                </div>

                <div class="left">
                    当事人地址：{{ t.dsr.address }}
                </div>


                <div class="left">
                    当事人
                </div>

                <div class="record">
                    {{ t.record }}

                </div>


                <div class="explain">
                    <p>
                        上述事实，由现场勘验报告、现场照片予以佐证、本单位认为，当事人损坏公路路产违反了《公路安全保护条例》第九条的规定：任何单位和个人不得破坏、损坏、非法占用或者非法利用公路、公路用地和公路附属设施。依据《公路安全保护条例》七十一条第一款及山西省物价局、财政厅晋价费字[2012]404号文件之规定，本单位依法做出如下公路赔偿处理决定：
                    </p>
                    <p>当事人赔偿路产损坏赔偿费人民币：{{ t.amount }}元整。</p>
                    <p> 当事人收到本通知书之日起3日内可向本执法单位陈述申辩。逾期则视为当事人放弃其上述权利。并于15日内持本决定书到 <span style="text-decoration: underline;" v-if="data.payFeeAddress">{{ data.payFeeAddress }}</span> <span v-else> ______________</span> 交纳路产赔偿费，逾期不交的，本单位将依法通过民事诉讼程序解决。
                    </p>
                    <p> 当事人对本通知书认定的事实和赔偿费有疑义的，可在收到本通知书之日起15日内，向本单位申请复核。</p>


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
        // console.log(this.data);
    },
}
</script>


<style lang="scss" scoped>
.tzs-com {
    width: 80%;
    margin: 0 auto;
    font-size: 16px;

    #print-tzs {

        .clearfix:after {
            content: "";
            display: block;
            height: 0;
            clear: both;
            visibility: hidden;
        }


        .right {
            // float: right;
            display: flex;
            justify-content: end;
            line-height: 45px;
        }

        .left {
            // float: left;
            display: flex;
            justify-content: start;
            line-height: 45px;

        }

        .information-involved {
            margin-bottom: 50px;
        }


    }


}


@media print {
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
            line-height: 45px;
        }

        .left {
            // float: left;
            display: flex;
            justify-content: start;
            line-height: 45px;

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