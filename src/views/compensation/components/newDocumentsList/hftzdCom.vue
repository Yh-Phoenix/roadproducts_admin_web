<template>
    <div class="tzs-com">
        <el-col :span="12" style="display: flex;justify-content: end;position: absolute;right: 30px;top: 0px;">
            <el-button v-print="print" style="margin-left: 10px" size="small" type="warning"
                icon="el-icon-printer">打印文书</el-button>
        </el-col>

        <div id="print-tzd">

            <div class="dsr" v-for="(item, index) in dataObj.hftzdList" :key="index + new Date()">

                <div class="title">高速公路路产恢复通知单</div>
                <div class="row" style="margin-bottom: 50px;">
                    <div class="right">
                        编号：<div class="border_b">{{ (dataObj.baseData && (dataObj.baseData.notificationNumber ||
                            dataObj.baseData.protocolNumber)) || '' }}
                        </div>
                    </div>
                </div>

                <div class="row">

                    <div class="left">
                        <div class="border_c">{{ item.btzjg || '' }}<div class="colon"
                                :style="{ top: item.btzjg ? '0px' : '-20px' }">：</div>
                        </div>
                    </div>
                </div>

                <div style="line-height: 2;">
                    <div style="display: flex;align-items: center;flex-wrap: wrap;">
                        在
                        <div class="border_b" style="min-width: 40px;margin-left: 20px;">{{ (dataObj.baseData &&
                            dataObj.baseData.accidentRoad) || '' }}</div>
                        公路
                        <div class="border_b" style="min-width: 40px;">{{ (dataObj.baseData && dataObj.baseData.stakeK)
                            || '' }}</div>
                        km+
                        <div class="border_b" style="min-width: 40px;">{{ (dataObj.baseData && dataObj.baseData.stakeM)
                            || '' }}</div>
                        m第
                        <div class="border_b" style="min-width: 40px;">{{ item.lossesInfoList &&
                            item.lossesInfoList[0].no.split('线')[0] || '' }}</div>
                        线处，
                        <div class="border_b" style="min-width: 400px;" v-if="!item.msg"></div>
                        <div v-else style="display: inline;text-decoration: underline;text-underline-offset: 4px;">{{
                            item.msg || '' }}</div>
                        请尽快完成恢复。
                    </div>
                </div>

                <div class="row">
                    <div class="right">
                        {{ env === 'production' ? '山西交控集团' : '测试' }} <div class="border_b">{{ (dataObj && dataObj.baseData &&
                            dataObj.baseData.companyName) ||
                            '公司' }}   {{(dataObj && dataObj.baseData && dataObj.baseData.deptName) ||  '部门'}}</div>
                    </div>
                </div>

                <div class="row">
                    <!-- <div class="right">
                        路网运行保障 <div class="border_b">{{ (dataObj && dataObj.baseData && dataObj.baseData.deptName) ||
                            '队' }}</div>(印章)
                    </div> -->
                </div>

                <div class="row">
                    <div class="right">
                        <span :style="{ margin: YYYY ? '0px' : '0 15px' }">{{ YYYY }}年</span>
                        <span :style="{ margin: YYYY ? '0px' : '0 15px' }">{{ MM }}月</span>
                        <span :style="{ margin: YYYY ? '0px' : '0 15px' }">{{ dd }}日</span>
                    </div>
                </div>

                <div class="row" style="margin: 50px;">
                    <div class="left" style="margin-right:50px;">
                        送达人<div class="border_b">{{ item.sdrName }}</div>
                    </div>
                    <div class="left">
                        签收人<div class="border_b">{{ item.qsr }}</div>
                    </div>
                </div>
                <div class="row" style="margin: 50px;">
                    (一式两份，由路网运行保障队和签收方各执一份。)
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
            env: process.env.NODE_ENV,
            dataObj: {
            },
            print: {
                id: 'print-tzd',
                popTitle: '高速公路路产恢复通知单', // 打印配置页上方标题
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

            let y = (this.dataObj && this.dataObj.hftzdList[0].tbTime) ? moment(this.dataObj.hftzdList[0].tbTime).format('YYYY') : ''
            return y
        },

        MM() {
            let y = (this.dataObj && this.dataObj.hftzdList[0].tbTime) ? moment(this.dataObj.hftzdList[0].tbTime).format('MM') : ''
            return y
        },
        dd() {
            let y = (this.dataObj && this.dataObj.hftzdList[0].tbTime) ? moment(this.dataObj.hftzdList[0].tbTime).format('DD') : ''
            return y
        },

    },


    mounted() {

        this.dataObj = { ...this.data }
        if (this.dataObj.hftzdList) {
            // this.dataObj.line = this.dataObj.lossesInfoList[0].no.split('线')[0]
            this.dataObj.hftzdList.forEach((item) => {
                item.msg = '损坏：'
                item.lossesInfoList.map((item1, index1) => {
                    let message = item1.name + item1.count + item1.unit
                    if (index1 < item.lossesInfoList.length - 1) {
                        message += '、'
                    } else {
                        message += '。'
                    }
                    item.msg += message
                })
            })

        }
    },
}
</script>




<style lang="scss" scoped>
.tzs-com {
    width: 80%;
    margin: 0 auto;
    font-size: 16px;



    #print-tzd {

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
                    min-width: 280px;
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
        min-width: 140px;
        box-sizing: border-box;
        display: inline-block;
        border-bottom: 1px solid black;
        padding: 0 3px;
        text-align: center;
    }

    #print-tzd {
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
                    min-width: 280px;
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