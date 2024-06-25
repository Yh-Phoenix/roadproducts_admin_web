<template>
    <div class="tzs-com">
        <el-col :span="12" style="display: flex;justify-content: end;position: absolute;right: 30px;top: 0px;">
            <el-button v-print="print" style="margin-left: 10px" size="small" type="warning"
                icon="el-icon-printer">打印文书</el-button>
        </el-col>

        <div id="print">
            <div class="title">自行恢复高速公路路产申请书</div>
            <div class="dsr">
                <div class="row" style="line-height: 2;">
                    <div style="display: flex;align-items: center;flex-wrap: wrap;">
                        <div style="padding-left: 38px;">申请人</div>
                        <div class="border_b" style="min-width: 200px;overflow-wrap: break-word;">{{ dataObj.sqrName||'' }}</div>于
                        <div class="border_b" style="min-width: 290px;overflow-wrap: break-word;">{{ (dataObj.baseData && dataObj.baseData.accidentTime) ||'' }}</div>
                        因
                        <div class="border_b" style="min-width: 220px;overflow-wrap: break-word;">{{ (dataObj.baseData && dataObj.baseData.type)||''  }}</div>
                        造成
                        <div class="border_b" style="min-width: 300px;overflow-wrap: break-word;">{{( dataObj.baseData && dataObj.baseData.accidentLocation) ||'' }}</div>
                        公路路产损坏，现向
                        <div class="border_b" style="min-width: 400px;overflow-wrap: break-word;">{{ (dataObj.baseData && dataObj.baseData.companyName) ||'' }}{{ (dataObj.baseData && dataObj.baseData.deptName) ||'' }}</div>
                        提出申请，对损坏的公路路产申请自行恢复至原状。并承诺以下内容：
                    </div>

                    <div style="display: flex;align-items: center;flex-wrap: wrap;text-indent: 2em;">
                        1.申请人在造成公路路产损坏后，原则上应在48小时内，按照《高速公路路产恢复通知单》
                        <div class="border_b" style="min-width: 180px;">{{ (dataObj.baseData && dataObj.baseData.protocolNumber) ||"" }}</div>
                        明细完成恢复工作。
                    </div>
                    <div style="display: flex;align-items: center;flex-wrap: wrap;text-indent: 2em;">
                        2.申请人选择实施公路路产恢复的单位应具备相应资质和能力。
                    </div>
                    <div style="display: flex;align-items: center;flex-wrap: wrap;text-indent: 2em;">
                        3.申请人实施公路路产恢复所使用的材料应符合相关要求。在实施公路路产恢复前，应提供合格证或质量证明，并由公路路产所属管养部门对恢复材料和恢复结果进行质检验收。
                    </div>
                    <div style="display: flex;align-items: center;flex-wrap: wrap;text-indent: 2em;">
                        4.申请人在施工前须按程序办理施工相关手续。
                    </div>
                    <div style="display: flex;align-items: center;flex-wrap: wrap;text-indent: 2em;">
                        5.公路路产恢复完成后，及时通知路网运行保障队组织验收。
                    </div>
                    <div style="display: flex;align-items: center;flex-wrap: wrap;text-indent: 2em;">
                        6.如申请人未能在造成公路路产损坏48小时之内完成修复工作，路网运行保障队将组织公路路产所属管养部门恢复，相关恢复费用由申请人承担。
                    </div>
                    <div style="display: flex;align-items: center;flex-wrap: wrap;text-indent: 2em;">
                        7.其他情形
                    </div>






                </div>

                <table border="1" cellspacing="0px" align="center" width="80%">
                    <tr style="height: 200px;">
                        <td colspan="5" style="position: relative;">
                            <div style="position: absolute;top:20px;left:12px;display: flex"><div style="font-weight: 700;">申请人:{{ dataObj.sqrName||'' }}</div></div>



                            <div class="bottom"
                                style=" position: absolute; bottom: 10px;right: 0px; width: 80%; text-align: right; padding: 0 15px;">
                                <div class="right">
                                    <span style="display: inline-block;margin: 0  15px;">{{YYYY}}年</span>
                                    <span :style="{margin:MM?'0':'0 15px'}">{{MM}}月</span>
                                    <span style="display: inline-block;margin: 0 15px;">{{dd}}日</span>
                                </div>
                            </div>

                        </td>
                        <td colspan="5" style="position: relative;">
                            <div style="position: absolute;top:20px;left:12px;display: flex"><div style="font-weight: 700;">路网运行保障队意见：</div>（印章）</div>



                            <div class="bottom"
                                style=" position: absolute; bottom: 10px;right:0px; width: 80%; text-align: right; padding: 0 15px;">
                                <div style="padding-right: 90px;">同意</div>
                                <div style="padding:20px 60px;font-weight: 700;">负责人：</div>
                               <div class="right">
                                    <span style="display: inline-block;margin: 0  15px;">年</span>
                                    <span style="display: inline-block;margin: 0  15px;">月</span>
                                    <span style="display: inline-block;margin: 0 15px;">日</span>
                                </div>
                            </div>

                        </td>
                    </tr>
                    <tr style="height: 200px;">
                        <td colspan="5" style="position: relative;">
                            <div style="position: absolute;top:20px;left:12px;display: flex"><div style="font-weight: 700;">路网运行保障部意见：</div>（印章）</div>



                            <div class="bottom"
                                style=" position: absolute; bottom: 10px;right: 0px; width: 80%; text-align: right; padding: 0 15px;">
                                <div style="padding-right: 90px;">同意</div>
                                <div style="padding:20px 60px;font-weight: 700;">负责人：</div>
                               <div class="right">
                                    <span style="display: inline-block;margin: 0  15px;">年</span>
                                    <span style="display: inline-block;margin: 0  15px;">月</span>
                                    <span style="display: inline-block;margin: 0 15px;">日</span>
                                </div>
                            </div>

                        </td>
                        <td colspan="5" style="position: relative;">
                            <div style="position: absolute;top:20px;left:12px;display: flex"><div style="font-weight: 700;">相关部门意见：</div>（印章）</div>



                            <div class="bottom"
                                style=" position: absolute; bottom: 10px;right:0px; width: 80%; text-align: right; padding: 0 15px;">
                                <div style="padding-right: 90px;">同意</div>
                                <div style="padding:20px 60px;font-weight: 700;">负责人：</div>
                                <div class="right">
                                    <span style="display: inline-block;margin: 0  15px;">年</span>
                                    <span style="display: inline-block;margin: 0  15px;">月</span>
                                    <span style="display: inline-block;margin: 0 15px;">日</span>
                                </div>
                            </div>

                        </td>
                    </tr>
                </table>

                <div class="row" style="width: 60%;">
                    <div>（此申请书一式两份，路网运行保障队、申请人各执一份）</div> 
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
                id: 'print',
                popTitle: '自行恢复高速公路路产申请书', // 打印配置页上方标题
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
    },
}
</script>




<style lang="scss" scoped>
.tzs-com {
    width: 80%;
    margin: 0 auto;
    font-size: 16px;



    #print {

        .title {
            font-weight: bold;
            font-size: 20px;
            text-align: center;
        }

        .border_b {
            min-width: 100px;
            height: 22px;
            line-height: 1.5;
            box-sizing: border-box;
            border-bottom: 1px solid black;
            padding: 0 3px;
            text-align: center;
            display: inline-block;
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

            }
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

    #print {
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



        .title {
            font-weight: bold;
            font-size: 20px;
            text-align: center;
        }

        .border_b {
            min-width: 100px;
            height: 22px;
            line-height: 1.5;
            box-sizing: border-box;
            border-bottom: 1px solid black;
            padding: 0 3px;
            text-align: center;
            display: inline-block;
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

            }
        }



    }
}
</style>