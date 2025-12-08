<template>
    <div class="gzs-com">
        <el-col :span="12" style="display: flex;justify-content: end;position: absolute;right: 30px;top: 0px;">
            <el-button v-print="print" style="margin-left: 10px" size="small" type="warning"
                icon="el-icon-printer">打印文书</el-button>
        </el-col>

        <div id="print-gzs">

            <div class="dsr">

                <div class="title">告知书</div>

                <div class="row">

                    <div class="left" style="text-indent: 2rem;">
                        <div class="border_c">{{ dataObj.baseData.dsrList[0].name || '' }}</div>（姓名）,<div class="border_c" style="width: 400px;">{{ dataObj.baseData.dsrList[0].idNumber || '' }}</div>（身份
                    </div>
                </div>
            </div>
            <div class="row">

                <div class="left">
                    证号）于<div class="border_c" style="width: 240px;">{{ dataObj.baseData.accidentTime || '' }}
                        </div>在<div class="border_c" style="width: 420px;">{{ dataObj.baseData.accidentLocation || '' }} {{ dataObj.baseData.accidentLocationType==1?'（桩号）':''}}
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="left">
                    发生路产损坏事件，损坏路产如下
                </div>
            </div>
            <div class="row">
                <div class="left">
                    <div class="border_c">{{ dataObj.baseData.dsrList[0].lossesRecord || '' }}</div>
                </div>
            </div>
            <div class="row">
                <div class="left">
                    对造成损坏路产赔偿完毕后30日内，可将损坏路产自行取走，如有特殊情况未在规定时间内取走，需及时联系我
                </div>
            </div>
            <div class="row">
                <div class="left">
               单位给予短期保管，保管期限不超过60日，逾期视为自动放弃，由我单位处置。
                </div>
            </div>
            <div class="row" style="margin-top: 100px;">
                <div class="right">
                    告知人:<div class="border_b">{{  dataObj.gzr  ||
                        '' }}</div>
                </div>
            </div>
            <div class="row">
                <div class="right">
                    当事人:<div class="border_b">{{  dataObj.baseData.dsrList[0].name  ||
                        '' }}</div>
                </div>
            </div>
            <div class="row">
                <div class="right">
                    <span :style="{ margin: YYYY ? '0px' : '0 15px' }"><div class="border_b" style="min-width: 50px;">{{ YYYY }}</div>年</span>
                    <span :style="{ margin: YYYY ? '0px' : '0 15px' }"><div class="border_b" style="min-width: 50px;">{{ MM }}</div>月</span>
                    <span :style="{ margin: YYYY ? '0px' : '0 15px' }"><div class="border_b" style="min-width: 50px;">{{ dd }}</div>日</span>
                </div>
            </div>
            <div class="row">
                <div class="right">
                    山西汾平高速公路有限公司
                </div>
            </div>
            <div class="row">
                <div class="right">
                    路网运行保障大队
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
            dataObj: {
            },
            print: {
                id: 'print-gzs',
                popTitle: '高速公路路产告知书', // 打印配置页上方标题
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

        YYYY() {
            let y = (this.dataObj && this.dataObj.tbTime) ? moment(this.dataObj.tbTime).format('YYYY') : ''
            return y
        },

        MM() {
            let y = (this.dataObj && this.dataObj.tbTime) ? moment(this.dataObj.tbTime).format('MM') : ''
            return y
        },
        dd() {
            let y = (this.dataObj && this.dataObj.tbTime) ? moment(this.dataObj.tbTime).format('DD') : ''
            return y
        },

    },


    mounted() {

        this.dataObj = { ...this.data }
        if (this.dataObj.lossesInfoList && this.dataObj.lossesInfoList.length > 0) {
            this.dataObj.line = this.dataObj.lossesInfoList[0].no.split('线')[0]
            this.dataObj.msg = '损坏：'
            this.dataObj.lossesInfoList.map((item, index) => {

                let message = item.name + item.count + item.unit
                if (index < this.dataObj.lossesInfoList.length - 1) {
                    message += '、'
                } else {
                    message += '。'
                }
                this.dataObj.msg += message
            })
        }
    },
}
</script>




<style lang="scss" scoped>
.gzs-com {
    width: 80%;
    margin: 0 auto;
    font-size: 16px;



    #print-gzs {

        .border_b {
            min-width: 100px;
            height: 22px;
            line-height: 1.5;
            box-sizing: border-box;
            display: inline-block;
            border-bottom: 1px solid black;
            padding: 0 3px;
            text-align: center;
        }

        .border_d {
            box-sizing: border-box;
            display: inline-block;
            // border-bottom: 1px solid black;
            padding: 0 3px;
            // text-align: center;
            width: 2000px;
            word-wrap: break-word;
            white-space: normal;
            display: inline-block;
            text-decoration: underline;
            text-underline-offset: 3px;
        }

        table {
            margin: 20px auto;

            td {
                width: 12.33%;
                height: 65px;
                text-align: center;
            }
        }

        .row {
            width: 90%;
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

                .border_c {
                    text-align: center;
                    min-width: 180px;
                    box-sizing: border-box;
                    display: inline-block;
                    border-bottom: 1px solid black;
                    padding: 0 3px;
                    position: relative;

                    .colon {
                        position: absolute;
                        right: 0;

                    }
                }
            }
        }

        .title {
            font-weight: bold;
            font-size: 20px;
            text-align: center;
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

    #print-gzs {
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



        .border_b {
            min-width: 100px;
            height: 22px;
            line-height: 1.5;
            box-sizing: border-box;
            display: inline-block;
            border-bottom: 1px solid black;
            padding: 0 3px;
            text-align: center;
        }

        .border_d {
            box-sizing: border-box;
            display: inline-block;
            // border-bottom: 1px solid black;
            padding: 0 3px;
            // text-align: center;
            width: 2000px;
            word-wrap: break-word;
            white-space: normal;
            display: inline-block;
            text-decoration: underline;
            text-underline-offset: 3px;
        }

        table {
            margin: 20px auto;

            td {
                width: 12.33%;
                height: 65px;
                text-align: center;
            }
        }

        .row {
            width: 90%;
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

                .border_c {
                    text-align: center;
                    min-width:190px;
                    box-sizing: border-box;
                    display: inline-block;
                    border-bottom: 1px solid black;
                    padding: 0 3px;
                    position: relative;

                    .colon {
                        position: absolute;
                        right: 0;

                    }
                }
            }
        }

        .title {
            font-weight: bold;
            font-size: 20px;
            text-align: center;
        }




    }
}
</style>